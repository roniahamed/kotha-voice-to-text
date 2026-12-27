// English words people use in Bangla speech, with the Bangla spellings the recogniser returns.
// Leave out spellings that are also Bangla words, such as বল, কার, বাস, মাস, কুল, লেখা and ওকে.
globalThis.kothaEnglishWords = `
meeting=মিটিং office=অফিস report=রিপোর্ট|রিপোট project=প্রজেক্ট|প্রোজেক্ট presentation=প্রেজেন্টেশন|প্রেজেন্টেশান manager=ম্যানেজার
boss=বস client=ক্লায়েন্ট|ক্লাইন্ট team=টিম deadline=ডেডলাইন schedule=শিডিউল|সিডিউল|স্কেজুল interview=ইন্টারভিউ salary=স্যালারি
company=কোম্পানি|কোম্পানী business=বিজনেস|বিজনেজ agency=এজেন্সি startup=স্টার্টআপ job=জব experience=এক্সপেরিয়েন্স|এক্সপিরিয়েন্স
training=ট্রেনিং|ট্রেইনিং plan=প্ল্যান|প্লান planning=প্ল্যানিং|প্লানিং target=টার্গেট task=টাস্ক budget=বাজেট invoice=ইনভয়েস contract=কন্ট্রাক্ট|কন্ট্র্যাক্ট
document=ডকুমেন্ট|ডকুমেন্টস proposal=প্রপোজাল|প্রোপোজাল feedback=ফিডব্যাক|ফিডবেক discussion=ডিসকাশন|ডিসকাসন discuss=ডিসকাস decision=ডিসিশন|ডিসিশান
conference=কনফারেন্স management=ম্যানেজমেন্ট marketing=মার্কেটিং market=মার্কেট sales=সেলস service=সার্ভিস support=সাপোর্ট customer=কাস্টমার
assistant=অ্যাসিস্ট্যান্ট|এসিস্ট্যান্ট|অ্যাসিস্টেন্ট director=ডিরেক্টর department=ডিপার্টমেন্ট professional=প্রফেশনাল|প্রোফেশনাল professionally=প্রফেশনালি|প্রোফেশনালি
mobile=মোবাইল phone=ফোন computer=কম্পিউটার laptop=ল্যাপটপ desktop=ডেস্কটপ tablet=ট্যাবলেট keyboard=কিবোর্ড|কীবোর্ড mouse=মাউস monitor=মনিটর
printer=প্রিন্টার print=প্রিন্ট charger=চার্জার charge=চার্জ battery=ব্যাটারি screen=স্ক্রিন|স্ক্রীন screenshot=স্ক্রিনশট|স্ক্রীনশট camera=ক্যামেরা
microphone=মাইক্রোফোন mic=মাইক speaker=স্পিকার headphone=হেডফোন|হেডফোন্স device=ডিভাইস memory=মেমোরি|মেমরি storage=স্টোরেজ network=নেটওয়ার্ক
internet=ইন্টারনেট wifi=ওয়াইফাই|ওয়াইফাই data=ডাটা|ডেটা software=সফটওয়্যার|সফটওয়ার|সফটওয়্যার hardware=হার্ডওয়্যার|হার্ডওয়ার app=অ্যাপ|এপ|অ্যাপস
application=অ্যাপ্লিকেশন|এপ্লিকেশন|অ্যাপ্লিকেশান website=ওয়েবসাইট web=ওয়েব site=সাইট browser=ব্রাউজার extension=এক্সটেনশন|এক্সটেনশান|এক্সটেনসন
link=লিংক|লিঙ্ক page=পেজ|পেইজ button=বাটন|বাটান click=ক্লিক menu=মেনু login=লগইন|লগিন logout=লগআউট password=পাসওয়ার্ড|পাসওয়াড account=অ্যাকাউন্ট|একাউন্ট
profile=প্রোফাইল|প্রফাইল email=ইমেইল|ইমেল mail=মেইল message=মেসেজ|ম্যাসেজ chat=চ্যাট|চ্যাটিং inbox=ইনবক্স notification=নোটিফিকেশন|নোটিফিকেশান
download=ডাউনলোড upload=আপলোড update=আপডেট install=ইনস্টল|ইন্সটল uninstall=আনইনস্টল|আনইন্সটল delete=ডিলিট|ডিলেট save=সেভ copy=কপি paste=পেস্ট
edit=এডিট search=সার্চ share=শেয়ার folder=ফোল্ডার file=ফাইল format=ফরম্যাট|ফরমেট code=কোড coding=কোডিং developer=ডেভেলপার|ডেভলপার
development=ডেভেলপমেন্ট|ডেভলপমেন্ট develop=ডেভেলপ|ডেভলপ design=ডিজাইন designer=ডিজাইনার graphic=গ্রাফিক graphics=গ্রাফিক্স graphical=গ্রাফিক্যাল|গ্রাফিকাল
logo=লোগো color=কালার font=ফন্ট template=টেমপ্লেট|টেম্পলেট animation=অ্যানিমেশন|এনিমেশন server=সার্ভার database=ডাটাবেজ|ডাটাবেস|ডেটাবেজ|ডেটাবেস
hosting=হোস্টিং domain=ডোমেইন|ডোমেন API=এপিআই bug=বাগ error=এরর|ইরর test=টেস্ট testing=টেস্টিং version=ভার্সন|ভার্শন|ভার্সান feature=ফিচার
option=অপশন|অপশান setting=সেটিং settings=সেটিংস|সেটিংজ system=সিস্টেম program=প্রোগ্রাম programming=প্রোগ্রামিং project=প্রজেক্ট technology=টেকনোলজি
technical=টেকনিক্যাল|টেকনিকাল repository=রিপোজিটরি|রিপোজিটোরি push=পুশ public=পাবলিক private=প্রাইভেট live=লাইভ online=অনলাইন offline=অফলাইন
local=লোকাল locally=লোকালি default=ডিফল্ট input=ইনপুট output=আউটপুট process=প্রসেস|প্রোসেস automatic=অটোমেটিক register=রেজিস্টার
registration=রেজিস্ট্রেশন|রেজিস্ট্রেশান subscribe=সাবস্ক্রাইব subscription=সাবস্ক্রিপশন follow=ফলো follower=ফলোয়ার like=লাইক comment=কমেন্ট|কমেন্টস
post=পোস্ট story=স্টোরি video=ভিডিও audio=অডিও photo=ফটো voice=ভয়েস text=টেক্সট image=ইমেজ album=অ্যালবাম|এলবাম
channel=চ্যানেল content=কন্টেন্ট|কনটেন্ট creator=ক্রিয়েটর viral=ভাইরাল trend=ট্রেন্ড boost=বুস্ট ads=অ্যাডস advertise=অ্যাডভারটাইজ
Facebook=ফেসবুক|ফেইসবুক Messenger=মেসেঞ্জার|ম্যাসেঞ্জার WhatsApp=হোয়াটসঅ্যাপ|হোয়াটসএপ|হোয়াটস্যাপ|ওয়াটসঅ্যাপ|হোয়াটসআপ YouTube=ইউটিউব Google=গুগল
Instagram=ইনস্টাগ্রাম|ইন্সটাগ্রাম Twitter=টুইটার TikTok=টিকটক LinkedIn=লিংকডইন|লিঙ্কডইন GitHub=গিটহাব Chrome=ক্রোম Windows=উইন্ডোজ Android=অ্যান্ড্রয়েড|এন্ড্রয়েড
Zoom=জুম Gmail=জিমেইল Excel=এক্সেল PDF=পিডিএফ Wikipedia=উইকিপিডিয়া Netflix=নেটফ্লিক্স ChatGPT=চ্যাটজিপিটি AI=এআই UI=ইউআই UX=ইউএক্স
order=অর্ডার delivery=ডেলিভারি|ডেলিভারী courier=কুরিয়ার parcel=পার্সেল product=প্রোডাক্ট|প্রডাক্ট price=প্রাইস discount=ডিসকাউন্ট offer=অফার
payment=পেমেন্ট cash=ক্যাশ card=কার্ড bank=ব্যাংক|ব্যাঙ্ক loan=লোন bill=বিল fee=ফি refund=রিফান্ড return=রিটার্ন stock=স্টক store=স্টোর
shop=শপ shopping=শপিং brand=ব্র্যান্ড|ব্রান্ড quality=কোয়ালিটি size=সাইজ sample=স্যাম্পল package=প্যাকেজ packet=প্যাকেট warranty=ওয়ারেন্টি|ওয়ারেন্টি
guarantee=গ্যারান্টি available=অ্যাভেইলেবল|এভেইলেবল|এভেলেবল confirm=কনফার্ম cancel=ক্যান্সেল|ক্যানসেল booking=বুকিং ticket=টিকিট|টিকেট address=অ্যাড্রেস|এড্রেস
number=নাম্বার code=কোড list=লিস্ট category=ক্যাটাগরি|ক্যাটেগরি review=রিভিউ rating=রেটিং demo=ডেমো free=ফ্রি premium=প্রিমিয়াম
school=স্কুল college=কলেজ university=ইউনিভার্সিটি|ভার্সিটি class=ক্লাস exam=এক্সাম result=রেজাল্ট teacher=টিচার student=স্টুডেন্ট course=কোর্স
admission=অ্যাডমিশন|এডমিশন assignment=অ্যাসাইনমেন্ট|এসাইনমেন্ট|অ্যাসাইমেন্ট subject=সাবজেক্ট question=কোশ্চেন|কোয়েশ্চেন answer=অ্যানসার note=নোট
certificate=সার্টিফিকেট degree=ডিগ্রি|ডিগ্রী practice=প্র্যাকটিস|প্রাকটিস language=ল্যাঙ্গুয়েজ|ল্যাংগুয়েজ|ল্যাংগুয়েজ English=ইংলিশ grammar=গ্রামার
punctuation=পাংচুয়েশন library=লাইব্রেরি|লাইব্রেরী science=সায়েন্স|সাইন্স math=ম্যাথ semester=সেমিস্টার group=গ্রুপ
hospital=হসপিটাল doctor=ডক্টর medicine=মেডিসিন report=রিপোর্ট emergency=ইমার্জেন্সি|ইমারজেন্সি fever=ফিভার pressure=প্রেসার|প্রেশার operation=অপারেশন
train=ট্রেন flight=ফ্লাইট airport=এয়ারপোর্ট visa=ভিসা passport=পাসপোর্ট hotel=হোটেল tour=ট্যুর travel=ট্রাভেল|ট্র্যাভেল
driver=ড্রাইভার drive=ড্রাইভ traffic=ট্রাফিক jam=জ্যাম parking=পার্কিং taxi=ট্যাক্সি bike=বাইক road=রোড station=স্টেশন location=লোকেশন map=ম্যাপ
restaurant=রেস্টুরেন্ট|রেস্তোরেন্ট coffee=কফি lunch=লাঞ্চ dinner=ডিনার breakfast=ব্রেকফাস্ট pizza=পিজ্জা|পিৎজা burger=বার্গার party=পার্টি birthday=বার্থডে
friend=ফ্রেন্ড friends=ফ্রেন্ডস family=ফ্যামিলি brother=ব্রাদার sister=সিস্টার sir=স্যার madam=ম্যাডাম couple=কাপল baby=বেবি wife=ওয়াইফ husband=হাজব্যান্ড|হাসব্যান্ড
hello=হ্যালো please=প্লিজ|প্লীজ sorry=সরি|স্যরি thanks=থ্যাংকস|থ্যাঙ্কস|থ্যাংস welcome=ওয়েলকাম good=গুড morning=মর্নিং night=নাইট evening=ইভনিং
congratulations=কংগ্রাচুলেশন|কংগ্রাচুলেশনস|কনগ্রাচুলেশন best=বেস্ট nice=নাইস beautiful=বিউটিফুল awesome=অসাম perfect=পারফেক্ট great=গ্রেট super=সুপার
problem=প্রবলেম solution=সলিউশন|সলিউশান solve=সলভ issue=ইস্যু fix=ফিক্স help=হেল্প|হেলপ need=নিড idea=আইডিয়া information=ইনফরমেশন|ইনফরমেশান
important=ইম্পর্টেন্ট|ইম্পরট্যান্ট|ইম্পর্ট্যান্ট|ইমপোর্টেন্ট|ইমপর্ট্যান্ট urgent=আর্জেন্ট|আর্জেন্ট simple=সিম্পল easy=ইজি difficult=ডিফিকাল্ট special=স্পেশাল|স্পেশ্যাল
normal=নরমাল normally=নরমালি actually=অ্যাকচুয়ালি|একচুয়ালি|অ্যাকচুয়ালি basically=বেসিক্যালি|বেসিকালি basic=বেসিক really=রিয়েলি|রিয়েলি real=রিয়েল|রিয়েল
exactly=এক্স্যাক্টলি|এক্সাক্টলি|এগজ্যাক্টলি maybe=মেবি properly=প্রপারলি proper=প্রপার direct=ডিরেক্ট|ডাইরেক্ট directly=ডিরেক্টলি|ডাইরেক্টলি totally=টোটালি total=টোটাল
complete=কমপ্লিট|কম্প্লিট incomplete=ইনকমপ্লিট start=স্টার্ট stop=স্টপ finish=ফিনিশ ready=রেডি busy=বিজি late=লেইট fast=ফাস্ট slow=স্লো
next=নেক্সট last=লাস্ট first=ফার্স্ট second=সেকেন্ড time=টাইম minute=মিনিট hour=আওয়ার date=ডেট weekend=উইকেন্ড week=উইক holiday=হলিডে today=টুডে tomorrow=টুমরো
Sunday=সানডে Monday=মানডে Tuesday=টিউসডে Wednesday=ওয়েডনেসডে Thursday=থার্সডে Friday=ফ্রাইডে Saturday=স্যাটারডে
January=জানুয়ারি|জানুয়ারী February=ফেব্রুয়ারি|ফেব্রুয়ারী April=এপ্রিল August=আগস্ট September=সেপ্টেম্বর October=অক্টোবর November=নভেম্বর December=ডিসেম্বর
send=সেন্ড receive=রিসিভ reply=রিপ্লাই check=চেক checking=চেকিং try=ট্রাই manage=ম্যানেজ arrange=অ্যারেঞ্জ|এরেঞ্জ change=চেঞ্জ|চেইঞ্জ select=সিলেক্ট
submit=সাবমিট apply=অ্যাপ্লাই|এপ্লাই approve=অ্যাপ্রুভ|এপ্রুভ approval=অ্যাপ্রুভাল|এপ্রুভাল attach=অ্যাটাচ|এটাচ attachment=অ্যাটাচমেন্ট|এটাচমেন্ট mention=মেনশন add=অ্যাড|এড
remove=রিমুভ replace=রিপ্লেস create=ক্রিয়েট|ক্রিয়েট connect=কানেক্ট connection=কানেকশন|কানেকশান disconnect=ডিসকানেক্ট block=ব্লক unblock=আনব্লক mute=মিউট
request=রিকোয়েস্ট|রিকুয়েস্ট|রিকোয়েস্ট permission=পারমিশন|পারমিশান access=অ্যাক্সেস|এক্সেস|একসেস security=সিকিউরিটি|সিকুরিটি safe=সেফ risk=রিস্ক backup=ব্যাকআপ|ব্যাকাপ
use=ইউজ user=ইউজার reason=রিজন explain=এক্সপ্লেইন|এক্সপ্লেন understand=আন্ডারস্ট্যান্ড suggest=সাজেস্ট suggestion=সাজেশন|সাজেশান compare=কম্পেয়ার improve=ইম্প্রুভ
match=ম্যাচ combination=কম্বিনেশন|কম্বিনেশান game=গেম|গেইম play=প্লে player=প্লেয়ার score=স্কোর movie=মুভি film=ফিল্ম music=মিউজিক cricket=ক্রিকেট football=ফুটবল
life=লাইফ style=স্টাইল smart=স্মার্ট fashion=ফ্যাশন dress=ড্রেস t-shirt=টিশার্ট shirt=শার্ট pant=প্যান্ট bag=ব্যাগ gift=গিফট|গিফ্ট
building=বিল্ডিং flat=ফ্ল্যাট|ফ্লাট room=রুম gate=গেট light=লাইট fan=ফ্যান AC=এসি fridge=ফ্রিজ lift=লিফট|লিফ্ট area=এরিয়া house=হাউস|হাউজ
police=পুলিশ government=গভর্নমেন্ট|গভমেন্ট lawyer=লইয়ার engineer=ইঞ্জিনিয়ার|ইঞ্জিনিয়ার freelancer=ফ্রিল্যান্সার freelancing=ফ্রিল্যান্সিং remote=রিমোট
tension=টেনশন|টেনশান mood=মুড serious=সিরিয়াস|সিরিয়াস seriously=সিরিয়াসলি|সিরিয়াসলি happy=হ্যাপি sad=স্যাড angry=অ্যাংরি joke=জোক|জোকস fun=ফান
percent=পার্সেন্ট|পারসেন্ট level=লেভেল point=পয়েন্ট|পয়েন্ট part=পার্ট type=টাইপ typing=টাইপিং model=মডেল title=টাইটেল topic=টপিক mark=মার্ক|মার্কস
`;
