/**
 * Kotha Zero-Retention Cloudflare Worker Proxy
 * - Stateless & privacy-first: NEVER logs audio or transcripts.
 * - Optional SoftNove Accounts Bearer token / KV daily quota enforcement.
 * - Forwards to Groq Whisper Large v3 Turbo (100+ languages) + fast AI cleanup.
 */

const GROQ_STT_URL = "https://api.groq.com/openai/v1/audio/transcriptions";
const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

async function checkAndIncrementQuota(env, userKey) {
  if (!env.QUOTA_KV) return { allowed: true, remaining: null };
  const limit = Number(env.DAILY_FREE_LIMIT || "40");
  const today = new Date().toISOString().slice(0, 10);
  const kvKey = `quota:${today}:${userKey}`;
  const used = Number((await env.QUOTA_KV.get(kvKey)) || "0");
  if (used >= limit) {
    return { allowed: false, remaining: 0, limit };
  }
  await env.QUOTA_KV.put(kvKey, String(used + 1), { expirationTtl: 86400 * 2 });
  return { allowed: true, remaining: limit - used - 1, limit };
}

async function resolveUserIdentity(request) {
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (token) {
    // Hash token so raw credentials are never stored in KV keys
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
    const hex = [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
    return `tok:${hex}`;
  }
  const ip = request.headers.get("cf-connecting-ip") || "anon";
  return `ip:${ip}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return jsonResponse({ ok: true, service: "kotha-proxy", retention: "zero" });
    }

    if (request.method !== "POST" || url.pathname !== "/v1/dictate") {
      return jsonResponse({ error: "Not found" }, 404);
    }

    if (!env.GROQ_API_KEY) {
      return jsonResponse({ error: "Server API key not configured" }, 503);
    }

    const userKey = await resolveUserIdentity(request);
    const quota = await checkAndIncrementQuota(env, userKey);
    if (!quota.allowed) {
      return jsonResponse(
        {
          error: "Daily free proxy quota reached. Add your own free Groq or Gemini API key in Kotha Settings for unlimited dictation.",
        },
        429,
      );
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return jsonResponse({ error: "Expected multipart/form-data" }, 400);
    }

    const audio = form.get("audio");
    if (!(audio instanceof File)) {
      return jsonResponse({ error: "Missing audio file" }, 400);
    }

    const maxBytes = Number(env.MAX_AUDIO_BYTES || "10485760");
    if (audio.size > maxBytes) {
      return jsonResponse({ error: "Audio clip exceeds 10 MB limit" }, 413);
    }

    const language = String(form.get("language") || "auto");
    const style = String(form.get("style") || "clean");
    const activeApp = String(form.get("activeApp") || "Desktop");
    const aiCleanup = String(form.get("aiCleanup") || "true") === "true";
    const dictionary = String(form.get("dictionary") || "");

    const sttForm = new FormData();
    sttForm.append("file", audio, "dictation.wav");
    sttForm.append("model", "whisper-large-v3-turbo");
    sttForm.append("response_format", "json");
    sttForm.append("temperature", "0");
    if (language && language !== "auto") {
      sttForm.append("language", language);
    }
    if (dictionary) {
      sttForm.append("prompt", dictionary);
    }

    const sttResp = await fetch(GROQ_STT_URL, {
      method: "POST",
      headers: { authorization: `Bearer ${env.GROQ_API_KEY}` },
      body: sttForm,
    });

    if (!sttResp.ok) {
      return jsonResponse({ error: `Upstream STT failed (${sttResp.status})` }, 502);
    }

    const sttJson = await sttResp.json();
    const rawText = String(sttJson?.text || "").trim();
    if (!rawText || !aiCleanup || style === "raw") {
      return jsonResponse({ rawText, text: rawText, usedAi: false, remaining: quota.remaining });
    }

    const systemPrompt =
      `You are Kotha, a multilingual voice writing assistant (100+ languages). ` +
      `Remove filler words, fix self-corrections, add clean punctuation and lists, preserve the spoken language(s), ` +
      `and match tone for ${activeApp} (${style}).` +
      (dictionary ? ` Exact spellings: ${dictionary}.` : "") +
      ` Output ONLY the final cleaned text.`;

    let cleaned = rawText;
    let usedAi = false;

    try {
      const chatResp = await fetch(GROQ_CHAT_URL, {
        method: "POST",
        headers: {
          authorization: `Bearer ${env.GROQ_API_KEY}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          temperature: 0.1,
          max_completion_tokens: 1024,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: rawText },
          ],
        }),
      });
      if (chatResp.ok) {
        const chatJson = await chatResp.json();
        const candidate = String(chatJson?.choices?.[0]?.message?.content || "").trim();
        if (candidate) {
          cleaned = candidate;
          usedAi = true;
        }
      }
    } catch {
      // Graceful fallback to rawText
    }

    return jsonResponse({ rawText, text: cleaned, usedAi, remaining: quota.remaining });
  },
};
