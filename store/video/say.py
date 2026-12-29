"""The text to give the voice, one paragraph a scene. Run: python3 say.py guide-en | pbcopy"""
import json, sys
print('\n'.join(' '.join(p[0] if isinstance(p, list) else p for p in scene) for scene in json.load(open('words.json'))[sys.argv[1]]))
