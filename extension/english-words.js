// English words people use in Bangla speech, with the Bangla spellings the recogniser returns.
// Leave out spellings that are also Bangla words, such as বল, কার, বাস, মাস, কুল, ডান, বুক, লাভ, হল and ওকে.
globalThis.kothaEnglishWords = `
meeting=মিটিং office=অফিস report=রিপোর্ট|রিপোট project=প্রজেক্ট|প্রোজেক্ট presentation=প্রেজেন্টেশন|প্রেজেন্টেশান manager=ম্যানেজার
boss=বস client=ক্লায়েন্ট|ক্লাইন্ট team=টিম deadline=ডেডলাইন schedule=শিডিউল|সিডিউল|স্কেজুল interview=ইন্টারভিউ salary=স্যালারি
company=কোম্পানি|কোম্পানী business=বিজনেস|বিজনেজ agency=এজেন্সি startup=স্টার্টআপ job=জব experience=এক্সপেরিয়েন্স|এক্সপিরিয়েন্স
training=ট্রেনিং|ট্রেইনিং plan=প্ল্যান|প্লান planning=প্ল্যানিং|প্লানিং target=টার্গেট task=টাস্ক budget=বাজেট invoice=ইনভয়েস contract=কন্ট্রাক্ট|কন্ট্র্যাক্ট
document=ডকুমেন্ট documents=ডকুমেন্টস proposal=প্রপোজাল|প্রোপোজাল feedback=ফিডব্যাক|ফিডবেক discussion=ডিসকাশন|ডিসকাসন discuss=ডিসকাস decision=ডিসিশন|ডিসিশান
conference=কনফারেন্স management=ম্যানেজমেন্ট marketing=মার্কেটিং market=মার্কেট sales=সেলস service=সার্ভিস support=সাপোর্ট customer=কাস্টমার
assistant=অ্যাসিস্ট্যান্ট|এসিস্ট্যান্ট|অ্যাসিস্টেন্ট director=ডিরেক্টর department=ডিপার্টমেন্ট professional=প্রফেশনাল|প্রোফেশনাল professionally=প্রফেশনালি|প্রোফেশনালি
mobile=মোবাইল phone=ফোন computer=কম্পিউটার laptop=ল্যাপটপ desktop=ডেস্কটপ tablet=ট্যাবলেট keyboard=কিবোর্ড|কীবোর্ড mouse=মাউস monitor=মনিটর
printer=প্রিন্টার print=প্রিন্ট charger=চার্জার charge=চার্জ battery=ব্যাটারি screen=স্ক্রিন|স্ক্রীন screenshot=স্ক্রিনশট|স্ক্রীনশট camera=ক্যামেরা
microphone=মাইক্রোফোন mic=মাইক speaker=স্পিকার headphone=হেডফোন|হেডফোন্স device=ডিভাইস memory=মেমোরি|মেমরি storage=স্টোরেজ network=নেটওয়ার্ক
internet=ইন্টারনেট wifi=ওয়াইফাই data=ডাটা|ডেটা software=সফটওয়্যার|সফটওয়ার hardware=হার্ডওয়্যার|হার্ডওয়ার app=অ্যাপ|এপ apps=অ্যাপস
application=অ্যাপ্লিকেশন|এপ্লিকেশন|অ্যাপ্লিকেশান website=ওয়েবসাইট web=ওয়েব site=সাইট browser=ব্রাউজার extension=এক্সটেনশন|এক্সটেনশান|এক্সটেনসন
link=লিংক|লিঙ্ক page=পেজ|পেইজ button=বাটন|বাটান click=ক্লিক menu=মেনু login=লগইন|লগিন logout=লগআউট password=পাসওয়ার্ড|পাসওয়াড account=অ্যাকাউন্ট|একাউন্ট
profile=প্রোফাইল|প্রফাইল email=ইমেইল|ইমেল mail=মেইল message=মেসেজ|ম্যাসেজ chat=চ্যাট|চ্যাটিং inbox=ইনবক্স notification=নোটিফিকেশন|নোটিফিকেশান
download=ডাউনলোড upload=আপলোড update=আপডেট install=ইনস্টল|ইন্সটল uninstall=আনইনস্টল|আনইন্সটল delete=ডিলিট|ডিলেট save=সেভ copy=কপি paste=পেস্ট
edit=এডিট search=সার্চ share=শেয়ার folder=ফোল্ডার file=ফাইল format=ফরম্যাট|ফরমেট code=কোড coding=কোডিং developer=ডেভেলপার|ডেভলপার
development=ডেভেলপমেন্ট|ডেভলপমেন্ট develop=ডেভেলপ|ডেভলপ design=ডিজাইন designer=ডিজাইনার graphic=গ্রাফিক graphics=গ্রাফিক্স graphical=গ্রাফিক্যাল|গ্রাফিকাল
logo=লোগো color=কালার font=ফন্ট template=টেমপ্লেট|টেম্পলেট animation=অ্যানিমেশন|এনিমেশন server=সার্ভার database=ডাটাবেজ|ডাটাবেস|ডেটাবেজ|ডেটাবেস
hosting=হোস্টিং domain=ডোমেইন|ডোমেন API=এপিআই bug=বাগ error=এরর|ইরর test=টেস্ট testing=টেস্টিং version=ভার্সন|ভার্শন|ভার্সান feature=ফিচার
option=অপশন|অপশান setting=সেটিং settings=সেটিংস|সেটিংজ system=সিস্টেম program=প্রোগ্রাম programming=প্রোগ্রামিং technology=টেকনোলজি
technical=টেকনিক্যাল|টেকনিকাল repository=রিপোজিটরি|রিপোজিটোরি push=পুশ public=পাবলিক private=প্রাইভেট live=লাইভ online=অনলাইন offline=অফলাইন
local=লোকাল locally=লোকালি default=ডিফল্ট input=ইনপুট output=আউটপুট process=প্রসেস|প্রোসেস automatic=অটোমেটিক register=রেজিস্টার
registration=রেজিস্ট্রেশন|রেজিস্ট্রেশান subscribe=সাবস্ক্রাইব subscription=সাবস্ক্রিপশন follow=ফলো follower=ফলোয়ার like=লাইক comment=কমেন্ট comments=কমেন্টস
post=পোস্ট story=স্টোরি video=ভিডিও audio=অডিও photo=ফটো voice=ভয়েস text=টেক্সট image=ইমেজ album=অ্যালবাম|এলবাম
channel=চ্যানেল content=কন্টেন্ট|কনটেন্ট creator=ক্রিয়েটর viral=ভাইরাল trend=ট্রেন্ড boost=বুস্ট ads=অ্যাডস advertise=অ্যাডভারটাইজ
Facebook=ফেসবুক|ফেইসবুক Messenger=মেসেঞ্জার|ম্যাসেঞ্জার WhatsApp=হোয়াটসঅ্যাপ|হোয়াটসএপ|হোয়াটস্যাপ|ওয়াটসঅ্যাপ|হোয়াটসআপ YouTube=ইউটিউব Google=গুগল
Instagram=ইনস্টাগ্রাম|ইন্সটাগ্রাম Twitter=টুইটার TikTok=টিকটক LinkedIn=লিংকডইন|লিঙ্কডইন GitHub=গিটহাব Chrome=ক্রোম Windows=উইন্ডোজ Android=অ্যান্ড্রয়েড|এন্ড্রয়েড
Zoom=জুম Gmail=জিমেইল Excel=এক্সেল PDF=পিডিএফ Wikipedia=উইকিপিডিয়া Netflix=নেটফ্লিক্স ChatGPT=চ্যাটজিপিটি AI=এআই UI=ইউআই UX=ইউএক্স
order=অর্ডার delivery=ডেলিভারি|ডেলিভারী courier=কুরিয়ার parcel=পার্সেল product=প্রোডাক্ট|প্রডাক্ট price=প্রাইস discount=ডিসকাউন্ট offer=অফার
payment=পেমেন্ট cash=ক্যাশ card=কার্ড bank=ব্যাংক|ব্যাঙ্ক loan=লোন bill=বিল fee=ফি refund=রিফান্ড return=রিটার্ন stock=স্টক store=স্টোর
shop=শপ shopping=শপিং brand=ব্র্যান্ড|ব্রান্ড quality=কোয়ালিটি size=সাইজ sample=স্যাম্পল package=প্যাকেজ packet=প্যাকেট warranty=ওয়ারেন্টি
guarantee=গ্যারান্টি available=অ্যাভেইলেবল|এভেইলেবল|এভেলেবল confirm=কনফার্ম cancel=ক্যান্সেল|ক্যানসেল booking=বুকিং ticket=টিকিট|টিকেট address=অ্যাড্রেস|এড্রেস
number=নাম্বার list=লিস্ট category=ক্যাটাগরি|ক্যাটেগরি review=রিভিউ rating=রেটিং demo=ডেমো free=ফ্রি premium=প্রিমিয়াম
school=স্কুল college=কলেজ university=ইউনিভার্সিটি|ভার্সিটি class=ক্লাস exam=এক্সাম result=রেজাল্ট teacher=টিচার student=স্টুডেন্ট course=কোর্স
admission=অ্যাডমিশন|এডমিশন assignment=অ্যাসাইনমেন্ট|এসাইনমেন্ট|অ্যাসাইমেন্ট subject=সাবজেক্ট question=কোশ্চেন|কোয়েশ্চেন answer=অ্যানসার note=নোট
certificate=সার্টিফিকেট degree=ডিগ্রি|ডিগ্রী practice=প্র্যাকটিস|প্রাকটিস language=ল্যাঙ্গুয়েজ|ল্যাংগুয়েজ English=ইংলিশ grammar=গ্রামার
punctuation=পাংচুয়েশন library=লাইব্রেরি|লাইব্রেরী science=সায়েন্স|সাইন্স math=ম্যাথ semester=সেমিস্টার group=গ্রুপ
hospital=হসপিটাল doctor=ডক্টর medicine=মেডিসিন emergency=ইমার্জেন্সি|ইমারজেন্সি fever=ফিভার pressure=প্রেসার|প্রেশার operation=অপারেশন
train=ট্রেন flight=ফ্লাইট airport=এয়ারপোর্ট visa=ভিসা passport=পাসপোর্ট hotel=হোটেল tour=ট্যুর travel=ট্রাভেল|ট্র্যাভেল
driver=ড্রাইভার drive=ড্রাইভ traffic=ট্রাফিক jam=জ্যাম parking=পার্কিং taxi=ট্যাক্সি bike=বাইক road=রোড station=স্টেশন location=লোকেশন map=ম্যাপ
restaurant=রেস্টুরেন্ট|রেস্তোরেন্ট coffee=কফি lunch=লাঞ্চ dinner=ডিনার breakfast=ব্রেকফাস্ট pizza=পিজ্জা|পিৎজা burger=বার্গার party=পার্টি birthday=বার্থডে
friend=ফ্রেন্ড friends=ফ্রেন্ডস family=ফ্যামিলি brother=ব্রাদার sister=সিস্টার sir=স্যার madam=ম্যাডাম couple=কাপল baby=বেবি wife=ওয়াইফ husband=হাজব্যান্ড|হাসব্যান্ড
hello=হ্যালো please=প্লিজ|প্লীজ sorry=সরি|স্যরি thanks=থ্যাংকস|থ্যাঙ্কস|থ্যাংস welcome=ওয়েলকাম good=গুড morning=মর্নিং night=নাইট evening=ইভনিং
congratulations=কংগ্রাচুলেশন|কংগ্রাচুলেশনস|কনগ্রাচুলেশন best=বেস্ট nice=নাইস beautiful=বিউটিফুল awesome=অসাম perfect=পারফেক্ট great=গ্রেট super=সুপার
problem=প্রবলেম solution=সলিউশন|সলিউশান solve=সলভ issue=ইস্যু fix=ফিক্স help=হেল্প|হেলপ need=নিড idea=আইডিয়া information=ইনফরমেশন|ইনফরমেশান
important=ইম্পর্টেন্ট|ইম্পরট্যান্ট|ইম্পর্ট্যান্ট|ইমপোর্টেন্ট|ইমপর্ট্যান্ট urgent=আর্জেন্ট simple=সিম্পল easy=ইজি difficult=ডিফিকাল্ট special=স্পেশাল|স্পেশ্যাল
normal=নরমাল normally=নরমালি actually=অ্যাকচুয়ালি|একচুয়ালি basically=বেসিক্যালি|বেসিকালি basic=বেসিক really=রিয়েলি real=রিয়েল
exactly=এক্স্যাক্টলি|এক্সাক্টলি|এগজ্যাক্টলি maybe=মেবি properly=প্রপারলি proper=প্রপার direct=ডিরেক্ট|ডাইরেক্ট directly=ডিরেক্টলি|ডাইরেক্টলি totally=টোটালি total=টোটাল
complete=কমপ্লিট|কম্প্লিট incomplete=ইনকমপ্লিট start=স্টার্ট stop=স্টপ finish=ফিনিশ ready=রেডি busy=বিজি late=লেইট fast=ফাস্ট slow=স্লো
next=নেক্সট last=লাস্ট first=ফার্স্ট second=সেকেন্ড time=টাইম minute=মিনিট hour=আওয়ার date=ডেট weekend=উইকেন্ড week=উইক holiday=হলিডে today=টুডে tomorrow=টুমরো
Sunday=সানডে Monday=মানডে Tuesday=টিউসডে Wednesday=ওয়েডনেসডে Thursday=থার্সডে Friday=ফ্রাইডে Saturday=স্যাটারডে
January=জানুয়ারি|জানুয়ারী February=ফেব্রুয়ারি|ফেব্রুয়ারী April=এপ্রিল August=আগস্ট September=সেপ্টেম্বর October=অক্টোবর November=নভেম্বর December=ডিসেম্বর
send=সেন্ড receive=রিসিভ reply=রিপ্লাই check=চেক checking=চেকিং try=ট্রাই manage=ম্যানেজ arrange=অ্যারেঞ্জ|এরেঞ্জ change=চেঞ্জ|চেইঞ্জ select=সিলেক্ট
submit=সাবমিট apply=অ্যাপ্লাই|এপ্লাই approve=অ্যাপ্রুভ|এপ্রুভ approval=অ্যাপ্রুভাল|এপ্রুভাল attach=অ্যাটাচ|এটাচ attachment=অ্যাটাচমেন্ট|এটাচমেন্ট mention=মেনশন add=অ্যাড|এড
remove=রিমুভ replace=রিপ্লেস create=ক্রিয়েট connect=কানেক্ট connection=কানেকশন|কানেকশান disconnect=ডিসকানেক্ট block=ব্লক unblock=আনব্লক mute=মিউট
request=রিকোয়েস্ট|রিকুয়েস্ট permission=পারমিশন|পারমিশান access=অ্যাক্সেস|এক্সেস|একসেস security=সিকিউরিটি|সিকুরিটি safe=সেফ safety=সেফটি risk=রিস্ক backup=ব্যাকআপ|ব্যাকাপ
use=ইউজ user=ইউজার reason=রিজন explain=এক্সপ্লেইন|এক্সপ্লেন understand=আন্ডারস্ট্যান্ড suggest=সাজেস্ট suggestion=সাজেশন|সাজেশান compare=কম্পেয়ার improve=ইম্প্রুভ
match=ম্যাচ combination=কম্বিনেশন|কম্বিনেশান game=গেম|গেইম play=প্লে player=প্লেয়ার score=স্কোর movie=মুভি film=ফিল্ম music=মিউজিক cricket=ক্রিকেট football=ফুটবল
life=লাইফ style=স্টাইল smart=স্মার্ট fashion=ফ্যাশন dress=ড্রেস t-shirt=টিশার্ট shirt=শার্ট pant=প্যান্ট bag=ব্যাগ gift=গিফট|গিফ্ট
building=বিল্ডিং flat=ফ্ল্যাট|ফ্লাট room=রুম gate=গেট light=লাইট fan=ফ্যান AC=এসি fridge=ফ্রিজ lift=লিফট|লিফ্ট area=এরিয়া house=হাউস|হাউজ
police=পুলিশ government=গভর্নমেন্ট|গভমেন্ট lawyer=লইয়ার engineer=ইঞ্জিনিয়ার freelancer=ফ্রিল্যান্সার freelancing=ফ্রিল্যান্সিং remote=রিমোট
tension=টেনশন|টেনশান mood=মুড serious=সিরিয়াস seriously=সিরিয়াসলি happy=হ্যাপি sad=স্যাড angry=অ্যাংরি joke=জোক jokes=জোকস fun=ফান
percent=পার্সেন্ট|পারসেন্ট level=লেভেল point=পয়েন্ট part=পার্ট type=টাইপ typing=টাইপিং model=মডেল title=টাইটেল topic=টপিক mark=মার্ক marks=মার্কস
regular=রেগুলার regularly=রেগুলারলি irregular=ইরেগুলার usually=ইউজুয়ালি usual=ইউজুয়াল others=আদার্স shortcut=শর্টকাট publish=পাবলিশ publisher=পাবলিশার branding=ব্র্যান্ডিং|ব্রান্ডিং
Banglish=বাংলিশ repo=রিপো git=গিট under=আন্ডার on=অন off=অফ wait=ওয়েট|ওয়েইট waiting=ওয়েটিং late=লেট tick=টিক professionalism=প্রফেশনালিজম
latest=লেটেস্ট set=সেট interface=ইন্টারফেস editing=এডিটিং editor=এডিটর readme=রিডমি word=ওয়ার্ড sentence=সেন্টেন্স paragraph=প্যারাগ্রাফ letter=লেটার spelling=স্পেলিং
writing=রাইটিং reading=রিডিং speaking=স্পিকিং listening=লিসেনিং translate=ট্রান্সলেট translation=ট্রান্সলেশন keyword=কিওয়ার্ড|কীওয়ার্ড script=স্ক্রিপ্ট
plugin=প্লাগইন|প্লাগিন tool=টুল tools=টুলস dashboard=ড্যাশবোর্ড panel=প্যানেল admin=অ্যাডমিন|এডমিন control=কন্ট্রোল section=সেকশন header=হেডার footer=ফুটার banner=ব্যানার poster=পোস্টার icon=আইকন background=ব্যাকগ্রাউন্ড
layout=লেআউট theme=থিম dark=ডার্ক mode=মোড responsive=রেসপন্সিভ frontend=ফ্রন্টএন্ড backend=ব্যাকএন্ড framework=ফ্রেমওয়ার্ক function=ফাংশন variable=ভেরিয়েবল loop=লুপ object=অবজেক্ট component=কম্পোনেন্ট
deploy=ডিপ্লয় deployment=ডিপ্লয়মেন্ট commit=কমিট branch=ব্রাঞ্চ merge=মার্জ cloud=ক্লাউড hack=হ্যাক hacker=হ্যাকার hacking=হ্যাকিং virus=ভাইরাস spam=স্প্যাম
reset=রিসেট restart=রিস্টার্ট refresh=রিফ্রেশ reload=রিলোড load=লোড loading=লোডিং crash=ক্র্যাশ hang=হ্যাং sync=সিঙ্ক export=এক্সপোর্ট import=ইম্পোর্ট|ইমপোর্ট scan=স্ক্যান
scroll=স্ক্রল record=রেকর্ড recording=রেকর্ডিং recorder=রেকর্ডার stream=স্ট্রিম streaming=স্ট্রিমিং thumbnail=থাম্বনেইল|থাম্বনেল caption=ক্যাপশন hashtag=হ্যাশট্যাগ tag=ট্যাগ reel=রিল reels=রিলস shorts=শর্টস
view=ভিউ views=ভিউজ|ভিউস showroom=শোরুম viewer=ভিউয়ার subscriber=সাবস্ক্রাইবার audience=অডিয়েন্স reach=রিচ engagement=এনগেজমেন্ট|এঙ্গেজমেন্ট influencer=ইনফ্লুয়েন্সার vlog=ভ্লগ blog=ব্লগ blogger=ব্লগার article=আর্টিকেল news=নিউজ
media=মিডিয়া social=সোশ্যাল|সোশাল digital=ডিজিটাল campaign=ক্যাম্পেইন|ক্যাম্পেন promote=প্রমোট promotion=প্রমোশন lead=লিড organic=অর্গানিক SEO=এসইও status=স্ট্যাটাস
call=কঅল calling=কলিং missed=মিসড ring=রিং ringtone=রিংটোন SMS=এসএমএস SIM=সিম recharge=রিচার্জ balance=ব্যালেন্স|ব্যালান্স signal=সিগনাল|সিগন্যাল router=রাউটার bluetooth=ব্লুটুথ cable=ক্যাবল adapter=অ্যাডাপ্টার
smartphone=স্মার্টফোন iPhone=আইফোন iPad=আইপ্যাড MacBook=ম্যাকবুক Apple=অ্যাপল Samsung=স্যামসাং Xiaomi=শাওমি Microsoft=মাইক্রোসফট|মাইক্রোসফ্ট Amazon=অ্যামাজন|আমাজন Uber=উবার Fiverr=ফাইভার Upwork=আপওয়ার্ক
Telegram=টেলিগ্রাম Canva=ক্যানভা Photoshop=ফটোশপ Illustrator=ইলাস্ট্রেটর Python=পাইথন JavaScript=জাভাস্ক্রিপ্ট WordPress=ওয়ার্ডপ্রেস Linux=লিনাক্স Safari=সাফারি Firefox=ফায়ারফক্স Claude=ক্লড Gemini=জেমিনি
corporate=কর্পোরেট colleague=কলিগ employee=এমপ্লয়ি|এমপ্লয়ী staff=স্টাফ HR=এইচআর CV=সিভি resume=রেজুমে portfolio=পোর্টফোলিও career=ক্যারিয়ার skill=স্কিল skills=স্কিলস intern=ইন্টার্ন internship=ইন্টার্নশিপ
bonus=বোনাস increment=ইনক্রিমেন্ট overtime=ওভারটাইম shift=শিফট|শিফ্ট leave=লিভ resign=রিজাইন join=জয়েন joining=জয়েনিং hire=হায়ার appoint=অ্যাপয়েন্ট appointment=অ্যাপয়েন্টমেন্ট|এপয়েন্টমেন্ট duty=ডিউটি
agenda=এজেন্ডা paper=পেপার signature=সিগনেচার sign=সাইন stamp=স্ট্যাম্প form=ফর্ম|ফরম seal=সিল photocopy=ফটোকপি pen=পেন calendar=ক্যালেন্ডার reminder=রিমাইন্ডার alarm=অ্যালার্ম|এলার্ম
follow-up=ফলোআপ strategy=স্ট্র্যাটেজি|স্ট্রাটেজি progress=প্রগ্রেস performance=পারফরম্যান্স|পারফরমেন্স perform=পারফর্ম research=রিসার্চ analysis=অ্যানালাইসিস|এনালাইসিস analyze=অ্যানালাইজ survey=সার্ভে
investment=ইনভেস্টমেন্ট invest=ইনভেস্ট investor=ইনভেস্টর partner=পার্টনার partnership=পার্টনারশিপ deal=ডিল dealer=ডিলার supplier=সাপ্লায়ার supply=সাপ্লাই wholesale=হোলসেল retail=রিটেইল profit=প্রফিট loss=লস cost=কস্ট income=ইনকাম tax=ট্যাক্স VAT=ভ্যাট
sale=সেল selling=সেলিং seller=সেলার buyer=বায়ার e-commerce=ইকমার্স|ই-কমার্স cart=কার্ট checkout=চেকআউট coupon=কুপন voucher=ভাউচার cashback=ক্যাশব্যাক advance=অ্যাডভান্স|এডভান্স due=ডিউ installment=ইনস্টলমেন্ট EMI=ইএমআই
transaction=ট্রানজেকশন|ট্রানজ্যাকশন transfer=ট্রান্সফার deposit=ডিপোজিট withdraw=উইথড্র ATM=এটিএম credit=ক্রেডিট debit=ডেবিট PIN=পিন OTP=ওটিপি verify=ভেরিফাই verification=ভেরিফিকেশন verified=ভেরিফাইড ID=আইডি NID=এনআইডি
statement=স্টেটমেন্ট receipt=রিসিট|রিসিপ্ট amount=অ্যামাউন্ট|এমাউন্ট percentage=পার্সেন্টেজ|পারসেন্টেজ rate=রেট average=অ্যাভারেজ|এভারেজ maximum=ম্যাক্সিমাম minimum=মিনিমাম limit=লিমিট extra=এক্সট্রা
double=ডাবল single=সিঙ্গেল triple=ট্রিপল half=হাফ zero=জিরো one=ওয়ান three=থ্রি four=ফোর five=ফাইভ six=সিক্স seven=সেভেন eight=এইট nine=নাইন hundred=হান্ড্রেড thousand=থাউজেন্ড
dead=ডেড break=ব্রেক tiffin=টিফিন tuition=টিউশন coaching=কোচিং syllabus=সিলেবাস chapter=চ্যাপ্টার books=বুকস notebook=নোটবুক textbook=টেক্সটবুক quiz=কুইজ viva=ভাইভা lab=ল্যাব campus=ক্যাম্পাস
principal=প্রিন্সিপাল|প্রিন্সিপ্যাল professor=প্রফেসর lecture=লেকচার lecturer=লেকচারার guide=গাইড mentor=মেন্টর scholarship=স্কলারশিপ thesis=থিসিস GPA=জিপিএ pass=পাস routine=রুটিন homework=হোমওয়ার্ক tutor=টিউটর tutorial=টিউটোরিয়াল
session=সেশন batch=ব্যাচ seminar=সেমিনার workshop=ওয়ার্কশপ event=ইভেন্ট ceremony=সেরিমনি guest=গেস্ট host=হোস্ট invite=ইনভাইট invitation=ইনভাইটেশন reception=রিসেপশন photographer=ফটোগ্রাফার photography=ফটোগ্রাফি
physics=ফিজিক্স chemistry=কেমিস্ট্রি biology=বায়োলজি history=হিস্ট্রি economics=ইকোনমিক্স accounting=অ্যাকাউন্টিং|একাউন্টিং accountant=অ্যাকাউন্ট্যান্ট|একাউন্টেন্ট engineering=ইঞ্জিনিয়ারিং medical=মেডিকেল|মেডিক্যাল nurse=নার্স patient=পেশেন্ট
clinic=ক্লিনিক pharmacy=ফার্মেসি capsule=ক্যাপসুল injection=ইনজেকশন vaccine=ভ্যাকসিন x-ray=এক্সরে ICU=আইসিইউ blood=ব্লাড diabetes=ডায়াবেটিস cancer=ক্যান্সার allergy=অ্যালার্জি|এলার্জি infection=ইনফেকশন serial=সিরিয়াল
checkup=চেকআপ health=হেলথ fitness=ফিটনেস gym=জিম exercise=এক্সারসাইজ diet=ডায়েট sick=সিক stress=স্ট্রেস depression=ডিপ্রেশন relax=রিলাক্স|রিল্যাক্স rest=রেস্ট feel=ফিল feeling=ফিলিং feelings=ফিলিংস
CNG=সিএনজি motorcycle=মোটরসাইকেল cycle=সাইকেল truck=ট্রাক ambulance=অ্যাম্বুলেন্স|এম্বুলেন্স accident=অ্যাক্সিডেন্ট|এক্সিডেন্ট license=লাইসেন্স fuel=ফুয়েল petrol=পেট্রোল engine=ইঞ্জিন
trip=ট্রিপ journey=জার্নি luggage=লাগেজ boarding=বোর্ডিং check-in=চেকইন tourist=ট্যুরিস্ট resort=রিসোর্ট highway=হাইওয়ে flyover=ফ্লাইওভার metro=মেট্রো terminal=টার্মিনাল counter=কাউন্টার seat=সিট
food=ফুড chicken=চিকেন beef=বিফ fry=ফ্রাই rice=রাইস soup=স্যুপ sandwich=স্যান্ডউইচ pasta=পাস্তা noodles=নুডলস cake=কেক ice-cream=আইসক্রিম chocolate=চকলেট|চকোলেট biscuit=বিস্কুট juice=জুস drinks=ড্রিংকস water=ওয়াটার waiter=ওয়েটার
cafe=ক্যাফে buffet=বুফে spicy=স্পাইসি tasty=টেস্টি fresh=ফ্রেশ healthy=হেলদি kitchen=কিচেন oven=ওভেন table=টেবিল chair=চেয়ার sofa=সোফা door=ডোর window=উইন্ডো bathroom=বাথরুম toilet=টয়লেট bedroom=বেডরুম
apartment=অ্যাপার্টমেন্ট|এপার্টমেন্ট floor=ফ্লোর rent=রেন্ট owner=ওনার guard=গার্ড garage=গ্যারেজ balcony=ব্যালকনি generator=জেনারেটর switch=সুইচ plug=প্লাগ socket=সকেট TV=টিভি washing=ওয়াশিং
relationship=রিলেশনশিপ relation=রিলেশন breakup=ব্রেকআপ propose=প্রপোজ girlfriend=গার্লফ্রেন্ড boyfriend=বয়ফ্রেন্ড marriage=ম্যারেজ anniversary=অ্যানিভার্সারি|এনিভার্সারি uncle=আঙ্কেল|আংকেল aunty=আন্টি cousin=কাজিন bro=ব্রো girl=গার্ল
member=মেম্বার leader=লিডার captain=ক্যাপ্টেন coach=কোচ president=প্রেসিডেন্ট minister=মিনিস্টার secretary=সেক্রেটারি committee=কমিটি club=ক্লাব society=সোসাইটি community=কমিউনিটি politics=পলিটিক্স vote=ভোট election=ইলেকশন
hero=হিরো heroine=হিরোইন actor=অ্যাক্টর actress=অ্যাক্ট্রেস drama=ড্রামা series=সিরিজ episode=এপিসোড season=সিজন trailer=ট্রেইলার singer=সিঙ্গার concert=কনসার্ট dance=ড্যান্স guitar=গিটার
run=রান wicket=উইকেট over=ওভার penalty=পেনাল্টি win=উইন winner=উইনার champion=চ্যাম্পিয়ন final=ফাইনাল semifinal=সেমিফাইনাল tournament=টুর্নামেন্ট trophy=ট্রফি stadium=স্টেডিয়াম gaming=গেমিং
finally=ফাইনালি already=অলরেডি almost=অলমোস্ট also=অলসো always=অলওয়েজ never=নেভার sometimes=সামটাইমস suddenly=সাডেনলি recently=রিসেন্টলি currently=কারেন্টলি quickly=কুইকলি quick=কুইক especially=স্পেশালি|স্পেশ্যালি generally=জেনারেলি general=জেনারেল
obviously=অবভিয়াসলি honestly=অনেস্টলি definitely=ডেফিনেটলি|ডেফিনিটলি probably=প্রোবাবলি|প্রবাবলি possible=পসিবল impossible=ইম্পসিবল completely=কমপ্লিটলি easily=ইজিলি automatically=অটোমেটিক্যালি|অটোমেটিকালি manually=ম্যানুয়ালি manual=ম্যানুয়াল
personally=পার্সোনালি personal=পার্সোনাল|পারসোনাল officially=অফিশিয়ালি official=অফিশিয়াল|অফিসিয়াল mainly=মেইনলি main=মেইন literally=লিটারেলি|লিটারালি specially=স্পেশিয়ালি so=সো but=বাট because=বিকজ anyway=এনিওয়ে|অ্যানিওয়ে
yes=ইয়েস hi=হাই hey=হেই wow=ওয়াও fine=ফাইন right=রাইট left=লেফট correct=কারেক্ট sure=শিওর|শিউর clear=ক্লিয়ার hot=হট cold=কোল্ড
big=বিগ small=স্মল short=শর্ট long=লং new=নিউ old=ওল্ড modern=মডার্ন unique=ইউনিক popular=পপুলার famous=ফেমাস strong=স্ট্রং weakness=উইকনেস hard=হার্ড heavy=হেভি soft=সফট|সফ্ট smooth=স্মুথ
expensive=এক্সপেন্সিভ luxury=লাক্সারি standard=স্ট্যান্ডার্ড|স্টান্ডার্ড original=অরিজিনাল|অরিজিনিয়াল duplicate=ডুপ্লিকেট fake=ফেইক|ফেক genuine=জেনুইন damage=ড্যামেজ broken=ব্রোকেন used=ইউজড custom=কাস্টম
different=ডিফারেন্ট difference=ডিফারেন্স same=সেইম|সেম similar=সিমিলার common=কমন rare=রেয়ার enough=এনাফ better=বেটার worst=ওয়ার্স্ট bad=ব্যাড dangerous=ডেঞ্জারাস danger=ডেঞ্জার comfortable=কমফোর্টেবল|কমফর্টেবল
interested=ইন্টারেস্টেড interesting=ইন্টারেস্টিং interest=ইন্টারেস্ট boring=বোরিং bore=বোর excited=এক্সাইটেড exciting=এক্সাইটিং confused=কনফিউজড|কনফিউজ confusion=কনফিউশন confident=কনফিডেন্ট confidence=কনফিডেন্স shocked=শকড surprise=সারপ্রাইজ
nervous=নার্ভাস tired=টায়ার্ড frustrated=ফ্রাস্ট্রেটেড lucky=লাকি proud=প্রাউড honest=অনেস্ট polite=পোলাইট friendly=ফ্রেন্ডলি crazy=ক্রেজি stupid=স্টুপিড funny=ফানি cute=কিউট sweet=সুইট lovely=লাভলি
think=থিংক believe=বিলিভ remember=রিমেম্বার forget=ফরগেট decide=ডিসাইড agree=এগ্রি disagree=ডিসএগ্রি accept=অ্যাকসেপ্ট|এক্সেপ্ট|অ্যাক্সেপ্ট reject=রিজেক্ট ignore=ইগনোর|ইগনর avoid=অ্যাভয়েড|এভয়েড allow=অ্যালাউ|এলাউ
continue=কন্টিনিউ|কনটিনিউ close=ক্লোজ closed=ক্লোজড open=ওপেন opening=ওপেনিং closing=ক্লোজিং begin=বিগিন end=এন্ড pause=পজ skip=স্কিপ repeat=রিপিট move=মুভ turn=টার্ন keep=কিপ hold=হোল্ড touch=টাচ
collect=কালেক্ট collection=কালেকশন provide=প্রোভাইড|প্রভাইড maintain=মেইনটেইন|মেইনটেন maintenance=মেইনটেন্যান্স handle=হ্যান্ডেল|হ্যান্ডল organize=অর্গানাইজ organization=অর্গানাইজেশন prepare=প্রিপেয়ার preparation=প্রিপারেশন|প্রিপারেশান
build=বিল্ড builder=বিল্ডার launch=লঞ্চ release=রিলিজ|রিলিস announce=অ্যানাউন্স announcement=অ্যানাউন্সমেন্ট achieve=অ্যাচিভ|এচিভ achievement=অ্যাচিভমেন্ট|এচিভমেন্ট success=সাকসেস successful=সাকসেসফুল failure=ফেইলিওর|ফেইলর
increase=ইনক্রিজ decrease=ডিক্রিজ reduce=রিডিউস growth=গ্রোথ grow=গ্রো improve=ইমপ্রুভ improvement=ইম্প্রুভমেন্ট|ইমপ্রুভমেন্ট upgrade=আপগ্রেড convert=কনভার্ট generate=জেনারেট calculate=ক্যালকুলেট calculator=ক্যালকুলেটর measure=মেজার
depend=ডিপেন্ড effect=ইফেক্ট affect=অ্যাফেক্ট effective=ইফেক্টিভ active=অ্যাকটিভ|একটিভ|অ্যাক্টিভ inactive=ইনঅ্যাকটিভ activate=অ্যাকটিভেট|একটিভেট action=অ্যাকশন|একশন activity=অ্যাকটিভিটি|একটিভিটি reaction=রিঅ্যাকশন react=রিঅ্যাক্ট|রিয়েক্ট
condition=কন্ডিশন situation=সিচুয়েশন position=পজিশন positive=পজিটিভ|পজেটিভ negative=নেগেটিভ attitude=অ্যাটিটিউড personality=পার্সোনালিটি opinion=ওপিনিয়ন opportunity=অপরচুনিটি|অপর্চুনিটি advantage=অ্যাডভান্টেজ disadvantage=ডিসঅ্যাডভান্টেজ
expert=এক্সপার্ট knowledge=নলেজ talent=ট্যালেন্ট creative=ক্রিয়েটিভ creativity=ক্রিয়েটিভিটি motivation=মোটিভেশন inspiration=ইন্সপিরেশন inspire=ইন্সপায়ার focus=ফোকাস attention=অ্যাটেনশন|এটেনশন concentration=কনসেনট্রেশন
priority=প্রায়োরিটি requirement=রিকোয়ারমেন্ট requirements=রিকোয়ারমেন্টস details=ডিটেইলস|ডিটেলস detail=ডিটেইল|ডিটেল example=এক্সাম্পল|এক্সামপল reference=রেফারেন্স source=সোর্স theory=থিওরি practical=প্র্যাকটিক্যাল|প্রাকটিক্যাল logic=লজিক formula=ফর্মুলা method=মেথড
step=স্টেপ steps=স্টেপস stage=স্টেজ phase=ফেজ round=রাউন্ড line=লাইন column=কলাম box=বক্স circle=সার্কেল square=স্কয়ার|স্কোয়ার shape=শেপ side=সাইড front=ফ্রন্ট back=ব্যাক top=টপ bottom=বটম center=সেন্টার corner=কর্নার
item=আইটেম items=আইটেমস bundle=বান্ডেল packing=প্যাকিং pack=প্যাক label=লেবেল sticker=স্টিকার plastic=প্লাস্টিক metal=মেটাল glass=গ্লাস cotton=কটন leather=লেদার
black=ব্ল্যাক white=হোয়াইট red=রেড blue=ব্লু green=গ্রিন yellow=ইয়েলো orange=অরেঞ্জ pink=পিংক purple=পার্পল brown=ব্রাউন grey=গ্রে silver=সিলভার gold=গোল্ড golden=গোল্ডেন
jacket=জ্যাকেট jeans=জিন্স shoes=শুজ|সুজ sandal=স্যান্ডেল watch=ওয়াচ sunglass=সানগ্লাস perfume=পারফিউম makeup=মেকআপ lipstick=লিপস্টিক cream=ক্রিম shampoo=শ্যাম্পু soap=সোপ salon=সেলুন parlour=পার্লার hairstyle=হেয়ারস্টাইল
country=কান্ট্রি city=সিটি village=ভিলেজ foreign=ফরেন international=ইন্টারন্যাশনাল national=ন্যাশনাল global=গ্লোবাল world=ওয়ার্ল্ড weather=ওয়েদার temperature=টেম্পারেচার climate=ক্লাইমেট
government=গভর্মেন্ট legal=লিগ্যাল|লিগাল illegal=ইলিগ্যাল|ইলিগাল court=কোর্ট case=কেস complain=কমপ্লেইন|কমপ্লেন complaint=কমপ্লেইন্ট fraud=ফ্রড scam=স্ক্যাম policy=পলিসি rule=রুল rules=রুলস terms=টার্মস
privacy=প্রাইভেসি copyright=কপিরাইট trademark=ট্রেডমার্ক agreement=এগ্রিমেন্ট confirmation=কনফার্মেশন notice=নোটিশ warning=ওয়ার্নিং alert=অ্যালার্ট|এলার্ট power=পাওয়ার energy=এনার্জি electricity=ইলেকট্রিসিটি electric=ইলেকট্রিক
machine=মেশিন robot=রোবট automation=অটোমেশন auto=অটো automated=অটোমেটেড intelligence=ইন্টেলিজেন্স artificial=আর্টিফিশিয়াল electronics=ইলেকট্রনিক্স gadget=গ্যাজেট|গেজেট processor=প্রসেসর RAM=র‍্যাম|র্যাম SSD=এসএসডি USB=ইউএসবি pendrive=পেনড্রাইভ
unlimited=আনলিমিটেড limited=লিমিটেড trial=ট্রায়াল monthly=মান্থলি yearly=ইয়ারলি daily=ডেইলি weekly=উইকলি month=মান্থ year=ইয়ার period=পিরিয়ড moment=মোমেন্ট
chance=চান্স luck=লাক dream=ড্রিম purpose=পারপাস|পারপোজ matter=ম্যাটার fact=ফ্যাক্ট truth=ট্রুথ secret=সিক্রেট memories=মেমোরিজ respect=রেসপেক্ট|রেস্পেক্ট trust=ট্রাস্ট promise=প্রমিস
thank=থ্যাংক greeting=গ্রিটিংস wish=উইশ celebrate=সেলিব্রেট celebration=সেলিব্রেশন enjoy=এনজয় excuse=এক্সকিউজ respond=রেসপন্ড response=রেসপন্স
hopefully=হোপফুলি exact=এক্স্যাক্ট approximately=অ্যাপ্রোক্সিমেটলি overall=ওভারঅল individual=ইন্ডিভিজুয়াল equal=ইকুয়াল plus=প্লাস minus=মাইনাস comparison=কম্প্যারিজন
commission=কমিশন listing=লিস্টিং platform=প্ল্যাটফর্ম|প্লাটফর্ম filter=ফিল্টার central=সেন্ট্রাল token=টোকেন wallet=ওয়ালেট catalog=ক্যাটালগ exchange=এক্সচেঞ্জ badge=ব্যাজ pending=পেন্ডিং processing=প্রসেসিং packaging=প্যাকেজিং setup=সেটআপ marketplace=মার্কেটপ্লেস
tracking=ট্র্যাকিং|ট্রাকিং track=ট্র্যাক academic=একাডেমিক|অ্যাকাডেমিক academy=একাডেমি fiction=ফিকশন shared=শেয়ারড|শেয়ার্ড sharing=শেয়ারিং audit=অডিট suspend=সাসপেন্ড thriller=থ্রিলার suspense=সাসপেন্স out=আউট home=হোম pickup=পিকআপ preview=প্রিভিউ cover=কভার affiliate=অ্যাফিলিয়েট
gateway=গেটওয়ে workspace=ওয়ার্কস্পেস membership=মেম্বারশিপ COD=সিওডি BCS=বিসিএস forecast=ফোরকাস্ট reputation=রেপুটেশন cancellation=ক্যান্সেলেশন|ক্যানসেলেশন messaging=মেসেজিং banking=ব্যাংকিং operator=অপারেটর scratch=স্ক্র্যাচ moderator=মডারেটর chart=চার্ট countdown=কাউন্টডাউন
configure=কনফিগার configuration=কনফিগারেশন onboarding=অনবোর্ডিং command=কমান্ড fund=ফান্ড paid=পেইড count=কাউন্ট entry=এন্ট্রি sidebar=সাইডবার finance=ফাইন্যান্স timer=টাইমার self=সেলফ selfie=সেলফি resolution=রেজোলিউশন pirated=পাইরেটেড enter=এন্টার wishlist=উইশলিস্ট timeout=টাইমআউট starter=স্টার্টার
shipping=শিপিং shipment=শিপমেন্ট contact=কন্টাক্ট|কন্ট্যাক্ট rider=রাইডার IELTS=আইইএলটিএস|আইএলটিএস dropdown=ড্রপডাউন desk=ডেস্ক tab=ট্যাব trending=ট্রেন্ডিং hand=হ্যান্ড insight=ইনসাইট sponsor=স্পন্সর|স্পনসর thread=থ্রেড graph=গ্রাফ net=নেট commerce=কমার্স habit=হ্যাবিট holder=হোল্ডার
index=ইনডেক্স honours=অনার্স masters=মাস্টার্স master=মাস্টার down=ডাউন diploma=ডিপ্লোমা explore=এক্সপ্লোর comics=কমিকস cyber=সাইবার dry=ড্রাই star=স্টার lottery=লটারি robotics=রোবোটিক্স analytics=অ্যানালিটিক্স sheet=শিট concept=কনসেপ্ট structure=স্ট্রাকচার algorithm=অ্যালগরিদম|অ্যালগোরিদম board=বোর্ড
kilometer=কিলোমিটার meter=মিটার timeline=টাইমলাইন guideline=গাইডলাইন slider=স্লাইডার slide=স্লাইড grid=গ্রিড fixed=ফিক্সড defect=ডিফেক্ট watermark=ওয়াটারমার্ক height=হাইট dot=ডট pattern=প্যাটার্ন field=ফিল্ড dynamic=ডাইনামিক widget=উইজেট dollar=ডলার pound=পাউন্ড freelance=ফ্রিল্যান্স instant=ইনস্ট্যান্ট
monitoring=মনিটরিং meetup=মিটআপ meet=মিট agent=এজেন্ট trail=ট্রেইল parameter=প্যারামিটার buffer=বাফার optimize=অপ্টিমাইজ critical=ক্রিটিক্যাল|ক্রিটিকাল reader=রিডার postcode=পোস্টকোড production=প্রোডাকশন|প্রডাকশন rental=রেন্টাল romantic=রোমান্টিক dopamine=ডোপামিন detox=ডিটক্স deep=ডিপ scientist=সায়েন্টিস্ট
current=কারেন্ট unit=ইউনিট outsourcing=আউটসোর্সিং classic=ক্লাসিক|ক্ল্যাসিক strike=স্ট্রাইক forum=ফোরাম highlight=হাইলাইট split=স্প্লিট hidden=হিডেন protection=প্রটেকশন barcode=বারকোড dictionary=ডিকশনারি pencil=পেন্সিল|পেনসিল downgrade=ডাউনগ্রেড logical=লজিক্যাল|লজিকাল express=এক্সপ্রেস
billing=বিলিং publication=পাবলিকেশন mind=মাইন্ড multiple=মাল্টিপল dislike=ডিসলাইক debug=ডিবাগ megabyte=মেগাবাইট gigabyte=গিগাবাইট band=ব্যান্ড performing=পারফর্মিং inspection=ইন্সপেকশন module=মডিউল roadmap=রোডম্যাপ pricing=প্রাইসিং ban=ব্যান feed=ফিড edition=এডিশন scrolling=স্ক্রলিং second-hand=সেকেন্ডহ্যান্ড
recommend=রিকমেন্ড|রেকমেন্ড recommendation=রিকমেন্ডেশন|রেকমেন্ডেশন quantity=কোয়ান্টিটি demand=ডিমান্ড value=ভ্যালু valuable=ভ্যালুয়েবল natural=ন্যাচারাল nature=নেচার naturally=ন্যাচারালি graphically=গ্রাফিক্যালি visual=ভিজ্যুয়াল|ভিজুয়াল
sound=সাউন্ড noise=নয়েজ volume=ভলিউম headset=হেডসেট earphone=ইয়ারফোন speech=স্পিচ recognition=রিকগনিশন accent=অ্যাকসেন্ট typo=টাইপো capital=ক্যাপিটাল emoji=ইমোজি forward=ফরওয়ার্ড|ফরোয়ার্ড seen=সিন
topper=টপার backbench=ব্যাকবেঞ্চ crush=ক্রাশ hangout=হ্যাংআউট outing=আউটিং mobile-banking=মোবাইল-ব্যাংকিং umbrella=আমব্রেলা
load-shedding=লোডশেডিং gas=গ্যাস repair=রিপেয়ার mechanic=মেকানিক servicing=সার্ভিসিং spare=স্পেয়ার parts=পার্টস solar=সোলার pump=পাম্প motor=মোটর pipe=পাইপ cylinder=সিলিন্ডার
allowed=অ্যালাউড shortlist=শর্টলিস্ট selected=সিলেক্টেড approved=অ্যাপ্রুভড|এপ্রুভড rejected=রিজেক্টেড updated=আপডেটেড connected=কানেক্টেড related=রিলেটেড experienced=এক্সপেরিয়েন্সড educated=এডুকেটেড education=এডুকেশন handsome=হ্যান্ডসাম smartly=স্মার্টলি
responsibility=রেসপন্সিবিলিটি responsible=রেসপন্সিবল possibility=পসিবিলিটি ability=অ্যাবিলিটি facility=ফ্যাসিলিটি flexible=ফ্লেক্সিবল reasonable=রিজনেবল suitable=সুইটেবল reliable=রিলায়েবল portable=পোর্টেবল visible=ভিজিবল sensitive=সেন্সিটিভ sensible=সেন্সিবল aggressive=অ্যাগ্রেসিভ emotional=ইমোশনাল emotion=ইমোশন mental=মেন্টাল mentally=মেন্টালি physical=ফিজিক্যাল|ফিজিকাল physically=ফিজিক্যালি
`;
