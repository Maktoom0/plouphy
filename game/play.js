(()=>{'use strict';
// Expedition data are shared by world generation, combat and both editions of the guide.
const seasons=[
 ['orchard','Blush Orchard','بستان الزهر','#ffc5d6','#f4799d','#ab427a','#733f64','#bc7459','#7f454b','#83d7ee','petal'],
 ['amberwood','Amberwood','غابة الكهرمان','#ffe580','#ee9433','#bf4937','#6c3940','#985834','#6a3a31','#80cbdf','leaf'],
 ['fungal','Lanterncap Fen','مستنقع الفطر','#9fffee','#53ccc1','#25838d','#244258','#7a496b','#463858','#6c95c1','spore'],
 ['salt','Salt Steps','مدرجات الملح','#f2ffff','#a2eadf','#609fac','#374672','#bab5cb','#7f7f97','#5bcddd','shard'],
 ['bamboo','Jade Thicket','أحراش الخيزران','#dbfb76','#81c843','#318e5e','#185751','#997a4f','#5c5441','#6ec2b6','reed'],
 ['heather','Heather Moor','هضبة الخلنج','#e7bbff','#ac7edd','#75559f','#484470','#805976','#534555','#adadef','bloom'],
 ['coralwood','Coral Wilds','براري المرجان','#ffbb7e','#ff715b','#ce4163','#833f59','#bc7662','#79425d','#6fdacf','coral'],
 ['aurora','Aurora Pines','صنوبر الشفق','#bafff0','#6ac1ff','#647bca','#38497f','#85699f','#53446d','#545cad','frost']
];
// Each hall has an entrance theme, artifact, weapon cache, guardian animal and sentry.
const halls=[
 ['honey','Honeycomb Foundry','مسبك العسل','amberwood','honey','#fbb741','beecat','kilnwasp','spear','amberseed','Amber Seed','بذرة الكهرمان'],
 ['reedlibrary','Reed Library','مكتبة القصب','bamboo','scroll','#54e5bd','quillfinch','scribe','bow','inkleaf','Ink Leaf','ورقة الحبر'],
 ['windmill','Skywheel Granary','صومعة الرياح','heather','wheel','#acd2f3','sailhare','spinner','axe','gustpin','Wind Pin','دبوس الرياح'],
 ['reef','Sunken Opera','دار الأوبرا الغارقة','ocean','shell','#5ceaec','songseal','diver','dagger','conch','Singing Conch','صدفة الغناء'],
 ['arbor','Rootglass Conservatory','حديقة الجذور الزجاجية','forest','leaf','#92ee78','frondling','briarhound','wand','rootglass','Rootglass','زجاج الجذور'],
 ['clock','Copper Orrery','مرصد النحاس','desert','clock','#f99754','coppermouse','timekeeper','hammer','cog','Sun Gear','ترس الشمس'],
 ['cloudkeep','Raincatcher Keep','قلعة المطر','sky','cloud','#90c9ff','rainkid','stormrook','bow','rainpearl','Rain Pearl','لؤلؤة المطر'],
 ['mothhall','Mothlight Abbey','دير العث المضيء','fungal','wing','#a6fff2','puffmoth','lamplord','spear','waxstar','Wax Star','نجمة الشمع'],
 ['saltmine','Whiteglass Quarry','محجر الزجاج الأبيض','salt','crystal','#ccfaff','saltram','saltmaw','ironpick','saltmirror','Salt Mirror','مرآة الملح'],
 ['bloomcourt','Petalfall Court','بلاط الزهور','orchard','petal','#ff9ed1','plumdeer','budwitch','wand','petalkey','Petal Key','مفتاح الزهور'],
 ['rail','Emberline Station','محطة الجمر','volcano','rail','#ff855d','sparkmole','railguard','gun','coalring','Ember Ring','خاتم الجمر'],
 ['floodworks','Moonwater Locks','أهوسة ماء القمر','swamp','water','#56cbe7','lilyduck','floodknight','hammer','moontide','Tide Pearl','لؤلؤة المد'],
 ['cradle','Glacier Nursery','مهد النهر الجليدي','snow','ice','#aeedff','frostpup','frostaxe','bow','shardice','Rime Shard','شظية الصقيع'],
 ['caravan','Silk Caravanserai','خان الحرير','jungle','cloth','#ef8098','silklynx','threadbat','dagger','silkmoon','Silk Moon','قمر الحرير'],
 ['lanternhall','Candlewick Spire','برج الشموع','caves','flame','#fcdc86','wickrat','waxmage','wand','wickseal','Flame Seal','ختم اللهب'],
 ['coralport','Scarlet Drydock','حوض السفن القرمزي','coralwood','anchor','#ff837e','coralpig','corsair','gun','anchor','Ruby Anchor','مرساة الياقوت'],
 ['starlens','Night Lens Observatory','مرصد عدسة الليل','aurora','star','#ab99ff','cometfinch','voidpriest','hammer','nightlens','Night Lens','عدسة الليل'],
 ['maskfair','Masquerade Bazaar','سوق الأقنعة','magic','mask','#e67cfa','maskfox','jester','wand','grin','Golden Mask','القناع الذهبي'],
 ['bonehall','Fossil Colonnade','رواق الأحافير','underworld','bone','#e7d197','bonegecko','ivorywing','spear','fossil','Dragon Fossil','أحفورة تنين'],
 ['frostharp','Aurora Amphitheatre','مسرح الشفق','aurora','harp','#7bfdde','harpowl','chorister','gun','harp','Sky Harp','قيثارة السماء']
];
// The ceremonial key stays with the party. The portable trophy can be displayed, traded or recovered.
const trophies=Object.fromEntries(halls.map(h=>['crest_'+h[0],h]));
// Region, required explorer level and two indices into the shared collection.
const keeps=[
 ['throneroot','The Thorn Bastion','حصن الأشواك',3,4,[0,4],'#b5ef66','antler'],
 ['tidepalace','Palace of Soundings','قصر الأعماق',-6,7,[3,11],'#55ecff','leviathan'],
 ['sunforge','Cathedral of Cinders','كاتدرائية الرماد',9,10,[10,16],'#ff8f5d','eclipse'],
 ['umbrahouse','The Last Meridian','حصن خط الزوال',0,0,[],'#c197ff','vesper']
];
const talents=[
 ['Ember Rush','اندفاع الجمر','Dash through enemies and scorch them.','اندفع وأحرق الأعداء في مسارك.',10,'#ff9050'],
 ['Orchard Song','نشيد البستان','Heal yourself and nearby allies.','عالج نفسك وحلفاءك القريبين.',19,'#a5eb70'],
 ['Snow Globe','كرة الثلج','Freeze nearby enemies. Bosses resist part of the freeze.','جمّد الأعداء القريبين. يقاوم الزعماء بعض التجميد.',15,'#a6efff'],
 ['Sun Guard','درع الشمس','Reflect contact damage and absorb hits.','اعكس ضرر التلامس وامتص الضربات.',18,'#ffca50'],
 ['Bramble Ring','طوق العليق','Root enemies in a patch of thorns that deals damage over time.','ثبّت الأعداء في دائرة أشواك تضرهم مع الوقت.',16,'#86db68'],
 ['Gravity Well','بئر الجاذبية','Pull foes together, then burst in a shockwave.','اجذب الأعداء معاً ثم أصبهم بموجة صادمة.',14,'#db8afa'],
 ['Star Volley','وابل النجوم','Fire homing stars at enemies in range.','أطلق نجوماً تلاحق الأعداء في المدى.',12,'#80faf3']
];
const finishes=[
 ['rosewood','Rose planks','ألواح وردية','#d27782','#914762','#ffb6a0'],
 ['pinewood','Pine planks','ألواح الصنوبر','#ddaa69','#95613c','#ffda91'],
 ['teakwood','Teak planks','ألواح الساج','#935547','#543145','#cc8461'],
 ['jadeplank','Jade planks','ألواح اليشم','#4d9b85','#245363','#99d477'],
 ['coralbrick','Coral brick','طوب مرجاني','#ea624d','#883655','#ffb074'],
 ['seabrick','Marine brick','طوب بحري','#3685ac','#2a496e','#7fded7'],
 ['goldbrick','Honey brick','طوب عسلي','#f6b23b','#b95932','#ffe284'],
 ['nightbrick','Midnight brick','طوب منتصف الليل','#665498','#362b62','#b09ee8'],
 ['chalkbrick','Chalk brick','طوب طباشيري','#f8e6cf','#b59193','#fffdee'],
 ['mintbrick','Mint brick','طوب نعناعي','#66c7b0','#2d777c','#c4ffd3'],
 ['onyxbrick','Onyx brick','طوب العقيق','#463f63','#1c2038','#80789c'],
 ['lilacbrick','Lilac brick','طوب بنفسجي','#b587ce','#624285','#fed4ff']
];
const finishById=Object.fromEntries(finishes.map(q=>[q[0],q]));
const wingNames=[
 ['Honey badgercat','قط العسل','forage','cat'],['Quill finch','عصفور الريش','glider','bird'],
 ['Sail hare','أرنب الشراع','flee','rabbit'],['Song seal','فقمة الغناء','splash','seal'],
 ['Frond fawn','ظبي السرخس','grazer','deer'],['Copper mouse','فأر النحاس','burrower','mouse'],
 ['Rain kid','جدي المطر','skip','goat'],['Puff moth','عثة الزغب','flutterby','moth'],
 ['Salt ram','كبش الملح','ramble','ram'],['Plum deer','غزال البرقوق','spring','deer'],
 ['Spark mole','خلد الشرر','burrower','mole'],['Lily duck','بط الزنبق','splash','bird'],
 ['Snow pup','جرو الثلج','companion','dog'],['Silk lynx','وشق الحرير','stalker','cat'],
 ['Wick rat','جرذ الشمع','forage','mouse'],['Coral boar','خنزير المرجان','ramble','boar'],
 ['Comet finch','عصفور المذنّب','glider','bird'],['Mask fox','ثعلب القناع','companion','fox'],
 ['Bone gecko','وزغ العظام','skitterer','gecko'],['Harp owl','بومة القيثارة','flutterby','owl']
];
const watchNames=[
 ['Kiln wasp','دبور الفرن','divebomb','wasp'],['Ink scribe','ناسخ الحبر','scribeCast','mage'],
 ['Mill spinner','دوار الطاحونة','wheelSpin','wheel'],['Drowned diver','غواص غريق','undertow','helm'],
 ['Briar hound','كلب الأشواك','rush','hound'],['Timekeeper','حارس الوقت','timeSnare','clock'],
 ['Storm rook','غراب العاصفة','stormcall','hawk'],['Lamp keeper','حارس المصباح','sparkCast','lamp'],
 ['Salt maw','فك الملح','pounce','jaw'],['Bud witch','ساحرة الزهور','vineCast','flower'],
 ['Rail guard','حارس السكة','rush','helm'],['Flood knight','فارس الفيضان','undertow','helm'],
 ['Frost cleaver','محارب الجليد','timeSnare','axe'],['Thread bat','خفاش الحرير','divebomb','bat'],
 ['Wax mage','ساحر الشمع','sparkCast','mage'],['Crimson corsair','قرصان القرمز','pounce','pirate'],
 ['Void priest','كاهن الفراغ','stormcall','mask'],['Mirror jester','مهرج المرآة','blinkStep','jester'],
 ['Ivory wing','جناح العاج','divebomb','hawk'],['Frost chorister','منشد الصقيع','scribeCast','mage']
];
const denizens={};
function hallSpecies(foe){
 return halls.map((h,i)=>{
  const row=(foe?watchNames:wingNames)[i],id=h[foe?7:6];
  denizens[id]={i,form:row[3],action:row[2],foe};
  return [id,row[0],row[1],h[3]+' '+h[0],row[2],foe?155+27*i:410+49*i,foe?['#794260','#34486e','#485063','#583860','#356167'][i%5]:['#f8cf97','#8a685f','#e3ebfa','#6fc6bc','#fc9d75','#bf9bdf'][i%6],h[5]]
 })
}
const slotFor=z=>(Math.abs(z)-1)%10*2+(z<0?1:0);
function regionFor(i,w){
 const n=w?.geo?w.geo.order.indexOf(i):i;
 return w?.geo?.zones?.[n]??(n%2?-1:1)*(1+Math.floor(n/2))
}
function hallIndex(z,w){
 const g=w?.geo;if(!g?.zones)return g?.order[slotFor(z)]??slotFor(z);
 const slot=g.zones.indexOf(z);
 if(slot>=0)return g.order[slot];
 // Optional distant outposts beyond the main campaign.
 if(Math.abs(z)<19)return -1;
 const n=(Math.imul(z,1597334677)^w.s)>>>0;return n%3===1?(n>>>6)%20:-1
}
function hallDoor(z,w){
 const g=w?.geo;if(!g?.zones)return 64*z+(g?.offsets[slotFor(z)]??6);
 const i=g.zones.indexOf(z);
 return i>=0?64*z+g.offsets[i]:hallIndex(z,w)<0?NaN:64*z+((Math.imul(z,196613)^w.s)>>>0)%47-23
}
const extraSites=[
 ...halls.map((h,i)=>[h[0],h[1],h[2],h[0],'Track the arch in Expeditions. Find '+h[10]+' on the deepest floor.','تتبّع القوس من قائمة البعثات وابحث عن '+h[11]+' في الطابق الأخير.']),
 ...keeps.map((h,i)=>[h[0],h[1],h[2],h[0],i===3?'After all three guardians, enter through the portal at camp.':'Through the lower gate of '+halls[hallIndex(h[3])][1]+'. Level '+h[4]+'.',i===3?'بعد هزيمة الحراس الثلاثة ادخل من بوابة المخيم.':'من بوابة الطابق الأخير في '+halls[hallIndex(h[3])][2]+'. المستوى '+h[4]+'.'])
];


const skins=['Pip','Fern','Kiko','Sol','Moss','Nova','Wizard Cat'];
// A single registry drives spawning, the field journal and printable guide.
// [id, English, Arabic, habitat, movement, call pitch, body, accent]
const animals=[
 ...hallSpecies(false),
 ['bunny','Cottontail','أرنب','forest','hop',780,'#f8ead3','#f29ca0'],
 ['hen','Redcap hen','دجاجة','forest','peck',489,'#fff3ce','#fd5240'],
 ['cow','Dairy cow','بقرة','forest','graze',109,'#fff2d5','#654546'],
 ['sheep','Cloud sheep','خروف','forest','flock',264,'#f9f1de','#8b6462'],
 ['camel','Dune camel','جمل الصحراء','desert','stride',159,'#e49b4e','#fee29a'],
 ['fennec','Fennec','ثعلب الفنك','desert','scurry',615,'#ffa85c','#ffe4b4'],
 ['yak','Frost yak','ياك الجليد','snow','shamble',88,'#825049','#c1edff'],
 ['penguin','Rockhopper','بطريق','snow','waddle',552,'#364b6c','#fff9d7'],
 ['parrot','Ember macaw','ببغاء الجمر','jungle','flap',1210,'#fb5842','#47d6df'],
 ['tapir','Orchid tapir','تابير','jungle','sniff',273,'#684a64','#ffdbd0'],
 ['turtle','Reed turtle','سلحفاة البوص','swamp','trudge',363,'#519e51','#bcec73'],
 ['otter','River otter','قضاعة النهر','swamp','slide',695,'#a9613a','#ffd38e'],
 ['gull','Foam gull','نورس','ocean','glide',979,'#fff7e5','#88accf'],
 ['dolphin','Reef dolphin','دولفين','ocean','swim',1463,'#4aaedd','#c4f7f3'],
 ['moth','Lumen moth','عثة النور','magic','flutter',1642,'#c892ff','#fdf590'],
 ['ray','Cloud ray','شفنين السحاب','sky','soar',416,'#49c9d8','#fff8c0']
];
const foes=[
 ...hallSpecies(true),
 ['blob','Sap jelly','هلام الغابة','forest','bounce',217,'#72db5d','#d6ff85'],
 ['thorn','Thornroot','جذر الشوك','forest','stalk',166,'#2b8862','#ff6a6e'],
 ['scorpion','Brass scorpion','عقرب نحاسي','desert','skitter',744,'#d58a34','#ffd669'],
 ['cobra','Sun cobra','كوبرا الشمس','desert','coil',558,'#d5ad4c','#45d5bc'],
 ['wolf','Ice wolf','ذئب الجليد','snow','bound',233,'#8797bd','#c4fcff'],
 ['owl','Blizzard owl','بومة العاصفة','snow','swoop',385,'#ddeaff','#8d92d4'],
 ['bat','Blood bat','خفاش الدم','jungle caves','dive',1738,'#7e59aa','#ff6697'],
 ['mantis','Sickle mantis','فرس النبي','jungle','slice',833,'#76bc3a','#e1ff68'],
 ['frog','Bog toad','علجوم المستنقع','swamp','leap',132,'#7a9f45','#f6aa4a'],
 ['leech','Mire leech','علقة الوحل','swamp','inch',254,'#925291','#fe8168'],
 ['golem','Cinder golem','عملاق الجمر','volcano underworld','stomp',69,'#764456','#ff9039'],
 ['salamander','Magma newt','سمندل الصهارة','volcano','crawl',340,'#e5482f','#ffd457'],
 ['crab','Coral crab','سلطعون المرجان','ocean','sidestep',502,'#e74d39','#ffb64f'],
 ['shark','Rift shark','قرش الصدع','ocean','cruise',103,'#3f6eae','#c0f3ff'],
 ['wisp','Prism wisp','طيف البلور','magic','drift',950,'#61ecf3','#9944dc'],
 ['mimic','Lockjaw','صندوق مفترس','magic','snap',180,'#9c512d','#ffe061'],
 ['beetle','Ore beetle','خنفساء الحديد','caves','burrow',305,'#376e90','#77e1cc'],
 ['fuse','Popcap','فطر الفرقعة','caves volcano','puff',405,'#e95458','#ffda64'],
 ['spider','Quartz spider','عنكبوت الكوارتز','caves','weave',810,'#76498b','#ff9ad9'],
 ['harpy','Gale harpy','عقاب الريح','sky','kite',670,'#7164b3','#fc9dc5'],
 ['wyrm','Ash wyrm','تنين الرماد','underworld','wave',148,'#96345a','#ff6b36'],
 ['imp','Coal imp','عفريت الفحم','underworld','dart',444,'#ce4a43','#ffc344'],
 ['shade','Lantern shade','شبح الليل','night','haunt',310,'#784fc6','#52eed8'],
 ['bellknight','Bell Knight','فارس الجرس','bellcity','stride',55,'#36406a','#ffbc62'],
 ['cantor','Glass Cantor','منشد الزجاج','bellcity','resonate',998,'#228999','#b2fff5'],
 ['brute','Nightbreaker','محطم الليل','night','charge',80,'#a63652','#ffad53']
];
const peopleBook=[
 ['trader','Fern, merchant','فيرن التاجر','forest','trade',540,'#96c73e','#ffb248'],
 ['scout','Neri, explorer','نيري المستكشفة','camp','survey',716,'#51c5c4','#ff9950'],
 ['baker','Sia, baker','سيا الخبازة','forest','bake',628,'#dc6250','#ffdfb7'],
 ['joiner','Pip, carpenter','بيب النجار','forest','carve',372,'#d18743','#82dac4'],
 ['luma','Luma, guide','لوما المرشدة','forest','point',794,'#488da8','#ffcf5e'],
 ['miner','Orr, digger','أور الحفّار','mine','dig',282,'#ffb834','#b2e5ff'],
 ['snail','Nim, lantern snail','نيم حلزون الفوانيس','caves','glide',748,'#57bba8','#ffd45f'],
 ['masker','Veil, the mask collector','فيل جامع الأقنعة','caves','float',374,'#924a9c','#ffb186']
];
const guardians=[
 ['antler','Briar Crown','تاج الشوك','throneroot','briar',64,'#57c487','#dfec86'],
 ['leviathan','Tidefang','ناب المد','tidepalace','tide',92,'#295fc7','#69fde8'],
 ['eclipse','The Hollow Sun','الشمس الجوفاء','sunforge','solar',53,'#dd3751','#ffcf5b'],
 ['vesper','Vesper, Star Eater','فيسبر آكل النجوم','umbrahouse','orbit',68,'#9164d4','#79f3f9']
];
const sites=[
 ['village','Sunleaf village','قرية الشمس','forest','Look for three peaked cottages. Touch a front door to go inside and sleep in the bed at night.','ابحث عن ثلاثة بيوت بأسقف مدببة. المس الباب للدخول ونَم في السرير ليلاً.'],
 ['temple','Dune temple','معبد الكثبان','desert','Watch for a stepped roof in the dunes. The chest is on the right.','ابحث عن سقف مدرّج وسط الكثبان. الصندوق على اليمين.'],
 ['castle','Frost keep','قلعة الجليد','snow','Look for two towers in the snow. Explore between them.','ابحث عن برجين في الثلوج واستكشف المساحة بينهما.'],
 ['ruin','Vine ruins','أطلال الكروم','jungle','Look for vines draped over stone in jungle clearings.','ابحث عن أحجار تغطيها الكروم في فسحات الأدغال.'],
 ['stilt','Reed house','بيت القصب','swamp','Search the marsh for a house on wooden stilts.','ابحث في المستنقع عن منزل قائم على أعمدة خشبية.'],
 ['tower','Cinder forge','مسبك الجمر','volcano','Search volcanic ground for a forge with stone walls.','ابحث في الأراضي البركانية عن مسبك تحيط به جدران حجرية.'],
 ['wreck','Sunken hull','حطام السفينة','ocean','Dive to the wooden hull on the seabed, near Y −7. Watch your oxygen.','اغطس إلى الحطام الخشبي في قاع البحر قرب ص سالب ٧ وراقب الأكسجين.'],
 ['shrine','Prism shrine','مزار البلور','magic','Follow the violet groves in the magic biome.','اتبع الأشجار البنفسجية في المنطقة السحرية.'],
 ['vault','Rune vault','سرداب الأحجار','caves','Some cave routes end in a brick chamber with a chest. Follow a treasure map from Neri.','تنتهي بعض الكهوف بغرفة مبنية بالطوب فيها صندوق. اتبع خريطة كنز من نيري.'],
 ['mine','Lantern mine','منجم الفوانيس','caves','Look for wooden platforms with lanterns in the deeper cave chambers.','ابحث عن منصات خشبية مضاءة بالفوانيس في قاعات الكهوف العميقة.'],
 ['garden','Hanging garden','الحديقة المعلقة','sky','Look up for floating grass ledges around Y 15 to 26. Build a staircase to reach them.','ابحث عن جزر عشبية طافية على ارتفاع ١٥ إلى ٢٦ مربعاً وابنِ سلّماً للوصول إليها.'],
 ['gate','Eclipse gate','بوابة الكسوف','underworld','Find a stone bridge just over the lava sea near Y −65.','ابحث فوق بحر الحمم عن جسر حجري قرب ص سالب ٦٥.'],
 ['summit','Pennant Peak','قمة الراية','summit','Look for a flag on a mountain. Hold Jump while moving up the ledges.','ابحث عن راية على جبل. استمر بالضغط على القفز أثناء صعود الدرجات.'],
 ['rift','Cinder shaft','هوة الجمر','rift','Warning stakes mark a vertical drop into lava. Jump across or build a bridge.','تحدّد أوتاد التحذير حافة هوة تؤدي إلى الحمم. اقفز فوقها أو ابنِ جسراً.'],
 ['bellcity','Bellvault','مدينة الأجراس','bellcity','Follow the brass bell at the foot of a high peak. Climb down to Y −50 and defeat both sentries to unlock the chest.','اتبع الجرس النحاسي عند سفح قمة عالية. انزل إلى ص سالب ٥٠ واهزم الحارسين لفتح الصندوق.'],
 ...extraSites
];
const creatures=[...animals,...foes,...peopleBook,...guardians];
const species=Object.fromEntries(creatures.map(q=>[q[0],q]));
const skyMoves='flap glide flutter soar swoop dive drift kite wave dart haunt'.split(' ');
const habitat=(list,b)=>list.filter(q=>q[3].split(' ').includes(b)).map(q=>q[0]);
const gearLife={dawnblade:350,pick:32,stonepick:75,ironpick:165,chimeblade:210,sword:80,bow:54,spear:65,axe:95,gun:90,wand:110,dagger:46,hammer:130,bomb:1,shield:72,rod:55,shears:45,bucket:50,armor:90,plate:180};
const kindOf=id=>String(id||'').split('~')[0];
const isGear=id=>Object.hasOwn(gearLife,kindOf(id));
const miners=['pick','stonepick','ironpick','axe','hammer'];



// Shared deterministic terrain, physics, and survival rules. Coordinates are in tiles.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), F=Math.floor, key=(x,y)=>x+','+y;
function hash(s){let a=2166136261;for(const c of String(s))a=Math.imul(a^c.codePointAt(0),16777619);return a>>>0}
function rand(seed,x,y=0){
 let n=Math.imul(x,1597334677)^Math.imul(y,3812015801)^seed;
 n=Math.imul(n^(n>>>16),2246822507);n=Math.imul(n^(n>>>13),3266489909);return ((n^(n>>>16))>>>0)/4294967296
}
const biomes=['forest','desert','snow','jungle','swamp','volcano','ocean','magic',...seasons.map(a=>a[0]),'caves','sky','underworld'];
const regions=sites.map(q=>q[0]);
const weapons={dawnblade:[90,5],chimeblade:[62,3.5],sword:[17,2.65],bow:[18,10],spear:[25,4],axe:[32,2.9],gun:[36,13],wand:[41,9],dagger:[23,2],hammer:[50,3],bomb:[65,6]};
const buildable='dirt stone wood sand ice brick torch door glass bench bed chest chair furnace anvil altar trap lantern ladder seed heart quilt'.split(' ');
for(const f of finishes)buildable.push(f[0]);
buildable.push(...Object.keys(trophies));
const food={meat:21,steak:58,apple:29,fish:30,pie:70,milk:22,cheese:52};
const recipes=[
 ['wood',null,{log:1},4],['pick',null,{wood:3}],['stonepick',null,{stone:3,wood:2}],['ironpick','bench',{ingot:2,wood:2}],['sword','bench',{ingot:1,wood:2}],['shears','bench',{ingot:1}],['bucket','bench',{ingot:2}],['cheese','furnace',{milk:2}],['quilt','bench',{wool:2}],['torch',null,{wood:1},3],['ladder',null,{wood:2},5],['bench',null,{wood:4}],['door','bench',{wood:3}],['chair','bench',{wood:2}],['bed','bench',{wood:4,hide:1}],['chest','bench',{wood:4,stone:2}],['brick','bench',{stone:2},3],['furnace','bench',{stone:5}],['steak','furnace',{meat:1}],['pie','furnace',{apple:2}],['glass','furnace',{sand:1},3],['ingot','furnace',{ore:2}],['anvil','bench',{ingot:2,stone:2}],['altar','bench',{gem:2,stone:5}],['armor','bench',{hide:2,wood:3}],['plate','anvil',{ingot:4,hide:1}],['bow','bench',{wood:4,hide:1}],['spear','bench',{stone:3,wood:2}],['dagger','bench',{stone:3}],['axe','anvil',{ingot:2,wood:2}],['hammer','anvil',{ingot:4,wood:3}],['gun','anvil',{ingot:3,gem:1}],['bomb','bench',{stone:3,ore:1},2],['shield','bench',{wood:4,stone:2}],['wand','altar',{gem:3,wood:1}],['trap','anvil',{ingot:1,wood:1}],['lantern','bench',{torch:1,ingot:1}],['rod','bench',{wood:2,hide:1}]
];
for(const [i,f] of finishes.entries()){
 recipes.push([f[0],'bench',i<4?{wood:2,[['apple','seed','log','wool'][i]]:1}:{brick:2,[['apple','fish','coin','gem','milk','seed','ore','wool'][i-4]]:1},6])
}
const runes=['sun','leaf','drop'], bosses=['antler','leviathan','eclipse','vesper'];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const zone=x=>F((x+32)/64);
// New saves store a layout. Worlds without it keep their original geography.
function shuffle(seed,values,channel){
 for(let i=values.length-1;i>0;i--){
  const j=F(rand(seed,channel,i)*(i+1));
  [values[i],values[j]]=[values[j],values[i]]
 }
 return values
}
function geography(s){
 const order=[],offsets=[];
 for(const [lo,hi] of [[0,6],[6,12],[12,20]])order.push(...shuffle(s,Array.from({length:hi-lo},(_,i)=>lo+i),660+lo));
 for(let i=0;i<20;i++)offsets.push([-3,-1,1,2,5,6,7,8,9][F(rand(s,i,132)*9)]);
 const gardens=[0,2,3,7,8,9,10,11,12,13,14,15];
 return {order,offsets,home:gardens[F(rand(s,0,111)*gardens.length)]}
}
const biomeCache=new Map();
function seedBiome(w,z){
 const chunk=F((Math.abs(z)-1)/16),direction=z<0?-1:1,k=w.s+'@'+direction*(chunk+1);
 let order=biomeCache.get(k);
 if(!order){
  if(biomeCache.size>96)biomeCache.clear();
  order=shuffle(w.s,Array.from({length:16},(_,i)=>i),direction*(7600+chunk));
  biomeCache.set(k,order)
 }
 return order[(Math.abs(z)-1)%16]
}
function cavePlan(w,z){
 const R=n=>rand(w.s,z,810+n);
 const kind=(F(R(0)*8)+Math.abs(z))%8,lip=-21+F(R(1)*4),wide=Math.min(-15-lip,2+F(R(2)*3));
 const grade=[],ceil=[],start=lip+wide-1;
 const delta=[.77,1.2,1.03,.92,1.32,.89,1.12,1][kind];
 for(let u=lip;u<=-6;u++){
  const i=u-lip,f=clamp((u-start)/(-6-start),0,1);
  let step=3+Math.round(16*Math.pow(f,delta));
  if(f>0&&f<1)step+=F(R(10+i)*2)-1;
  if(i)step=clamp(step,Math.max(grade[i-1],19-2*(-6-u)),grade[i-1]+2);
  grade.push(step);
  const depth=5+F(R(30+i)*3)+(kind===2||kind===6?2:0);
  ceil.push(u<=start?-8:Math.min(grade[i-1]-2,Math.max(2,step-depth)))
 }
 return {lip,wide,kind,grade,ceil,frame:1+F(R(4)*3),side:kind%2?1:-1}
}
function cavern(w,plan,a,y){
 const c=plan.cave,i=a-c.lip;
 if(i<0||a> -6||y>19||y< -7)return;
 const g=c.grade[i],top=c.ceil[i],v=c.kind;
 if(i<c.wide&&y<0)return '';
 if(y===g)return a===-15||a===-14?'ore':v===3?'basalt':v===4?'ice':'stone';
 if(y<g&&y>=top){
  if((i===0||i<c.wide&&y===0)&&y>=0)return 'ladder';
  if(i===c.wide+2&&y===g-1)return v%2?'lantern':'torch';
  return ''
 }
 if(y===top-1&&top>0)return v===5?'wood':v===4?'ice':v===2?'brick':'stone';
 if(a<=-10&&a>=-16&&y>=g+4&&y<=g+7&&v%2===0){
  if(a===-16||a===-10||y===g+7)return 'stone';
  return a===-14&&y===g+6?'relic':''
 }
}

function bio(w,x){
 const z=zone(x);if(w.geo)return z?seedBiome(w,z):w.geo.home;if(!z)return 0;
 const order=[1,2,3,4,5,6,7,0],n=Math.abs(z)-1;
 if(!w.legacy||n>=8){
  const pos=w.legacy?n-8:n,chunk=F(pos/16),k=F(pos/2)%8;
  const fresh=(pos+(z<0?1:0))%2===0;
  const j=(k*(1+2*F(rand(w.s,chunk,16)*4))+F(rand(w.s,chunk,z>0?23:52)*8))%8;
  return fresh?8+j:order[j]
 }
 const group=F(n/8),off=F(rand(w.s,group,z>0?23:52)*8);
 return order[(n*(1+2*F(rand(w.s,group,16)*4))+off)%8]
}
// Mountain footprints deliberately cross region edges. Resolve every column from
// the same seeded plan on both the room server and the drawing client.
const landCache=new Map();
function terrain(w,z){
 if(w.land===6)return frontierPlan(w,z);
 const k=w.s+':'+!!w.legacy+':'+!!w.geo+':'+z;
 if(landCache.has(k))return landCache.get(k);
 const base=64*z,b=bio(w,base),roll=rand(w.s,z,322);
 const dry=q=>q>=8||[0,1,2,3,7].includes(q);
 const grows=n=>!n||n!==-1&&dry(bio(w,n*64))&&rand(w.s,n,322)<.83;
 const peak=grows(z)?(!z||b===2||roll<.44?14+F(rand(w.s,z,324)*5):7+F(rand(w.s,z,325)*4)):0;
 const rift=!z||!grows(z-1)&&b!==6&&rand(w.s,z,337)<.78;
 // Give each flank a seed-specific resting ledge. All rises fit a normal jump.
 const profile=new Int8Array(29);
 if(peak){
  for(const dir of [-1,1]){
   const ledge=3+F(rand(w.s,z,336+dir)*6);
   for(let step=1;step<=12;step++){
    const offset=14+dir*(13-step);
    profile[offset]=-Math.round(peak*(step-(step>=ledge?1:0))/11)
   }
  }
  profile[14]=-peak
 }
 const lots=w.geo?[-12+F(rand(w.s,z,314)*3),-2+F(rand(w.s,z,315)*4),9+F(rand(w.s,z,316)*3)]:homes;
 const strata=w.geo?[.18+rand(w.s,z,370)*.19,.32+rand(w.s,z,371)*.24,rand(w.s,z,372)*Math.PI*2,rand(w.s,z,373)*Math.PI*2]:null;
 const plan={base,peak,rift,strata,city:peak>=14,village:!z||b===0,profile,lots,cave:w.geo&&b!==6?cavePlan(w,z):null};
 if(landCache.size>360)landCache.clear();
 landCache.set(k,plan);
 return plan
}
const mountainsAt=(w,x)=>w.land===6?terrain(w,zone(x)).ridge:terrain(w,F((F(x)-14)/64));
function insideCity(w,x,y){
 const a=mountainsAt(w,x);
 return a.city&&x>=a.base+14&&x<a.base+43&&y>=39&&y<=50?a:null
}
const homes=[-11,-1,10];
function cityTile(a,x,y){
 // A walkable grate at the head of the ladder gives a safe crossing.
 const u=x-a.base;
 if(u===14&&y>=0&&y<50)return 'ladder';
 if(y<38&&y>=1&&u===15)return y%7===0?'ore':'brick';
 if(y<38||y>51||u>42)return;
 if(y===38||y>=50||u===42)return 'brick';
 if(y===49&&u===28)return 'relic';
 if(y===49&&(u===17||u===39)||y===43&&(u===20||u===36))return 'lantern';
 if((u===23||u===33)&&y>=44)return 'ladder';
 if(y===44&&(u<23||u>33))return 'brick';
 return ''
}
function settlementTile(a,u,y){
 if(y===-5&&a.lots.some(center=>Math.abs(center-u)<=3))return 'wood';
 if(y!==-1)return '';
 if(u===-9)return 'bench';
 if(u===-12)return 'bed';
 if(u===11)return 'furnace';
 if(u===-5)return a.base?'altar':'obelisk';
 if(u===3)return 'relic';
 if(a.lots.includes(u))return 'cottage';
 if(u===4||u===-15||a.cave&&u===[-8,-6,-14,7,12,13,9,-14][a.cave.kind])return 'tree';
 if(u===8)return 'lantern';
 return ''
}

function height(w,x){
 if(w.land===6){const z=zone(x);return terrain(w,z).height[F(x)-64*z+32]}
 x=F(x);const z=zone(x),a=x-z*64,b=bio(w,x);
 const ridge=mountainsAt(w,x),u=x-ridge.base,plan=terrain(w,z);
 if(ridge.peak&&u<=42)return ridge.profile[u-14];
 if(plan.rift&&Math.abs(a+27)<=4||plan.village&&Math.abs(a)<=15)return 0;
 if(plan.cave&&a>=plan.cave.lip-1&&a<plan.cave.lip+plan.cave.wide+1)return 0;
 if(b===11&&a>9&&a<23)return Math.min(4,F((a-9)/2),F((23-a)/2));
 if(b===14&&a>8&&a<18)return Math.min(3,a-8,18-a);
 if(b===6&&Math.abs(a)<25)return Math.min(7,25-Math.abs(a));
 if(b===4&&a>7&&a<18)return Math.min(3,a-7,18-a);
 if(Math.abs(a)<8)return 0;
 let h=0;for(let i=0;i<3;i++){const l=5<<i,j=F(x/l),f=x/l-j;h+=((1-f)*rand(w.s,j,41+i)+f*rand(w.s,j+1,41+i)-.5)*(2+i)}
 return Math.round(h*clamp((Math.abs(a)-(z?7:13))/6,0,1)*clamp((32-Math.abs(a))/6,0,1))
}
function place(w,x,y){
 if(y>=324)return 'village';
 if(y>=96)return deepMap(x,y,w)?.id||'caves';
 const b=bio(w,x),m=mountainsAt(w,x);
 if(insideCity(w,x,y))return 'bellcity';
 if(m.city&&Math.abs(x-m.base-28.5)<6&&y< -9&&y>=height(w,x)-5)return 'summit';
 if(terrain(w,zone(x)).rift&&Math.abs(x-zone(x)*64-(terrain(w,zone(x)).pit??-27)-.5)<1.5&&y>=0&&y<65)return 'rift';
 if(y<-9)return 'sky';if(y>57)return 'underworld';if(y>height(w,x)+5)return 'caves';return biomes[b]
}
function natural(w,x,y){
 if(y>=324)return homeTile(x,y);
 if(y>=96)return deepTile(x,y,w);
 if(y>=92)return 'bedrock';
 if(w.land===6)return frontierTile(w,x,y);
 const z=zone(x),a=x-z*64,b=bio(w,x),h=height(w,x),d=y-h;
 const plan=terrain(w,z),ridge=mountainsAt(w,x),u=x-ridge.base;
 if(z&&x===hallDoor(z,w)){
  if(d===-1)return 'waydoor';
  if(w.geo&&d< -1&&d>=-3)return b===6?'water':''
 }
 if(plan.rift&&Math.abs(a+27)<=2){
  if(y<0)return '';
  if(y<65)return Math.abs(a+27)===2?(y%9===4?'ore':'basalt'):'';
  if(y<=66)return 'lava'
 }
 if(plan.city&&a===13&&y>=1&&y<=51)return 'brick';
 if(ridge.city){
  const t=cityTile(ridge,x,y);if(t!==undefined)return t
 }
 if(plan.village&&Math.abs(a)<=15&&y<0&&y>=-8)return settlementTile(plan,a,y);
 if(ridge.peak&&u<=42){
  if(d>=0&&(d<5||y<=0)){
   if(h<=-10&&d<2)return 'ice';
   if(!d)return h< -6?'stone':'grass';
   return d>2&&rand(w.s,x,y)<.075?'ore':'stone'
  }
  if(d<0&&u>20)return d===-1&&a===-23&&b!==6?'relic':''
 }
 if(y===-1&&z!==0&&Math.abs(a)===4&&b!==6&&rand(w.s,z,58)<.5)return a<0?'bench':'furnace';
 if(y< -8){
  const i=a-14,top=-15-F(rand(w.s,z,87)*4);
  if(y===top-1&&i===0)return 'relic';if(y===top-1&&Math.abs(i)===4)return 'lantern';
  return Math.abs(i)<7 && y>=top && y<top+4-Math.abs(i)*.52 ? (y===top?'grass':'stone'):''
 }
 // The west-facing cut slopes down to the vault. A ladder shaft reaches the digger.
 if(plan.cave){
  const t=cavern(w,plan,a,y);if(t!==undefined)return t
 }else if(b!==6&&a>=-20&&a<=-6&&y>=-5&&y<=19){
  const h0=height(w,z*64-20),grade=Math.min(19,h0+1+Math.round((a+20)*(18-h0)/14));
  if(y<grade&&(a<=-18||y>=grade-5))return a===-16&&y===grade-1?'torch':'';
  if(y===grade)return a===-15||a===-14?'ore':'stone'
 }
 if(y>=17&&y<=19&&a>=-8&&a<=-5)return '';
 if(a===-4&&y>=20&&y<34)return 'ladder';
 if(y>=29&&y<=34&&a>=-15&&a<=-3){
  if(y===34&&a===-4)return 'ladder';
  if(y===34||y===29&&a!==-4)return 'wood';
  if(y===33)return a===-14?'lantern':a===-12?'furnace':a===-7?'bench':'';
  return ''
 }
 if(y>=35&&y<65&&a===-4)return 'ladder';
 if(y===34&&a===-4)return 'ladder';
 if(y===64&&a===0)return 'gate';
 if(y===64&&Math.abs(a)===4)return 'lantern';
 if(b===6&&Math.abs(a)<=5&&y>=3&&y<=6){
   if(y===6&&a===3)return 'relic';
   if(y>=5&&Math.abs(a)===5||y===4&&a===-2)return 'wood';
 }
 // Sealed spaces beneath each major structure and an underworld sea
 if(Math.abs(a)<=5&&y>=15&&y<=20){
  if(y===15 || y===20 || Math.abs(a)===5 && y<18)return 'brick';
  return y===19?(a===1?'relic':a===-3?'spike':a===4?'torch':''):''
 }
 if(y>57&&y<67)return y>=65?(Math.abs(a)<6?'stone':'lava'):'';
 if(d>=0){
  if(d>=5){
   const n=plan.strata;
   const v=n?Math.sin(x*n[0]+n[2])+Math.sin(y*n[1]-x*.12+n[3])+.57*Math.sin(y*.21+x*.42+n[2]):Math.sin(x*.27+w.s%43)+Math.sin(y*.48-x*.12)+.55*Math.sin(y*.21+x*.42);
   if(v>1.26 || d>=8&&Math.abs(a-(plan.cave?.lip??-19))<=1&&d<16)return y>40&&v<1.6?'lava':'';
   const r=rand(w.s,x,y); if(r<.039)return 'gem';if(r<.16)return 'ore'
  }
  if(b===1&&d<5||b===6&&d<3)return 'sand';
  if(b===2&&d<2&&z!==0)return 'ice';
  if(b===5&&d<2)return d===0&&a>=13&&a<=16?'lava':'basalt';
  if(!z&&d===4&&a>=4&&a<=9)return 'ore';
  if(d===0)return b===7?'violet':'grass';
  return d<4?'dirt':'stone'
 }
 if((b===6||b===4||b===11||b===14)&&y>=0)return 'water';
 if(y===-1&&a===3)return 'relic';
 if(z&&b!==6&&y>=-10&&y<=-7){
   if(b===2&&(Math.abs(a)===6||Math.abs(a)===5)||b===1&&Math.abs(a)<-y*-1+12&&y%2===0)return 'brick';
   if(b===7&&y===-8&&a===0)return 'gem';
   if(b===3&&y===-8&&Math.abs(a)<4)return 'wood'
 }
 if(y===-1&&a===-5)return z?'altar':'obelisk';
 if(z&&b!==6&&b<8&&!plan.village&&Math.abs(a)<=6){
  if(y===-6&&Math.abs(a)<=6||y===-5&&Math.abs(a)===6||y>=-5&&Math.abs(a)===6&&y< -2)return b===3?'wood':'brick';
  if(y===-1&&a===-2)return 'torch'
 }
 if(d===-1&&a===24)return 'spike';
 if(d===-1&&a===-23&&b!==6)return 'relic';
 if(d===-1&&Math.abs(a)>7&&Math.abs(a)!==24&&(x!==9)&&rand(w.s,F(x/4),-28)*3+0.5>=(x%4+4)%4&&((x%4+4)%4)===1&&b!==6)return 'tree';
 return ''
}
// Cache immutable cells only. A mined or placed block always wins, including an empty cell.
function tile(w,x,y){
 x=F(x);y=F(y);const override=(y>=252&&y<324?w.meridian.tiles:w.tiles)[key(x,y)];
 if(override!==undefined)return override;
 if(w.land===6&&y>=-55&&y<92){
  const z=zone(x),p=frontierPlan(w,z),column=p.layers[x-64*z+32]??=[];
  return column[y+55]??=frontierTile(w,x,y)
 }
 return natural(w,x,y)
}
const solid=t=>Object.hasOwn(finishById,t)||' cutstone grass dirt stone ore gem wood sand ice basalt violet brick bedrock glass door doorTop '.includes(' '+t+' ')&&!!t;
function collides(w,x,y){
 const l=F(x-.33),r=F(x+.33);
 for(let j=F(y-1.35);j<=F(y-.001);j++)if(solid(tile(w,l,j))||l!==r&&solid(tile(w,r,j)))return true;
 return false
}
function move(w,p,input,dt){
 if(!dt||p.sleep||p.dead>w.age)return;
 if(p.seat){
  if(!(input.jump||input.down||input.left||input.right))return;
  p.seat=null
 }
 if(input.down&&!input.left&&!input.right&&Math.abs(p.y)<.3&&tile(w,p.x,0)==='ladder'){
  const a=terrain(w,zone(p.x)),u=F(p.x)-a.base;
  const mouth=a.caves?.find(c=>u>=c.lip&&u<c.lip+c.wide);
  p.x=(mouth?a.base+mouth.lip:F(p.x))+.5
 }
 const deep=p.y>=96&&p.y<324;
 if(deep&&!input.left&&!input.right&&(input.jump||input.down)){
  const j=p.y+(input.down?.2:-.4),mid=F(p.x)+.5;
  for(const x of [mid,mid-1,mid+1]){
   if(Math.abs(p.x-x)<1.15&&tile(w,x,j)==='ladder'&&!collides(w,x,p.y)){p.x=x;break}
  }
 }
 const wet=tile(w,p.x,p.y-.45)==='water',ladder=(deep||w.land===6)&&input.down&&tile(w,p.x,p.y+.1)==='ladder'||tile(w,p.x,p.y-.4)==='ladder'||tile(w,p.x,p.y-1.2)==='ladder';
 const lip=deep?Math.round(p.y):0;
 const bridge=!input.down&&p.y>=lip-.36&&p.y<=lip+.35&&tile(w,p.x,lip)==='ladder'&&tile(w,p.x,lip-1)!=='ladder';
 const ground=bridge&&p.y>=lip-.07||collides(w,p.x,p.y+.07);
 let dir=(+!!input.right)-(+!!input.left);if(dir)p.face=dir;
 const dodge=p.roll>w.age;
 p.vx=p.dashing>w.age?12*p.face:dodge?11*p.face:dir*(Number.isFinite(input.axis)&&input.axis>0?input.axis:1)*(wet?3.8:p.riding?(p.mount?.food<=0?3.9:p.mount?.food<15?6.2:10.4):6.12+p.speed*.45)*(p.block?.5:1)+(p.knock||0);
 if(p.sluggish>w.age)p.vx*=.45;
 p.knock=(p.knock||0)*Math.exp(-10*dt);
 if(ground)p.coyote=.11;else p.coyote=Math.max(0,(p.coyote||0)-dt);
 // Holding Up and Left follows the stepped roof back out of the cave.
 const rise=input.jump&&ground&&dir&&(w.land===6&&p.y<96||dir<0&&w.geo&&p.y>0&&p.y<=20&&p.x-64*zone(p.x)<-4&&p.x-64*zone(p.x)>-22&&terrain(w,zone(p.x)).cave);
 if(input.jump&&(wet||ladder))p.vy=-6;
 else if(input.jump&&p.coyote&&(!input.held||rise||ground&&dir&&mountainsAt(w,p.x).peak&&p.x-mountainsAt(w,p.x).base<43&&p.y<=0)){p.vy=p.riding?-13:-11.8;p.coyote=0;input.held=true}
 if(!input.jump)input.held=false;
 p.vy=ladder&&!input.jump?(input.down?4:0):Math.min(wet?2.3:17,p.vy+dt*(wet?10:23));
 if(p.y<-52)p.vy=3;
 if(input.jump&&p.y>0&&p.y<=.45&&tile(w,p.x,0)==='ladder'&&tile(w,p.x,-1)!=='ladder'){
  p.y=0;p.vy=-5.7
 }
 let dx=p.vx*dt,dy=p.vy*dt;
 if(!collides(w,p.x+dx,p.y))p.x+=dx;
 else if(ground&&Math.abs(dx)>0&&!collides(w,p.x+dx,p.y-1.01)&&!collides(w,p.x,p.y-1.01)){p.y=F(p.y+.08)-1;p.x+=dx}
 else p.vx=0;
 if(bridge&&dy>=0&&p.y+dy>=lip){p.y=lip;p.vy=0}
 else if(!collides(w,p.x,p.y+dy))p.y+=dy;
 else{if(dy>0)p.y=F(p.y+.999);else p.y=F(p.y-1.35)+1.35;p.vy=0}
 p.grounded=ground
}
function makePlayer(name,skin,id='self'){
 return {id,name,skin,started:0,x:.5,y:0,vx:0,vy:0,face:1,hp:100,food:100,air:100,lvl:1,xp:0,points:0,power:0,speed:0,life:0,armor:'',weapon:'',held:'',bag:{},bar:Array(7).fill(''),slot:0,counter:0,lifeLeft:{},marks:[],mining:null,born:0,dead:0,seq:0,show:true,notes:[],seen:[],quests:0}
}
function world(seed,difficulty=1,pvp=false,loss=1,land=6){
 const w={edition:2,land,hollows:land===6,geo:land===6?frontier(hash(seed)):geography(hash(seed)),flow:{},fluidQueue:{},cacheLife:{},blasts:[],s:hash(seed),seed,difficulty,pvp,loss,age:0,time:150,tiles:{},storage:{},planted:{},wards:[],people:{},mobs:[],drops:[],chat:[],serial:0,boss:0,ritual:[],events:[],next:540,weather:'clear',weatherEnd:85};
 return newCampaign(w)
}
const active=w=>Object.values(w.people).filter(p=>!p.away);
const isNight=w=>w.time%1200>690||w.time%1200<25;
const maxhp=p=>100+10*p.life;
function say(p,msg,item='',n=0){p.notes.push([++p.nid|| (p.nid=1),msg,item,n]);if(p.notes.length>5)p.notes.shift()}

function xp(p,n){
 p.xp+=n;while(p.xp>=p.lvl*35){p.xp-=p.lvl*35;p.lvl++;p.points++;say(p,'level','',p.lvl)}
}
function spawn(w,kind,x,y=height(w,x)){
 const b=bosses.indexOf(kind),animal=animals.some(q=>q[0]===kind),npc=peopleBook.some(q=>q[0]===kind),tough=kind==='brute'||kind==='golem';
 const hp=b>=0?(220+b*150)*[.7,1,1.6][w.difficulty]:npc?100:animal?14:Math.ceil((tough?72:32)*(1+Math.abs(x)/520+Math.max(0,y)/60)*[.8,1,1.4][w.difficulty]);
 const m={id:++w.serial,kind,x:x+.5,y,originY:y,vy:0,face:-1,hp,max:hp,boss:b>=0,animal,npc,evil:!animal&&!npc,night:['shade','brute'].includes(kind),tough,cd:0};
 if(kind==='camel')m.food=100;
 w.mobs.push(m);return m
}
function nearby(w,p,t,range=3){
 for(let i=0;i<=range;i++)for(let x=F(p.x)-i;x<=F(p.x)+i;x++)for(let y=F(p.y)-1-i;y<=F(p.y)-1+i;y++)if(tile(w,x,y)===t)return {x,y};
}
function drop(w,p,item,n=1,owner='',life,fill){
 w.drops.push({id:++w.serial,x:p.x,y:p.y,item,n,owner,life,fill,since:w.age});if(w.drops.length>150)w.drops.shift()
}
function hurt(w,p,n,from,environment=false){
 if(p.dead>w.age||!environment&&(p.immune>w.age||p.roll>w.age))return;
 if(!environment&&p.field?.type===3&&p.field.until>w.age){
  if(from?.evil)powerHit(w,p,from,9+p.field.n*6);
  p.flash=w.age+.13;p.immune=w.age+.6;return
 }
 const shield=firstItem(p,'shield');
 n=Math.ceil(n*(kindOf(p.armor)==='plate'?.48:p.armor?.72:1)*(p.block&&shield?.28:1));
 if(p.armor)wear(p,p.armor);if(p.block&&shield)wear(p,shield);
 p.seat=null;p.regenAt=w.age+2;p.hp-=n;p.flash=w.age+.23;p.sleep=false;p.immune=w.age+.7;
 if(from)p.knock=from.x>p.x?-8:8;
 if(p.hp>0)return;
 p.hp=0;p.restBed=null;p.fallTop=null;p.field=null;dismount(w,p);p.mining=null;p.dead=w.age+2.5;p.block=false;say(p,'faint');
 for(const [item,count] of Object.entries(p.bag)){
  if(!count||!w.loss||p.realm==='meridian')continue;
  const n=w.loss===2?count:F(count/3);if(n){drop(w,p,item,n,'',p.lifeLeft[item],p.bucket?.[item]);gain(p,item,-n)}
 }
 if(!p.bag[p.armor])p.armor='';if(!p.bag[p.weapon])p.weapon='';
}
function kill(w,m,p){
 if(m.gone)return;m.gone=true;
 if(m.post)(w.quest.beaten[m.post]=w.age+150);
 if(m.city!=null){
  w.cityWins??={};w.cityWins[m.city]=(w.cityWins[m.city]||0)|(1<<sentries.indexOf(m.kind));
  w.hazards=(w.hazards||[]).filter(a=>a.kind!==m.kind||a.city!==m.city);
  if(p){gain(p,'gem',2);xp(p,48)}
 }
 if(!p)return;
 const loot=m.animal?'meat':m.boss?'heart':m.tough?'ingot':'coin';
 gain(p,loot);say(p,'loot',loot,1);
 if(m.animal)gain(p,'hide');
 if(m.evil&&!m.boss){const enemies=(p.tasks??={}).enemies??=[];if(!enemies.includes(m.kind))enemies.push(m.kind)}
 if(m.boss)bossWin(w,m,p);
 else xp(p,m.evil?15:5)
}
const protects=(w,x,y)=>w.wards.some(q=>Math.hypot(q.x-x,q.y-y)<10);
function pattern(w){return keyItems(Math.min(3,w.boss))}
function destroy(w,x,y){
 const block=tile(w,x,y);
 if(block==='bed')for(const a of Object.values(w.people)){
  for(const k of ['homeBed','restBed'])if(a[k]?.x===x&&a[k].y===y){a[k]=null;if(k==='restBed')a.sleep=false}
 }
 if(['door','open','openTop','doorTop'].includes(block)){
  const y0=doorBase(w,x,y);
  if(['doorTop','openTop'].includes(tile(w,x,y0-1)))put(w,x,y0-1,'');
  put(w,x,y0,'');return
 }
 if(block==='spent'||block==='chest'){
  delete w.storage[key(x,y)];delete w.cacheLife[key(x,y)];
  if(y>=96){retile(x,y);(y>=252&&y<324?w.meridian.tiles:w.tiles)[key(x,y)]='';return}
 }
 put(w,x,y,'');delete w.planted[key(x,y)]
}
function mine(w,p,x,y){
 const t=tile(w,x,y),k=key(x,y);if(!t||['water','lava','bedrock','obelisk','relic','heart'].includes(t))return say(p,'sealed');
 if(t==='chest'&&Object.values(w.storage[k]||{}).some(v=>v>0))return say(p,'fullchest');
 const item=({grass:'dirt',violet:'dirt',tree:'log',basalt:'stone',doorTop:'door',openTop:'door',open:'door',spike:'stone',spent:'chest'})[t]||t;
 const count=t==='tree'?3:1;destroy(w,x,y);gain(p,item,count);say(p,'loot',item,count);xp(p,1);
 if(t==='tree'){gain(p,'apple');gain(p,'seed')}
}
function act(w,p,a){
 if(!a||p.dead>w.age)return;
 const {op,item:t}=a,x=F(a.x),y=F(a.y),k=key(x,y),now=w.age;
 const inReach=Number.isFinite(x+y)&&Math.hypot(x+.5-p.x,y+.5-(p.y-.65))<5.5;
 const count=typeof t==='string'&&Object.hasOwn(p.bag,t)?p.bag[t]:0;
 if(p.seat&&['attack','special','roll','cast','emote','ride','sleep','mine','travel'].includes(op))p.seat=null;
 if(op==='talent'&&p.points>0&&rankOf(p)<5){
  p.ranks??={};p.ranks[p.skin]=rankOf(p);p.points--;return say(p,'rankUp','',rankOf(p))
 }
 if(op==='cast')return cast(w,p);
 if(op==='travel')return travel(w,p,a.z);
 if(op==='pinRoute'&&Number.isInteger(a.index)&&halls[a.index]){
  const x=hallDoor(regionFor(a.index,w),w);
  p.marker={x,y:height(w,x),id:halls[a.index][0]};return
 }
 if(op==='claim')return rewardTrial(p,t);
 if(op==='emote'&&Number.isInteger(a.n)&&a.n>=0&&a.n<9){p.emote=a.n;p.emoteEnd=now+2.8;return}
 if(op==='assign'&&Number.isInteger(a.slot)&&a.slot>=0&&a.slot<=6&&(!t||count>0))return equip(p,t,a.slot);
 if(op==='ride'){if(p.riding)dismount(w,p);else animalAction(w,p,w.mobs.find(m=>m.kind==='camel'&&distance(m,p)<3.8));return}
 if(op==='pet'){animalAction(w,p,w.mobs.find(m=>m.id===a.id));return}
 if(op==='readMap'&&count&&['treasuremap','ruinmap'].includes(t)){p.marker=mapTarget(w,p,t);return}
 if(op==='stopDig'){p.mining=null;return}
 if(op==='visibility'){p.show=!p.show;return}
 if(op==='feed'&&p.riding&&p.mount){
  if(p.mount.food>=100)return say(p,'fullFood');
  const id=['apple','fruit','seed'].find(id=>p.bag[id]);
  if(!id)return say(p,'needTool','apple');
  gain(p,id,-1);p.mount.food=Math.min(100,p.mount.food+(id==='seed'?15:40));return say(p,'ate',id)
 }
 if(op==='sleep'){
  if(p.sleep){p.sleep=false;p.restBed=null;return}
  const bed=inReach&&tile(w,x,y)==='bed'?{x,y}:nearby(w,p,'bed');
  if(!bed)return say(p,'needbed');
  if(!isNight(w))return say(p,'day');
  p.restBed=bed;p.sleep=true;p.sleptAt=now;p.mining=null;return
 }
 if(op==='skill'&&p.points>0&&['speed','power','life'].includes(t)&&p[t]<5){p[t]++;p.points--;return}
 if(op==='equip'&&count>0)return equip(p,t);
 if(op==='eat'&&count>0&&Object.hasOwn(food,t)){if(p.food>=100)return say(p,'fullFood');gain(p,t,-1);p.food=Math.min(100,p.food+food[t]);p.hunger=0;say(p,'ate',t);return}
 if(op==='drop'&&count>0){
  drop(w,{x:p.x+p.face*1.45,y:p.y},t,1,p.id,p.lifeLeft[t],p.bucket?.[t]);gain(p,t,-1);
  if(p.bucket)delete p.bucket[t];return
 }
 if(op==='craft'){
  const r=recipes.find(r=>r[0]===t);if(!r)return;
  if(r[1]&&!nearby(w,p,r[1]))return say(p,'need',r[1]);
  if(!Object.entries(r[2]).every(([q,n])=>p.bag[q]>=n))return say(p,'short');
  for(const [q,n] of Object.entries(r[2]))gain(p,q,-n);
  const result=gain(p,t,r[3]||1);xp(p,3);say(p,'made',t,r[3]||1);if(isGear(t))equip(p,result);return
 }
 const trader=w.mobs.find(m=>m.npc&&distance(m,p)<4&&(!a.vendor||m.kind===a.vendor));
 if(op==='trade'&&trader?.kind!=='trader')return profession(w,p,t,trader);
 if(op==='trade'&&trader){
  if(t==='quest'){
   if(!p.quests&&p.bag.wood>=5){gain(p,'wood',-5);gain(p,'coin',6);gain(p,'hide',2);xp(p,20);say(p,'reward');p.quests++}
   else if(p.quests===1&&p.bag.gem>=3){gain(p,'gem',-3);gain(p,'wand');xp(p,50);say(p,'reward');p.quests++}
   else say(p,'short')
  }else if(['apple','meat','gem','hide','rod','ingot','seed'].includes(t)){
   const cost=t==='gem'||t==='rod'?3:1;
   if(p.bag.coin>=cost){gain(p,'coin',-cost);gain(p,t);say(p,'loot',t,1)}else say(p,'short')
  }return
 }
 if(op==='ritual')return offer(w,p,t);
 if(op==='roll'&&!(p.coolRoll>now)){p.roll=now+.3;p.coolRoll=now+2;return}
 if(op==='attack'||op==='special'){
  if(p.cool>now||op==='special'&&p.special>now)return;
  const hand=p.bag[p.held]?p.held:'',weapon=weapons[kindOf(hand)]?kindOf(hand):'';
  const [power,reach]=weapons[weapon]||[miners.includes(kindOf(hand))?8:5,2],special=op==='special';
  p.mining=null;
  p.cool=now+(weapon==='dagger'?.2:.38);p.swing=now+.23;p.strike=kindOf(hand);
  if(special)p.special=now+5;
  const crit=rand(w.s,++w.serial,54)<.13;const damage=F((power+p.power*5)*(crit?1.8:1)*(special?2:1));
  const valid=m=>sameMap(m,p)&&clearSight(w,p,m)&&distance(p,m)<reach+(special?1:0)&&(special||(m.x-p.x)*p.face>-.55);
  const targets=w.mobs.filter(m=>!m.npc&&!m.gone&&valid(m)).sort((a,b)=>distance(a,p)-distance(b,p));
  const hit=targets.slice(0,special||weapon==='bomb'?8:1);
  for(const m of hit){m.hp-=damage;m.flash=now+.18;m.vy=-3;if(!collides(w,m.x+p.face*.5,m.y))m.x+=p.face*.5;if(m.hp<=0)kill(w,m,p)}
  if(w.pvp)for(const other of active(w))if(p!==other&&valid(other))hurt(w,other,Math.ceil(damage*.32),p);
  if(weapon||miners.includes(kindOf(hand)))wear(p,hand)
  if(crit&&hit.length)say(p,'critical');return
 }
 if(!inReach||!sameMap(p,{x,y}))return say(p,'reach');
 const block=tile(w,x,y);
 if(op==='use'&&tones.includes(block))return sing(w,p,x,y,block);
 if(op==='use'&&block==='homeExit'&&p.y>=324)return transit(w,p,houseNumber(x),0);
 if(op==='use'&&block==='cottage'&&y===-1&&cottageDoor(w,x))return transit(w,p,x*32,336);
 if(block==='cottage'||block==='homeExit')return say(p,'sealed');
 if(op==='mine'&&y>=324&&block==='bed')return startMining(w,p,x,y,block);
 if(chestTypes.includes(block)&&['use','takeAll','packChest','store'].includes(op))return chestAction(w,p,a,x,y,block);
 if(op==='use'&&(deepFeatures.includes(block)||['obelisk','gate'].includes(block)))return openDoor(w,p,x,y,block);
 if(y>=96&&['bucket','build','mine'].includes(op))return say(p,'sealed');
 if(op==='bucket'&&kindOf(p.held)==='bucket')return handleBucket(w,p,x,y,block);
 if(op==='mine')return startMining(w,p,x,y,block);
 if(op==='build'&&count>0&&buildable.includes(t)){
  if(block&&block!=='water')return say(p,'occupied');
  if(solid(t)&&[...active(w),...w.mobs].some(q=>!q.gone&&x+.99>q.x-.33&&x<q.x+.33&&y+.99>q.y-1.35&&y<q.y))return say(p,'occupied');
  if(![[0,1],[1,0],[-1,0],[0,-1]].some(([i,j])=>tile(w,x+i,y+j)))return say(p,'attach');
  if(t==='door'){
   if(tile(w,x,y-1)||!solid(tile(w,x,y+1))||active(w).some(q=>Math.abs(q.x-x-.5)<.83&&q.y>y-1&&q.y-1.35<y+1))return say(p,'doorSpace');
   put(w,x,y-1,'doorTop');(p.tasks??={}).builder=1
  }
  if(t==='seed'||t==='heart'){
   if(!['grass','dirt','violet'].includes(tile(w,x,y+1)))return say(p,'soil');
   w.planted[k]=now;if(t==='heart')w.wards.push({x,y})
  }
  put(w,x,y,t);gain(p,t,-1);
  if(Object.hasOwn(finishById,t)){
   const palette=(p.tasks??={}).palette??=[];if(!palette.includes(t))palette.push(t)
  }
  return
 }
 if(op==='use'){
  if(['door','doorTop','open','openTop'].includes(block))return swingDoor(w,x,y);
  if(block==='seed'){
   const remain=F((protects(w,x,y)?22:65)-(now-w.planted[k]));if(remain>0)return say(p,'growing','',remain);
   destroy(w,x,y);gain(p,'apple',3);gain(p,'seed',2);xp(p,6);return say(p,'harvest')
  }
  if(block==='water'&&kindOf(p.held)==='rod'&&!(p.fish>now)){p.fish=now+4;p.tasks??={};p.tasks.angler=(p.tasks.angler||0)+1;wear(p,p.held);gain(p,'fish');xp(p,3);return say(p,'loot','fish',1)}
  if(block==='chair'){
   if(p.seat){p.seat=null;return}
   if(p.riding||p.sleep||!solid(tile(w,x,y+1))||collides(w,x+.5,y+1)||!clearSight(w,p,{x:x+.5,y:y+1})||active(w).some(q=>q.seat?.x===x&&q.seat.y===y))return say(p,'occupied');
   p.seat={x,y,at:now};p.born++;p.x=x+.5;p.y=y+1;p.vx=p.vy=p.knock=0;p.face=1;
   p.mining=null;p.emoteEnd=0;p.fallTop=null;p.grounded=true;return
  }
  if(block==='heart'){p.hp=maxhp(p);return say(p,'healed')}
  const critter=w.mobs.find(m=>m.animal&&!m.gone&&Math.abs(m.x-x-.5)<1.25&&Math.abs(m.y-y-.5)<1.6);
  if(critter)return animalAction(w,p,critter);
  say(p,'nothing')
 }
}

const eventTypes=['invasion','blood','meteor','dark','bounty'];
function step(w,dt){
 if(dt<=0)return;
 const players=active(w);if(!players.length)return;
 const before=w.age;w.age+=dt;w.time+=dt;const now=w.age;
 if(players.every(p=>p.sleep)&&isNight(w)){
  w.dream??=now;
  if(now-w.dream>=3.2){w.time=F((w.time+510)/1200)*1200+40;for(const p of players){recordBed(w,p);p.sleep=false;p.hp=maxhp(p)}w.dream=null}
 }else w.dream=null;
 if(F(before*5)!==F(now*5))flowTick(w);
 if(w.blasts.length)w.blasts=w.blasts.filter(b=>now-b.at<1.25);
 if(w.weather==='storm'&&(!w.strikeAt||now-w.strikeAt>7))w.strikeAt=now;
 if(now>=w.weatherEnd){w.weather=['rain','storm','fog','clear','clear'][F(rand(w.s,F(now),62)*5)];w.weatherEnd=now+50+rand(w.s,F(now))*85}
 if(now>=w.next){
  w.effect=eventTypes[(F((w.next-540)/900)+w.s)%5];w.end=now+90;w.next+=900;
  for(const p of players){
   say(p,'event',w.effect);if(w.effect==='bounty')drop(w,p,'gem',3);
   if(p.y<96&&(w.effect==='invasion'||w.effect==='blood'))populate(w,p)
  }
 }
 if(now>w.end)w.effect='';
 const night=isNight(w)||w.effect==='blood'||w.effect==='dark';
 w.hazards??=[];
 for(const a of w.hazards){
  if(now<a.at||now>=a.at+.55)continue;
  for(const p of players){
   if(p.dead>now||p.roll>now||a.hit.includes(p.id))continue;
   const dx=Math.abs(p.x-a.x),dy=Math.abs(p.y-a.y);
   if(!sameMap(p,a))continue;
   if(a.city!=null&&insideCity(w,p.x,p.y)?.base!==a.city)continue;
   if((a.kind==='pulse'&&dx<4.3&&dy<1.35)||(a.kind==='lance'&&dx<1.25&&dy<9)||(a.kind==='rayfall'&&dx<1.1&&dy<5)||(['sprout','snare'].includes(a.kind)&&dx<1.9&&dy<1.3)||(a.kind==='bellknight'&&dx<3.5&&dy<1.1)||(a.kind==='cantor'&&dx<1.15&&dy<5)||(a.kind==='antler'&&dx<2.6&&dy<1.1)||(a.kind==='leviathan'&&dx<1.3&&dy<6)||(a.kind==='eclipse'&&dx>1.8&&dx<6.4&&dy<3)){
    a.hit.push(p.id);if(a.kind==='snare')p.sluggish=now+2;
    hurt(w,p,(a.royal===3?[20,31,43]:a.city!=null?[17,27,39]:['rayfall','sprout','snare'].includes(a.kind)?[6,11,17]:[10,17,25])[w.difficulty],a)
   }
  }
 }
 w.hazards=w.hazards.filter(a=>a.at+.55>now);
 for(const p of players){
  if(p.dead>now)continue;
  if(p.started==null)p.started=now;
  if(p.dead)retryAt(w,p);
  if(p.seat&&(tile(w,p.seat.x,p.seat.y)!=='chair'||!solid(tile(w,p.seat.x,p.seat.y+1))||collides(w,p.x,p.y)))p.seat=null;
  checkFall(w,p);if(p.dead>now)continue;
  survey(w,p);powerTick(w,p,dt);
  if(collides(w,p.x,p.y)){for(let i=1;i<=95;i++)if(!collides(w,p.x,p.y-i)){p.y-=i;break}}
  if(!night)p.sleep=false;
  tickMining(w,p);
  manageMount(w,p,dt);
  if(p.y<96&&F(before/2)!==F(now/2))liquidsNear(w,p);
  if(p.marker&&distance(p,p.marker)<3){p.marks??=[];const spot=key(p.marker.x,p.marker.y);if(!p.marks.includes(spot)){p.marks.push(spot);gain(p,'coin',2);xp(p,15);say(p,'reward')}p.marker=null}
  const b=place(w,p.x,p.y-.5);if(!p.seen.includes(b)){p.seen.push(b);if(p.seen.length>1){xp(p,9);say(p,'discovered',b)}}
  const head=tile(w,p.x,p.y-1.15),feet=tile(w,p.x,p.y-.2);
  p.air=clamp(p.air+(head==='water'?-6:26)*dt,0,100);
  p.hunger=(p.hunger||0)+dt*(Math.abs(p.vx)>0?.24:.13);
  if(p.hunger>=5){p.food=Math.max(0,p.food-5);p.hunger-=5}
  if(p.food===100&&!(p.regenAt>now))p.hp=Math.min(maxhp(p),p.hp+dt*3);
  if(!p.air||!p.food)hurt(w,p,3);
  if(feet==='spike')hurt(w,p,9);
  if(feet==='lava'||head==='lava')p.scorch=now+2;
  if(feet==='water'||head==='water')p.scorch=0;
  if(p.scorch>now&&!(p.burnTick>now)){impact(w,p,feet==='lava'||head==='lava'?18:5);p.burnTick=now+.55}
  if(p.dead>now)continue;
  if(p.y<96&&w.effect==='meteor'&&F(now/4)!==F(before/4)&&b!=='caves'&&b!=='underworld'&&!protects(w,p.x,p.y)){
   let roof=false;for(let j=2;j<12;j++)if(solid(tile(w,p.x,p.y-j)))roof=true;
   if(!roof)hurt(w,p,7)
  }
  for(const d of w.drops){
   if(!d.gone&&distance(p,d)<1.25&&(d.owner!==p.id||now-d.since>2)){const id=gain(p,d.item,d.n,d.life);if(d.fill){p.bucket??={};p.bucket[id]=d.fill}d.gone=true;say(p,'loot',kindOf(d.item),d.n)}
  }
  const inVault=insideCity(w,p.x,p.y);
  if(inVault&&p.inVault!==inVault.base)awaken(w,inVault);
  p.inVault=inVault?.base;
  if(F(before/3)!==F(now/3))populate(w,p);
 }
 w.drops=w.drops.filter(d=>!d.gone&&now-d.since<420);
 for(const m of w.mobs)tickCreature(w,m,players,dt,night);
 w.mobs=w.mobs.filter(m=>!m.gone&&(m.boss||m.owner||players.some(p=>sameMap(p,m)&&distance(m,p)<60)))
}
function advance(w,dt){while(dt>0){const delta=Math.min(dt,1/24);step(w,delta);dt-=delta}}


// Individual equipment persists through use, storage, death, transfers and old saves.
function firstItem(p,type){return Object.keys(p.bag).find(id=>p.bag[id]&&kindOf(id)===type)||''}
function gain(p,item,n=1,durability){
 if(!item||!n)return '';
 const type=kindOf(item);
 if(n<0){
  const id=p.bag[item]?item:firstItem(p,type);
  if(!id)return '';
  if((p.bag[id]+=n)<=0){
   delete p.bag[id];delete p.lifeLeft[id];
   p.bar=p.bar.map(t=>t===id?'':t);
   if(p.held===id){p.held='';p.mining=null}
   if(p.armor===id)p.armor='';
   if(p.weapon===id)p.weapon='';
  }
  return id
 }
 let id=item;
 if(isGear(item)){
  for(let j=0;j<n;j++){
   id=item.includes('~')&&!p.bag[item]?item:type+'~'+p.id+'_'+(++p.counter);
   p.bag[id]=1;p.lifeLeft[id]=durability??gearLife[type];addBar(p,id)
  }
 }else{p.bag[id]=(p.bag[id]||0)+n;addBar(p,id)}
 return id
}
function addBar(p,id){
 if(!buildable.includes(id)&&!food[id]&&!isGear(id))return;
 const i=p.bar.findIndex((t,n)=>!t&&n!==p.slot);if(i>=0&&!p.bar.includes(id)&&!['armor','plate'].includes(kindOf(id)))p.bar[i]=id
}
function wear(p,id,n=1){
 if(!id||!p.bag[id]||!isGear(id))return;
 p.lifeLeft[id]-=n;
 if(p.lifeLeft[id]<=0){gain(p,id,-1);say(p,'broke',kindOf(id))}
}
function migrate(w){
 if(w.edition===4)return w;
 w.legacy=true;
 const victories=Math.min(3,w.boss||0);
 w.boss=victories;delete w.wonAt;w.mobs=w.mobs.filter(m=>!m.boss);
 for(const q of w.ritual||[]){const a=Object.values(w.people)[0];if(a)gain(a,q)}
 w.ritual=[];w.hazards=[];
 const old=w.edition;
 newCampaign(w);
 w.quest.seals=keyItems(3).slice(0,victories);
 if(old===2)return w;
 w.edition=4;w.flow={};w.fluidQueue={};w.cacheLife={};w.blasts=[];
 for(const p of Object.values(w.people)){
  const old=p.bag,hand=p.held,armor=p.armor;
  Object.assign(p,{bag:{},bar:Array(7).fill(''),held:'',weapon:'',armor:'',counter:0,lifeLeft:{},slot:0,mining:null});
  for(const [k,v] of Object.entries(old))if(v>0)gain(p,k,v);
  if(firstItem(p,armor))equip(p,firstItem(p,armor));
  if(firstItem(p,hand))equip(p,firstItem(p,hand))
 }
 for(const [k,t] of Object.entries(w.tiles))if(t==='door'||t==='open'){
  const [x,y]=k.split(',').map(Number);
  if(!tile(w,x,y-1))w.tiles[key(x,y-1)]=t+'Top'
 }
 return w
}
function equip(p,id,i){
 if(id&&!p.bag[id])return;
 const t=kindOf(id);
 if(['armor','plate'].includes(t)&&i===undefined){p.armor=p.armor===id?'':id;return}
 if(!Number.isInteger(i)||i<0||i>6)i=p.bar.includes(id)?p.bar.indexOf(id):p.slot;
 const previous=p.bar.indexOf(id);
 if(id&&previous>=0&&previous!==i)p.bar[previous]=p.bar[i];
 p.bar[i]=id;p.slot=i;p.held=id;p.mining=null;
 p.weapon=weapons[t]?id:'';
}
function digTime(t,hand){
 const tool=kindOf(hand),level=['','pick','stonepick','ironpick'].indexOf(tool);
 if(!t||tones.includes(t)||deepFeatures.includes(t)||['cutstone','water','lava','bedrock','obelisk','relic','heart','gate'].includes(t))return Infinity;
 if(['ore','basalt','brick'].includes(t)&&level<2&&tool!=='hammer')return -2;
 if(t==='gem'&&level<3&&tool!=='hammer')return -3;
 if(['stone','spike'].includes(t)&&level<1&&tool!=='hammer')return -1;
 const base=({tree:1.55,wood:.92,dirt:.42,grass:.46,violet:.48,sand:.32,ore:2.2,gem:2.7,brick:2.1,basalt:2.4,stone:1.45,ice:.74,torch:.16,ladder:.3})[t]||.62;
 return base/(tool==='axe'&&['tree','wood'].includes(t)?5:tool==='hammer'?3:[1,1.25,2,3.8][level]||1)
}
function startMining(w,p,x,y,t){
 const delay=digTime(t,p.held);
 if(!Number.isFinite(delay))return say(p,'sealed');
 if(delay<0)return say(p,'needTool',['','pick','stonepick','ironpick'][-delay]);
 if(p.mining?.x===x&&p.mining?.y===y)return;
 p.mining={x,y,hand:p.held,block:t,start:w.age,duration:delay};
 p.face=x+.5>=p.x?1:-1
}
function tickMining(w,p){
 const a=p.mining;if(!a)return;
 if(p.dead>w.age||p.sleep||a.hand!==p.held||Math.hypot(a.x+.5-p.x,a.y+1-p.y)>5.7||tile(w,a.x,a.y)!==a.block){p.mining=null;return}
 if(w.age-a.start>=a.duration){
  p.mining=null;mine(w,p,a.x,a.y);
  if(tile(w,a.x,a.y)!==a.block&&miners.includes(kindOf(a.hand)))wear(p,a.hand)
 }
}
function doorBase(w,x,y){return ['doorTop','openTop'].includes(tile(w,x,y))?y+1:y}
function swingDoor(w,x,y){
 y=doorBase(w,x,y);const close=tile(w,x,y)==='open';
 if(close&&[...active(w),...w.mobs].some(p=>!p.gone&&Math.abs(p.x-x-.5)<.83&&p.y>y-1&&p.y-1.35<y+1))return;
 const t=close?'door':'open';
 retile(x,y);retile(x,y-1);w.tiles[key(x,y)]=t;if(['openTop','doorTop'].includes(tile(w,x,y-1))||!tile(w,x,y-1))w.tiles[key(x,y-1)]=t+'Top'
}
function dismount(w,p){
 if(!p.riding)return;
 const m=spawn(w,'camel',F(p.x),p.y);
 m.x=p.x;Object.assign(m,p.mount||{});p.riding=false;p.mount=null
}
// Source cells feed falling columns. Side flow weakens with distance. Unsupported streams drain.
const liquid=t=>t==='water'||t==='lava';
const sides=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];
function activate(w,x,y){
 for(const [dx,dy] of sides)if(y+dy<92&&y+dy>=-54)w.fluidQueue[key(x+dx,y+dy)]=1
}
// In the bundled client this hook drops only changed patch images. The server stores no graphics.
function retile(x,y){
 if(typeof invalidatePatches==='function')invalidatePatches(x,y)
}
function put(w,x,y,t,level=0){
 retile(x,y);
 const k=key(x,y);w.tiles[k]=t;
 if(level)w.flow[k]=level;else delete w.flow[k];
 activate(w,x,y)
}
function flowTick(w){
 const keys=Object.keys(w.fluidQueue).slice(0,95);
 const slow=F(w.age*5)%3===0;
 for(const k of keys){
  delete w.fluidQueue[k];const [x,y]=k.split(',').map(Number),here=tile(w,x,y);
  if(here&&!liquid(here))continue;
  if(liquid(here)){
   if(here==='lava'&&sides.some(([dx,dy])=>tile(w,x+dx,y+dy)==='water')){put(w,x,y,'basalt');continue}
   if(!w.flow[k])continue
  }
  const above=tile(w,x,y-1);
  let water=false,lava=false,best='',level=99;
  for(const d of [0,-1,1]){
   const a=x+d,b=d?y:y-1,t=d?tile(w,a,b):above;
   if(!liquid(t))continue;
   const limit=t==='water'?7:3;
   const l=d?(w.flow[key(a,b)]||0)+1:1;
   if(l>limit||d&&(!tile(w,a,b+1)||liquid(tile(w,a,b+1))&&w.flow[key(a,b+1)]))continue;
   if(t==='water')water=true;else lava=true;
   if(l<level){best=t;level=l}
  }
  if(lava&&water){put(w,x,y,'basalt');continue}
  if(!slow&&(best==='lava'||here==='lava')){w.fluidQueue[k]=1;continue}
  if(best!==here||best&&w.flow[k]!==level)put(w,x,y,best,best?level:0)
 }
}
function liquidsNear(w,p){
 const x=F(p.x),y=F(p.y);
 for(let i=x-9;i<=x+9;i++)for(let j=y-5;j<=y+6;j++){
  const t=tile(w,i,j);if(!liquid(t)||w.flow[key(i,j)])continue;
  if(!tile(w,i,j+1)||!tile(w,i+1,j)||!tile(w,i-1,j)||t==='lava'&&sides.some(([a,b])=>tile(w,i+a,j+b)==='water'))activate(w,i,j)
 }
}
function handleBucket(w,p,x,y,block){
 const id=p.held,fill=p.bucket?.[id];p.bucket??={};
 if(!fill&&liquid(block)){p.bucket[id]=block;put(w,x,y,'');say(p,'filled',block)}
 else if(fill&&(!block||liquid(block)&&block!==fill)){put(w,x,y,block?'basalt':fill);delete p.bucket[id];wear(p,id)}
 else say(p,'bucketHelp')
}
function landmark(w,z){
 const b=bio(w,z*64);
 if(w.land===6){
  const a=terrain(w,z);
  if(a.siteId)return {id:a.siteId,x:a.base+a.site,y:a.siteId==='wreck'?7:0};
  if(a.gate!=null)return {id:halls[hallIndex(z,w)][0],x:a.base+a.gate,y:height(w,a.base+a.gate)};
  return {id:biomes[b],x:a.base,y:height(w,a.base)}
 }
 return {id:!z?'village':b>=8?halls[hallIndex(z,w)][0]:sites[b][0],x:z===0?-10:z*64,y:b===6?7:0}
}
function mapTarget(w,p,item){
 const z=zone(p.x);
 if(item==='ruinmap'){
  for(let i=0;i<=18;i++)for(const s of [1,-1]){
   const q=landmark(w,z+s*i);
   if(q.id==='ruin')return q
  }
 }
 for(let i=0;i<128;i++){
  const n=z+(F(i/2)+1)*(i%2?-1:1),x=n*64+1;
  if(w.land===6){
   const a=terrain(w,n);
   for(const g of a.vaults||[])if(tile(w,a.base+g.x,g.y-1)==='relic')return {id:'vault',x:a.base+g.x,y:g.y-1};
   continue
  }
  if(tile(w,x,19)==='relic')return {id:'vault',x,y:19}
 }
}
function profession(w,p,t,m){
 if(!m||distance(m,p)>4||!m.npc)return;
 if(m.kind==='snail'||m.kind==='masker'){
  const [price,n,goods,qty]=m.kind==='snail'?['ore',2,'pie',3]:['gem',2,'ironpick',1];
  if(t!==goods||!(p.bag[price]>=n))return say(p,'short');
  gain(p,price,-n);gain(p,goods,qty);return say(p,'loot',goods,qty)
 }
 if(m.kind==='baker'||m.kind==='joiner'){
  const [price,n,goods,qty]=m.kind==='baker'?['apple',2,'pie',1]:['log',1,'ladder',5];
  if(t!==goods||!(p.bag[price]>=n))return say(p,'short');
  gain(p,price,-n);gain(p,goods,qty);return say(p,'loot',goods,qty)
 }
 if(m.kind==='luma'&&t==='bellcity'){
  let city;
  for(let i=0;i<32&&!city;i++)for(const direction of [1,-1]){
   const plan=terrain(w,zone(p.x)+direction*i);
   if(plan.city&&w.cityWins?.[plan.ridge?.base??plan.base]!==3){city=plan;break}
  }
  const x=(city?.ridge?.base??city?.base??0)+14;
  p.marker={id:t,x,y:0};return say(p,'mapped',t)
 }
 if(m.kind==='scout'){
  if(!['treasuremap','ruinmap'].includes(t)||!(p.bag.coin>=2))return say(p,'short');
  const q=mapTarget(w,p,t);if(!q)return say(p,'nothing');
  gain(p,'coin',-2);gain(p,t);p.marker=q;return say(p,'mapped',q.id)
 }
 if(m.kind==='miner'){
  if(t==='fix'){
   if(!isGear(p.held)||!p.bag[p.held]||!p.bag.ingot)return say(p,'fixHelp');
   if(p.lifeLeft[p.held]>=gearLife[kindOf(p.held)])return say(p,'repaired');
   gain(p,'ingot',-1);p.lifeLeft[p.held]=gearLife[kindOf(p.held)];return say(p,'repaired')
  }
  if(t==='delivery'&&p.bag.ore>=3){gain(p,'ore',-3);gain(p,'ingot',2);gain(p,'ladder',12);xp(p,15);return say(p,'reward')}
  return say(p,'short')
 }
}
function animalAction(w,p,m){
 if(!m||!m.animal||m.gone||!sameMap(p,m)||distance(m,p)>3.8)return;
 if(m.kind==='camel'){
  if(p.riding)return dismount(w,p);
  p.mount={kind:'camel',food:m.food??100,hp:m.hp,max:m.max};m.gone=true;p.riding=true;p.saddleX=p.x;return say(p,'mounted')
 }
 if(m.kind==='sheep'||m.kind==='cow'){
  if(m.yieldAt>w.age)return say(p,'resting');
  if(m.kind==='sheep'&&kindOf(p.held)!=='shears')return say(p,'needTool','shears');
  if(m.kind==='sheep')wear(p,p.held);
  const item=m.kind==='sheep'?'wool':'milk';gain(p,item);(p.tasks??={})[m.kind]=1;m.yieldAt=w.age+45;xp(p,4);return say(p,'loot',item,1)
 }
 if(m.owner)return;
 if(p.bag.apple){
  for(const q of w.mobs)if(q.owner===p.id)delete q.owner;
  m.owner=p.id;p.pet='';gain(p,'apple',-1);return say(p,'tamed',m.kind)
 }
 say(p,'needTool','apple')
}

const villageRoles=['baker','joiner','luma'];
function residents(w,base){
 villageRoles.forEach((kind,j)=>{
  if(w.mobs.some(m=>!m.gone&&m.kind===kind&&m.village===base))return;
  const plan=terrain(w,zone(base)),door=base+plan.lots[j];
  const x=[door+1,door-1,door+2,door-2].find(v=>canAppear(w,v+.5,0));
  if(x==null)return;
  const m=spawn(w,kind,x,0);
  Object.assign(m,{village:base,homeX:door+.5,goal:door+.5,pause:w.age+.4+j*.7,pace:.78+j*.09})
 })
}
function visit(w,m,players,dt){
 m.walking=false;
 if(!players.some(p=>distance(p,m)<36))return;
 const rest=isNight(w)||['invasion','blood','meteor','dark'].includes(w.effect);
 const customer=players.find(p=>p.dead<=w.age&&distance(m,p)<.85);
 if(customer&&!rest){m.face=Math.sign(customer.x-m.x)||1;return}
 if(rest)m.goal=m.homeX;
 else if(w.age>=m.pause){
  const j=villageRoles.indexOf(m.kind),d=rand(w.s,m.id,F(w.age));
  m.goal=m.homeX-2.5+d*5;
  m.pause=w.age+4+d*6
 }
 const dx=clamp(m.goal-m.x,-dt*m.pace,dt*m.pace);
 if(Math.abs(dx)<.001)return;
 m.face=Math.sign(dx);
 const x=m.x+dx;
 if(collides(w,x,m.y)||!solid(tile(w,x,m.y+.1))||Math.abs(m.y)>.5){m.goal=m.homeX;return}
 m.x=x;m.walking=true
}
const sentries=['bellknight','cantor'];
function awaken(w,city){
 const b=city.base;
 sentries.forEach((kind,i)=>{
  if((w.cityWins?.[b]||0)&(1<<i)||w.mobs.some(m=>m.city===b&&m.kind===kind&&!m.gone))return;
  const pos=[i?36:22,i?39:18,i?20:37,i?40:16].find(u=>canAppear(w,b+u+.5,50,true));
  if(!pos)return;
  const m=spawn(w,kind,b+pos,50);
  m.hp=m.max=Math.ceil((i?185:240)*[.7,1,1.55][w.difficulty]);
  m.city=b;m.homeX=m.x;m.tough=true;m.cast=w.age+1.85
 })
}
function guardCity(w,m,players,dt){
 const air=m.kind==='cantor',now=w.age;
 let target,dist=Infinity;
 for(const p of players){
  if(!sees(w,m,p)||insideCity(w,p.x,p.y)?.base!==m.city)continue;
  const d=distance(m,p);
  if(d<dist){target=p;dist=d}
 }
 const x=target?.x??(m.homeX+2*Math.sin(.5*now));
 const dx=clamp(x-m.x,-1,1)*(air?2.55:1.75)*dt;
 if(dx)m.face=Math.sign(dx);
 const next=clamp(m.x+dx,m.city+15.5,m.city+41.5);
 if(!collides(w,next,m.y))m.x=next;
 if(air){
  const y=clamp((target?.y??48)-.64+.55*Math.sin(3*now),46.7,49.7);
  const next=m.y+clamp(y-m.y,-dt*2.4,dt*2.4);
  if(!collides(w,m.x,next))m.y=next
 }
 if(!target)return;
 if(now>=m.cast&&dist<(air?15:9)&&target.y>44){
  m.cast=now+(air?4.7:3.9);
  m.ring=now+1.35;
  w.hazards.push({kind:m.kind,city:m.city,x:target.x,y:air?47:50,at:m.ring,hit:[]})
 }
 if(dist<1.46&&now>=m.cd){
  hurt(w,target,[12,19,27][w.difficulty],m);m.cd=now+1.15
 }
}

function populate(w,p){
 if(p.dead>w.age||p.y>=324||w.mobs.length>=135)return;
 if(p.y>=96)return vaultPopulation(w,p);
 const z=zone(p.x),t=F(w.age/3),dark=isNight(w)||['blood','dark'].includes(w.effect);
 const local=w.mobs.filter(m=>!m.gone&&distance(m,p)<40);
 const missing=id=>!local.some(m=>m.kind===id);
 for(let k=z-1;k<=z+1;k++){
  const a=terrain(w,k),base=a.base,sx=base+(a.site??0);
  if(a.hall)hallPopulation(w,p,a);
  if(a.village&&Math.abs(p.x-sx)<54&&p.y<32){
   residents(w,base);
   for(const [id,u] of [['trader',-7],['scout',6]]){
    if(missing(id)&&canAppear(w,sx+u+.5,0))spawn(w,id,sx+u,0)
   }
  }
  if(a.city&&Math.abs(p.x-(a.ridge||a).base-28)<47&&p.y>7)awaken(w,a.ridge||a);
  const job=a.mine||(w.land!==6?{x:-10,y:34}:null);
  if(job&&Math.hypot(base+job.x-p.x,job.y-p.y)<46&&missing('miner')&&canAppear(w,base+job.x+.5,job.y))spawn(w,'miner',base+job.x,job.y);
 }
 if(insideCity(w,p.x,p.y))return;
 function birth(aggressive){
  for(let j=0;j<22;j++){
   const sign=(j+F(rand(w.s,t,42)*2))%2?1:-1;
   let x=F(p.x)+sign*(16+F(rand(w.s,t,j+w.serial+44)*21)),y=height(w,x);
   const a=terrain(w,zone(x)),deep=p.y>height(w,p.x)+6;
   if(deep){
    const level=F(p.y-9+rand(w.s,t,j+174)*12);
    for(y=Math.max(4,level);y<Math.min(level+19,84);y++)if(mobCanStand(w,x+.5,y))break;
    if(y>=Math.min(level+19,84))continue
   }else if(p.y<-10){
    const sky=a.sky||(w.land!==6?{x:14,y:-15-F(rand(w.s,zone(x),87)*4)}:null);
    if(sky){y=sky.y;x=a.base+sky.x+sign*(1+j%3)}
   }
   if(!canAppear(w,x+.5,y,aggressive)||distance(p,{x:x+.5,y})>50)continue;
   if(insideCity(w,x,y))continue;
   const region=place(w,x,y-.55);
   if(region==='rift'||region==='bellcity')continue;
   const nocturnal=aggressive&&dark&&y<=height(w,x)+1&&rand(w.s,t,j+61)<.58;
   const types=habitat(aggressive?foes:animals,nocturnal?'night':region);
   const rare=types.filter(missing),pool=rare.length?rare:types;
   let id=pool[F(rand(w.s,t,j+421+w.serial)*pool.length)];
   if(!aggressive&&region==='desert'&&!p.riding&&missing('camel'))id='camel';
   if(!id||['shark','dolphin'].includes(id)&&tile(w,x,y-1)!=='water')continue;
   if(aggressive&&w.effect==='invasion')id='golem';
   const m=spawn(w,id,x,y);m.homeX=m.x;m.originY=y;return
  }
 }
 if(local.filter(m=>m.animal).length<6)birth(false);
 if(local.filter(m=>m.evil).length<(dark?6:4))birth(true)
}

function explode(w,m){
 m.gone=true;w.blasts.push({x:m.x,y:m.y,at:w.age});
 for(const a of active(w))if(distance(a,m)<4.3&&sameMap(a,m)&&clearSight(w,a,m))hurt(w,a,Math.ceil((4.3-distance(a,m))*10),m);
 for(const q of w.mobs)if(q!==m&&!q.gone&&!q.npc&&!q.boss&&distance(q,m)<3){q.hp-=22;if(q.hp<=0)q.gone=true}
 for(let i=-1;i<2;i++)for(let j=-1;j<=1;j++){
  const x=F(m.x)+i,y=F(m.y)+j;
  if(['grass','dirt','sand','violet'].includes(tile(w,x,y))&&!Object.hasOwn(w.tiles,key(x,y))&&!protects(w,x,y))destroy(w,x,y)
 }
}
function creatureTick(w,m,p,d,dt,ward){
 const id=m.kind,now=w.age;
 if(id==='fuse'){
  if(!m.fuseAt&&d<3.4&&!ward)m.fuseAt=now+2;
  if(m.fuseAt){if(now>=m.fuseAt)explode(w,m);return true}
 }
 if(id==='dolphin'||id==='shark'){
  const dx=m.evil&&d<11?Math.sign(p.x-m.x):Math.sign(Math.cos(now*.65+m.id));
  const x=m.x+dx*dt*(id==='shark'?3.4:2),y=m.y+dt*clamp((id==='shark'?p.y:3+Math.sin(now)*1.5)-m.y,-3,3);
  if(tile(w,x,y-.4)==='water'){m.x=x;m.y=y;m.face=dx||1}
  if(m.evil&&d<1.25&&m.cd<=now){hurt(w,p,12,m);m.cd=now+1.5}
  return true
 }
 if(m.boss){
  const phase=m.hp<m.max/2?2:1;let tx=p.x,ty=p.y;
  if(id==='antler'){tx+=Math.sin(now*1.55)*3;ty-=.25+Math.pow(Math.max(0,Math.sin(now*2.4)),4)*2}
  if(id==='leviathan'){tx+=Math.sin(now*1.15)*4;ty-=1.2+Math.sin(now*2.3)*1.85}
  if(id==='eclipse'){tx+=4*Math.sin(now*.95);ty-=1.2+1.4*Math.cos(now*1.9)}
  m.face=p.x>m.x?1:-1;
  const x=m.x+clamp(tx-m.x,-4-phase,4+phase)*dt*1.35;
  if(!collides(w,x,m.y))m.x=x;
  const y=m.y+clamp(ty-m.y,-4,4)*dt*2;
  if(!collides(w,m.x,y))m.y=y;
  if(!ward&&d<1.6&&m.cd<=now){hurt(w,p,[11,16,23][w.difficulty],m);m.cd=now+1.35}
  return true
 }
 return false
}


// Optional side goals track personal progress within a world.
const trials=[
 ['builder',1,'Build a two-block door','ابنِ باباً بارتفاع مربعين','lantern',2],
 ['ranch',2,'Milk a cow and shear a sheep','احلب بقرة وجزّ صوف خروف','pie',2],
 ['angler',3,'Catch three fish with a rod','اصطد ثلاث سمكات بصنارة','gem',1],
 ['ride',64,'Ride a camel 64 tiles','اقطع ٦٤ مربعاً على جمل','ingot',3],
 ['hunter',5,'Defeat five different hostile species','اهزم خمسة أنواع مختلفة من الوحوش','plate',1],
 ['garden',1,'Open a Hanging Garden chest','افتح صندوق الحديقة المعلقة','wand',1],
 ['cartographer',2,'Reach two different map destinations','صل إلى وجهتين مختلفتين على الخريطة','coin',12],
 ['explorer',8,'Visit eight surface biomes','زر ثماني بيئات سطحية','heart',1],
 ['ranger',16,'Explore all sixteen regions','استكشف كل البيئات الست عشرة','dawnblade',1],
 ['caches',12,'Open twelve dungeon chests','افتح اثني عشر صندوقاً','plate',1],
 ['palette',8,'Build with eight different finishes','ابنِ بثمانية ألوان مختلفة','gem',8],
 ['collector',20,'Find all twenty structure relics','اجمع آثار المنشآت العشرين','dawnblade',1]
];
function progress(p,id){
 const a=p.tasks||{};
 if(id==='ranch')return Number(!!a.cow)+Number(!!a.sheep);
 if(id==='hunter')return a.enemies?.length||0;
 if(id==='cartographer')return p.marks?.length||0;
 if(['explorer','ranger'].includes(id))return p.seen.filter(b=>biomes.indexOf(b)>=0&&biomes.indexOf(b)<16).length;
 if(id==='palette')return a.palette?.length||0;
 if(id==='collector')return a.relics?.length||0;
 return F(a[id]||0)
}
function rewardTrial(p,id){
 const q=trials.find(row=>row[0]===id);
 if(!q||p.claimed?.includes(id)||progress(p,id)<q[1])return;
 (p.claimed??=[]).push(id);gain(p,q[4],q[5]);say(p,'loot',q[4],q[5]);xp(p,20)
}

// Deep levels are sealed maps. Only a server-side gate action can change maps.
// The Meridian has its own persistent seed, terrain edits, checkpoints and clear state.
const deepFeatures=['waydoor','homedoor','vaultdoor','balcony','trove','casket','sigil','returngate','springwell','supply'];
const roomsCache=new Map();
const layer=y=>y>=324?4:y>=252?3:y>=160?2:y>=96?1:0;
const sameMap=(a,b)=>layer(a.y)===layer(b.y)&&(a.y>=324?houseNumber(a.x)===houseNumber(b.x):a.y<96||a.y>=252||(a.y<160?zone(a.x)===zone(b.x):citadel(a.x)===citadel(b.x)));
function citadel(x){return keeps.findIndex((q,i)=>i<3&&Math.abs(q[3]*64-x)<61)}
function deepMap(x,y,w){
 const plane=layer(y);
 if(!plane||plane===4)return;
 const z=zone(x),i=plane===1?hallIndex(z,w):plane===2?citadel(x):3;
 if(i<0||plane===1&&!z)return;
 const tag=(w?.geo?w.s:'classic')+':'+(w?.land===6?6:5)+':'+plane+':'+(plane===1?z:i);
 if(roomsCache.has(tag))return roomsCache.get(tag);
 const royal=plane>1,end=plane===3,entry=royal?keeps[i]:halls[i],base=royal?keeps[i][3]*64:z*64;
 const top=end?264:royal?164:104,height=end?11:royal?10:8,width=end?82:royal?56:28;
 const bottom=top+5*height,front=top+height;
 const r={tag,plane,royal,end,i,z:base/64,base,width,top,bottom,front,height,id:entry[0],tint:entry[royal?6:5],motif:royal?['leaf','water','flame','star'][i]:entry[4],lines:[],stash:[],gates:[],paths:[]};
 for(let j=top;j<=bottom;j++)r.lines.push(new Array(2*width+1).fill(''));
 const set=(u,y,t)=>{r.lines[y-top][u+width]=t};
 const gate=(u,y,t)=>{set(u,y-1,t);r.gates.push({x:base+u,y:y-1,t})};
 for(let u=-width;u<=width;u++){
  for(let n=0;n<=5;n++)set(u,top+n*height,'cutstone');
  if(Math.abs(u)===width)for(let j=top;j<=bottom;j++)set(u,j,'cutstone')
 }
 // Each floor has a continuous path between the next ladder, a side gallery and the treasure route.
 const salt=w?.geo?F(rand(w.s,plane===1?z:i,i+490)*133):0,mirror=(i+salt)%2?-1:1;
 for(let n=0;n<5;n++){
  const y=front+n*height,sign=mirror*(n%2?-1:1);
  const span=royal?width-10-(n*7+i*3+salt)%18:13+(i*3+n*7+salt)%11;
  if(n<4){
   const u=sign*span;
   r.paths.push({x:base+u,y});
   for(let dy=0;dy<height;dy++)set(u,y+dy,'ladder');
   if((i+n)%3===1||royal)for(let dy=0;dy<height;dy++)set(-sign*(width-3),y+dy,'ladder')
  }
  const step=2+(i+n)%4;
  for(let u=-width+4;u<=width-4;u++){
   if(royal&&n===4&&Math.abs(u)<32)continue;
   const bay=(u+width+4*i+7*n+salt)%(13+step);
   if(bay<step+2&&!r.lines[y-top-4][u+width])set(u,y-4,'cutstone');
   if(bay===step+4&&n&&Math.abs(u)>3&&Math.abs(u)<width-6&&!r.lines[y-top-1][u+width])set(u,y-1,'spike');
   if(bay===step+1&&!r.lines[y-top-5][u+width])set(u,y-5,'lantern')
  }
  if(n===1||n===3||(!royal&&n===4)){
   const u=n===4?mirror*9:-sign*(width-6-(i+n)%4);
   const t=n===4?'trove':'casket';
   // Avoid replacing a ladder rising from a previous floor.
   let cx=u;while(r.lines[y-top-1][cx+width]==='ladder')cx-=Math.sign(u);
   set(cx,y-1,t);r.stash.push({x:base+cx,y:y-1,t})
  }
 }
 if(royal){
  if(!end)gate(0,front,'balcony');
  else{gate(-6,front,'supply');gate(6,front,'returngate')}
  gate(0,bottom,'sigil');
  gate(-10,bottom,'springwell');
  if(end){gate(10,bottom,'returngate');gate(-15,bottom,'supply')}
  else gate(12,bottom,'balcony')
 }else{
  gate(0,front,'homedoor');gate(0,bottom,'homedoor');
  if(keeps.slice(0,3).some(k=>regionFor(k[5][1],w)===z))gate(-mirror*6,bottom,'vaultdoor')
 }
 if(roomsCache.size>42)roomsCache.clear();
 roomsCache.set(tag,r);return r
}
function deepTile(x,y,w){
 const r=deepMap(x,y,w);
 if(!r||y<r.top||y>r.bottom||Math.abs(x-r.base)>r.width)return 'bedrock';
 return r.lines[y-r.top][x-r.base+r.width]
}
function newCampaign(w){
 w.quest={relics:{},traveled:[],seals:[],beaten:{},clears:0};
 w.meridian={seed:hash('Vesper/'+w.seed),tiles:{},open:false,visits:0};
 w.edition=4;return w
}
function keyItems(index){return index===3?['verdantseal','tidalseal','solarseal']:keeps[index][5].map(i=>halls[i][9])}
function hasRelic(w,id){return !!w.quest.relics[id]||w.quest.seals.includes(id)}
function eligible(w,p,i){
 if(i<0||i>3||w.boss<i)return 'bossOrder';
 if(p.lvl<keeps[i][4])return 'bossLevel';
 if(keyItems(i).some(id=>!hasRelic(w,id)))return 'missingKeys';
 return ''
}
function transit(w,p,x,y){
 if(p.riding)dismount(w,p);
 p.seat=null;p.x=x+.5;p.y=y;p.vy=p.vx=p.knock=0;p.mining=null;p.sleep=false;p.born++;p.immune=w.age+2;
 p.saddleX=p.x;p.roll=0;p.dashing=0;p.field=null;p.rite=[];p.air=100;
 p.fallTop=null;p.realm=y>=324?'cottage':layer(y)===3?'meridian':'home';
 p.arrival=w.age;
 if(y>=96&&y<324)populate(w,p)
}
function travel(w,p,z){
 if(!Number.isInteger(z)||z&&!w.quest.traveled.includes(z))return;
 if(p.realm==='meridian'||p.y>=252&&p.y<324)return say(p,'gateShut');
 if(w.mobs.some(m=>m.boss&&!m.gone&&sameMap(m,p)))return say(p,'awake');
 const x=z?hallDoor(z,w):0;
 transit(w,p,x,height(w,x));p.marker=null
}
function openDoor(w,p,x,y,t){
 const r=deepMap(x,y,w),q=w.quest;
 if(t==='waydoor'){
  const z=zone(x),hall=deepMap(x,112,w);
  if(!q.traveled.includes(z)){q.traveled.push(z);xp(p,45)}
  p.marker=null;return transit(w,p,hall.base,hall.front)
 }
 if(t==='obelisk'||t==='gate'){
  if(w.boss<3||!keyItems(3).every(k=>hasRelic(w,k)))return say(p,'bossOrder');
  w.meridian.visits++;const map=deepMap(0,280,w);
  return transit(w,p,0,map.front)
 }
 if(!r||!sameMap(p,{x,y}))return;
 if(t==='homedoor')return travel(w,p,r.z);
 if(t==='vaultdoor'){
  const i=keeps.findIndex((h,j)=>j<3&&regionFor(h[5][1],w)===r.z),err=eligible(w,p,i);
  if(err)return say(p,err,'',err==='bossLevel'?keeps[i][4]:0);
  const center=keeps[i][3]*64;return transit(w,p,center,deepMap(center,174,w).front)
 }
 if(t==='balcony'){
  if(w.mobs.some(m=>m.boss&&!m.gone&&sameMap(m,p)))return say(p,'awake');
  return transit(w,p,regionFor(keeps[r.i][5][1],w)*64,144)
 }
 if(t==='returngate'){
  if(!w.meridian.open)return say(p,'gateShut');
  transit(w,p,0,0);return say(p,'freeplay')
 }
 if(t==='springwell'){
  if(p.well>w.age)return say(p,'resting','',Math.ceil(p.well-w.age));
  p.hp=maxhp(p);p.food=100;p.well=w.age+45;return say(p,'healed')
 }
 if(t==='supply'){
  if(w.mobs.some(m=>m.kind==='vesper'&&m.boss&&!m.gone)&&p.stock>w.age)return say(p,'resting');
  p.stock=w.age+80;
  if(!Object.keys(p.bag).some(id=>weapons[kindOf(id)]&&p.bag[id]))equip(p,gain(p,'hammer'));
  if(!p.bag.pie)gain(p,'pie',3);
  p.hp=maxhp(p);p.food=100;return say(p,'ready')
 }
}
function offer(w,p,id){
 const r=deepMap(p.x,p.y,w);
 if(!r?.royal||!nearby(w,p,'sigil',4))return say(p,'inHall');
 const i=r.i,err=eligible(w,p,i);
 if(err)return say(p,err,'',err==='bossLevel'?keeps[i][4]:0);
 if(w.mobs.some(m=>m.boss&&!m.gone&&sameMap(m,p)))return say(p,'awake');
 const items=keyItems(i);p.rite??=[];
 if(items[p.rite.length]!==id){p.rite=[];return say(p,'order')}
 p.rite.push(id);
 if(p.rite.length<items.length)return say(p,'attuned',id);
 p.rite=[];
 let slot=null;
 for(let offset=16;offset<r.width-2&&slot===null;offset++)for(const side of [1,-1]){
  const x=r.base+offset*side;
  if(canAppear(w,x+.5,r.bottom,true)){slot=x;break}
 }
 if(slot==null)return say(p,'noBossRoom');
 const m=spawn(w,bosses[i],slot,r.bottom);
 m.stronghold=i;m.bounds=r.base;m.floor=r.bottom;m.patternAt=w.age+1.5;
 m.hp=m.max=Math.ceil([420,700,1100,2400][i]*[.7,1,1.55][w.difficulty]);
 if(r.end)w.meridian.open=false;
 for(const other of active(w))say(other,'summon',m.kind)
}
function bossWin(w,m,p){
 const i=m.stronghold??bosses.indexOf(m.kind);
 w.hazards=(w.hazards||[]).filter(a=>!sameMap(a,m));w.ritual=[];
 w.boss=Math.max(w.boss,i+1);w.quest.beaten[m.kind]=(w.quest.beaten[m.kind]||0)+1;
 if(i===3){
  w.meridian.open=true;w.quest.clears++;w.wonAt=w.age;
  gain(p,'dawnblade');for(const t of finishes)gain(p,t[0],24)
 }else{
  const seal=keyItems(3)[i];if(!w.quest.seals.includes(seal))w.quest.seals.push(seal);
  gain(p,['axe','gun','chimeblade'][i])
 }
 gain(p,'gem',6);
 for(const hero of active(w)){hero.rite=[];say(hero,i===3?'victory':'bossdown',m.kind);xp(hero,180+i*65)}
}
function vaultPopulation(w,p){
 const r=deepMap(p.x,p.y,w);if(!r)return;
 const h=r.royal?halls[[4,11,10,16][r.i]]:halls[r.i];
 const band=clamp(Math.round((p.y-r.front)/r.height),0,4);
 for(const n of [band,band+1,band-1]){
  if(n<0||n>4||r.royal&&n===4)continue;
  const y=r.front+n*r.height;
  const slots=[[h[6],-6],[h[7],9],[halls[(r.i+5+n)%20][7],-r.width+8]];
  if(r.royal)slots.push([halls[(r.i+7)%20][6],23],[h[7],-21]);
  slots.forEach(([id,u],j)=>{
   const flag=r.tag+'_'+n+'_'+j;
   if(w.mobs.some(m=>m.post===flag&&!m.gone)||w.quest.beaten[flag]>w.age)return;
   const desired=u;
   let found=false;
   for(let k=0;k<2*r.width;k++){
    u=desired+(k%2?-1:1)*Math.ceil(k/2);
    if(Math.abs(u)>r.width-2)continue;
    if(canAppear(w,r.base+u+.5,y,!animals.some(q=>q[0]===id))){found=true;break}
   }
   if(!found)return;
   const m=spawn(w,id,r.base+u,y);m.post=flag;m.homeX=m.x;m.levelY=y;
   m.hp=m.max=m.animal?18:Math.round((46+8*n+(r.royal?38:0))*[.7,1,1.4][w.difficulty])
  })
 }
}
function retryAt(w,p){
 const r=deepMap(p.x,p.y,w);
 if(r?.end){
  transit(w,p,r.base-15,r.bottom);
  p.hp=maxhp(p);p.food=100;p.immune=w.age+6
 }else{returnHome(w,p);p.immune=w.age+4}
 p.seat=null;p.scorch=0;p.burnTick=0;p.fallTop=null;p.roll=0;p.pet='';p.restBed=null;p.block=false;p.sleep=false;
 p.dead=0;p.hp=maxhp(p);p.air=100;p.food=90;p.knock=0
}
function controlledBoss(w,m,dt,players){
 const i=m.stronghold,now=w.age,phase=m.hp<m.max*.33?3:m.hp<m.max*.67?2:1;
 const targets=players.filter(a=>sees(w,m,a)&&a.y>m.floor-9);
 if(!targets.length)return;
 let p=targets.reduce((a,b)=>distance(m,a)<distance(m,b)?a:b);
 if(now>=m.patternAt){
  const action=i===3?['pulse','lance','eclipse','lance','pulse'][((m.combo||0)+phase)%5]:m.kind;
  m.combo=(m.combo||0)+1;
  const at=now+(i===3?1.33:1.6)-.1*(phase-1);
  const strike=(x,kind)=>w.hazards.push({x,y:m.floor,kind,at,hit:[],royal:i});
  strike(p.x,action);
  if(i===3&&phase>=2&&action==='lance'){strike(p.x-4,'lance');strike(p.x+4,'lance')}
  if(i===3&&phase===3&&action==='pulse')strike(p.x+6,'pulse');
  m.patternAt=now+(i===3?3.6:5.1)-.52*phase
 }
 const goal=clamp(p.x+Math.sin(now*1.6)*(i===3?3.6:2.1),m.bounds-48,m.bounds+48);
 const nextX=m.x+clamp(goal-m.x,-4,4)*dt*(1+.14*phase);
 if(!collides(w,nextX,m.y))m.x=nextX;
 m.face=p.x>m.x?1:-1;const above=Math.min(m.floor,m.floor-(i===0?.35:1.15)-Math.sin(2*now)*.65),nextY=m.y+clamp(above-m.y,-dt*4,dt*4);
 if(!collides(w,m.x,nextY))m.y=nextY;
 if(distance(m,p)<1.9&&m.cd<=now){
  hurt(w,p,[10,14,17,21][i]*[.68,1,1.32][w.difficulty],m);m.cd=now+1.35
 }
}

// Talent ranks are per character. The point wallet is the one used by level-ups.
const rankOf=p=>1+(p.ranks?.[p.skin]||0);
function powerHit(w,p,m,amount){
 if(!m.evil||m.gone||!sameMap(p,m))return;
 m.hp-=Math.ceil(amount);m.flash=w.age+.18;if(m.hp<=0)kill(w,m,p)
}
function cast(w,p){
 if(p.recast>w.age||p.sleep)return;
 const type=p.skin,n=rankOf(p),now=w.age;
 const near=w.mobs.filter(m=>m.evil&&!m.gone&&sameMap(m,p)&&distance(p,m)<(type===6?13:7)+n*.45).sort((a,b)=>distance(a,p)-distance(b,p));
 if([2,5,6].includes(type)&&!near.length)return say(p,'noTarget');
 p.recast=now+(type===0?2:talents[type][4]-(n-1)*.75);
 p.field={type,n,x:p.x,y:p.y,at:now,until:now+.9,tick:now};
 if(type===0){
  p.dashing=now+.32+n*.03;p.immune=p.dashing;p.field.hit=[]
 }else if(type===1){
  for(const q of active(w))if(q.dead<=now&&sameMap(p,q)&&distance(p,q)<6+n){
   q.hp=Math.min(maxhp(q),q.hp+18+8*n);q.food=Math.min(100,q.food+3*n)
  }
 }else if(type===2){
  for(const m of near){m.iced=now+(1.4+.55*n)*(m.boss?.45:1);powerHit(w,p,m,8+6*n)}
 }else if(type===3){p.field.until=now+2+.6*n}
 else if(type===4){p.field.until=now+3+.4*n}
 else if(type===5){p.field.until=now+1.3;p.field.x=near[0].x;p.field.y=near[0].y}
 else if(type===6){
  const nodes=[];
  for(let i=0;i<3+n;i++){
   const m=near[i%near.length];nodes.push([m.x,m.y]);powerHit(w,p,m,8+3*n)
  }
  p.field.nodes=nodes
 }
}
function powerTick(w,p,dt){
 const a=p.field;if(!a)return;
 if(w.age>=a.until){
  if(a.type===5)for(const m of w.mobs)if(distance(a,m)<5)powerHit(w,p,m,27+13*a.n);
  p.field=null;return
 }
 if(a.type===0)for(const m of w.mobs){
  if(m.evil&&!a.hit.includes(m.id)&&distance(m,p)<2.6){
   a.hit.push(m.id);powerHit(w,p,m,23+12*a.n)
  }
 }
 if(a.type===4&&w.age>=a.tick){
  a.tick=w.age+.55;
  for(const m of w.mobs)if(m.evil&&distance(m,a)<4+.5*a.n){
   if(!m.boss)m.iced=w.age+.58;
   powerHit(w,p,m,4+2*a.n)
  }
 }
 if(a.type===5)for(const m of w.mobs)if(m.evil&&!m.boss&&distance(m,a)<7+a.n){
  const x=m.x+clamp(a.x-m.x,-4,4)*dt*2;
  if(!collides(w,x,m.y))m.x=x
 }
}
function speciesTick(w,m,p,d,dt,hunt){
 const data=denizens[m.kind],act=data.action,t=w.age,a=m.animal;
 const pulse=Math.sin(t*.92+m.id),sgn=Math.sign(p.x-m.x)||1;
 const r=m.post?deepMap(m.x,m.y,w):null;
 let speed=1.15,dir=Math.sign(pulse),rise=0;
 const attack=hunt&&d<=10&&(!r||Math.abs(p.y-m.levelY)<4.9)&&p.dead<=t&&sameMap(p,m)&&!protects(w,m.x,m.y);
 if(a){
  if(['flee','spring','skitterer'].includes(act)&&d<4){dir=-sgn;speed=act==='flee'?4.3:3}
  if(act==='companion'&&d<9)dir=d>2?sgn:0;
  if(act==='stalker')dir=d>4&&d<10?sgn:d<2?-sgn:0;
  if(act==='grazer'||act==='forage')speed=pulse>.3?.16:.78;
  if(act==='ramble'){speed=.7;dir=Math.sign(Math.cos(t*.45+m.id))}
  if(act==='burrower'){m.duck=pulse>.5;speed=m.duck?0:2.4}
  if(act==='glider'||act==='flutterby'){rise=2.7+Math.sin(t*(act==='glider'?2:5));speed=act==='glider'?2.6:1.6}
  if(['skip','spring','flee'].includes(act))rise=Math.max(0,Math.sin(t*4.7))*(act==='spring'?2.1:1.12);
  if(act==='splash')rise=.5+.5*Math.sin(t*3);
  // Different food and light responses keep the local animal pair recognizable in free play.
  if(m.kind==='beecat'&&p.held==='apple'&&d<8)dir=d>1.4?sgn:0;
  if(m.kind==='puffmoth'&&d<8&&p.held==='torch'){dir=sgn;speed=2.4;rise=1}
  if(m.kind==='wickrat'&&d<6&&['torch','lantern'].includes(p.held)){dir=-sgn;speed=3.4}
  if(m.kind==='sparkmole'&&d<4){m.duck=false;speed=2.5;dir=-sgn;rise=Math.abs(Math.sin(t*4))}
  if(m.kind==='cometfinch'&&d<5){dir=-sgn;speed=4;rise=3.6}
  if(m.kind==='maskfox'&&d<6){dir=-(p.face||1);speed=1.85}
  if(m.kind==='lilyduck'&&d<6&&p.held==='seed'){dir=d>1.6?sgn:0;speed=2.1}
  if(m.kind==='coralpig'&&d<4){dir=-sgn;speed=3.2}
  if(m.kind==='harpowl'){speed=isNight(w)?3.3:.65;rise=2.6+Math.sin(t*1.1)}
 }else if(attack){
  dir=sgn;speed=1.55;
  if(['timeSnare','scribeCast','sparkCast','stormcall','vineCast'].includes(act)){
   dir=d>6?sgn:d<3?-sgn:0;rise=act==='stormcall'?2.6:.3;
   if(!(m.fire>t)){
    const kind=act==='stormcall'||act==='scribeCast'?'rayfall':act==='timeSnare'?'snare':'sprout';
    const mark=(dx,time,shape=kind)=>(w.hazards??=[]).push({kind:shape,x:p.x+dx,y:p.y,at:t+time,hit:[]});
    mark(0,1.25);
    if(m.kind==='voidpriest')for(const dx of [-3,3])mark(dx,1.65);
    if(m.kind==='chorister')mark((p.face||1)*2,1.95);
    if(m.kind==='waxmage')mark(-sgn*2.5,1.75);
    if(m.kind==='frostaxe'&&d<4)mark(sgn*1.8,1.65,'sprout');
    m.fire=t+(m.kind==='timekeeper'?3.5:4.2)
   }
  }else if(act==='undertow'&&d<5){p.knock=-sgn*(m.kind==='floodknight'?4:2.7);speed=1.22}
  else if(act==='divebomb'){rise=Math.max(0,Math.sin(t*(m.kind==='threadbat'?4:m.kind==='ivorywing'?1.8:2.5)))*3;speed=rise<1?4.2:1.5}
  else if(act==='wheelSpin'||act==='rush'){speed=(t+m.id)%3>2?5.7:1.1;if(m.kind==='railguard')speed=(t+m.id)%4>3?7.5:.45;if(act==='wheelSpin')rise=.5+.5*Math.cos(6*t)}
  else if(act==='pounce'){rise=Math.max(0,Math.sin(t*3))*1.8;speed=rise>.3?4:.75;if(m.kind==='corsair'&&rise<=.3){dir=-sgn;speed=1.5}}
  else if(act==='blinkStep'&&d>3&&!(m.blink>t)){
   const x=p.x+sgn*1.9;
   if(clearSight(w,m,{x,y:m.y})&&!blockedFor(w,m,x,m.y)&&(!r||Math.abs(x-r.base)<r.width-1))m.x=x;
   m.blink=t+4
  }
  if(d<1.22&&t>=m.cd){hurt(w,p,Math.ceil((r?13:8)*[.7,1,1.4][w.difficulty]),m);m.cd=t+1.3}
 }
 if(!r&&Math.abs((m.homeX??=m.x)-m.x)>10&&(!attack||a))dir=Math.sign(m.homeX-m.x);
 const air=['glider','flutterby','divebomb','stormcall'].includes(act)||m.kind==='harpowl';
 const gap=r&&Math.abs(m.x+dir*speed*dt-r.base)>=r.width-1.5;
 moveMob(w,m,gap?0:dir*speed*dt,dt,air?(m.levelY??m.originY??m.y)-rise:null,rise>.85?5.6:0)
}

// Shared loot generation and inventory mutations are serialized by the room revision.
const chestTypes=['relic','casket','trove','chest','spent'];
function sealedCity(w,x,y){
 const city=insideCity(w,x,y);
 return !!(city&&y===49&&x===city.base+28&&w.cityWins?.[city.base]!==3)
}
const relicKeys=new Set(halls.map(h=>h[9]));
function chestAction(w,p,a,x,y,block){
 const k=key(x,y),r=deepMap(x,y,w);
 if(!sameMap(p,{x,y})||!chestTypes.includes(block))return;
 if(block==='relic'&&hollowLocked(w,x,y))return say(p,'nextTone','',(w.chords?.[zone(x)]||0)+1);
 if(block==='relic'&&sealedCity(w,x,y))return say(p,'cityLock');
 p.mining=null;
 retile(x,y);const local=y>=252&&y<324?w.meridian.tiles:w.tiles;
 const items=w.storage[k]??={},wears=w.cacheLife[k]??={};
 const stock=(id,n=1)=>{
  if(isGear(id)){
   const t=id+'~chest_'+(++w.serial);
   items[t]=1;wears[t]={hp:gearLife[id]}
  }else items[id]=(items[id]||0)+n
 };
 if(['relic','casket','trove'].includes(block)){
  local[k]='chest';
  const f=w.lootInfo??={};
  if(block==='relic'){
   const room=hollowChest(w,x,y);
   if(room){
    stock(['hammer','wand','bow','plate'][room.style]);stock('gem',5);stock('coin',13);stock('ingot',3);stock('pie',2);f[k]={xp:70,cache:true}
   }else if(insideCity(w,x,y)&&y===49&&x===insideCity(w,x,y).base+28){
    stock('chimeblade');stock('gem',5);f[k]={xp:65}
   }else{
    const rune=y< -8||y>10?'drop':Math.abs(x-zone(x)*64)===23?'leaf':'sun';
    stock('coin',4);stock('torch',3);stock(rune);stock(y>5?'ingot':'apple');
    f[k]={xp:16,garden:y< -8}
   }
  }else{
   const high=block==='trove',h=halls[r.i];
   stock('gem',high?6:2);stock('coin',high?12:5);stock('pie',2);
   stock(finishes[(r.i+(y%3)*4)%finishes.length][0],12);
   const loot=high?h[8]:r.royal?'plate':['ingot','shield','ironpick','hide','sword','bomb','steak','ore'][Math.abs(x+y)%8];
   stock(loot,isGear(loot)?1:5);f[k]={xp:high?115:48,cache:true};
   if(high){stock(h[9]);stock('crest_'+h[0])}
  }
 }
 if(a.op==='use')return;
 const award=()=>{
  const info=w.lootInfo?.[k];if(!info)return;
  const tasks=p.tasks??={};if(info.cache)tasks.caches=(tasks.caches||0)+1;
  if(info.garden)tasks.garden=1;xp(p,info.xp);delete w.lootInfo[k]
 };
 const take=(id,all)=>{
  if(!Object.hasOwn(items,id)||!(items[id]>0))return;
  const n=all?items[id]:1;
  items[id]-=n;if(items[id]===0)delete items[id];
  award();
  if(relicKeys.has(id)){
   w.quest.relics[id]=true;
   for(const hero of active(w)){
    if(sameMap(hero,p)){
     const seen=(hero.tasks??={}).relics??=[];if(!seen.includes(id))seen.push(id);
     if(hero!==p)xp(hero,75)
    }
    say(hero,'recovered',id)
   }
  }else{
   const t=gain(p,id,n,wears[id]?.hp);
   if(wears[id]?.fill){p.bucket??={};p.bucket[t]=wears[id].fill}
  }
  delete wears[id]
 };
 if(a.op==='takeAll'||a.op==='packChest'){
  for(const id of Object.keys(items))take(id,true)
 }else if(a.op==='store'&&typeof a.item==='string'){
  const t=a.item;
  if(a.get)take(t,!!a.stack);
  else if(Object.hasOwn(p.bag,t)&&p.bag[t]>0){
   const n=a.stack?p.bag[t]:1;
   items[t]=(items[t]||0)+n;
   if(isGear(t))wears[t]={hp:p.lifeLeft[t],fill:p.bucket?.[t]};
   gain(p,t,-n);if(p.bucket)delete p.bucket[t]
  }
 }
 const empty=!Object.values(items).some(n=>n>0);
 local[k]=empty?'spent':'chest';
 if(a.op==='packChest'&&empty)startMining(w,p,x,y,'spent')
}

// Match a physical structure rather than playing the track throughout its whole biome.
function structureAt(w,p){
 const x=p.x,y=p.y;
 if(y>=324)return 'village';
 if(y>=96)return deepMap(x,y,w)?.id||'';
 if(w.land===6)return surfaceSite(w,x,y);
 if(insideCity(w,x,y))return 'bellcity';
 const z=zone(x),a=x-z*64,plan=terrain(w,z),ridge=mountainsAt(w,x),b=bio(w,x);
 if(plan.rift&&Math.abs(a+26.5)<2.65&&y>=-2&&y<=66)return 'rift';
 if(Math.abs(a)<6&&y>=57&&y<=66)return 'gate';
 if(a>=-15&&a<=-2&&y>28&&y<=35)return 'mine';
 if(Math.abs(a)<=5.75&&y>15&&y<=20.6)return 'vault';
 if(y< -11&&Math.abs(a-14.5)<7.2&&Math.abs(y+15+F(rand(w.s,z,87)*4))<4.8)return 'garden';
 if(ridge.peak&&Math.abs(x-ridge.base-28.5)<5.8&&y<=-ridge.peak+5&&y>-ridge.peak-7)return 'summit';
 if(plan.village&&Math.abs(a)<15&&y>=-9&&y<2)return 'village';
 if(b===6&&Math.abs(a)<7&&y>=3&&y<9)return 'wreck';
 if(b>0&&b<8&&b!==6&&Math.abs(a)<7.3&&y>=-10&&y<=2.5)return sites[b][0];
 return ''
}

// Coordinates are local to a 64-column planning window. Features reserve space
// independently, so a window need not contain a gateway, a mountain or a village.
function frontier(s){
 const g=geography(s);
 const routes=[];
 for(const dir of [1,-1]){
  let z=0;
  for(let j=0;j<10;j++){
   z+=1+F(rand(s,dir,1412+j)*1.7);
   routes.push([dir*z,rand(s,dir*z,173)])
  }
 }
 routes.sort((a,b)=>Math.abs(a[0])-Math.abs(b[0])||a[1]-b[1]);
 g.zones=routes.map(row=>row[0]);
 g.offsets=g.zones.map(z=>F(rand(s,z,174)*51)-25);
 g.firstTown=rand(s,0,177)<.14;
 g.nearTown=(rand(s,0,178)<.5?-1:1)*(1+F(rand(s,0,179)*3));
 g.highland=-Math.sign(g.nearTown)*(2+F(rand(s,0,180)*4));
 return g
}
const frontierPlans=new Map();
function frontierPlan(w,z){
 const tag=w.s+':'+!!w.hollows+':'+z;
 if(frontierPlans.has(tag))return frontierPlans.get(tag);
 const base=z*64,b=bio(w,base),R=i=>rand(w.s,z,2200+i);
 const gate=z&&hallIndex(z,w)>=0?hallDoor(z,w)-base:null;
 const p={base,z,b,gate,caves:[],lots:[],village:false,peak:0,city:false,rift:false,rock:new Array(64),layers:new Array(64),height:new Int8Array(64)};
 const free=(x,r)=>x-r>=-31&&x+r<=30&&!reserved.some(([u,n])=>Math.abs(x-u)<r+n+1);
 const reserved=[];
 if(gate!=null)reserved.push([gate,1]);
 if(!z){
  reserved.push([0,7]);
  p.firstTree=[-4,-3,3,4,5][F(R(109)*5)]
 }
 const choose=(chan,r,lo=-31+r,hi=30-r)=>{
  const cells=[];for(let x=lo;x<=hi;x++)if(free(x,r))cells.push(x);
  if(cells.length){const x=cells[F(R(chan)*cells.length)];reserved.push([x,r]);return x}
 };
 function noise(x,n,i){
  const k=F(x/n),v=x/n-k,f=v*v*(3-2*v);
  return 2*((1-f)*rand(w.s,k,111+i)+f*rand(w.s,k+1,111+i))-1
 }
 const wantTown=z?(z===w.geo.nearTown||z!==w.geo.highland&&b!==6&&(b===0||R(2)<.087)):w.geo.firstTown;
 if(wantTown){
  if(!z)reserved.length=0;
  let center=z?choose(3,14):F(R(3)*5)-2;
  if(center==null)center=gate<0?15:-16;
  p.village=true;p.site=center;p.siteId='village';
  p.lots=[center-10+F(R(91)*2),center,center+9+F(R(92)*2)];
  reserved.push([center,14])
 }
 if(!p.village&&(b!==6||z===w.geo.highland)&&(R(5)<(b===2?.8:.36)||z===w.geo.highland)){
  const high=z===w.geo.highland||R(6)<.45;
  let center=choose(7,high?14:10);
  if(center==null&&z===w.geo.highland)center=gate<0?15:-16;
  if(center!=null){
   p.peak=(high?14:6)+F(R(8)*(high?8:7));p.city=high;p.center=center;
   p.ridge={base:base+center-28,peak:p.peak,city:p.city};
   reserved.push([center,14]);
  }
 }
 if(p.peak===0)p.ridge={base:base-28,peak:0,city:false};
 if(!p.village&&z&&b>0&&b<8&&!(p.peak&&b===6)&&(b===6||R(9)<.75)){
  const x=choose(10,7);
  if(x!=null){p.site=x;p.siteId=sites[b][0]}
 }
 if(b!==6&&R(11)<(z?.29:.13)){
  const x=choose(12,3);
  if(x!=null){p.rift=true;p.pit=x}
 }
 const caveCount=b===6?0:R(13)<.22?2:!z||R(14)<.74?1:0;
 for(let j=0;j<caveCount;j++){
  const u=20+j*12,wide=2+F(R(u)*4),mid=choose(u+1,Math.ceil(wide/2)+1);
  if(mid==null)continue;
  const lip=mid-F(wide/2),depth=R(u+2)<.22?64:8+F(R(u+3)*44);
  const c={lip,wide,depth,kind:F(R(u+4)*8),side:mid<0?1:-1,frame:1+F(R(u+5)*4),turns:[],reach:4+F(R(u+6)*16)};
  p.caves.push(c)
 }
 p.cave=p.caves[0]||null;
 p.sky=R(49)<.29?{x:-23+F(R(50)*45),y:-15-F(R(51)*12)}:null;
 if(p.peak&&p.sky&&Math.abs(p.sky.x-p.center)<15)p.sky=null;
 for(let a=-32;a<=31;a++){
  const x=a+base,i=a+32;
  let h=Math.round(noise(x,20,0)*4+noise(x,8,1)*1.9+noise(x,4,2)*.7);
  if(b===6&&!p.village&&!p.peak)h=Math.min(8,Math.max(0,Math.min(31-Math.abs(a),6+Math.round(noise(x,8,3)*2))));
  if(p.site!=null&&Math.abs(a-p.site)<= (p.village?14:7))h=p.siteId==='wreck'?7:0;
  if(!z&&Math.abs(a)<=7||p.rift&&Math.abs(a-p.pit)<=3||p.caves.some(c=>a>=c.lip-1&&a<=c.lip+c.wide))h=0;
  if(p.peak&&Math.abs(a-p.center)<=14){
   const d=Math.abs(a-p.center),side=a<p.center?0:1;
   h=-Math.round(p.peak*clamp((14-d)/(11+R(53+side)*3),0,1));
   if(d>1&&d<13&&R(550+d+side*15)<.28)h+=1
  }
  p.height[i]=h
 }
 // Smooth both ways while retaining flat foundations. No unscalable cliffs at chunk seams.
 for(let pass=0;pass<2;pass++){
  const d=pass?-1:1;
  for(let i=pass?63:0;i>=0&&i<64;i+=d){
   const a=i-32;
   if(p.village&&Math.abs(a-p.site)<=14||p.siteId==='wreck'&&Math.abs(a-p.site)<=7||p.peak&&Math.abs(a-p.center)===14||!z&&Math.abs(a)<=7||p.rift&&Math.abs(a-p.pit)<=3||p.caves.some(c=>a>=c.lip-1&&a<=c.lip+c.wide))continue;
   const prev=p.height[i-d]??0;p.height[i]=clamp(p.height[i],prev-2,prev+2)
  }
 }
 if(!z&&!p.village){
  for(let u=-7;u<=7;u++){
   if(u===-5||Math.abs(u)<=1||u===p.firstTree)continue;
   const h=Math.round((R(111+u+7)-.5)*Math.min(2,(Math.abs(u)-1)*.65));
   p.height[32+u]=h
  }
 }
 // Stable entry shelf for every arch, kept clear of authored structure tiles.
 if(gate!=null){const h=p.height[gate+32];for(let i=-1;i<=1;i++)p.height[gate+32+i]=h}
 if(p.peak)p.ridge.peak=p.peak=-p.height[p.center+32];
 p.under=-20+F(R(58)*41);
 p.portal=R(59)<.31;
 if(w.hollows)carveHollows(w,p);else carveRoutes(w,p);
 if(frontierPlans.size>=48)frontierPlans.delete(frontierPlans.keys().next().value);
 frontierPlans.set(tag,p);return p
}
// Each hollow has its own descending path, a broken upper gallery, and three numbered bells.
// Plans are pure seed data. Only the bell progress and chest changes live in the save.
const tones=['tone0','tone1','tone2'];
const hollowsBook=['siltCourt','prismQuarry','rootChapel','ashGallery'];
function carveHollows(w,p){
 const c=p.caves[0];
 if(!c||p.z&&c.depth<16)return carveRoutes(w,p);
 let lo=-31,hi=30;
 for(const [mid,r] of [[p.pit,2],[p.city?p.center:undefined,14]]){
  if(mid==null)continue;
  if(mid<c.lip)lo=Math.max(lo,mid+r+1);else hi=Math.min(hi,mid-r-1)
 }
 if(hi-lo<22)return carveRoutes(w,p);
 const R=i=>rand(w.s,p.z,9100+i),r=Math.min(F((hi-lo)/2),14+F(R(1)*14));
 const cx=lo+r+F(R(2)*(hi-lo-2*r+1)),y=24+F(R(3)*12),h=11+F(R(4)*Math.min(9,y-18)),style=F(R(5)*4);
 const a=p.hall={x:cx,y,r,h,style,bells:[],loot:cx,walk:[],npc:style%2?'masker':'snail'};
 const mark=(x,v,t='')=>{if(x>=lo&&x<=hi&&v>=0&&v<65)(p.rock[x+32]??=[])[v]=t};
 const safe=(x,v)=>{if(p.rock[x+32]?.[v]!=='ladder')mark(x,v)};
 if(p.caves.length>1||c.depth>y+5){
  const more={...p,caves:p.caves.slice(1),vaults:[]};
  if(c.depth>y+5)more.caves.push({...c,lip:clamp(cx+r-2,-27,26),wide:2,side:-1,start:y});
  carveRoutes(w,more);p.vaults=more.vaults
 }
 c.depth=Math.max(c.depth,y);
 // The sides slope up into the roof. Small galleries hang high over an open floor.
 const edge=R(6)<.5?1:-1,ledge=F(r*.55),stone=['brick','basalt','wood','brick'][style];
 for(let u=-r;u<=r;u++){
  const x=cx+u,high=F((h-4)*Math.sqrt(1-(u/(r+1))**2)+4-R(70+u)*2),top=y-high;
  mark(x,top,R(100+u)<.14?'gem':'stone');
  for(let j=top+1;j<y;j++)mark(x,j);
  mark(x,y,R(160+u)<.18?'ore':stone);
  if(Math.abs(u)<3)mark(x,y,'brick');
  if(Math.abs(u)===r-1)mark(x,y-1,'lantern');
  if(Math.abs(u)===F(r*.39))mark(x,y-1,'spike');
  if(Math.abs(u)<r-3&&R(202+u)<.19)mark(x,top+1,R(260+u)<.4?'gem':'stone')
 }
 // Broken stairs and two balconies. Players can jump two tiles at a time in either direction.
 for(const d of [-1,1]){
  const steps=d===edge?3:2;
  for(let j=1;j<=steps;j++){
   const px=cx+d*(ledge+(steps-j)*2),py=y-2*j;
   for(let t=j===steps?-2:0;t<2;t++){
    const x=px+d*t;mark(x,py,stone);
    for(let m=1;m<=3;m++)mark(x,py-m)
   }
   a.walk.push([px,py]);
   if(j===steps){a.bells.push([px,py-1]);mark(px-d*2,py-1,'torch')}
  }
 }
 // A sloping passage with landings opens onto a broken bridge. Pick an end
 // far enough away for a walkable one-tile rise and leave clearance above the player.
 const start=9+F(R(7)*2),entry=y-10;
 const ends=[cx-r+2,cx+1,cx+r-(c.depth>y+5?3:2)].filter(u=>Math.abs(u-c.lip)>=entry-start);
 const goal=ends[F(R(8)*ends.length)]??(cx<c.lip?cx-r+2:cx+r-2);
 for(let z=0;z<c.wide;z++){
  const len=start-F(z*(start-2)/c.wide);
  for(let i=0;i<len;i++)mark(c.lip+z,i,z&&i?'':'ladder');
  mark(c.lip+z,len,'stone')
 }
 let floor=start;
 const length=Math.abs(goal-c.lip),dir=Math.sign(goal-c.lip);
 for(let j=0;j<=length;j++){
  const x=c.lip+j*dir,remaining=length-j;
  if(j&&floor<entry&&(remaining<entry-floor||R(350+j)<(entry-floor)/(remaining+1)))floor++;
  const high=4+F(R(600+j)*4);
  for(let m=1;m<=high;m++){
   if(floor-m<=(m<=3?1:Math.max(1,p.height[x+32])))break;
   if(floor-m===4&&!p.z&&x>=-2&&x<=7)break;
   safe(x,floor-m)
  }
  if(j<length){
   mark(x,floor,Math.abs(x-cx)<r&&floor>y-h?'wood':j%11===5?'ore':'stone');
   if(j%10===5)mark(x,floor-1,'torch')
  }
  c.turns.push([x,floor])
 }
 for(let j=floor-1;j<y;j++)mark(goal,j,'ladder');
 if(c.depth>y+5){
  const u=cx+r-2;
  for(let j=y;j<Math.min(c.depth,y+5);j++)mark(u,j,'ladder')
 }
 // Small rooms need clear headroom on the upper balconies.
 for(const [u,j] of a.walk)for(let i=-1;i<=1;i++)for(let k=1;k<=2;k++)safe(u+i,j-k);
 // Restore authored landings after intersecting a side tunnel.
 for(const [u,j] of a.walk){mark(u,j,stone);mark(u,j-1);mark(u,j-2)}
 a.bells.splice(1,0,[cx+edge*3,y-1]);
 if(R(9)<.5)a.bells.reverse();
 for(const [i,[u,j]] of a.bells.entries()){mark(u,j,tones[i]);mark(u,j-1);mark(u,j+1,'brick')}
 mark(cx,y-1,'relic');mark(cx,y-2);mark(cx-edge*3,y-1,'relic');
 for(const mouth of p.caves){
  for(let j=0;j<mouth.wide;j++)mark(mouth.lip+j,0,'ladder')
 }
 (p.vaults??=[]).push({x:cx-edge*3,y})
}
function hollowChest(w,x,y){
 if(!w.hollows||y<20||y>36)return;
 const z=zone(x),a=terrain(w,z).hall;
 if(a&&x===z*64+a.loot&&y===a.y-1)return a
}
const hollowLocked=(w,x,y)=>!!hollowChest(w,x,y)&&w.chords?.[zone(x)]!==3;
function sing(w,p,x,y,t){
 const z=zone(x),a=terrain(w,z).hall,i=tones.indexOf(t),n=w.chords?.[z]||0;
 if(!a||a.bells[i][0]+z*64!==x||a.bells[i][1]!==y)return;
 if(n===3)return say(p,'unlatched');
 if(n!==i)return say(p,'nextTone','',n+1);
 (w.chords??={})[z]=n+1;xp(p,6);say(p,n===2?'unlatched':'nextTone','',n===2?0:n+2)
}
function hallPopulation(w,p,plan){
 const {base,z,hall:a}=plan,cx=base+a.x,y=a.y;
 if(Math.hypot(p.x-cx,p.y-y)>54)return;
 const guard=[['beetle','spider','mimic'],['wisp','beetle','bat'],['spider','fuse','thorn'],['imp','golem','bat']][a.style];
 for(const [j,u] of [-2,-a.r+3,-6,5,a.r-3].entries()){
  const tag=z+'/'+j,x=cx+u,k=j?guard[(j-1)%3]:a.npc;
  if(w.mobs.some(m=>m.cavernPost===tag)||w.guardRest?.[tag]>w.age||!canAppear(w,x+.5,y,j>0))continue;
  const m=spawn(w,k,x,y);m.cavernPost=tag;m.homeX=m.x;
  if(j){m.hp=m.max=Math.ceil(m.hp*1.2);(w.guardRest??={})[tag]=w.age+95}
 }
}

function carveRoutes(w,p){
 const mark=(x,y,t='')=>{
  if(x< -31||x>30||y<0||y>64)return;
  (p.rock[x+32]??=[])[y]=t
 };
 for(const [j,c] of p.caves.entries()){
  const R=k=>rand(w.s,p.z,4800+500*j+k);
  let x=c.lip,y=c.start||0,d=c.side,n=0;
  const shaft=(a,b,h,width)=>{
   for(let v=b;v<h;v++)for(let u=0;u<width;u++)mark(a+u,v,!u||!v?'ladder':'');
   for(let u=0;u<width;u++)mark(a+u,h,'stone');
   c.turns.push([a,h])
  };
  while(y<c.depth){
   const i=n++*9,ny=Math.min(c.depth,y+5+F(R(i)*10)),width=n===1?c.wide:1+F(R(i+1)*3);
   shaft(x,y,ny,width);
   const len=3+F(R(i+2)*c.reach),end=clamp(x+d*len,-28,27);
   let dy=0;
   const h=3+F(R(i+3)*4);
   for(let u=x;;u+=d){
    if(u!==x&&u!==end&&ny<c.depth-2)dy=clamp(dy+F(rand(w.s,u,p.z*311+ny)*3)-1,-1,1);
    const floor=ny+dy;
    for(let k=1;k<=h+F(rand(w.s,u,ny)*3);k++)if(floor-k>Math.max(1,p.height[u+32]+1)&&p.rock[u+32]?.[floor-k]!=='ladder')mark(u,floor-k);
    mark(u,floor,R(250+u+n*5)<.12?'ore':'stone');
    if(u===end)break
   }
   if(ny>8&&R(i+4)<.74){
    const radius=3+F(R(i+5)*8),depth=3+F(R(i+6)*6),center=F((x+end)/2);
    for(let u=-radius;u<=radius;u++){
     const q=center+u,high=F(depth*Math.sqrt(1-(u/radius)**2));
     for(let k=1;k<high;k++)if(ny-k>4&&p.rock[q+32]?.[ny-k]!=='ladder')mark(q,ny-k);
     if(high>4&&rand(w.s,q,ny+137)<.35)mark(q,ny-high+1,'gem')
    }
    if(ny>=16&&!p.mine&&R(i+7)<.52){
     const cx=clamp(center,-25,25);
     p.mine={x:cx,y:ny};
     for(let a=cx-5;a<=cx+5;a++){
      mark(a,ny,'wood');mark(a,ny-5,'wood');
      for(let k=1;k<=4;k++)if(p.rock[a+32]?.[ny-k]!=='ladder')mark(a,ny-k)
     }
     mark(cx-4,ny-1,'lantern');mark(cx+4,ny-1,'bench')
    }
   }
   x=end;y=ny;d=R(i+8)<.7?-d:d;
  }
  if(c.depth>=64){
   for(let u=-3;u<=3;u++)mark(x+u,64,'lava')
  }else if(c.depth>=10){
   const cx=clamp(x,-26,26);
   for(let a=cx-2;a<=cx+2;a++){mark(a,y,'brick');for(let i=1;i<=3;i++)mark(a,y-i)}
   mark(cx,y-1,'relic');(p.vaults??=[]).push({x:cx,y})
  }
 }
}
function frontierTile(w,x,y){
 const z=zone(x),a=x-64*z,plan=frontierPlan(w,z),i=a+32,b=plan.b,h=plan.height[i],d=y-h;
 const {site,gate,sky,pit,ridge}=plan;
 if(w.hollows&&gate===a&&d===0)return 'brick';
 if(gate===a&&d<0&&d>=-3)return d===-1?'waydoor':b===6&&h>0&&y>=0?'water':'';
 if(plan.city&&x>=ridge.base+14&&x<=ridge.base+42){
  const t=cityTile(ridge,x,y);if(t!==undefined)return t
 }
 if(plan.rift&&Math.abs(a-pit)<=2&&y>=0&&y<=66)return y>=65?'lava':Math.abs(a-pit)===2?(y%9===4?'ore':'basalt'):'';
 if(sky&&Math.abs(a-sky.x)<=5&&y>=sky.y-1&&y<=sky.y+2){
  if(y===sky.y-1)return a===sky.x?'relic':Math.abs(a-sky.x)===4?'lantern':'';
  return y===sky.y?'grass':'stone'
 }
 if(!z&&y===-1){
  if(a===-5)return 'obelisk';
  if(a===(plan.village?4:plan.firstTree))return 'tree'
 }
 if(plan.village&&Math.abs(a-site)<=14){
  if(y===-5&&plan.lots.some(q=>Math.abs(a-q)<=3))return 'wood';
  if(y<0&&y>=-8){
   if(y===-1&&plan.lots.includes(a))return 'cottage';
   if(y===-1)return a===site-12?'bed':a===site-8?'bench':a===site+12?'furnace':a===site+7?'lantern':'';
   return ''
  }
 }else if(site!=null&&Math.abs(a-site)<=6){
  const u=a-site;
  if(y===h-1&&u===3)return 'relic';
  if(b!==6&&y<0&&(y===-6||Math.abs(u)===6&&y>-6&&y< -2))return b===3?'wood':'brick';
  if(b===6&&y>=4&&y<7&&Math.abs(u)===5)return 'wood'
 }
 if(!z&&y===4&&a>=-2&&a<=7)return a>=4?'ore':'stone';
 if(y>=0&&y<65&&plan.rock[i]?.[y]!==undefined)return plan.rock[i][y];
 if(plan.portal&&Math.abs(a-plan.under)<=5&&y>=62&&y<=65){
  if(y===65)return 'stone';if(y===64&&a===plan.under)return 'gate';return ''
 }
 if(y>=65&&y<69)return 'lava';
 if(y>=58&&y<65)return '';
 if(d<0){
  if(b===6&&y>=0)return 'water';
  if(d===-1&&(!z&&Math.abs(a)<7?false:rand(w.s,x,811)<.17)&&!plan.caves.some(q=>a>=q.lip-1&&a<=q.lip+q.wide)&&(!plan.city||x!==ridge.base+14))return 'tree';
  return ''
 }
 if(d===0)return b===1||b===6?'sand':b===7?'violet':b===2&&z?'ice':'grass';
 if(d<4)return b===1?'sand':'dirt';
 // Layered density produces local galleries independently of the walkable entrance graph.
 const q=rand(w.s,x,y),n=w.s%9871;
 if(y>6&&y<55&&d>6){
  const v=Math.sin(x*.132+n*.8+Math.sin(y*.17))+Math.sin(y*.28+n*.11)+.61*Math.sin(x*.34+y*.15+n)+.35*Math.cos(y*.73-x*.23+n*.03);
  if(v>1.53)return y>43&&v>2.21?'lava':''
 }
 return q<.039?'gem':q<.16?'ore':b===5&&q>.75?'basalt':'stone'
}
function surfaceSite(w,x,y){
 const p=terrain(w,zone(x)),a=x-p.base;
 if(insideCity(w,x,y))return 'bellcity';
 if(p.rift&&Math.abs(a-p.pit-.5)<2.2&&y>=-2&&y<67)return 'rift';
 if(p.peak&&Math.abs(a-p.center)<5&&Math.abs(y+p.peak)<6)return 'summit';
 if(p.sky&&Math.abs(a-p.sky.x)<6&&Math.abs(y-p.sky.y)<4)return 'garden';
 if(p.hall&&Math.abs(a-p.hall.x)<=p.hall.r+1&&y>p.hall.y-p.hall.h&&y<p.hall.y+1)return hollowsBook[p.hall.style];
 if(p.mine&&Math.abs(a-p.mine.x)<6&&Math.abs(y-p.mine.y)<5)return 'mine';
 if(p.vaults?.some(q=>Math.abs(a-q.x)<4&&Math.abs(y-q.y)<4))return 'vault';
 if(p.portal&&Math.abs(a-p.under)<6&&y>=60&&y<67)return 'gate';
 if(p.site!=null&&Math.abs(a-p.site)<(p.village?15:7)&&Math.abs(y-(p.siteId==='wreck'?7:0))<9)return p.siteId;
 return ''
}



// Door-addressed interiors live in their own collision layer. No two cottages share a chest.
const houseNumber=x=>Math.round(x/32);
const homeCenter=x=>houseNumber(x)*32;
function cottageDoor(w,x){
 const a=terrain(w,zone(x));return a.village&&a.lots.includes(x-a.base)
}
function homeTile(x,y){
 const door=houseNumber(x),u=x-32*door;
 if(y>=336||y<=328||Math.abs(u)>=8)return 'wood';
 if(y===335){
  if(u===0)return 'homeExit';
  if(u===-5)return 'bed';
  if(u===5)return Math.abs(door)%2?'furnace':'bench';
  if(u===-3)return 'chest';
  if(u===3)return 'chair'
 }
 if(y===330&&Math.abs(u)===5)return 'lantern';
 return ''
}
function safeArea(w,x,y){
 if(y>=324)return true;
 if(y>=96)return false;
 const a=terrain(w,zone(x));
 return Math.abs(x-.5)<=32&&y<10||a.village&&Math.abs(x-a.base-(a.site??0)-.5)<17&&y<11||protects(w,x,y)
}
const lavaNative=new Set(['golem','wyrm','imp','salamander']);
function clearSight(w,a,b){
 if(!a||!b||!sameMap(a,b))return false;
 const dx=b.x-a.x,dy=b.y-a.y,n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))*4);
 for(let i=1;i<n;i++){
  if(solid(tile(w,a.x+dx*i/n,a.y-.67+dy*i/n)))return false
 }
 return true
}
function sees(w,m,p){
 return !!p&&p.dead<=w.age&&sameMap(m,p)&&distance(m,p)<=10&&!safeArea(w,p.x,p.y)&&!safeArea(w,m.x,m.y)&&clearSight(w,m,p)
}
function mobCanStand(w,x,y){
 const foot=tile(w,x,y),body=tile(w,x,y-.5);
 return solid(foot)&&!collides(w,x,y)&&!['ladder','lava','spike','door','cottage','waydoor','homeExit'].includes(body)&&tile(w,x,y-1.25)!=='ladder'&&tile(w,x,y-1.25)!=='lava'
}
function canAppear(w,x,y,hostile=false){
 const here={x,y};
 if(!mobCanStand(w,x,y)||hostile&&safeArea(w,x,y))return false;
 for(const p of active(w)){
  if(!sameMap(p,here))continue;
  const d=distance(p,here);if(d<=15||hostile&&d<=60&&w.age<(p.started||0)+120)return false
 }
 return !w.mobs.some(m=>!m.gone&&sameMap(m,here)&&distance(m,here)<1.4)
}
const fallLoss=d=>Math.max(0,F((d-4)*5));
function applyMobLoss(w,m,n){
 if(!n||m.gone)return;
 m.hp-=n;m.flash=w.age+.12;
 if(m.hp<=0)kill(w,m,m.boss?active(w).find(a=>sameMap(a,m)):null)
}
function burn(w,m){
 if(m.magmatic||lavaNative.has(m.kind))return;
 if(tile(w,m.x,m.y-.12)==='lava'||tile(w,m.x,m.y-1.1)==='lava')m.scorch=w.age+2;
 if(m.scorch>w.age){
  m.burn=true;
  if(!(m.burnTick>w.age)){applyMobLoss(w,m,12);m.burnTick=w.age+.5}
 }else if(!m.night)m.burn=false
}
function impact(w,p,amount){
 if(p.mount){
  p.mount.hp-=amount;
  if(p.mount.hp<=0){p.mount=null;p.riding=false;say(p,'lostMount')}
 }
 hurt(w,p,amount,null,true)
}
function checkFall(w,p){
 const a=tile(w,p.x,p.y-.44),b=tile(w,p.x,p.y-1.15);
 if(p.sleep||p.dead||a==='ladder'||b==='ladder'||a==='water'||b==='water'||a==='lava'||b==='lava'){
  p.fallTop=null;return
 }
 if(collides(w,p.x,p.y+.06)||tile(w,p.x,p.y+.05)==='ladder'&&Math.abs(p.vy)<.05){
  const n=fallLoss(p.y-(p.fallTop??p.y));p.fallTop=null;
  if(n>0)impact(w,p,n)
 }else p.fallTop=Math.min(p.fallTop??p.y,p.y)
}
function blockedFor(w,m,x,y){
 return collides(w,x,y)||m.evil&&!m.boss&&y<96&&safeArea(w,x,y)
}
function moveMob(w,m,dx,dt,flyY=null,jump=0){
 if(m.gone)return;
 const wet=tile(w,m.x,m.y-.38)==='water';
 const floor=collides(w,m.x,m.y+.035);
 if(dx){
  m.face=Math.sign(dx);
  if(!blockedFor(w,m,m.x+dx,m.y))m.x+=dx;
  else if(flyY===null&&floor&&!blockedFor(w,m,m.x+dx,m.y-1.005)&&!collides(w,m.x,m.y-1.005)){
   m.y=Math.round(m.y)-1;m.x+=dx
  }else m.face=-m.face
 }
 if(flyY!==null){
  const y=m.y+clamp(flyY-m.y,-dt*3.4,dt*3.4);
  if(!blockedFor(w,m,m.x,y))m.y=y;
  m.vy=0;m.fallTop=null;return
 }
 if(floor&&jump&&!(m.hop>w.age)){m.vy=-jump;m.hop=w.age+1.1}
 if(wet)m.fallTop=null;
 m.vy=Math.min(wet?2.1:18,(m.vy||0)+dt*(wet?6:23));
 // Substeps keep thin floors solid even on slower devices.
 const parts=Math.max(1,Math.ceil(Math.abs(m.vy*dt)/.28)),dy=m.vy*dt/parts;
 for(let j=0;j<parts;j++){
  if(collides(w,m.x,m.y+dy)){
   if(dy>0){
    m.y=Math.ceil(m.y-.0011)+0;
    if(!wet)applyMobLoss(w,m,fallLoss(m.y-(m.fallTop??m.y)));
    m.fallTop=null
   }else m.y=Math.floor(m.y-1.35)+1.35;
   m.vy=0;break
  }
  if(!wet)m.fallTop=Math.min(m.fallTop??m.y,m.y);
  m.y+=dy
 }
}
function ordinaryMob(w,m,p,dt,night){
 const now=w.age,kind=m.kind,a=m.animal,d=p?distance(m,p):Infinity;
 if(m.night&&!night&&m.y<=height(w,m.x)+1){m.burn=true;applyMobLoss(w,m,22*dt)}
 else if(m.night&&!(m.scorch>now))m.burn=false;
 if(m.gone)return;
 if(tile(w,m.x,m.y-.2)==='trap'&&m.evil){m.hp-=30*dt;if(m.hp<=0)return kill(w,m,p)}
 const hunt=m.evil&&d<=10;
 m.target=hunt?p.id:'';
 if(kind==='fuse'){
  if(!m.fuseAt&&hunt&&d<3.4)m.fuseAt=now+2;
  if(m.fuseAt){moveMob(w,m,0,dt);if(now>=m.fuseAt&&!m.gone)explode(w,m);return}
 }
 if(m.boss&&p&&hunt){creatureTick(w,m,p,d,dt,false);return}
 if(denizens[kind]&&p)return speciesTick(w,m,p,d,dt,hunt);
 let dir=hunt?Math.sign(p.x-m.x):Math.round(Math.sin(now*.88+m.id*7))*(a?1:.65);
 if(!hunt&&Math.abs((m.homeX??=m.x)-m.x)>9)dir=Math.sign(m.homeX-m.x);
 const movement=species[kind]?.[4],speed=({stomp:.91,charge:2.4,swoop:2.6,glide:1.5,stalk:1.24,skitter:2.3,scurry:1.6,trudge:.45,shamble:.5,flap:1.5,drift:1.35,coil:2.1,inch:1.3,weave:2.1,dart:3.2})[movement]||(a?.84:1.7);
 const swim=kind==='dolphin'||kind==='shark',flying=skyMoves.includes(movement)&&!swim;
 const hop=['hop','leap','bounce','bound'].includes(movement)?movement==='leap'?7:4.2:0;
 let flyY=null;
 if(flying)flyY=(hunt?p.y-.5:(m.originY??=m.y)-1.7)+Math.sin(now*3)*1.1;
 if(swim&&tile(w,m.x,m.y-.34)==='water'){
  flyY=hunt?p.y:(m.originY??=m.y)-2+Math.sin(now)*1.5;
  if(tile(w,m.x+dir*.42,m.y-.5)!=='water')dir=-dir
 }
 moveMob(w,m,dir*dt*speed,dt,flyY,hop);
 if(hunt&&m.cd<=now&&d<1.12&&!m.gone){
  hurt(w,p,Math.ceil((m.tough?12:6)*[.68,1,1.45][w.difficulty]*(1+Math.min(1,Math.abs(p.x)/650+Math.max(0,p.y)/85))),m);m.cd=now+1.24
 }
}
function tickCreature(w,m,players,dt,night){
 if(m.gone)return;
 burn(w,m);if(m.gone)return;
 if(m.kind==='camel')m.food=Math.min(100,(m.food??100)+dt*1.6);
 if(m.iced>w.age){moveMob(w,m,0,dt);return}
 if(m.owner){
  const q=w.people[m.owner];
  if(!q||q.dead>w.age){delete m.owner;m.homeX=m.x}
  else{
   const dr=distance(q,m),follow=!q.away&&dr<=10&&dr>1.4&&clearSight(w,m,q);
   const dx=follow?clamp((q.x-m.x)*2,-5,5)*dt:0;
   const air=skyMoves.includes(species[m.kind]?.[4])||['glider','flutterby'].includes(denizens[m.kind]?.action);
   moveMob(w,m,dx,dt,air?(follow?q.y-1:m.y):null,follow&&q.y<m.y-1?7:0);return
  }
 }
 if(m.npc){
  if(m.village!=null)visit(w,m,players,dt);
  moveMob(w,m,0,dt);return
 }
 if(m.city!=null){guardCity(w,m,players,dt);if(m.kind!=='cantor')moveMob(w,m,0,dt);return}
 if(m.stronghold!=null){controlledBoss(w,m,dt,players);return}
 let target=null,nearest=Infinity;
 for(const a of players){
  if(!sameMap(m,a)||a.dead>w.age)continue;
  const d=distance(m,a);if(d<nearest&&(!m.evil||d<=10&&sees(w,m,a))){target=a;nearest=d}
 }
 ordinaryMob(w,m,target,dt,night)
}
function manageMount(w,p,dt){
 if(!p.riding)return;
 const m=p.mount??={kind:'camel',food:100,hp:14,max:14};
 const length=Math.min(6,Math.abs(p.x-(p.saddleX??p.x)));p.saddleX=p.x;
 const tasks=p.tasks??={};tasks.ride=(tasks.ride||0)+length;
 const was=m.food;
 m.food=clamp(m.food-length*.225+(Math.abs(p.vx)<.08?dt*1.8:0),0,100);
 if(was>15&&m.food<=15)say(p,'tired')
}
function recordBed(w,p){
 const bed=p.restBed;
 if(bed&&tile(w,bed.x,bed.y)==='bed'){
  p.homeBed={...bed};say(p,'boundBed')
 }
 p.restBed=null
}
function returnHome(w,p){
 const b=p.homeBed;
 if(b&&tile(w,b.x,b.y)==='bed'){
  for(const dx of [0,1,-1,2,-2]){
   const x=b.x+dx+.5,y=b.y+1;
   if(!collides(w,x,y)&&solid(tile(w,x,y))&&!['lava','spike'].includes(tile(w,x,y-.5))){
    transit(w,p,F(x),y);return
   }
  }
 }else p.homeBed=null;
 transit(w,p,0,0)
}



// Each 4-tile column contains a bit for each visited vertical band.
function mapKey(p){
 const l=layer(p.y);
 return l===4?'home'+houseNumber(p.x):l===3?'last':l===2?'keep'+citadel(p.x):l===1?'hall'+zone(p.x):'surface'
}
const coordY=(y)=>Math.round((y>=324?336:y>=252?275:0)-y);
const coordX=(x,y)=>y>=324?houseNumber(x):F(x);
function survey(w,p){
 if(p.dead>w.age)return;
 const x=F(p.x/4),y=F((p.y-.2)/4),id=mapKey(p);
 if(p.chartX===x&&p.chartY===y&&p.chartId===id&&p.charted)return;
 p.chartX=x;p.chartY=y;p.chartId=id;
 const area=((p.charted??={})[id]??={bits:{},marks:{}});
 area.last={x:p.x,y:p.y};
 area.name=id==='surface'?'surface':p.y>=324?'cottage':deepMap(p.x,p.y,w)?.id||'caves';
 for(let i=x-3;i<=x+3;i++){
  for(let j=y-2;j<=y+2;j++){
   if((i-x)**2+(j-y)**2>10)continue;
   const k=key(i,Math.floor(j/32));
   area.bits[k]=(area.bits[k]||0)|(1<<(j&31))
  }
 }
 const record=(name,u,v,t='place')=>{
  const k=t+'_'+name+'_'+F(u/20);
  if(!area.marks[k])area.marks[k]={id:name,x:F(u),y:F(v),t}
 };
 if(id==='surface'){
  for(let z=zone(p.x-14);z<=zone(p.x+14);z++){
   const a=terrain(w,z),gate=hallDoor(z,w);
   if(z&&Number.isFinite(gate)&&halls[hallIndex(z,w)]&&Math.hypot(p.x-gate,p.y-height(w,gate))<14)record(halls[hallIndex(z,w)][0],gate,height(w,gate),'arch');
   for(const c of a.caves||(a.cave?[a.cave]:[])){
    if(Math.hypot(p.x-a.base-c.lip,p.y)<13)record('caves',a.base+c.lip,0,'mouth')
   }
   if(a.village&&Math.hypot(p.x-a.base-(a.site??0),p.y)<21)record('village',a.base+(a.site??0),0)
  }
  const spot=structureAt(w,p);if(spot&&spot!=='village')record(spot,p.x,p.y);
  if(Math.abs(p.x)<12&&Math.abs(p.y)<10)record('camp',0,0)
 }else if(p.y<324){
  const r=deepMap(p.x,p.y,w);
  for(const u of r?.gates||[])if(distance(p,u)<13)record(u.t,u.x,u.y,'door')
 }
}

// All creatures are made of articulated pixel parts on the native game grid.
function beast(m,x,y,t){
 const id=m.kind,rec=species[id];if(!rec)return;
 if(m.boss||guardians.some(g=>g[0]===id))return guardianArt(m,x,y,t);
 const [,,,,moveName,pitch,a,b]=rec;
 const phase=t*(4+(pitch%11)*.47)+(m.id||3),f=Math.sin(phase),u=Math.cos(phase),k=Math.round(f*2),j=Math.abs(k),fly=skyMoves.includes(moveName);
 const animal=animals.some(q=>q[0]===id);
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(m.face||1,1);
 const rect=(x,y,w,h,col=a,r=1)=>{panelPixel(x-1,y-1,w+2,h+2,ink,r+1);panelPixel(x,y,w,h,col,r)};
 const stroke=(x,y,x2,y2,col=a,n=1)=>{line(x-1,y-1,x2-1,y2-1,ink,n+2);line(x,y,x2,y2,col,n)};
 const hostile=!animal&&!peopleBook.some(q=>q[0]===id);
 const eye=(x,y,v=animal?ink:'#fff39b')=>{
  box(x,y,2,3,ink);box(x,y,1,1,v===ink?cream:v);
  if(hostile){box(x-2,y-2,3,1,ink);box(x,y-1,3,1,ink);box(x,y,2,1,'#ff4c45');box(x+1,y+1,1,1,'#fff68a')}
 };
 const head=(x,y,r=3,col=a)=>{rect(x-r,y-r,r*2+2,r*2,col);eye(x+1,y-1)};
 const feet=(span=5,high=5)=>{for(let side of [-1,1])stroke(side*span,-high,side*span+k*side,-2,ink,2)};
 const wing=(sx,sy,dx,dy,col)=>{for(let i=0;i<3;i++)stroke(sx,sy+i*2,dx-i*Math.sign(dx)*2,dy+i*4,col,2)};
 if(id==='snail'){
  rect(-10,-5,19,5,a);rect(-9,-14+j,13,12,'#9f5737',3);rect(-7,-12+j,9,8,b,2);
  box(-5,-10+j,4,5,cocoa);box(-5,-10+j,2,3,cream);rect(4,-10,6,7,a);
  for(let i of [5,9]){stroke(i,-9,i+k,-15,a);rect(i+k-1,-16,3,3,b);eye(i,-9,cream)}
  stroke(-4,-15,-4,-20,cocoa);rect(-6,-23,5,6,gold);box(-5,-22,2,3,cream);c.restore();return
 }
 if(id==='masker'){
  c.translate(0,k-3);rect(-6,-15,13,13,a);rect(-4,-19,10,9,b);
  for(let i of [-1,1]){stroke(1+i*3,-19,i*7,-23,cream,2);box(1+i*3,-16,2,3,ink);stroke(i*3,-4,i*6,-2+j,teal,2)}
  box(0,-13,3,1,cocoa);rect(-7,-10,15,3,'#553357');dotStar(1,-8,cream);c.restore();return
 }
 if(denizens[id]){
  const {form,i}=denizens[id],pale='#fff1c2';
  if(m.duck)c.scale(1,.54);
  if(animal){
   const avian=['bird','owl','moth'].includes(form),horned=['ram','deer','goat'].includes(form);
   if(avian){
    for(const d of [-1,1])wing(1,-10,12*d,-9+d*k*2-(form==='moth'?6:3),b);
    rect(-5,-13,10,11,a,3);rect(-5,-17,12,9,b,3);
    if(form==='owl')for(let d of [-1,1]){rect(1+3*d-2,-15,4,4,pale);eye(1+3*d,-14)}
    else if(form==='moth')for(let d of [-1,1])stroke(0,-15,6*d,-21,cream);
    else{rect(6,-12,5,2,gold);box(-3,-18,4,2,red)}
    eye(3,-14);box(0,-6,2,3,cream)
   }else if(form==='seal'||form==='gecko'){
    rect(-9,-8,16,7,a,3);stroke(-8,-5,-14,-5+k,b,2);head(6,-9+j,4,b);
    stroke(0,-5,3+k,-1,b,2);for(let z=-6;z<4;z+=4)box(z,-6,2,1,pale)
   }else{
    for(const d of [-1,1])stroke(d*4,-6,d*(4+k),-2,a,2);
    const long=['fox','cat','mouse'].includes(form);
    stroke(-6,-9,long?-13:-10,long?-14+k:-7+k,b,form==='fox'?5:2);
    rect(-7,-13,14,9,a,3);rect(0,-16-j,10,10,b,3);
    if(horned)for(const d of [0,6]){
     stroke(d+1,-15-j,d-1,-21-j,form==='ram'?cream:gold,2);
     stroke(d-1,-20-j,d+3,-19-j,pale);
     if(form==='deer')stroke(d,-19-j,d+1,-23-j,pale)
    }
    else if(form==='mouse'||form==='mole'){rect(-1,-18-j,6,5,a,2);box(1,-17-j,2,3,'#ed8c9b')}
    else if(form==='boar'){rect(7,-10-j,5,4,'#fb9797');box(10,-14-j,2,5,pale)}
    else for(const z of [0,7]){const h=form==='rabbit'?8:form==='dog'?2:4;rect(z,-15-j-h,3,h,b);box(z+1,-14-j-h,1,h-1,'#ffb59e')}
    eye(6,-13-j);box(8,-9-j,3,2,ink);
    if(i%3===0)box(-5,-11,4,3,b);else for(let u=-5;u<0;u+=3)box(u,-12,1,4,pale)
   }
  }else if(['wasp','hawk','bat'].includes(form)){
   for(let d of [-1,1]){wing(0,-11,13*d,-13-4*k,b);stroke(d*8,-11-2*k,16*d,-11-4*k,a,2)}
   rect(-6,-17,13,14,a,3);box(-5,-9,10,2,b);box(-4,-6,8,1,b);
   if(form==='wasp')stroke(0,-5,-3,-1,cream,2);
   if(form==='bat')for(let d of [-1,1])rect(d*5-1,-20,2,5,a);
   if(form==='hawk')rect(3,-13,6,3,gold);
   eye(2,-14,red);eye(-3,-14,red)
  }else if(form==='clock'||form==='wheel'){
   rect(-9,-19,18,18,a,5);rect(-6,-16,12,12,b,4);
   for(let q=0;q<8;q++){const angle=q*.785+phase*.5;rect(Math.cos(angle)*9-1,-11+Math.sin(angle)*9,3,3,b)}
   stroke(0,-10,5*f,-10+5*u,ink,2);if(form==='clock')stroke(0,-10,-3,-13,ink,2);dotStar(0,-10,cream)
  }else if(form==='hound'||form==='jaw'){
   feet(6,7);rect(-9,-13,18,9,a,3);rect(2,-18,10,11,b,3);rect(5,-11+j,9,4,ink);
   for(let q=-6;q<9;q+=4){box(q,-15,2,4,b);box(Math.max(q,4)+3,-10+j,2,3,cream)}
   eye(9,-16,red)
  }else{
   feet(4,6);rect(-6,-17,13,13,a,3);box(-5,-8,11,2,b);
   rect(-7,-22+j,15,11,a,3);box(-5,-18+j,12,4,ink);box(-2,-17+j,2,2,b);box(4,-17+j,2,2,b);
   if(form==='mage'||form==='flower'||form==='lamp'){
    stroke(10,-3,10,-22+k,cocoa,2);rect(8,-24+k,5,5,b);dotStar(10,-22+k,cream);
    if(form==='lamp')rect(-5,-28+j,10,6,amber);
    else if(form==='flower')for(let d=-2;d<=2;d++)rect(d*4-2,-27+j+Math.abs(d)*2,5,6,b);
    else{for(let q=0;q<5;q++)box(-7+q,-22+j-q*2,15-q*3,2,b);sq(-9,-22+j,19,2,'#bc82cb')}
   }else if(form==='jester'||form==='mask'){
    for(let d of [-1,1]){stroke(3*d,-21,8*d,-27+k,b,3);dotStar(9*d,-27+k,gold)}
    box(-5,-13+j,11,2,cream);dotStar(0,-7,b)
   }else{
    rect(-8,-24+j,17,5,b);box(-6,-24+j,10,1,cream);
    if(form==='pirate'){rect(-5,-27+j,10,6,ink);dotStar(0,-24+j,cream);box(3,-18+j,4,5,cocoa)}
    else box(-1,-27+j,3,9,red);
    stroke(8,-4,12,-17+k,cocoa,2);
    if(form==='axe')rect(8,-21+k,8,6,ice);else stroke(12,-16+k,13,-24+k,b,2)
   }
  }
  c.restore();return
 }
 if(villageRoles.includes(id)){
  const skin=id==='baker'?3:id==='joiner'?1:2;
  hero(skin,0,0,1,t,m.walking?1:0);
  if(id==='baker'){
   rect(-6,-23,13,5,cream);rect(-7,-26,6,5,'#fffdee',2);rect(-3,-28,7,7,'#fffdee',2);rect(3,-26,6,5,'#fffdee',2);
   box(-6,-22,13,2,a);box(-3,-8,7,4,cream);sq(5,-10+j,7,4,amber);box(6,-10+j,5,2,gold)
  }else if(id==='joiner'){
   rect(-7,-23,13,5,a);sq(-8,-20,17,2,'#ffc063');box(-4,-10,8,2,b);
   stroke(6,-5,10,-14+k,cocoa,2);rect(7,-15+k,7,4,'#8589ac');box(8,-15+k,6,1,ice)
  }else{
   rect(-8,-23,16,5,a);rect(-5,-26,10,3,teal);
   box(-6,-20,14,2,b);dotStar(1,-22,cream);stroke(8,-2,10,-19,cocoa,2);
   rect(8,-21+k,5,6,gold);box(9,-20+k,3,4,cream)
  }
  c.restore();return
 }
 if(id==='bellknight'){
  const swing=m.ring>w?.age,off=swing?-6:0;
  for(const d of [-1,1]){
   const foot=d*5+k*d;
   rect(foot-3,-9,6,9,'#263352');box(foot-3,-4,6,2,b);
  }
  c.translate(0,-j);
  for(let n=0;n<6;n++)box(-10-n,-22+n*3+Math.round(f*n*.4),9,4,n%2?'#902758':'#cf4d5d');
  rect(-9,-22,18,15,a,3);box(-8,-20,16,3,b);box(-8,-11,16,2,'#a86834');box(-5,-15,11,2,'#6679a0');
  rect(-11,-22,9,8,'#556e94',2);box(-10,-21,7,2,gold);
  rect(-7,-31,16,12,a,4);rect(-3,-35,6,4,b,2);
  box(-4,-28,13,5,'#131a38');box(0,-27,3,2,teal);box(6,-27,2,2,teal);
  box(-7,-23,17,2,b);box(-6,-23,7,1,cream);box(-5,-30,2,4,'#788ab3');
  stroke(9,-5,14,-20+off+k,cocoa,3);rect(9,-22+off+k,12,9,a,2);
  box(10,-22+off+k,10,2,b);box(10,-16+off+k,10,2,b);
  dotStar(15,-18+off+k,swing?cream:teal);rect(8,-12,5,5,b);dotStar(1,-16,swing?gold:ice);
  c.restore();return
 }
 if(id==='cantor'){
  c.translate(0,k);
  for(const d of [-1,1]){
   for(let h=0;h<3;h++){
    const x=d*(10+3*h),y=-16-h*3+Math.round(u*h*2);
    stroke(x,y,x+d*3,y-6,b,2);stroke(x,y+1,x-d,y+7,a,2);
    box(x,y,2,2,cream)
   }
   stroke(d*4,-8,d*6,-2+j,teal,2);box(d*6,-1+j,2,2,b)
  }
  rect(-6,-22,13,14,a,4);rect(-8,-12,17,4,b);rect(-5,-18,11,5,'#123750');
  box(-3,-17,2,2,gold);box(3,-17,2,2,gold);box(-4,-11,9,2,teal);
  rect(-6,-28,13,3,gold);box(-3,-27,7,1,ink);dotStar(0,-23,b);
  if(m.ring>w?.age)for(let n=0;n<7;n++)dotStar(Math.cos(n*.9+t)*20,Math.sin(n*.9+t)*18-14,cream);
  c.restore();return
 }
 if(m.npc||peopleBook.some(q=>q[0]===id)){
  c.scale(m.face||1,1);hero(id==='scout'?3:id==='miner'?0:1,0,0,1,t,0,id==='miner'?'armor':'');
  if(id==='miner'){rect(-8,-22,16,5,gold);box(-8,-19,18,2,amber);sq(0,-22,4,4,cream);c.drawImage(iconCanvas('pick'),5,-14+k,13,13)}
  if(id==='scout'){rect(-6,-22,13,4,'#db9948');rect(-9,-20,19,2,'#ffe398');c.drawImage(iconCanvas('map'),4,-12+u,11,10)}
  c.restore();return
 }
 switch(id){
 case 'cow':case 'sheep':case 'camel':case 'yak':case 'fennec':case 'wolf':case 'tapir':case 'otter':{
  const big=id==='cow'||id==='yak'||id==='camel',span=big?8:5,h=id==='camel'?10:big?7:4,base=-h-5-(id==='wolf'?j*2:id==='otter'?0:j/2);
  for(let i of [-1,1]){stroke(i*span-1,base+2,i*span-1-k*i,-3,b,2);stroke(i*span,base+1,i*span+k*i,-3,a,3);box(i*span+k*i,-2,3,2,ink)}
  stroke(-span,base,-span-5,base-1+k,b,id==='wolf'||id==='fennec'||id==='otter'?3:1);
  rect(-span-2,base-4,span*2+4,big?10:8,a,2);
  box(-span+1,base-4,span+2,1,'#ffffff88');
  let yh=base-2,xh=span+2;
  if(id==='sheep')for(let n=-6;n<7;n+=4)panelPixel(n,base-5+Math.abs(n%4)*.4,5,7,m.yieldAt>w?.age?'#d0b695':cream);
  if(id==='cow'){box(-6,base-4,5,6,b);box(1,base,5,4,b);box(-3,base+5,6,2,'#ff95a1');yh+=Math.max(0,Math.sin(phase*.32))*5}
  if(id==='wolf'||id==='fennec'){yh-=1;for(const e of [-3,2]){rect(xh+e,yh-(id==='fennec'?8:6),2,id==='fennec'?6:4,a);box(xh+e,yh-5,1,2,b)}}
  if(id==='camel'){
   rect(-5,base-8,10,7,a,2);box(-6,base-5,10,5,'#a53f38');box(-5,base-3,8,1,gold);
   stroke(7,base,11,base-10+u,a,4);yh=base-11+u;xh=13
  }
  if(id==='yak'){for(let n=0;n<6;n++)box(-8+3*n,base+2,2,5+F(2*rand(n,8)),cocoa);yh+=k}
  if(id==='tapir'){box(-4,base-3,6,6,b);yh+=k}
  if(id==='otter'){yh+=u;box(-4,base+1,8,2,b)}
  if(big&&id!=='camel'){stroke(xh-2,yh-2,xh-5,yh-6,cream,2);stroke(xh+2,yh-2,xh+5,yh-6,cream,2)}
  head(xh,yh,big?4:3,id==='sheep'?b:a);rect(xh+2,yh+1,id==='camel'?6:4,id==='tapir'?4+j:2,id==='cow'?'#ffc1ae':b);
  if(id==='wolf'){box(xh+3,yh+3,1,2,cream);box(xh-1,yh-2,3,1,ink)}
  break}
 case 'hen':case 'penguin':case 'parrot':case 'gull':case 'owl':case 'harpy':{
  if(!fly)feet(3);
  const Y=fly?-11-k:-8;rect(-5,Y-3,11,9,a,3);box(-2,Y+1,5,4,b);
  if(id==='hen'){head(3,Y-3+j*2);rect(1,Y-8+j*2,4,2,red);rect(-7,Y-4,3,5,b)}
  else if(id==='penguin'){head(k,Y-6);box(-1,Y,4,5,cream);stroke(-4,Y-2,-6-k,Y+4,a,2)}
  else{const span=id==='harpy'?15:id==='gull'?11:8;
   for(const d of [-1,1])wing(d*3,Y-2,d*span,Y-5+k*(id==='gull'?1:3),d===1?a:b);
   head(2,Y-5,id==='owl'?5:3);if(id==='owl'){rect(-1,Y-7,3,4,gold);eye(0,Y-7);eye(4,Y-7)}
   if(id==='harpy'){stroke(-1,Y-7,-6,Y-12,b,2);stroke(4,Y-7,8,Y-13,b,2);box(2,Y+6,1,3,gold)}
   if(id==='parrot')stroke(-4,Y+1,-10,Y+8+k,gold,2)
  }
  box(5,Y-(id==='hen'?2-j*2:4),4,2,amber);break}
 case 'bunny':case 'frog':{
  const Y=-8-j;rect(-6,Y+1,12,6,a,2);rect(-7,Y+4,5,4,b);
  if(id==='bunny'){rect(-8,Y+1,3,3,cream);for(const x of [0,4]){rect(x,Y-9+k,2,8,a);box(x,Y-8+k,1,5,b)}head(3,Y,4)}
  else{rect(-5,Y-2,12,6,a);for(const x of [-4,3]){rect(x,Y-4,3,4,b);eye(x+1,Y-4)}if(f>.5)line(5,Y+1,14,Y-1,'#fa79a4',2)}
  break}
 case 'turtle':case 'beetle':case 'spider':case 'crab':case 'scorpion':{
  const Y=id==='turtle'?-6:-7+j*.5;
  for(let d of [-1,1])for(let i=0;i<3;i++)line(d*(2+i),Y+1,d*(4+i*3)+Math.round(Math.sin(phase+i)*2),-2,ink,2);
  rect(-6,Y-3,12,7,a,3);
  if(id==='scorpion'){for(let i=1;i<=5;i++)rect(-6-i+(i>3?(i-3)*3:0),Y-i*2,3,3,a);rect(-4,Y-12+k,3,4,red);for(let i of [-1,1])rect(i*8-1,Y-3+i*k,4,4,b);eye(2,Y-2)}
  if(id==='crab'){for(const d of [-1,1]){stroke(d*4,Y,d*9,Y-3+k*d,a,2);rect(d*10-2,Y-6+k*d,5,4,b);box(d*10,Y-7+k*d,2,3,ink);eye(d*3,Y-5)}}
  if(id==='spider'){rect(-4,Y-6,8,7,b,2);for(let i of [-3,0,3])box(i,Y,2,2,'#ffb8fe');line(0,Y-5,0,Y-12+k,'#fff6')}
  if(id==='turtle'){rect(-6,Y-5,11,7,b,2);box(-4,Y-3,4,3,green);head(6+u,Y+1,2)}
  if(id==='beetle'){box(-4,Y-3,9,2,b);box(-1,Y-3,1,7,ink);stroke(4,Y-2,8,Y-6-k,b,1);eye(3,Y)}
  break}
 case 'dolphin':case 'shark':case 'ray':case 'moth':case 'bat':{
  if(id==='dolphin'||id==='shark'){
   rect(-9,-9+k,18,7,a,3);rect(6,-7+k,id==='dolphin'?7:4,3,a);box(-4,-4+k,11,2,b);
   for(let j=0;j<5;j++)box(-3,-13+j+k,1+j,1,a);
   for(let d of [-1,1])stroke(-9,-6+k,-14,-6+4*d-k,a,2);eye(5,-8+k);
   if(id==='shark')for(let i=0;i<3;i++)box(4+2*i,-4+k,1,2,cream)
  }else{
   const size=id==='ray'?16:10;
   for(let d of [-1,1]){wing(d*2,-10,d*size,-11+k*(id==='ray'?1:3),a);panelPixel(d*(size-4)-2,-11+k*2,4,5,b)}
   if(id==='ray')stroke(-3,-9,-14,-4+k,teal);
   rect(-3,-14,7,id==='moth'?10:8,a);eye(-2,-12);eye(1,-12);
   if(id==='moth')for(const d of [-1,1])line(d,-14,d*5,-20+k,gold);
   if(id==='bat'){box(-3,-16,2,4,a);box(2,-16,2,4,a);box(0,-8,1,3,cream)}
  }break}
 case 'cobra':case 'leech':case 'salamander':case 'wyrm':{
  for(let i=0;i<10;i++){
   let px=-10+i*1.55,py=-4+Math.sin(phase+i*.71)*(id==='wyrm'?4:1.45);
   if(id==='cobra'&&i>4){px=1+Math.sin(phase+i*.44)*2;py=4-i*2}
   if(id==='leech')py-=Math.sin(i*.35)*j;
   if(id==='wyrm'){py-=7;box(px,py-5,2,5,b)}
   if(id==='salamander'&&i%4===0)line(px,py,px+k,0,ink,2);
   rect(px-2,py-2,4,4,i%3?a:b);
   if(i===9){if(id==='cobra')rect(px-5,py-1,9,7,b,3);head(px+2,py,3);if(f>0)line(px+6,py+1,px+10,py+1+k,red)}
  }break}
 case 'golem':case 'brute':case 'mantis':case 'imp':case 'thorn':{
  const tall=id==='brute'||id==='golem',Y=tall?-15+j:-12+u;feet(tall?5:3,7);rect(-5,Y,11,-Y-3,a,2);
  for(const d of [-1,1]){
   if(id==='mantis'){stroke(d*3,Y+3,d*7,Y-6+k*d,b,2);stroke(d*7,Y-5+k*d,d*10,Y+2+k*d,cream,1)}
   if(tall){rect(d*8-3,Y+d*k,6,10,a,2);box(d*8-2,Y+d*k+5,4,2,b)}
   if(id==='thorn')for(let j=0;j<3;j++)stroke(d*3,Y+j*4,d*8,Y+j*3-4+k,b,1);
   if(id==='imp'){wing(d*3,Y,d*10,Y-2+k,red);stroke(d*2,Y-6,d*5,Y-10,b)}
  }
  head(0,Y-2,tall?5:3);eye(-2,Y-3);box(-2,Y+4,5,2,b);
  if(id==='thorn')panelPixel(-3,Y-9,7,5,b);if(id==='golem')box(-1,Y+3,2,6,gold);
  if(id==='brute'){box(-3,Y-1,1,3,cream);box(2,Y-1,1,3,cream);box(-3,Y-8,6,2,b)}
  break}
 case 'wisp':case 'shade':{
  const Y=-14+k;for(let i=0;i<4;i++)line(-5+i*3,Y+3,-6+i*3+k,Y+7+Math.sin(phase+i)*3,a,2);
  rect(-5,Y-4,11,10,a,3);rect(-3,Y-1,7,5,ink);box(-2,Y,2,2,b);box(2,Y,1,2,b);
  if(id==='wisp')for(let i=0;i<3;i++)dotStar(Math.sin(phase+i*2)*8,Y+Math.cos(phase+i*2)*8,b);
  else{stroke(-4,Y-3,0,Y-10,b);stroke(0,Y-10,5,Y-3,b);rect(6,Y+3,4,6,b)}break}
 case 'mimic':{feet(4);rect(-7,-7,15,5,a);rect(-7,-13-j*2,15,5,a);box(-6,-8-j*2,13,2+j*2,ink);for(let i=-4;i<=5;i+=3)box(i,-8-j*2,2,2,cream);box(-2,-10-j*2,4,4,b);eye(-5,-12-j*2);eye(4,-12-j*2);break}
 case 'fuse':{const r=m.fuseAt?Math.sin(t*30)*1.5:0;rect(-4,-9,8,9,cream);rect(-8-r,-15-j,16+2*r,8+j,m.fuseAt&&r>0?cream:a,3);box(-4,-13-j,3,3,b);box(2,-12,3,2,b);eye(-3,-6);eye(1,-6);stroke(-1,-16,2,-19+k,ink);dotStar(3,-19+k,gold);break}
 default:{rect(-7,-11+j,14,11-j,a,3);box(-4,-10+j,7,2,b);eye(-3,-6+j);eye(2,-6+j);break}
 }
 if(m.burn)for(let i=0;i<4;i++)box(i*3-6,-12-F(rand(i,F(t*10))*6),2,6,i%2?red:gold);
 c.restore()
}

function guardianArt(m,x,y,t){
 const phase=m.hp<m.max*.5,mode=m.kind,ang=t*(phase?2.25:1.25),pulse=Math.sin(ang*2);
 const glint=phase?'#ffe794':mode==='leviathan'?'#76fff0':mode==='antler'?'#ceff74':'#ff9442';
 const col=mode==='leviathan'?'#4d9bff':mode==='antler'?'#abef50':'#ff7139';
 const disc=(x,y,r,color)=>{for(let j=-r;j<=r;j++){const h=F(Math.sqrt(r*r-j*j));box(x-h,y+j,2*h+1,1,color)}};
 const bone=(x1,y1,x2,y2,color,n=2)=>{line(x1-1,y1-1,x2-1,y2-1,ink,n+2);line(x1,y1,x2,y2,color,n)};
 c.save();c.translate(Math.round(x),Math.round(y-18));c.scale(m.face,1);
 if(!low){
  const a=c.createRadialGradient(0,-4,1,0,-4,43);a.addColorStop(0,col+'b0');a.addColorStop(1,col+'00');c.fillStyle=a;c.fillRect(-44,-48,88,88);
  for(let i=0;i<16;i++){let r=29+rand(i,2)*15;box(Math.sin(ang*.4+i*2.4)*r,14-((i*7+t*18)%60),1+i%2,2,glint)}
 }
 if(mode==='vesper'){
  const enraged=m.hp<m.max*.33,hot=enraged?'#ff6352':phase?'#ff96f5':'#80fff4',violet=enraged?'#9c375c':'#6d4ab7';
  const drift=Math.round(2*Math.sin(t*3));
  c.translate(0,drift);
  for(let d of [-1,1]){
   for(let i=0;i<6;i++){
    const len=41-i*4,lift=Math.sin(t*3+i*.25)*6;
    bone(10*d,-10+i*2,len*d,-31+i*7+lift,violet,5);
    bone(len*d,-31+i*7+lift,(len+6)*d,-39+i*7+lift,'#2e254e',4);
    line((len+5)*d,-37+i*7+lift,len*d,-31+i*7+lift,i%2?hot:'#c4a5ff',2)
   }
   for(let j=0;j<6;j++){
    const a=t*2+j*.55;
    disc((15+Math.sin(a)*6)*d,j*4-4,5-j%3,ink);disc((15+Math.sin(a)*6)*d,j*4-4,4-j%3,violet)
   }
   bone(9*d,-16,17*d,-33,cream,4);bone(17*d,-33,15*d,-41,gold,3);
   bone(9*d,-20,22*d,-28,amber,2)
  }
  disc(0,-6,19,ink);disc(0,-6,17,violet);disc(0,-6,14,'#1c1337');
  for(let j=0;j<11;j++){
   let a=t*1.4+j*Math.PI*2/11;
   disc(Math.cos(a)*15,Math.sin(a)*15-6,1.5,j%2?gold:hot)
  }
  for(let j=-6;j<=6;j++){const v=12-Math.abs(j)*1.6;box(-v,j-7,v*2,1,hot)}
  disc(2*pulse,-7,5,'#4b2363');box(2*pulse-1,-12,3,10,ink);dotStar(-1+2*pulse,-9,cream);
  for(let j=0;j<3;j++)sq(-3,-24-j*5,6-j*2,4,gold);
  dotStar(0,-38,hot);
  for(let j=0;j<6;j++){
   const a=t*1.45+j*1.047,px=Math.sin(a)*43,py=Math.cos(a)*14-7;
   disc(px,py,3,ink);disc(px,py,2,hot)
  }
  c.restore();return
 }
 if(mode==='antler'){
  // Bark mask, jointed root legs, branching golden antlers and a moving mantle of leaves.
  for(let s of [-1,1]){
   for(let i=0;i<3;i++){const dx=s*(7+i*4),dy=9+Math.sin(ang*3+i+s)*4;
    bone(s*4,0,dx,dy,'#824734',3);bone(dx,dy,dx+s*3,16-jitter(i)*3,'#c0773c',2)}
   for(let i=0;i<8;i++){const h=F(Math.sin(ang+i*.85)*2),u=s*(10+Math.sin(i*.39)*12);disc(u,-11+i*3+h,6,'#143c45');disc(u,-12+i*3+h,5,i<4?'#379662':'#25695b');box(u-2,-17+i*3+h,4,2,i<4?mint:'#69ba4c')}
  }
  function jitter(i){return Math.max(0,Math.sin(ang*3+i*1.4))}
  disc(0,1,12,ink);disc(0,1,10,'#6b372b');disc(0,4,6,'#2c4750');
  for(const s of [-1,1]){
   const span=s*(20+2*pulse);
   bone(s*5,-13,s*14,-23,'#df8e3e',3);bone(s*14,-23,span,-34,cream,2);
   bone(s*13,-22,s*12,-32+2*pulse,gold,2);bone(s*17,-27,s*26,-29,cream);
   bone(s*25,-29,s*27,-35-2*pulse,gold);dotStar(span+1,-35,glint);
   panelPixel(s*13-4,-18,8,5,'#b37a48');box(s*13-3,-17,5,1,mint)
  }
  panelPixel(-11,-22+pulse,23,20,ink,4);panelPixel(-9,-21+pulse,19,16,'#f1c982',3);panelPixel(-5,-10+pulse,11,10,cream,2);
  for(let s of [-1,1]){bone(2*s,-11+pulse,8*s,-14+pulse,ink,2);box(s*5,-12+pulse,3,2,glint);line(s*7,-8,s*4,-5,cocoa)}
  box(-2,-4+pulse,5,2,ink);disc(0,-19+pulse,3,green);dotStar(0,-19+pulse,cream);
  disc(0,6,3,glint);dotStar(0,6,cream)
 }else if(mode==='leviathan'){
  // A swimming dragon with independently moving plated segments and two pairs of fins.
  for(let i=12;i>=0;i--){
   let a=12-i*4,b=Math.sin(i*.62+ang*2)*(6+i*.46)-i*.4,r=11-F(i*.64);
   if(i===12)for(const d of [-1,1])bone(a,b,a-8,b+d*(6+2*pulse),teal,3);
   if(i===3||i===6)for(const s of [-1,1])for(let j=0;j<6;j++)bone(a,b+s*3,a-8-j,s*(18-j+5*pulse)+b,j%2?teal:blue);
   disc(a,b,r,ink);disc(a,b,r-1,i%2?'#386aca':'#235599');box(a-2,b-r+1,4,2,teal);
   if(i%2===0)bone(a-3,b-r+2,a-6,b-r-3,glint);
   box(a-r*.5,b+r*.4,r,2,ice)
  }
  const hy=6*Math.sin(ang*2);bone(9,hy-6,-1,hy-15,gold);bone(12,hy-7,7,hy-18,cream);
  panelPixel(7,hy-7,21,10,ink,2);panelPixel(8,hy-6,19,7,'#519ee7',2);box(9,hy-2,5,2,ink);box(11,hy-3,3,2,gold);
  bone(11,hy+4,24,hy+6+pulse*2,ice,3);for(let i=14;i<26;i+=4)box(i,hy+2,2,3,cream);
  for(let i=0;i<7;i++)dotStar(24+i*2,hy-3-Math.sin(i+t*4)*4,glint)
 }else{
  // Two counter-rotating broken orbits around a blazing eye.
  for(let s of [-1,1])for(let i=0;i<44;i++){
   const a=i*.143+s*ang;if(i%11>7)continue;
   const r=s<0?28:34;box(Math.cos(a)*r,Math.sin(a)*r,2,2,i%4?col:gold)
  }
  for(let i=0;i<12;i++){
   const a=i*.524-ang*.33,r=22+4*Math.sin(ang*2+i);
   bone(Math.cos(a)*14,Math.sin(a)*14,Math.cos(a)*r,Math.sin(a)*r,i%2?'#e52e6d':gold,3)
  }
  disc(0,0,19,ink);disc(0,0,18,'#ce3458');disc(0,0,16,gold);disc(0,0,14,'#311938');disc(0,0,12,'#1e1633');
  for(let z=-11;z<=11;z++){const h=Math.max(1,F((11-Math.abs(z))*.64*(.85+.15*pulse)));box(z,-h,1,h*2+1,cream)}
  disc(F(pulse*3),0,5,'#f44b31');box(pulse*3-1,-4,3,9,ink);box(pulse*3-1,-3,1,2,cream);
  for(let i=0;i<3;i++){const a=ang+i*2.094,x=Math.sin(a)*29,y=Math.cos(a)*29;disc(x,y,5,ink);disc(x,y,4,'#a91d5c');dotStar(x,y,gold)}
 }
 c.restore()
}
function ruins(x,y,b,t){
 const q=(a,h,w,r,col)=>sq(x+a,y-h,w,r,col);
 if(b===1){
  for(let k=0;k<8;k++){q(-57+k*6,42+k*7,114-12*k,7,k%2?'#d29242':'#f8bb59')}
  for(const j of [-40,-21,12,31])q(j,38,9,38,'#e6ae60');
  q(-10,30,20,30,'#6b383b');dotStar(x,y-80,cream)
 }else if(b===3){
  for(const j of [-41,-17,18,36]){let h=40+F(rand(j,4)*31);q(j,h,12,h,'#567664');q(j-2,h+5,16,6,'#9fbd6c');for(let i=0;i<4;i++)box(x+j+i*4,y-h,2,16+F(rand(i,j)*20),green)}
  q(-42,41,68,8,'#859b65')
 }else if(b===6){
  for(let i=0;i<6;i++)q(-63+5*i,34-i*5,126-10*i,6,i%2?'#ab684d':'#754438');
  q(-5,67,4,43,cocoa);q(-4,63,25,13,'#bb5260');q(-31,41,23,8,cocoa)
 }else if(b===7){
  for(const j of [-34,22]){q(j,68,11,68,'#765896');q(j-4,71,19,6,'#dea5da')}
  for(let i=0;i<28;i++)box(x-14+i,y-42+Math.sin(t*2)*3-Math.min(i,28-i),1,Math.min(i,28-i)*2,'#c579ec');
  dotStar(x,y-44,cream)
 }else{
  structure(x,y-(b===4?12:0),0,b);
  if(b===4)for(const j of [-38,-24,15,34])q(j,16,4,17,'#ab6744');
  if(b===5){for(const j of [-37,22]){q(j,101,12,105,'#543d57');for(let i=0;i<6;i++)box(x+j+3+5*Math.sin(i+t),y-101-(t*16+i*13)%21,2,2,gold)}q(-18,30,36,28,red);q(-13,25,26,24,amber)}
 }
}

// Reusable raster motifs keep long corridors inexpensive to draw on a phone.
const glyphs={
 honey:'03330/30003/30303/30003/03330',scroll:'33333/30003/33303/30003/33333',wheel:'03003/03030/33333/03030/30030',
 shell:'03330/33333/30303/03330/00300',leaf:'00300/03330/33333/30303/00300',clock:'03330/30303/30333/30003/03330',
 cloud:'00330/03333/33333/00000/03030',wing:'30003/33033/33333/03030/30003',crystal:'00300/03330/33033/03330/00300',
 petal:'03030/33333/03330/00300/03300',rail:'03030/33333/03030/33333/03030',water:'00300/00300/03330/33033/03330',
 ice:'30303/03330/30303/03330/30303',cloth:'33333/30303/03330/00300/00300',flame:'00030/03033/03333/33303/03330',
 anchor:'00300/03330/00300/30303/03330',star:'00300/33333/03330/03030/30003',mask:'30003/33333/30303/03330/00300',
 bone:'33033/03330/00300/03330/33033',harp:'33333/30303/30303/03330/00003'
};
function sigilArt(id,x,y,tint,k=2){
 const rows=glyphs[id].split('/');
 rows.forEach((s,j)=>{for(let z=0;z<5;z++)if(s[z]==='3')box(x+(z-2)*k,y+(j-2)*k,k,k,tint)})
}
// Pixel sprites are drawn on a native-resolution canvas, then scaled with nearest neighbours.
const ink='#302034', cocoa='#663536',cream='#fff3c5',gold='#ffbd31',amber='#da6d24',teal='#41ded0',mint='#b8f475',green='#54a640',red='#ed4a39',ice='#a6e2ff',blue='#4476a2';
let c;
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function panelPixel(x,y,w,h,color,r=1){box(x+r,y,w-2*r,h,color);box(x,y+r,w,h-2*r,color)}
function sq(x,y,w,h,col,outline=ink){panelPixel(x-1,y-1,w+2,h+2,outline);box(x,y,w,h,col)}
function line(x,y,u,v,col,size=1){let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,size,size,col)}
function art(w,h,fn){const old=c,cv=document.createElement('canvas');cv.width=w;cv.height=h;c=cv.getContext('2d');c.imageSmoothingEnabled=false;fn();c=old;return cv}
function dotStar(x,y,col){box(x-2,y,5,1,col);box(x,y-2,1,5,col);box(x,y,1,1,'white')}
function makeLogo(){
 const letters={
  P:['111111110','111111111','111000111','111000111','111000111','111111111','111111110','111000000','111000000','111000000','111000000'],
  L:['11100000','11100000','11100000','11100000','11100000','11100000','11100000','11100000','11100000','11111111','11111111'],
  O:['011111110','111111111','111000111','111000111','111000111','111000111','111000111','111000111','111000111','111111111','011111110'],
  U:['111000111','111000111','111000111','111000111','111000111','111000111','111000111','111000111','111000111','111111111','011111110'],
  H:['111000111','111000111','111000111','111000111','111111111','111111111','111000111','111000111','111000111','111000111','111000111'],
  Y:['111000111','111000111','111000111','111000111','011101110','001111100','000111000','000111000','000111000','000111000','000111000'],
 };
 const font=Array.from('PLOUPHY',letter=>letters[letter]);
 return art(162,49,()=>{
 let pixels=[],x=13;for(const [i,g] of font.entries()){
  for(let j=0;j<g.length;j++)for(let k=0;k<g[j].length;k++)if(g[j][k]==='1'){
   const y=15+[1,1,0,-1,0,1,1][i]+j*2;
   for(let r=0;r<2;r++)for(let b=0;b<2;b++)pixels.push([x+k*2+b,y+r,j*2+r])
  }x+=g[0].length*2+2
 }
 const shade='#442638',outline='#301e32',mask=new Set(pixels.map(([x,y])=>key(x,y)));
 for(let [ofs,pad,col] of [[6,3,'#19213847'],[4,3,outline],[0,3,outline],[4,1,'#823f28'],[3,1,'#ba5e25'],[0,1,shade]]){
  for(let [x,y] of pixels)panelPixel(x-pad,y-pad+ofs,pad*2+1,pad*2+1,col)
 }
 for(let [x,y,j] of pixels){
  let col=['#fffcd5','#fff4a3','#ffe577','#ffdc60','#ffca41','#ffb836','#ffa832','#fd9427','#fd8a26'][clamp(F((j-1)/2.7),0,8)];
  if(!mask.has(key(x,y-1)))col='#fffde2';else if(!mask.has(key(x,y+1)))col='#df6524';else if(!mask.has(key(x-1,y)))col='#fff08a';else if(!mask.has(key(x+1,y)))col='#ed7e26';else if(rand(42,x,y)<.032&&j>5)col='#f39b29';
  box(x,y,1,1,col)
 }
 function leaf(x,y,dir,up=0){
  c.save();c.translate(x,y);c.scale(dir,1);
  for(let n=0;n<2;n++){const j=n?0:1,q=n?'#68b32a':outline;
   for(let i=0;i<10;i++){
    let v=-F(i*(.4+up*.3)),h=Math.min(i+2,10-i,5);
    box(i-j,v-F(h/2)-j,1+2*j,h+2*j,q);if(n)box(i,v-F(h/2),1,1,'#c3f54a')
   }
  }
  line(0,1,5,-1-up,'#347738');c.restore()
 }
 line(76,11,75,7,outline,3);leaf(76,8,-1,0);leaf(77,8,1,1);
 leaf(13,35,-1,1);leaf(16,38,-1);leaf(141,38,1,1);leaf(140,39,1);
 for(let [x,y] of [[17,38],[143,37]]){panelPixel(x-3,y-3,7,7,outline,2);panelPixel(x-2,y-2,5,5,cream);box(x-1,y-1,3,3,amber);box(x-1,y-1,2,2,gold)}
 dotStar(7,16,'#fff9ae');dotStar(150,10,'#fff9ae');dotStar(154,28,cream);dotStar(38,18,'#fff');
 })
}
function wizardTail(t,run,jump){
 const flick=Math.round(2*Math.sin(t*4)+(jump?-2:0));
 const dots=[[-5,-4],[-8,-4],[-10,-5],[-12,-7],[-12,-10+flick],[-11,-12+flick],[-9,-13+flick]];
 for(const [x,y] of dots)panelPixel(x-1,y-1,5,5,ink);
 dots.forEach(([x,y],i)=>box(x,y,3,3,i===6?'#dac0ff':i===4?'#8f73cc':'#524278'));
 if(run&&Math.cos(t*7)>.32)dotStar(-14,-14+flick,gold)
}
function wizardFace(t,em){
 // Velvet cone with a bent tip, two ears poking through the brim and a tiny hanging star.
 const velvet='#6541b2',shade='#49347f',rim='#ab7dfa';
 const lift=Math.round(Math.sin(t*3));
 for(const [x,y,width] of [[-5,-24,11],[-4,-26,9],[-4,-28,7],[-6,-30,7],[-8,-31,6]]){
  box(x-1,y-1,width+2,4,ink);box(x,y,width,2,velvet);box(x,y,2,2,shade);box(x+width-2,y,2,2,rim)
 }
 box(-8,-30,1,4+lift,amber);dotStar(-8,-27+lift,gold);
 box(-4,-24,9,2,'#ff953a');box(-1,-24,3,2,cream);
 panelPixel(-11,-22,22,4,ink);box(-10,-21,20,2,shade);box(-8,-21,15,1,rim);
 for(const d of [-1,1]){
  for(let i=0;i<5;i++){
   const x=d<0?-7:8-i;
   box(x-1,-23+i,i+3,2,ink);
   box(x,-23+i,i+1,1,i>1?'#e993c0':'#66518b')
  }
  box(d<0?-9:6,-14,4,1,'#cdaff3');box(d<0?-8:6,-12,3,1,'#cdaff3')
 }
 box(-4,-12,9,2,'#f4dcff');box(-2,-13,6,1,'#f4dcff');box(0,-13,2,1,'#d85e89');
 if(t%4<=3.84&&em!==6&&em!==4)for(const u of [-3,3]){
  box(u,-16,2,3,'#52f6d0');box(u,-16,1,1,'#fff');box(u,-14,1,1,'#237f90')
 }
 box(-3,-9,7,2,shade);dotStar(0,-7,gold)
}

const coats=['#179b9a','#79b431','#d26081','#4055a1','#67812f','#9438a7','#6543b8'];
function hero(skin,x,y,face,t,run=0,armor='',em=-1,block=false,jump=false,sit=0){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(face,1);
 const coat=armor==='plate'?blue:armor?'#ba6428':coats[skin],fur=['#ef7023','#834327','#f4d9c1','#55343b','#91c740','#9b83de','#413559'][skin],lit=['#ffac45','#b85f32','#fff9e2','#9c633b','#d9f265','#d4b0ff','#957bc0'][skin],human=skin===1||skin===3;
 const wave=em===0,wiggle=em===4,bounce=em===1||em===3,rest=em===6;
 const step=jump?2:run?Math.round(Math.sin(t*13)*1.6):bounce?1:0;
 const bob=wiggle?Math.round(2*Math.sin(t*17)):bounce?-Math.round(2*Math.abs(Math.sin(t*8))):rest?2:Math.abs(step)>1?-1:Math.round(Math.sin(t*3)*.54);
 if(sit)c.translate(-Math.round(sit),-Math.round(5*sit));
 if(skin===6)wizardTail(t,run,jump);
 if(skin===0||skin===2||skin===4){
  const h=F(Math.sin(t*6)*1.5);
  panelPixel(-11,-9+h,9,8,ink,2);panelPixel(-10,-8+h,7,6,fur,1);box(-10,-8+h,3,3,cream);box(-8,-5+h,4,2,amber)
 }
 if(sit){
  for(let j of [1,-1]){
   const knee=Math.round(6*sit)+j*2,heel=F(sit*(3+Math.sin(t*4+j)));
   sq(0,-4,knee+3,4,j===1?cocoa:coat);
   sq(knee,-3,3,5+heel,cocoa);sq(knee,heel,5,3,j===1?'#c37744':'#eaa155');box(knee+1,heel,3,1,cream)
  }
 }else for(let j of [-1,1]){const xx=j*(2+step)-1;panelPixel(xx-1,-5,5,5,ink);box(xx,-4,3,2,cocoa);box(xx,-2,3,1,'#e39a50')}
 c.translate(0,bob);
 panelPixel(-5,-10,10,8,ink);box(-4,-9,8,6,coat);box(-3,-8,2,4,'#ffffff40');box(-4,-5,8,1,cocoa);box(-1,-5,2,1,gold);
 if(armor){box(-3,-7,6,1,cream);box(-2,-6,3,1,'#ffdc5e')}
 sq(-6,-8,2,4,fur);if(wave||bounce)sq(5,-11+F(Math.sin(t*11)),2,4,lit);else sq(4,-8+F(step*.5),2,3,lit);
 const scarf=skin===6?'#3cccc7':skin===0?teal:skin===1?gold:'#ff6352';
 box(-5,-10,10,2,scarf);box(-8,-10,4,2,scarf);box(-10,-10+Math.round(Math.sin(t*6)),3,2,scarf);
 if(!human&&skin!==6){
  for(let j of [-1,1]){
   let u=j<0?-7:3, h=skin===2?8:5;
   panelPixel(u,-19-h,5,h+5,ink);box(u+1,-18-h,3,h+2,fur);box(u+2,-17-h,2,h-1,skin===4?green:'#ffac91');
   if(skin===0)box(u+1,-18-h,3,1,cocoa)
  }
 }
 panelPixel(-7,-20,14,11,ink,2);panelPixel(-6,-19,12,9,fur,1);box(-5,-19,10,1,lit);
 if(human){panelPixel(-4,-17,10,7,skin===3?'#cd8256':'#ffc28a');box(-4,-18,3,3,fur);box(-1,-18,4,2,fur);box(2,-17,2,2,fur);box(-6,-17,3,5,fur);if(skin===1){panelPixel(-7,-22,12,4,ink);box(-6,-21,10,2,coat);box(-6,-19,13,1,mint);box(-4,-23,4,2,green)}else{box(-4,-20,4,2,fur);box(1,-21,3,3,fur);box(-6,-18,13,1,red)}}
 else {panelPixel(-5,-14,11,4,cream);box(-2,-15,6,2,lit);box(0,-13,2,1,ink)}
 if(skin===4||skin===5){box(-1,-22,2,3,ink);panelPixel(-4,-24,4,3,green);panelPixel(0,-25,5,4,mint)}
 for(const u of [-3,3]){
  if(t%4>3.84||em===6||wiggle)box(u,-14,2,1,ink);
  else{box(u,-16,2,3,ink);box(u,-16,1,1,cream)}
  if(em===2)box(u,-13,1,3,ice)
 }
 box(-5,-13,2,1,'#ff9772');box(5,-13,1,1,'#ff9772');
 if(skin===6)wizardFace(t,em);
 if(block){panelPixel(3,-11,7,10,ink);box(4,-10,5,7,blue);box(6,-9,1,7,gold);box(4,-8,5,1,gold)}
 c.restore()
}
const artIcons={};
function iconCanvas(t){
 t=kindOf(t);if(!t)return art(18,18,()=>{});
 if(artIcons[t])return artIcons[t];
 return artIcons[t]=art(18,18,()=>{
 const l=(x,y,u,v,col,w=1)=>line(x,y,u,v,col,w),b=box,q=sq,P=panelPixel;
 if(Object.hasOwn(trophies,t)){
  const h=trophies[t];
  P(1,0,16,15,ink,3);P(2,1,14,13,'#41324c',2);
  b(4,1,10,1,h[5]);sigilArt(h[4],8,7,h[5],2);
  q(2,15,14,2,'#93594a');b(3,15,12,1,gold)
 }else if(t==='palm'){
  q(5,7,9,9,'#ffbd7c');for(let i=0;i<4;i++){const h=[4,2,3,5][i];q(4+i*3,h,2,10-h,'#ffe3a5')}
  l(2,9,6,13,ink,4);l(2,9,6,13,'#ffdc91',2);b(5,15,10,2,teal)
 }else if(finishById[t]){
  const [,,,base,dark,lit]=finishById[t];q(1,2,16,14,base);
  for(let i=0;i<3;i++){b(1,2+i*5,16,1,lit);b(1,6+i*5,16,1,dark);b(i%2?6:12,2+i*5,1,4,dark)}
 }else if(t==='stonepick'||t==='ironpick'||t==='pick'){
  const blade=t==='pick'?'#d78c40':t==='stonepick'?'#b3aab3':ice;
  l(2,13,11,4,ink,4);l(3,14,12,5,'#bf7437',2);l(6,1,13,8,ink,4);l(7,2,14,9,blade,2);b(3,1,5,2,blade);b(14,9,2,5,blade);b(6,1,3,1,cream)
 }else if(t==='milk'||t==='bucket'){q(4,7,10,9,blue);b(5,7,8,3,t==='milk'?cream:ink);b(5,4,2,3,ice);b(11,4,2,3,ice);b(6,3,6,1,ice);b(6,11,2,3,ice)}
 else if(t==='wool'||t==='quilt'){P(2,4,14,11,ink,3);P(3,5,12,9,t==='wool'?cream:red,2);b(5,4,5,2,cream);b(6,10,5,1,'#edb185')}
 else if(t==='shears'){l(3,2,12,12,ice,2);l(13,2,4,12,ice,2);q(3,11,4,4,red);q(11,11,4,4,red)}
 else if(t==='ruinmap'||t==='treasuremap'){q(2,3,14,12,cream);l(4,10,11,6,cocoa);b(5,6,2,2,green);if(t==='ruinmap'){b(3,5,2,7,blue);b(7,5,2,7,blue);b(2,4,8,2,blue)}l(10,7,13,4,red,2);l(10,4,13,7,red,2)}
 else if(t==='dagger'){l(4,12,9,7,ink,4);l(5,13,10,8,red,2);l(8,8,14,2,ink,4);l(9,9,15,3,ice,2);l(6,7,10,11,gold,2);q(4,13,2,2,amber)}
 else if(t==='spear'){l(1,14,12,3,ink,3);l(2,15,13,4,amber);l(4,12,7,9,cocoa,2);l(9,5,12,8,red,2);for(let i=0;i<5;i++)b(11+i,5-i,5-i,3+i,ice);b(14,1,2,3,cream)}
 else if(t==='axe'){l(2,14,12,4,ink,3);l(3,15,13,5,amber);l(7,2,14,9,ink,3);P(3,2,10,6,ink,2);P(4,3,8,5,blue,2);b(4,4,2,4,cream);b(6,7,2,2,ice);b(10,4,3,3,ice)}
 else if(t==='bomb'){P(2,4,14,13,ink,4);P(3,5,12,11,'#424660',3);b(5,6,3,2,ice);q(7,3,5,2,amber);l(9,2,13,1,cocoa);dotStar(14,2,gold)}
 else if(t==='log'){for(const [x,y] of [[1,9],[8,9],[5,3]]){q(x,y,6,6,cocoa);P(x,y,5,5,'#ebb868');b(x+1,y+1,3,3,'#b3692d');b(x+2,y+2,1,1,gold)}}
 else if(t==='fish'){P(1,4,13,10,ink,3);P(2,5,11,8,teal,3);b(5,12,6,2,blue);b(4,7,2,2,ink);for(let i=0;i<4;i++)b(13+i,8-i,1,2+i*2,blue)}
 else if(t==='cheese'){q(2,9,14,6,amber);for(let i=0;i<6;i++)b(2+i*2,9-i,14-i*2,3,gold);b(12,6,2,2,amber);b(5,10,3,2,cocoa);b(11,12,2,2,cocoa)}
 else if(t==='pie'){P(1,6,16,9,ink,3);P(2,7,14,7,amber,2);P(3,5,12,6,gold,2);for(let i=0;i<3;i++)l(4+4*i,9,6+4*i,6,cocoa)}
 else if(t==='hide'){P(3,3,12,12,cocoa,3);for(const x of [2,12])for(const y of [2,12])q(x,y,4,4,'#b37043');b(5,4,9,10,'#b37043');b(5,5,4,2,'#eeaa69')}
 else if(t==='seed'){q(4,7,10,9,'#b88a55');b(5,8,8,2,'#f5df93');b(8,4,2,4,green);b(5,2,4,3,mint);b(10,1,4,4,green);b(7,11,3,3,cream)}
 else if(t==='leaf'){P(1,1,16,16,ink,4);P(2,2,14,14,'#387d58',4);for(let i=0;i<8;i++)b(4+i,8-i*.58,4,7-i*.5,mint);l(4,14,12,6,green)}
 else if(t==='sun'){P(1,1,16,16,ink,4);P(2,2,14,14,amber,4);P(5,5,8,8,gold,2);for(let i=0;i<8;i++)b(8+6*Math.sin(i*.785),8+6*Math.cos(i*.785),2,2,cream);b(7,6,4,4,cream)}
 else if(t==='drop'){P(1,1,16,16,ink,4);P(2,2,14,14,blue,4);for(let i=0;i<6;i++)b(9-i,3+i*1.5,1+i*2,3,teal);P(4,9,10,5,teal,2);b(6,10,2,2,cream)}
 else if(t==='ingot'){q(2,8,14,6,blue);q(4,5,10,6,ice);b(5,5,8,2,cream);b(10,9,3,4,'#69a5df')}
 else if(t==='door'){q(4,1,10,16,'#a05a31');b(6,3,6,5,gold);b(5,9,8,1,cocoa);b(11,11,2,2,gold);b(6,10,1,5,amber)}
 else if(t==='bed'){q(1,7,16,7,red);b(1,6,6,5,cream);b(8,8,8,2,'#fa9488');b(1,14,2,2,cocoa);b(14,14,2,2,cocoa)}
 else if(t==='chest'){q(1,5,16,11,'#ab5627');b(2,6,14,3,'#e69238');b(1,10,16,1,cocoa);b(4,6,1,9,gold);b(13,6,1,9,gold);q(7,9,4,4,gold)}
 else if(t==='bench'||t==='chair'){for(const x of [3,12])q(x,10,3,6,cocoa);q(1,6,16,4,'#ba6b3a');b(2,6,14,2,gold);if(t==='chair')q(1,1,3,9,amber)}
 else if(t==='furnace'){q(2,3,14,13,'#807889');P(4,7,10,8,ink,2);P(5,10,8,4,red,1);b(8,9,3,5,gold);b(4,4,9,1,ice)}
 else if(t==='anvil'){q(2,3,15,5,blue);b(3,3,13,2,ice);q(6,9,6,3,'#485780');q(3,13,12,3,blue)}
 else if(t==='altar'){q(5,3,8,10,'#735a94');q(2,13,14,3,'#9779c1');dotStar(9,7,teal)}
 else if(t==='lantern'){q(6,1,6,5,cocoa);q(3,5,12,10,amber);b(6,6,6,8,gold);b(8,7,2,6,cream);b(2,14,14,2,cocoa)}
 else if(t==='trap'){q(2,13,14,3,cocoa);for(const j of [2,7,12])for(let i=0;i<4;i++)b(j+i*.5,12-2*i,4-i,2,i===3?red:ice)}
 else if(t==='plate'||t==='armor'){const col=t==='plate'?ice:'#ca793b';q(4,4,10,12,col);q(1,3,5,6,col);q(12,3,5,6,col);b(7,3,4,3,ink);b(8,7,2,7,gold);b(4,13,10,2,cocoa)}
 else if(t==='chimeblade'||t==='dawnblade'){
  l(2,13,13,2,ink,5);l(6,9,14,1,t==='dawnblade'?'#ec69ed':teal,4);l(8,10,16,2,cream,1);
  l(2,7,9,14,ink,3);l(3,8,10,15,gold);q(2,13,3,3,gold);q(5,9,3,3,ice);dotStar(10,3,cream)
 }
 else if(t==='sword'){
  l(2,13,7,8,ink,4);l(3,14,8,9,cocoa,2);l(6,8,12,2,ink,5);b(14,1,3,4,ink);l(7,9,13,3,ice,3);l(7,9,14,2,'#fff',1);l(3,7,9,13,ink,3);l(4,8,10,14,gold);q(2,13,3,3,gold)
 }else if(t==='world'||t==='host'){
  P(1,1,16,16,ink,5);P(2,2,14,14,'#4585bb',4);P(3,3,12,10,'#62c5e8',3);
  b(5,3,6,3,green);b(3,6,5,3,green);b(6,8,4,4,green);b(7,11,2,3,green);b(11,6,4,3,green);b(5,3,4,2,mint);b(3,6,3,1,mint);b(11,6,3,1,mint);
  if(t==='host'){q(12,9,2,8,cream);q(9,12,8,2,cream);b(12,11,2,4,cream)}
 }else if(t==='key'){
  l(2,13,10,5,ink,4);l(3,14,11,6,gold,2);P(8,1,9,9,ink,2);P(9,2,7,7,gold);q(11,4,3,2,cream,cocoa);b(5,13,2,3,amber);b(8,11,2,2,amber)
 }else if(t==='group'||t==='solo'){
  for(const x of t==='group'?[10,2]:[6]){q(x-1,11,8,5,x>7?'#ea5743':teal);q(x,4,6,6,'#ffc982');b(x,4,6,2,cocoa);b(x+2,7,1,2,ink);b(x+5,7,1,2,ink)}
 }else if(t==='gear'){
  for(let i=0;i<8;i++)b(7+Math.cos(i*Math.PI/4)*6,7+Math.sin(i*Math.PI/4)*6,4,4,cream);
  P(3,3,12,12,cream,2);P(6,6,6,6,ink);b(8,8,2,2,cream)
 }else if(t==='sound'||t==='mute'){
  b(2,7,5,5,cream);for(let i=0;i<5;i++)b(5+i,7-i,1,5+i*2,cream);
  if(t==='sound'){b(11,7,1,5,cream);b(14,6,1,7,cream);b(13,5,1,1,cream);b(13,13,1,1,cream)}
  else{l(11,7,15,11,red,2);l(15,7,11,11,red,2)}
 }else if(t==='expand'||t==='shrink'){
  for(let i of [2,11])for(let j of [2,11]){b(i,j+(j>5?3:0),5,2,cream);b(i+(i>5?3:0),j,2,5,cream)}
 }else if(t==='guide'||t==='map'){
  q(1,3,7,12,'#e6a755');q(10,3,7,12,'#d79046');b(2,3,6,10,cream);b(10,3,6,10,cream);
  for(let j of [5,8,11]){b(3,j,4,1,cocoa);b(11,j,4,1,cocoa)}
 }else if(t==='bag'){
  q(6,1,6,4,gold);q(3,4,12,12,'#ac532c');q(4,5,10,5,'#e99739');b(8,8,2,4,gold);b(5,13,8,2,'#e59132')
 }else if(t==='chat'){
  P(1,2,16,12,cream,2);b(4,13,4,2,cream);b(4,14,2,3,cream);for(let x of [4,8,12])b(x,7,2,2,ink)
 }else if(t==='smile'||t==='coin'){
  P(1,1,16,16,ink,4);P(2,2,14,14,amber,4);P(3,2,12,12,gold,3);b(5,3,7,1,cream);
  if(t==='smile'){b(5,6,2,3,ink);b(11,6,2,3,ink);b(6,11,6,1,ink);b(5,10,1,1,ink);b(12,10,1,1,ink)}else b(8,5,2,7,cream)
 }else if(t==='close'||t==='plus'){if(t==='close'){l(4,4,12,12,cream,2);l(4,12,12,4,cream,2)}else{b(2,8,14,2,cream);b(8,2,2,14,cream)}}
 else if(t==='heart'||t==='lifeheart'){for(let i=0;i<8;i++)b(1+i,6+i,16-2*i,3,ink);P(1,2,8,7,ink);P(9,2,8,7,ink);P(2,3,6,6,red);P(10,3,6,6,red);for(let i=0;i<7;i++)b(2+i,6+i,14-2*i,2,red);b(4,4,3,2,'#ffb897')}
 else if(t==='meat'||t==='steak'){l(3,12,8,7,ink,4);l(4,13,9,8,cream,2);P(5,1,12,12,ink,3);P(6,2,10,10,t==='meat'?'#e57357':'#c66a3d',3);b(8,3,5,2,'#ffcc81');b(1,12,4,4,cream)}
 else if(t==='hammer'||t==='rod'||t==='wand'||t==='craft'){l(2,13,11,4,ink,3);l(3,14,12,5,amber);if(t==='wand'){q(9,2,6,6,'#ba66f6');dotStar(11,4,cream)}else if(t==='rod')l(12,5,15,13,cream);else{l(6,1,13,8,ink,4);l(7,2,14,9,ice,2);if(t==='pick'){b(3,1,5,2,ice);b(14,9,2,5,ice)}else q(7,2,7,7,blue)}}
 else if(t==='bow'){l(3,2,15,14,cocoa,2);l(3,2,10,3,gold,2);l(10,3,14,7,gold,2);l(14,7,15,14,gold,2);l(3,14,14,3,cream);b(12,2,4,3,ice)}
 else if(t==='gun'){q(2,6,14,4,blue);q(3,10,4,5,cocoa);b(4,6,11,1,ice)}
 else if(t==='shield'){P(2,2,14,12,ink,2);P(3,3,12,10,t==='armor'?amber:blue);b(5,4,8,2,ice);b(8,3,2,12,gold)}
 else if(t==='torch'){q(8,7,2,9,amber);P(5,3,8,7,red);P(6,2,6,7,gold);b(8,4,2,4,cream);b(9,1,2,3,amber)}
 else if(t==='apple'){b(8,1,2,6,cocoa);P(10,1,6,4,green);P(2,5,14,12,ink,3);P(3,6,12,10,t==='apple'?red:green,2);b(5,7,3,2,cream)}
 else if(t==='ladder'){for(let i=4;i<=14;i+=4)q(4,i,10,1,gold);q(3,1,2,16,amber);q(13,1,2,16,amber)}
 else if(t==='gem'||t==='ore'){
  P(2,2,14,14,ink,4);P(3,3,12,12,({sun:gold,drop:teal,gem:'#b065eb',ore:amber,bomb:'#575474'})[t]||ice,3);b(5,5,5,2,cream);b(9,12,4,1,blue)
 }else{const col=({sand:gold,ice,glass:teal,stone:'#938b93',brick:'#c95b41',dirt:'#af7151',furnace:'#747285',anvil:'#8ea4b9',altar:'#b15fe2'})[t]||'#ca7941';q(2,3,14,13,col);b(3,3,12,2,'#ffefb077');b(3,12,12,3,'#33203736');if(t==='wood'){for(let y of [6,10,14])b(2,y,14,1,cocoa);b(9,7,1,3,cocoa);b(5,11,1,3,cocoa)}else{b(5,6,3,2,'#fff4d65a');b(9,10,4,2,'#23163855')}}
 })
}
const icons={};
function ico(t){t=kindOf(t);if(!t)return '';return '<img class="ico" draggable="false" alt="" src="'+(icons[t]??=iconCanvas(t).toDataURL())+'">'}

// Procedural sound bank and original boss themes.
let audioCtx,noiseBuffer,nextAmbience=0,nextFoot=0;
let mixLevel=1,master,limiter;
function adjustGain(){
 if(master)master.gain.setTargetAtTime(mixLevel*3.15,audioCtx.currentTime,.03);
 finalTheme.volume=.91*mixLevel;
 if(placeTheme.volume>.96*mixLevel)placeTheme.volume=.96*mixLevel
}
function unlock(){
 if(!sound)return;try{
  if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();master=audioCtx.createGain();
   limiter=audioCtx.createDynamicsCompressor();limiter.threshold.value=-12;limiter.knee.value=9;
   limiter.ratio.value=10;limiter.attack.value=.003;limiter.release.value=.18;
   master.connect(limiter);limiter.connect(audioCtx.destination);adjustGain();
   noiseBuffer=audioCtx.createBuffer(1,audioCtx.sampleRate*2,audioCtx.sampleRate);const d=noiseBuffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(audioCtx?.state==='suspended')audioCtx.resume().catch(()=>{})
 }catch{}
}
function note(start,end,duration,gain=.04,wave='sine',delay=0){
 if(!sound||!audioCtx||audioCtx.state!=='running')return;
 const a=audioCtx,t=a.currentTime+delay,volume=a.createGain();volume.connect(master);
 volume.gain.setValueAtTime(.0001,t);volume.gain.exponentialRampToValueAtTime(gain,t+Math.min(duration*.3,.05));volume.gain.exponentialRampToValueAtTime(.0001,t+duration);
 let s,fr;
 if(wave==='noise'){s=a.createBufferSource();s.buffer=noiseBuffer;s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.9;fr=f.frequency;s.connect(f);f.connect(volume)}
 else{s=a.createOscillator();s.type=wave;s.connect(volume);fr=s.frequency}
 fr.setValueAtTime(start,t);fr.exponentialRampToValueAtTime(end,t+duration);s.start(t);s.stop(t+duration+.01)
}
function sfx(type){
 if(!sound)return;
 if(type==='loot'||type==='use'||type==='level'||type==='craft'){note(590,880,.13);note(970,1300,.24,.03,'sine',.095)}
 else if(type==='eat'){for(let i=0;i<3;i++)note(2300,310,.13,.13,'noise',i*.08)}
 else if(type==='attack'||type==='special'||type==='roll'){note(2300,140,.24,.13,'noise');note(370,70,.1,.06,'triangle')}
 else if(type==='jump')note(210,625,.2,.038,'triangle');
 else if(type==='mine'||type==='build'||type==='hit'){note(140,56,.16,.1,'triangle');note(1600,140,.14,.11,'noise')}
 else if(type==='step')note(600,140,.12,.064,'noise');
 else if(type==='hurt')note(186,56,.26,.046,'sawtooth');
 else if(type==='emote')note(526,1047,.2,.04);
 else note(620,360,.076,.035,'triangle')
}
function ambience(t){
 if(!sound||document.hidden||!audioCtx)return;
 if(w&&Math.abs(me.vx)>.5&&me.grounded&&t>nextFoot){sfx('step');nextFoot=t+.28}
 if(t<nextAmbience)return;nextAmbience=t+2.3+Math.random()*2;
 const b=w?place(w,me.x,me.y):'forest';
 if(w&&w.weather==='rain')note(2200,1230,4,.048,'noise');
 if(b==='bellcity'){note(196,195,2.5,.028);note(587,586,1.7,.018,'sine',.26);note(783,780,1.8,.012,'sine',.63)}
 else if(b==='summit'||b==='ocean'||b==='sky'||b==='snow'||b==='desert'){note(450,110,4,.093,'noise');note(800,500,2,.025,'noise',1.4)}
 else if(b==='rift'||b==='volcano'||b==='underworld'||b==='caves'){note(127,47,3,.13,'noise');note(492,305,.32,.035,'sine',.3)}
 else if(w&&isNight(w)){note(340,495,2,.024);note(490,277,1.5,.019,'sine',.9);note(210,183,2.4,.03,'noise')}
 else{
  note(1050,450,3,.039,'noise');let f=({jungle:1600,magic:2300,swamp:550})[b]||1920;
  if(Math.random()<.8)for(let j=0;j<3;j++)note(f+j*136,f*1.5,.13,.012,'sine',.26*j)
 }
}

// Three original sequenced battle themes with bass, melody, percussion and phase changes.
const scores=[
 {beat:.211,root:110,bass:[0,5,3,-2],type:'triangle',tune:[12,19,15,19,22,19,15,null,17,19,20,24,22,19,17,15,12,15,19,24,27,24,19,15,10,14,17,null,19,17,14,null]},
 {beat:.16,root:98,bass:[0,8,5,10],type:'sine',tune:[12,15,19,24,19,15,24,19,20,24,27,32,27,24,20,15,17,20,24,29,24,20,17,12,22,26,29,34,31,26,22,17]},
 {beat:.132,root:82.407,bass:[0,-1,-5,-2],type:'square',tune:[12,null,12,19,13,12,null,24,23,null,19,18,15,null,11,7,7,12,19,null,22,19,15,19,10,17,null,22,25,22,17,13]}
];
let musicAt=0,scoreIndex=-1,beatIndex=0,rumbleAt=-10,callAt=0,popAt=0,chirpAt=0;
const finalTheme=new Audio('./vesper.mp3');
finalTheme.loop=true;finalTheme.preload='none';finalTheme.volume=.91;
let themeRequested=false;

// Load one structure recording at a time. Boss battles own the music channel.
const locationFiles=Object.fromEntries(sites.map(row=>[row[0],'./music/'+row[0]+'.mp3']));
const placeTheme=new Audio();
placeTheme.preload='none';placeTheme.loop=true;placeTheme.volume=0;
let heard='',want='',changedAt=0,lastMix=0,previewLocation='',blockedMusic=false;
function stopLocation(){
 placeTheme.pause();placeTheme.volume=0;heard=want='';blockedMusic=false
}
function playLocation(){
 if(!heard||document.hidden||!sound)return;
 const id=heard;
 placeTheme.play().catch(()=>{if(heard===id)blockedMusic=true})
}
function mixLocation(t,boss){
 const ok=sound&&!document.hidden&&audioCtx?.state==='running';
 const desired=!ok||boss?'':previewLocation||(w?.quest&&structureMusic?structureAt(w,me):'');
 if(desired!==want){want=desired;changedAt=t}
 const delta=Math.max(.005,Math.min(.16,t-lastMix));lastMix=t;
 if(!ok||boss){if(heard)stopLocation();return}
 if(heard!==want){
  if(heard){
   placeTheme.volume=Math.max(0,placeTheme.volume-delta*2.15);
   if(placeTheme.volume>0)return;
   placeTheme.pause();heard='';blockedMusic=false
  }
  if(!want||(!previewLocation&&t-changedAt<.23))return;
  heard=want;placeTheme.src=locationFiles[({siltCourt:'vault',prismQuarry:'mine',rootChapel:'ruin',ashGallery:'tower'})[heard]||heard];placeTheme.volume=.04;playLocation()
 }else if(heard&&placeTheme.volume<.96*mixLevel)placeTheme.volume=Math.min(.96*mixLevel,placeTheme.volume+delta*1.4)
}
document.addEventListener('pointerdown',()=>{if(blockedMusic){blockedMusic=false;playLocation()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLocation()});
function wildSound(t){
 const boss=w?.mobs.find(m=>m.boss&&!m.gone&&(m.stronghold==null||sameMap(me,m))),index=boss?bosses.indexOf(boss.kind):-1;
 mixLocation(t,boss);
 const shouldPlay=!!(index===3&&sound&&!document.hidden&&audioCtx?.state==='running');
 if(shouldPlay!==themeRequested){
  themeRequested=shouldPlay;
  if(shouldPlay)finalTheme.play().catch(()=>{});else finalTheme.pause()
 }
 if(!audioCtx||audioCtx.state!=='running'||!sound||!w||document.hidden)return;

 if(index!==scoreIndex){scoreIndex=index;musicAt=0;beatIndex=0}
 if(index>=0&&index<scores.length){
  const s=scores[index],dt=s.beat*(boss.hp<boss.max/2?.84:1),time=audioCtx.currentTime;
  if(musicAt<time-.15)musicAt=time;
  while(musicAt<time+.12){
   const i=beatIndex++%32,d=Math.max(0,musicAt-time),pitch=n=>s.root*2**(n/12),bass=pitch(s.bass[F(i/8)]);
   if(s.tune[i]!=null){
    const a=pitch(s.tune[i]);note(a,a*.997,dt*1.85,index===2?.019:.055,s.type,d);
    if(!(i%4))note(a/2,a/2,dt*3,.024,'triangle',d)
   }
   if(i%2===0)note(bass,bass*.99,dt*2.3,.065,'triangle',d);
   if(i%4===0||i===30)note(115,39,.25,.11,'sine',d);
   if(i%4===2)note(3200,870,.12,.053,'noise',d);
   musicAt+=dt
  }
 }
 if(w.weather==='storm'&&w.strikeAt!=null&&w.strikeAt!==rumbleAt&&w.age-w.strikeAt<1){
  rumbleAt=w.strikeAt;note(1600,140,.44,.29,'noise',.13);note(155,44,3.2,.41,'noise',.18);note(79,36,2,.105,'sine',.21);note(337,75,2.8,.22,'noise',.58)
 }
 for(const b of w.blasts||[])if(b.at>popAt&&distance(me,b)<22){popAt=b.at;note(1360,49,.62,.43,'noise');note(175,27,.75,.15,'sine')}
 if(t>=chirpAt&&w.mobs.some(m=>m.fuseAt&&distance(m,me)<7)){note(630,1160,.16,.035,'triangle');chirpAt=t+.29}
 if(t<callAt)return;
 const near=w.mobs.filter(m=>!m.npc&&distance(m,me)<14&&!m.gone);
 callAt=t+1.7+Math.random()*1.35;if(!near.length)return;
 const m=boss&&distance(boss,me)<18?boss:near[F(rand(w.s,F(t),10)*near.length)];voice(m)
}
function voice(m){
 const rec=species[m.kind];if(!rec)return;
 const f=rec[5],v=.05*(1-distance(m,me)/22);
 if(m.kind==='bellknight'){note(130,82,1.1,v,'triangle');note(259,256,1.3,v*.7,'sine',.05);note(522,501,.75,v*.6,'sine',.24)}
 else if(m.kind==='cantor'){for(const [j,n] of [659,988,784].entries())note(n,n*.99,.82,v*.58,'sine',j*.15)}
 else if(m.kind==='cow'){note(103,148,.83,v,'triangle');note(147,76,.82,v,'triangle',.6);note(219,175,1.43,v*.45)}
 else if(m.kind==='sheep')for(let j=0;j<6;j++)note(247-j*9,325-j*12,.17,v*.6,'sawtooth',j*.086);
 else if(m.kind==='wolf'){note(205,504,1.25,v);note(501,249,1.14,v,'sine',.81)}
 else if(m.kind==='camel'){note(145,65,.8,v,'sawtooth');note(460,82,.69,v,'noise',.29)}
 else{
  const i=creatures.indexOf(rec),len=m.boss?1.8:m.animal?.21:.42;
  for(let j=0;j<=i%3;j++)note(f+j*11,f*(.56+(i%6)*.21)+j*15,len,v*.69,['triangle','sine','sawtooth','triangle'][i%4],j*.14);
  if(m.evil)note(f*5,f*1.3,len*1.25,v*.96,'noise')
 }
}

document.addEventListener('visibilitychange',()=>{if(document.hidden){finalTheme.pause();themeRequested=false}});

// Used in the game journal and the standalone illustrated edition.
const habitats={
 bellcity:['Bellvault beneath Pennant Peak, Y −39 to −50','مدينة الأجراس تحت قمة الراية، عمق ٣٩–٥٠'],
 rift:['Marked lava chasms','هوّات الحمم المعلّمة'],summit:['High mountains','الجبال الشاهقة'],
 forest:['Sunleaf Woods','غابة الشمس'],desert:['Honey Dunes','كثبان العسل'],snow:['Snow Peaks','قمم الثلج'],jungle:['Wild Jungle','الأدغال'],swamp:['Mire Marsh','المستنقع'],volcano:['Ember Ridge','حافة البركان'],ocean:['Blue Ocean','المحيط الأزرق'],magic:['Violet Hollow','الوادي المسحور'],caves:['Deep Caverns','الكهوف العميقة'],sky:['Sky Isles','جزر السماء'],underworld:['Underworld','العالم السفلي'],night:['Surface after dark or during an eclipse','السطح ليلاً أو أثناء الكسوف'],camp:['Sunleaf village','قرية الشمس'],mine:['Lantern mine in deep caves','منجم الفوانيس في الكهوف العميقة'],ritual:['Runestone near camp or an altar','مسلة المخيم أو المذبح'],gate:['Eclipse gate at night, Y −65','بوابة الكسوف ليلاً، عمق ٦٥']
};
for(const h of [...seasons,...halls,...keeps])habitats[h[0]]=[h[1],h[2]];
const plates={};
function plateImage(id){
 if(!plates[id]){
  const b=guardians.some(q=>q[0]===id);
  plates[id]=art(b?112:46,b?88:44,()=>beast({kind:id,id:1,face:1,hp:10,max:10,boss:b},b?60:23,b?68:37,.7)).toDataURL()
 }
 return plates[id]
}
function fieldContent(){
 const total=animals.length+foes.length;
 const stage=keeps.map((k,i)=>{
  const location=i===3?T('Use the camp stone after all guardians fall. Combine their three seals.','ادخل من مسلة المخيم بعد هزيمة الحراس وفعّل الأختام الثلاثة.'):T('Level ','المستوى ')+k[4]+' · '+halls[k[5][1]][1+Number(ar)]+' · '+k[5].map(j=>halls[j][10+Number(ar)]+(w?' (X '+hallDoor(regionFor(j,w),w)+')':' · '+halls[j][1+Number(ar)])).join(' + ');
  return location+' '+[T('Jump over thorns.','اقفز فوق الأشواك.'),T('Move out of the water column.','تجنب عمود الماء.'),T('Stand between the violet walls.','قف بين الجدارين.'),T('Dodge star columns, jump over pulses and survive three phases. Victory unlocks the return portal.','تفادَ أعمدة النجوم واقفز فوق النبضات. انتصر في المراحل الثلاث لفتح بوابة العودة.')][i]
 });
 const detail={
 snail:T('Silt Court and Root Chapel. Trade two ore for three pies.','بهو الطمي ومعبد الجذور. خامتان مقابل ثلاث فطائر.'),
 masker:T('Prism Quarry and Ash Gallery. Two crystals buy an iron pick.','مقلع البلور ورواق الرماد. بلورتان مقابل معول حديدي.'),
 baker:T('Trade two apples for a pie.','استبدل تفاحتين بفطيرة.'),
 joiner:T('One log buys five ladders.','استبدل جذعاً بخمسة سلالم.'),
 luma:T('Marks the descent to Bellvault for free.','تحدد مدخل مدينة الأجراس مجاناً.'),
 bellknight:T('Jump over the shockwave as the orange warning flashes.','اقفز فوق الموجة حين تومض الإشارة البرتقالية.'),
 cantor:T('Step sideways out of the turquoise beam.','تحرّك جانباً خارج الشعاع الفيروزي.'),
 camel:T('Tap to ride. Rest or use Feed with apples, fruit or seeds to restore energy.','المسه لتركبه. استرح أو أطعمه التفاح أو الفاكهة أو البذور.'),sheep:T('Use shears for wool.','استخدم المقص لجمع الصوف.'),cow:T('Tap to milk.','المسها لجمع الحليب.'),fuse:T('Move at least five tiles away once the two-second countdown starts.','ابتعد خمسة مربعات عند بدء العد التنازلي لثانيتين.'),scout:T('Sells maps for two coins each.','تبيع الخرائط بعملتين للخريطة.'),miner:T('Repairs gear and trades ore.','يصلح الأدوات ويشتري الخام.'),trader:T('Find Fern at X −7 for supplies and quests.','تجد فيرن عند سالب ٧ للمهام والمؤن.'),
 antler:stage[0],leviathan:stage[1],eclipse:stage[2],vesper:stage[3]};
 Object.assign(detail,{
  beecat:T('Follows a held apple.','يتبع التفاحة في يدك.'),
  puffmoth:T('Flutters toward your torch.','تنجذب إلى شعلتك.'),
  wickrat:T('Runs from light.','يهرب من الضوء.'),
  lilyduck:T('Follows a handful of seeds.','يتبع البذور في يدك.'),
  harpowl:T('Flies faster after dusk.','يطير أسرع بعد الغروب.'),
  voidpriest:T('Calls down three falling stars.','يستدعي ثلاث نجمات ساقطة.'),
  chorister:T('Its second strike lands ahead of you.','ضربته الثانية أمامك.'),
  railguard:T('Waits, then charges along the platform.','ينتظر ثم يندفع على الرصيف.'),
  jester:T('Teleports behind you.','ينتقل خلفك.'),
  timekeeper:T('Jump over the slowing field.','اقفز فوق حقل الإبطاء.'),
  floodknight:T('Pulls you close. Escape by rolling.','يجذبك إليه. تدحرج للهرب.')
 });
 const list=(items,heading)=>'<h3>'+heading+' · '+items.length+'</h3><div class="records">'+items.map(([id,en,arab,where])=>'<article class="entry '+(items===guardians?'major':'')+'"><img alt="" src="'+plateImage(id)+'"><div><strong>'+T(en,arab)+'</strong><p>'+where.split(' ').map(loc=>habitats[loc][+ar]).join(' / ')+'</p>'+(detail[id]?'<p>'+detail[id]+'</p>':'')+'</div></article>').join('')+'</div>';
 return '<h3>'+T('Field guide','دليل العالم')+'</h3><p>'+T(total+' creatures • '+guardians.length+' bosses • '+peopleBook.length+' NPCs • '+sites.length+' structure types',total+' مخلوقاً • '+guardians.length+' زعماء • '+peopleBook.length+' شخصيات • '+sites.length+' نوعاً من المنشآت')+'</p><p>'+T('Explore 16 surface biomes. Each seed places its own gates. Open Expeditions for their exact coordinates. Use the hand button or E under a glowing arch. Each treasure hall has five floors, a shared artifact and a trophy for your home. In the journal, track a gate or travel to a visited one.','استكشف ١٦ بيئة سطحية. تختلف أماكن البوابات حسب البذرة. افتح قائمة البعثات لمعرفة الإحداثيات. استخدم زر اليد أو E تحت القوس المضيء. ستجد في كل منشأة خمسة طوابق وأثراً مشتركاً. من السجل حدد بوابة أو سافر لبوابة زرتها.')+'</p>'+
 '<p>'+T('Large caverns hold four kinds of ruins. Climb the broken balconies. Ring the pillars with one, two and three lights in order to open the crowned chest. Silt Court rewards a hammer, Prism Quarry a wand, Root Chapel a bow and Ash Gallery plate armor.','تضم الكهوف الكبيرة أربعة أنواع من الأطلال. تسلق الشرفات ودق الأجراس بترتيب عدد الأضواء من واحد إلى ثلاثة. يمنحك بهو الطمي مطرقة ومقلع البلور عصا سحرية ومعبد الجذور قوساً ورواق الرماد درعاً.')+'</p>'+
 '<p>'+T('World seeds change the terrain and entrance locations. Follow the coordinates in Expeditions for your save. Tap the minimap or press M to explore your chart. Select Analog or Buttons in Settings.','تغيّر البذرة التضاريس ومواقع المداخل. اتبع إحداثيات الرحلات في عالمك. المس الخريطة الصغيرة أو اضغط M لعرض ما اكتشفته. اختر عصا التحكم أو الأزرار من الإعدادات.')+'</p>'+
 '<p>'+T('The three strongholds have a second arch on floor 5. Place each pair of artifacts in order at the bottom altar. The final world opens at the stone at X −5. Defeat Vesper, then take the return gate to keep playing.','لكل حصن قوس ثانٍ في الطابق الخامس. ضع الأثرين بالترتيب عند المذبح السفلي. ادخل عالم فيسبر من مسلة س −٥. اهزمه وافتح بوابة العودة لمواصلة اللعب.')+'</p>'+
 '<h3>'+T('Character powers','قدرات الشخصيات')+'</h3><p>'+T('Press G or tap the star. Spend one earned level point per upgrade, up to rank five.','اضغط G أو النجمة. أنفق نقطة مستوى لكل ترقية حتى الرتبة الخامسة.')+'</p><div class="records">'+talents.map((a,i)=>'<article class="entry"><div><strong>'+skins[i]+' · '+T(a[0],a[1])+'</strong><p>'+T(a[2],a[3])+'</p></div></article>').join('')+'</div>'+
 list(peopleBook,T('Residents','السكان'))+list(guardians,T('Summoning the guardians','استدعاء الحراس'))+
 '<h3>'+T('Structures','المنشآت')+' · '+sites.length+'</h3><div class="records">'+sites.map(q=>'<article class="entry"><div><strong>'+q[1+Number(ar)]+(q[0]===q[3]?'':' · '+habitats[q[3]][+ar])+'</strong><p>'+q[4+Number(ar)]+'</p>'+(typeof buildBook==='function'?'<button data-place="'+q[0]+'"></button>':'')+'</div></article>').join('')+'</div>'+
 list(animals,T('Animals','الحيوانات'))+list(foes,T('Hostile creatures','الوحوش'))
}

const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const root=$('game');
const pagesMode=true;
const apkMode=location.hostname==='appassets.androidplatform.net';
let canSave=true;
const savePrefix='plouphy1:';
function read(k,def){try{return JSON.parse(localStorage.getItem(savePrefix+k))??def}catch{return def}}
function save(k,v){try{localStorage.setItem(savePrefix+k,JSON.stringify(v));return true}catch{canSave=false;return false}}
let structureMusic=read('structureTunes',true);
let analog=read('analog',false),sensitivity=read('sensitivity',115);
mixLevel=read('mixLevel',100)/100;adjustGain();
const randomKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),n=>n.toString(16).padStart(2,'0')).join('');
let ar=read('ar',false),sound=read('audio',true),low=read('low',(apkMode||navigator.maxTouchPoints>0)&&(navigator.hardwareConcurrency||4)<=4),touch=read('touch',apkMode||matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0),skin=read('skin',0),username=read('name',''),zoom=read('zoom',1);
const T=(en,arabic)=>ar?arabic:en;
const labels={
 nextTone:'Ring the pillar with this many lights next|المس العمود الذي يحمل هذا العدد من الأضواء',
 unlatched:'All three rang! The crowned chest is open.|دقّت الأجراس الثلاثة! فُتح الصندوق المتوّج.',
 siltCourt:'Silt Court|بهو الطمي',prismQuarry:'Prism Quarry|مقلع البلور',rootChapel:'Root Chapel|معبد الجذور',ashGallery:'Ash Gallery|رواق الرماد',
 noBossRoom:'Leave space on the arena floor and finish the peaceful opening first|أخلِ مساحة في الساحة وانتظر نهاية فترة الأمان',surface:'Overworld|العالم الرئيسي',camp:'Camp|المخيم',cottage:'Enter home|ادخل المنزل',homeExit:'Go outside|اخرج من المنزل',boundBed:'Respawn point set|تم تحديد نقطة العودة',tired:'Your camel needs food or rest|الجمل يحتاج طعاماً أو راحة',lostMount:'Your mount has fallen|سقطت دابتك',
 chimeblade:'Chimeblade|سيف الأجراس',cityLock:'Defeat the Bell Knight and Glass Cantor first.|اهزم فارس الجرس ومنشد الزجاج أولاً.',
 forest:'Sunleaf Woods|غابة الشمس',snow:'Snow Peaks|قمم الثلج',jungle:'Wild Jungle|الأدغال',swamp:'Mire Marsh|المستنقع',desert:'Honey Dunes|كثبان العسل',volcano:'Ember Ridge|حافة البركان',ocean:'Blue Ocean|المحيط الأزرق',magic:'Violet Hollow|الوادي المسحور',underworld:'Underworld|العالم السفلي',caves:'Deep Caverns|الكهوف العميقة',sky:'Sky Isles|جزر السماء',
 sun:'Sun rune|حجر الشمس',leaf:'Leaf rune|حجر الورقة',drop:'Water rune|حجر الماء',wood:'Planks|ألواح خشب',log:'Logs|جذوع',dirt:'Soil|تربة',stone:'Stone|حجر',bed:'Bed|سرير',bench:'Workbench|طاولة صنع',chest:'Chest|صندوق',relic:'Treasure|كنز',spent:'Empty chest|صندوق فارغ',ladder:'Ladder|سلم',door:'Door|باب',glass:'Window|نافذة',trap:'Trap|فخ',seed:'Seeds|بذور',fruit:'Fruit|فاكهة',plate:'Steel armor|درع فولاذ',armor:'Hide armor|درع جلد',apple:'Apple|تفاح',meat:'Meat|لحم',steak:'Steak|لحم مشوي',pie:'Pie|فطيرة',chair:'Chair|كرسي',brick:'Bricks|طوب',rod:'Fishing rod|صنارة',fish:'Fish|سمك',anvil:'Anvil|سندان',ingot:'Iron|حديد',gem:'Crystal|بلورة',ore:'Iron ore|خام الحديد',hide:'Leather|جلد',torch:'Torch|شعلة',lantern:'Lantern|فانوس',heart:'Heartree|شجرة القلب',pick:'Pickaxe|فأس تعدين',sword:'Sword|سيف',axe:'Axe|فأس',bow:'Bow|قوس',gun:'Pistol|مسدس',bomb:'Bomb|قنبلة',spear:'Spear|رمح',dagger:'Dagger|خنجر',hammer:'Hammer|مطرقة',shield:'Shield|ترس',wand:'Star wand|عصا النجوم',furnace:'Furnace|فرن',altar:'Altar|مذبح',obelisk:'Runestone|مسلة الأحجار',coin:'Coins|عملات',sand:'Sand|رمال',ice:'Ice|جليد',bunny:'Bunny|أرنب',hen:'Hen|دجاجة',antler:'Briar Crown|تاج الشوك',leviathan:'Tidefang|ناب المد',eclipse:'The Hollow Sun|الشمس الجوفاء',invasion:'Stone invasion|غزو الصخور',blood:'Blood moon|القمر الدموي',dark:'Eclipse|الكسوف',meteor:'Meteor rain|وابل الشهب',bounty:'Crystal bloom|زهور البلور',
 solo:'Singleplayer|لعب فردي',host:'Host room|إنشاء غرفة',join:'Join room|دخول غرفة',guide:'How to play|طريقة اللعب',gear:'Settings|الإعدادات',group:'Players|اللاعبون',bag:'Inventory|الحقيبة',smile:'Emotes|التعبيرات',craft:'Crafting|الصناعة',chat:'Chat|الدردشة',map:'Field journal|سجل الرحلة',sound:'Sound|الصوت',mute:'Muted|صامت',expand:'Fullscreen|ملء الشاشة',close:'Close|إغلاق',
 invalid:'Check your entry|راجع البيانات',badname:'Use 1–16 letters or numbers for your name.|اكتب اسماً من حرف إلى ١٦ حرفاً أو رقماً',left:'You left the room.|غادرت الغرفة',banned:'Banned from this room.|تم حظرك من هذه الغرفة',taken:'That name belongs to another player.|الاسم محجوز للاعب آخر',network:'Could not reach the room server.|تعذر الاتصال بخادم الغرفة',badcode:'Room code not found.|كود الغرفة غير صحيح',full:'Room full • 10 players|الغرفة مكتملة',busy:'Room busy. Try again.|حاول مرة أخرى',sealed:'Use this tile or leave it in place|تفاعل مع هذا المربع أو اتركه مكانه',loot:'Collected|جمعت',level:'Level up!|مستوى جديد',faint:'Respawning…|جارٍ العودة…',short:'More resources needed|تحتاج إلى موارد إضافية',need:'Stand near|اقترب من',healed:'Health restored|استعدت صحتك',made:'Crafted|صنعت',ate:'Ate|أكلت',discovered:'Discovered|اكتشفت',occupied:'That space is occupied|المكان مشغول',attach:'Build next to another block|ابنِ بجانب كتلة أخرى',reach:'Move closer|اقترب أكثر',nothing:'Nothing to use here|لا شيء هنا',treasure:'Treasure found!|وجدت كنزاً',critical:'Critical hit!|ضربة حرجة',growing:'Growing • seconds left|ينمو • الثواني المتبقية',harvest:'Harvest complete|اكتمل الحصاد',tamed:'New companion|رفيق جديد',day:'Wait until night|انتظر حلول الليل',needbed:'Stand beside a bed|اقترب من السرير',reward:'Quest complete!|اكتملت المهمة',event:'World event|حدث عالمي',bossdown:'Guardian defeated|هزمت الحارس',victory:'The dawn returns! Keep exploring.|عاد الفجر! استمر بالاستكشاف',awake:'Defeat the guardian first|اهزم الحارس أولاً',summon:'Awakened|استيقظ',order:'Wrong order. Runes returned.|ترتيب خاطئ. استرددت الأحجار',soil:'Plant on soil or grass|ازرع فوق التربة أو العشب',fullchest:'Empty this chest first|أفرغ الصندوق أولاً'
};
Object.assign(labels,{
 pick:'Wooden pickaxe|فأس خشبية',stonepick:'Stone pickaxe|فأس حجرية',ironpick:'Iron pickaxe|فأس حديدية',shears:'Shears|مقص',bucket:'Bucket|دلو',milk:'Milk|حليب',cheese:'Cheese|جبن',wool:'Wool|صوف',quilt:'Woven rug|بساط منسوج',treasuremap:'Treasure map|خريطة كنز',ruinmap:'Ruins map|خريطة الأطلال',water:'Water|ماء',lava:'Lava|حمم',fix:'Repair|إصلاح',night:'Night|ليل',
 broke:'Broken|انكسرت الأداة',needTool:'Use|استخدم',fullFood:'Already full|أنت شبعان',doorSpace:'Leave two empty tiles above solid ground|اترك مربعين فارغين فوق أرض صلبة',resting:'Give it time to recover|انتظر قليلاً حتى يتجدد',mounted:'Riding a camel|ركبت جملاً',finalGate:'Find the Eclipse gate at depth 65|توجه إلى بوابة الكسوف عند عمق ٦٥',finalNight:'The gate opens at night|البوابة تفتح ليلاً',surfaceRitual:'Use an altar or the camp runestone|استخدم مذبحاً أو مسلة المخيم',filled:'Collected|جمعت',bucketHelp:'Tap liquid to collect or empty space to pour|المس السائل لملء الدلو أو فراغاً لسكبه',fixHelp:'Hold damaged gear and bring one iron bar|أمسك أداة متضررة وأحضر سبيكة حديد',repaired:'Equipment restored|المعدات بحالة جيدة',mapped:'Marked on your map|تم تحديد الموقع',victory:'The Hollow Sun has fallen! Dawn is yours.|هُزمت الشمس الجوفاء! عاد الفجر.'
});
Object.assign(labels,{
 verdantseal:'Briar seal|ختم الشوك',tidalseal:'Tidal seal|ختم المد',solarseal:'Solar seal|ختم الشمس',dawnblade:'Dawnblade|سيف الفجر',
 bossLevel:'Required level|المستوى المطلوب',bossOrder:'Defeat the earlier guardians first|اهزم الحراس السابقين أولاً',missingKeys:'Find both relics in the journal|اجمع الأثرين في السجل',gateShut:'Defeat Vesper to reopen the portal|اهزم فيسبر لفتح البوابة',attuned:'Attuned|تم تفعيل',inHall:'Find the altar inside the stronghold|توجه لمذبح الحصن',recovered:'World relic recovered|تم جمع أثر للعالم',freeplay:'Dawn restored. Explore freely!|عاد الفجر. استكشف بحرية!',ready:'Supplies replenished|تجددت المؤن',rankUp:'Power rank|رتبة القدرة',noTarget:'No enemies in range|لا أعداء في المدى',victory:'Vesper defeated • Exit open|هُزم فيسبر وفتحت البوابة',
 healed:'Health restored|استعدت صحتك',waydoor:'Enter|ادخل',homedoor:'Surface|السطح',vaultdoor:'Stronghold|الحصن',balcony:'Leave stronghold|اخرج من الحصن',trove:'Relic chest|صندوق الأثر',casket:'Supply chest|صندوق الغنائم',sigil:'Awaken|استدعاء',returngate:'Return portal|بوابة العودة',springwell:'Heal|شفاء',supply:'Resupply|المؤن'
});
for(const [id,h] of Object.entries(trophies))labels[id]=h[10]+' trophy|تذكار '+h[11];
for(const h of halls)labels[h[9]]=h[10]+'|'+h[11];
for(const row of [...seasons,...finishes,...creatures,...sites])labels[row[0]]=row[1]+'|'+row[2];
let vendor='trader';
function L(t){t=kindOf(t);return labels[t]?.split('|')[+ar]??(t?String(t)[0].toUpperCase()+String(t).slice(1):'')}
const btn=(id,text,cl='',ic='')=>'<button type="button" data-do="'+id+'" class="btn '+cl+'">'+(ic?ico(ic):'')+text+'</button>';
const square=(id,ic=id)=>'<button type="button" class="square" data-do="'+id+'" title="'+L(ic)+'" aria-label="'+L(ic)+'">'+ico(ic)+'</button>';
labels.book='Field guide|دليل العالم';
const logo=makeLogo().toDataURL(),avatars=skins.map((n,i)=>art(30,35,()=>hero(i,15,33,1,.2)).toDataURL());
let w=null,me=null,mode='',screen='',online=false,code='',token='',session='',form={},path=[],savedId='',pending=[],seq=0,lastNote=0,bagItem='wood',tab='bag',focus=null,toastTimer,netBusy=false,generation=0,unread=0,latest=0;
const input={},heldKeys=new Set();
function toast(s,ms=2100){clearTimeout(toastTimer);$('toast').textContent=s;toastTimer=setTimeout(()=>{$('toast').textContent=''},ms)}
function resetControls(){pressedTouches.clear();if($('stick'))$('stick').style.transform='';for(const k in input)input[k]=false;heldKeys.clear();document.querySelectorAll('.down').forEach(el=>el.classList.remove('down'))}
function setGameLanguage(){
 root.dir=ar?'rtl':'ltr';document.documentElement.lang=ar?'ar':'en';
 document.title=T('Plouphy','بلوفي | Plouphy')
}
function home(){
 stopLocation();
 w=me=null;mode=screen='';online=false;generation++;netBusy=false;setGameLanguage();
 root.innerHTML='<section id="home"><canvas id="dust"></canvas><div id="title"><div class="wordmark"><img alt="Plouphy" id="logo" draggable="false" src="'+logo+'">'+(ar?'<bdi class="arabic-brand" lang="ar">بلوفي</bdi>':'')+'</div><nav>'+(apkMode?['solo','guide','book']:['solo','host','join']).map((k,i)=>'<button class="menu '+(!i?'sunny':'')+'" data-do="'+k+'">'+ico((apkMode?['sword','guide','map']:['sword','host','key'])[i])+'<span>'+L(k)+'</span></button>').join('')+'</nav></div><button class="wood language" data-do="language">'+ico('world')+T('عربي','EN')+'</button><div id="tools">'+square('audio',sound?'sound':'mute')+(apkMode?'':square('expand'))+square('gear')+'</div><span class="version">v0.7.1</span>'+(apkMode||location.protocol==='file:'?'':'<a class="wood tour-link" href="../index.html">'+ico('world')+T('Explore','استكشف')+'</a>')+(apkMode?'':'<button class="wood manual" data-do="guide">'+ico('guide')+L('guide')+'</button>')+'</section><div id="modal" hidden></div><div id="toast" role="status"></div>';
 resize()
}
function modal(id,title,body,wide=false){
 clearTimeout(toastTimer);$('toast').textContent='';resetControls();primaryHeld=false;screen=id;const m=$('modal');m.hidden=false;
 m.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+esc(title)+'" class="frame '+(wide?'wide':'')+'"><header><h2>'+title+'</h2>'+square('close')+'</header><div class="inside">'+body+'<div id="notice" role="alert" class="notice"></div></div></div>'
}
function closePanel(){if(!w&&netBusy){generation++;netBusy=false}screen='';$('modal').hidden=true;$('modal').innerHTML='';resetControls();if(w){hud(true);$('stage').focus({preventScroll:true})}}
const message=s=>{if($('notice'))$('notice').textContent=s;else toast(s)};
function choice(id,items,val){return '<select id="'+id+'">'+items.map((t,i)=>'<option value="'+i+'" '+(+val===i?'selected':'')+'>'+t+'</option>').join('')+'</select>'}
function rules(f,multi){
 return '<div class="row"><label>'+T('Difficulty','الصعوبة')+choice('difficulty',ar?['سهل','عادي','صعب']:['Easy','Normal','Hard'],f.difficulty??1)+'</label><label>'+T('On death','عند الموت')+choice('loss',ar?['احتفظ بالكل','افقد جزءًا','افقد الكل']:['Keep items','Drop some','Drop all'],f.loss??1)+'</label></div>'+(multi?'<label>'+T('Player combat','قتال اللاعبين')+choice('pvp',ar?['مغلق','مفتوح']:['Off','On'],+!!f.pvp)+'</label>':'')
}
// A save ID identifies a slot. Its name, seed and character are independent.
let editing=null;
const slotTitle=v=>v.title||v.seed;
const dayOf=v=>F(v.time/1200)+1;
const titleField=(value='')=>'<label>'+T('World name','اسم العالم')+'<input id="worldName" dir="auto" maxlength="36" value="'+esc(value)+'" placeholder="'+T('Optional · defaults to the seed','اختياري · اسم البذرة تلقائيًا')+'"></label>';
function saveSlot(id,value){
 const list=read('saves',[]);
 const info={id,title:value.title||'',seed:value.seed,day:dayOf(value),lvl:value.people?.self?.lvl||1};
 const slot='solo:'+id;
 if(!save('saves',[info,...list.filter(q=>q.id!==id)]))return false;
 if(save(slot,value))return true;
 save('saves',list);return false
}
function listWorlds(){
 editing=null;
 const list=read('saves',[]);
 const rows=list.map(g=>'<div class="worldRow">'+ico('world')+'<div class="grow"><strong dir="auto">'+esc(slotTitle(g))+'</strong><small>'+T('Day ','اليوم ')+g.day+(g.lvl?' · '+T('Level ','مستوى ')+g.lvl:'')+'</small></div>'+btn('chooseSlot:'+g.id,T('Play','العب'),'sunny')+btn('editSlot:'+g.id,T('Edit','تعديل'))+'</div>').join('');
 modal('worlds',T('Saved worlds','العوالم المحفوظة'),btn('newSlot',T('Create a new world','إنشاء عالم جديد'),'sunny big','world')+rows+(!list.length?'<p>'+T('Your worlds will appear here.','ستظهر عوالمك هنا.')+'</p>':''))
}
function backToWorlds(){
 if(editing?.host){editing=null;setup('host')}else listWorlds()
}
function slotEditor(confirming=false){
 const {value:v,host}=editing;
 const name='<bdi>'+esc(slotTitle(v))+'</bdi>';
 if(confirming)return modal('deleteWorld',T('Delete world?','هل تريد حذف العالم؟'),
  '<h3 class="slotTitle">'+name+'</h3><p>'+T(host?'Everyone will lose this room and their progress. This cannot be undone.':'This removes the world, its buildings and all progress from this device. This cannot be undone.',host?'سيفقد كل اللاعبين الغرفة وتقدّمهم. لا يمكن التراجع.':'سيُحذف العالم ومبانيه وكل تقدّمك من هذا الجهاز. لا يمكن التراجع.')+'</p><div class="row">'+btn('keepSlot',T('Cancel','إلغاء'))+btn('removeSlot',T('Delete forever','حذف نهائي'),'danger')+'</div>');
 const summary='<div class="worldRow">'+ico('world')+'<div class="grow">'+(host?'<strong>'+esc(editing.code)+'</strong> · ':'')+T('Day ','اليوم ')+dayOf(v)+'<small>'+T('Seed','البذرة')+' · <bdi>'+esc(v.seed)+'</bdi></small></div></div>';
 modal('editor',T('Edit world','تعديل العالم'),summary+titleField(slotTitle(v))+rules(v,host)+
 '<div class="row">'+btn('returnSlots',T('Back','رجوع'))+btn('saveSlot',T('Save changes','حفظ التعديلات'),'sunny')+'</div><div class="row">'+(host?'':btn('copySlot',T('Save a copy','حفظ نسخة'),'','copy'))+btn('askDelete',T('Delete world','حذف العالم'),'danger')+'</div>')
}
function editSlot(id){
 const value=read('solo:'+id,null);
 if(!value)return message(T('Save unavailable','الحفظ غير متاح'));
 editing={id,value,host:false};slotEditor()
}
const menuErrors=()=>T('Storage full or unavailable. Changes could not be saved.','التخزين غير متاح أو ممتلئ. تعذر حفظ التغييرات.');
function changeSlot(cmd){
 if(!editing||netBusy)return;
 const {id,host,value}=editing;
 if(cmd==='removeSlot'){
  if(screen!=='deleteWorld')return;
  if(host)return hostOperation('removeRoom');
  const list=read('saves',[]);
  if(!save('saves',list.filter(g=>g.id!==id)))return message(menuErrors());
  try{localStorage.removeItem(savePrefix+'solo:'+id)}catch{save('saves',list);return message(menuErrors())}
 }else{
  if(screen!=='editor')return;
  const title=$('worldName').value.trim()||value.seed;
  const params={title,...getRules()};
  if(host)return hostOperation('editRoom',params);
  const original=read('solo:'+id,null);
  if(!original)return message(T('Save unavailable','الحفظ غير متاح'));
  const copy=cmd==='copySlot';
  if(copy&&title===slotTitle(original))params.title=title.slice(0,27)+T(' (copy)',' (نسخة)');
  if(!saveSlot(copy?randomKey().slice(0,12):id,Object.assign(original,params)))return message(menuErrors())
 }
 listWorlds()
}
function hostMenu(){
 const recent=read('rooms',[]),names=read('roomNames',{});
 modal('hostEdit',T('Manage hosted worlds','إدارة العوالم المستضافة'),'<p>'+T('Use the browser and username you hosted with. Only the host can edit a room.','استخدم المتصفح واسم اللاعب اللذين أنشأت بهما الغرفة. التعديل متاح للمضيف فقط.')+'</p><label>'+T('Host username','اسم المضيف')+'<input id="ownerName" maxlength="16" value="'+esc(username)+'" dir="auto"></label><label>'+T('Room code','كود الغرفة')+'<input id="ownerCode" maxlength="6" dir="ltr" placeholder="ABC123"></label>'+btn('selectRoom',T('Edit room','تعديل الغرفة'),'sunny')+
 (recent.length?'<h3>'+T('Recent rooms','الغرف السابقة')+'</h3><div class="wrap">'+recent.map(code=>btn('selectRoom:'+code,esc(names[code]?names[code]+' · '+code:code))).join('')+'</div>':''))
}
async function hostOperation(op,data={}){
 if(netBusy)return;
 const inspect=op==='roomInfo',ctx=inspect?{host:true,token:read('player:'+$('ownerName').value.trim().toLowerCase(),''),code:(data.code||$('ownerCode').value).trim().toUpperCase()}:editing;
 if(!ctx?.token)return message(L('ownerOnly'));
 if(!/^[A-Z0-9]{6}$/.test(ctx.code))return message(L('badcode'));
 const tag=generation,view=screen;
 netBusy=true;message(T('Connecting…','جارٍ الاتصال…'));
 try{
  const reply=await request({...data,op,code:ctx.code,token:ctx.token,rev:ctx.rev});
  if(tag!==generation||view!==screen)return;
  if(reply.error)return message(L(reply.error));
  if(inspect){editing={...ctx,value:reply.info,rev:reply.rev};return slotEditor()}
  const names=read('roomNames',{});
  if(op==='removeRoom'){
   delete names[ctx.code];save('rooms',read('rooms',[]).filter(k=>k!==ctx.code))
  }else names[ctx.code]=data.title;
  save('roomNames',names);editing=null;hostMenu();
  message(op==='removeRoom'?T('Room deleted','حُذفت الغرفة'):T('Changes saved','حُفظت التغييرات'))
 }catch{if(tag===generation)message(L('network'))}finally{netBusy=false}
}

labels.ownerOnly='Use the original host name and browser.|استخدم اسم المضيف والمتصفح الأصليين.';
labels.stillPlaying='Wait for all players to leave before deleting this room.|انتظر خروج جميع اللاعبين قبل حذف الغرفة.';
labels.roomChanged='The room changed. Open its editor again.|تغيّرت الغرفة. افتح محرّرها مرة أخرى.';
function setup(op,slotId=''){
 if(pagesMode&&op!=='solo'){
  const url=new URL('https://plouphy.tuftedocean64.chatgpt.site/');
  url.searchParams.set('play',op);
  const code=new URLSearchParams(location.search).get('room');
  if(op==='join'&&code&&/^[A-Za-z0-9]{6}$/.test(code))url.searchParams.set('room',code);
  location.assign(url.href);return
 }
 mode=op;const games=read('saves',[]),rooms=read('rooms',[]);
 form={slotId,seed:randomKey().slice(0,8).toUpperCase()};
 let body='<label>'+T('Username','اسم اللاعب')+'<input autocomplete="nickname" dir="auto" maxlength="16" id="name" value="'+esc(username)+'" placeholder="'+T('Enter your name','اكتب اسمك')+'"></label><h3>'+T('Choose your character','اختر شخصيتك')+'</h3><div class="characters">'+avatars.map((a,i)=>'<button class="cell '+(skin===i?'chosen':'')+'" aria-pressed="'+(skin===i)+'" data-do="skin:'+i+'"><img alt="" src="'+a+'">'+(i===6?T('Wizard Cat','القط الساحر'):skins[i])+'</button>').join('')+'</div>';
 body+='<div class="powerPreview" id="previewTrait">'+powerPreview()+'</div>';
 if(op==='join'){
  body+='<label>'+T('Room code','كود الغرفة')+'<input maxlength="6" dir="ltr" id="code" style="text-transform:uppercase" placeholder="ABC123" value="'+esc(new URLSearchParams(location.search).get('room')?.slice(0,6)||'')+'"></label>';
 }else{
  if(slotId){
   const g=games.find(q=>q.id===slotId);
   if(!g)return listWorlds();
   body+='<div class="row">'+btn('worldList',T('Back','رجوع'))+btn('load:'+slotId,T('Play','العب'),'sunny','world')+'</div>';
   return modal('setup',esc(slotTitle(g)),body)
  }
  if(op==='host'&&location.protocol!=='file:')body=btn('hostMenu',T('Manage hosted worlds','إدارة العوالم المستضافة'),'','gear')+body;
  if(op==='solo'&&games.length)body=btn('worldList',T('Saved worlds','العوالم المحفوظة'),'','world')+body;
  body+=titleField();
  body+='<label>'+T('World seed','بذرة العالم')+'<input id="seed" maxlength="32" dir="auto" value="'+form.seed+'"></label>'+rules(form,op==='host')
 }
 if(op!=='solo'&&location.protocol==='file:')body+='<p>'+T('This file saves solo worlds on this device. Play online with friends using the public game.','يحفظ هذا الملف العوالم الفردية على جهازك. العب مع الأصدقاء عبر النسخة العامة.')+'</p><a class="btn sunny big" href="https://plouphy.tuftedocean64.chatgpt.site/" target="_blank" rel="noopener">'+T('Play online','العب عبر الإنترنت')+'</a>';
 else body+=btn('start',op==='solo'?T('Create world','أنشئ عالماً'):op==='host'?T('Create room','أنشئ غرفة'):L('join'),'sunny big',op==='join'?'key':'world');
 if(op!=='solo'&&location.protocol!=='file:')body+='<p>'+T(op==='host'?'Up to 10 players. Open Players to copy your room code or invite link.':'Enter the six characters from your host. Each player needs a different name.',op==='host'?'حتى ١٠ لاعبين. افتح قائمة اللاعبين لنسخ كود الغرفة أو رابط الدعوة.':'أدخل الرموز الستة من المضيف. اختر اسماً مختلفاً عن أصدقائك.')+'</p>';
 if(op==='join'&&rooms.length)body+='<h3>'+T('Recent rooms','الغرف السابقة')+'</h3><div class="wrap">'+rooms.map(r=>btn('recent:'+r,esc(read('roomNames',{})[r]?read('roomNames',{})[r]+' · '+r:r))).join('')+'</div>';
 modal('setup',L(op),body)
}
function settings(){
 const opts=[['audio',T('All sound','كل الأصوات'),sound],['locationTunes',T('Structure music','موسيقى المنشآت'),structureMusic],['touch',T('Touch controls','أزرار اللمس'),touch],['low',T('Reduce effects','تقليل المؤثرات'),low]];
 const setting=(label,items)=>'<div class="spread"><span>'+label+'</span><div class="row">'+items.join('')+'</div></div>';
 const buttons=setting(T('Movement','الحركة'),[btn('analog:1',T('Analog','عصا تحكم'),analog?'sunny':''),btn('analog:0',T('Buttons','أزرار'),!analog?'sunny':'')])+
  setting(T('Sensitivity','الحساسية'),[85,115,140].map(n=>btn('sensitivity:'+n,n+'%',sensitivity===n?'sunny':'')))+
  setting(T('Volume','الصوت'),[35,70,100].map(n=>btn('mixLevel:'+n,n+'%',Math.round(mixLevel*100)===n?'sunny':'')));
 modal('gear',L('gear'),buttons+opts.map(([id,s,v])=>'<div class="spread">'+s+btn(id,v?T('On','تشغيل'):T('Off','إيقاف'),v?'sunny':'')+'</div>').join('')+
 '<div class="spread">'+T('Language','اللغة')+btn('language',T('العربية','English'),'','world')+'</div><div class="spread">'+T('Zoom','التكبير')+'<div class="row">'+[.8,1,1.3].map(n=>btn('zoom:'+n,n*100+'%',zoom===n?'sunny':'')).join('')+'</div></div>'+
 '<div class="row">'+(apkMode?'':btn('expand',L('expand'),'','expand'))+btn('guide',L('guide'),'','guide')+'</div>'+(w?'<div class="row">'+btn('close',T('Resume','متابعة'),'sunny')+btn('exit',online?T('Leave room','مغادرة الغرفة'):T('Save and exit','حفظ وخروج'))+'</div>':'')+
 (touch?'<div class="spread">'+T('Button size','حجم الأزرار')+'<div class="row">'+[85,100,115].map(n=>btn('padSize:'+n,n+'%',padScale===n?'sunny':'')).join('')+'</div></div>':'')+'<footer class="credit" dir="ltr">Developed by Maktoom</footer>')
}
function fieldGuide(){modal('book',T('Plouphy • Field guide','دليل عالم بلوفي'),fieldContent(),true)}
function guide(){
 const sections=[
 ...(touch?[[T('Phone controls','أزرار الهاتف'),T('Slide your left thumb to move. Up jumps or climbs and Down takes a ladder. On the right, the hand opens doors and chests. Hold the sword to attack, tap the spear for a heavy hit, or use the curved arrow to dodge. The shield guards when you own one. Tap the star for your character power. The book above opens your journal.','حرّك إبهامك الأيسر للمشي. السهم العلوي للقفز والتسلق والسفلي لنزول السلم. زر اليد للأبواب والصناديق. اضغط مطولاً على السيف للهجوم، والمس الرمح لضربة قوية أو السهم المنحني للمراوغة. زر الدرع للدفاع عند امتلاك درع. النجمة لقدرتك الخاصة والكتاب بالأعلى يفتح سجل الرحلة.')]]:[]),
 [T('Explore your world','استكشاف العالم'),T('Tap the minimap or press M. Drag to pan and use + or − to zoom. Select a discovery to center it. Y drops as you descend. Each save has its own map.','المس الخريطة الصغيرة أو اضغط M. اسحب لتحريكها وغيّر التكبير بعلامتي + و−. اختر معلماً للانتقال إليه على الخريطة. يقل الإحداثي ص عند النزول. لكل عالم خريطته.')],
 [T('On the road','أثناء السفر'),T('Choose Analog or Buttons in Settings. Dash every two seconds. Watch the camel meter while riding. Stop to rest or press Feed with an apple, fruit or seeds in your bag.','اختر عصا التحكم أو الأزرار من الإعدادات. يمكنك الاندفاع كل ثانيتين. راقب شريط الجمل عند الركوب. توقف ليستريح أو أطعمه من التفاح أو الفاكهة أو البذور في حقيبتك.')],
 [T('Staying safe','البقاء بأمان'),T('You have two peaceful minutes. Villages and the starting area stay protected. Enemies need a clear view within ten blocks to chase. Use a wall to break their line of sight.','لديك دقيقتان من الهدوء. تظل القرى ونقطة البداية آمنة. يبدأ العدو بمطاردتك إذا رآك على بُعد عشرة مربعات أو أقل. اختبئ خلف جدار لتفلت منه.')],
 [T('Echo chambers','قاعات الصدى'),T('At a large cave mouth press Down, then follow the sloping path. Jump across ruins to ring the pillars in order, one light, two, then three. Look for the crowned chest.','اضغط للأسفل عند فتحة الكهف واتبع الممر المنحدر. اقفز عبر الأطلال والمس الأعمدة بترتيب عدد الأضواء من واحد إلى ثلاثة. ابحث عن الصندوق المتوّج.')],
 [T('Taking a break','استراحة'),T('Use a chair to sit. Move to stand. The world keeps running in menus and chests. Only Settings pauses a solo world. Rooms always run.','تفاعل مع الكرسي للجلوس وتحرك للنهوض. يستمر اللعب عند فتح الصناديق والقوائم. الإعدادات وحدها توقف اللعب الفردي. الغرف تستمر دائماً.')],
 [T('Cave paths','مسارات الكهوف'),T('Look for a white arrow at the foot of a cave. Press Down to enter. Walk along the slope. Hold Up to climb back.','ابحث عن سهم أبيض عند فوهة الكهف. اضغط للأسفل للدخول. اتبع المنحدر واضغط مطولاً للأعلى للصعود.')],
 [T('Treasure chests','صناديق الكنوز'),T('Tap a chest to inspect it. Take one, take a stack or store supplies. Leave it for later or take everything and break the chest to reuse it.','المس الصندوق لتفقده. خذ قطعة أو مجموعة أو خزّن أغراضك. اتركه لوقت لاحق أو خذ كل شيء واكسره لاستخدامه مجددًا.')],
 [T('Creature signs','علامات المخلوقات'),T('A red bar with horns marks a hostile creature. A green bar with a leaf marks a peaceful one.','الشريط الأحمر ذو القرنين لمخلوق معادٍ، والأخضر ذو الورقة لمخلوق مسالم.')],
 [T('Explore Sunleaf','استكشف قرية الشمس'),T('Villages can appear in either direction. Use the hand or E by a door to enter. Sleep through the night to bind your return to that bed. If it breaks, you return to camp.','قد تجد القرية في أي اتجاه. اضغط على اليد أو E عند الباب للدخول. نم حتى الصباح لتعود إلى السرير عند الموت. إذا انكسر ستعود إلى المخيم.')],
 [T('Empty pockets','البداية دون أدوات'),T('Tap a tree near camp. Stay close until the trunk breaks. Craft four planks from a log and use three for a wooden pickaxe. Mine three stone and add two planks to make a stone pickaxe.','المس شجرة قرب المخيم وابقَ بجوارها حتى تنكسر. اصنع أربعة ألواح من جذع ثم استخدم ثلاثة لصنع فأس خشبية. اجمع ثلاثة أحجار ولوحين لصنع فأس حجرية.')],
 [T('Tools and repairs','الأدوات والإصلاح'),T('Craft a bench from four planks and a furnace from five stones. Find iron ore near X 4–7, Y −4. Smelt two ore per bar. Visit the digger in a deep mine for repairs.','اصنع طاولة من أربعة ألواح وفرناً من خمسة أحجار. ابحث عن خام الحديد بين س ٤ و٧ عند عمق أربعة مربعات. اصهر خامين لكل سبيكة. يقدّم الحفّار خدمات الإصلاح في المناجم العميقة.')],
 [T('Choose what you hold','اختر ما تحمله'),T('B opens your bag. Pick an item and choose a numbered slot. Use 1–7 or tap the hotbar. Tap a selected food or use Eat in the bag. Empty a slot to use your hands. C crafts. J opens the journal. V opens emotes. Enter opens chat.','افتح الحقيبة بزر B، وحدد الغرض ثم خانة مرقمة. المس الطعام المحدد ثانيةً للأكل. أفرغ خانة لاستخدام اليدين. C للصناعة وJ للسجل وV للتعبيرات وEnter للدردشة.')],
 [T('Movement and combat','الحركة والقتال'),T('A and D move. Space jumps, swims or climbs. S descends. E or right-click interacts. F attacks, R uses a special, Shift dodges and Q blocks with a shield. Phones have the same controls on screen. Equip a weapon for its damage.','تحرك بالزرين A وD. المسافة للقفز والسباحة والتسلق وS للنزول. E للتفاعل وF للهجوم وR للضربة الخاصة وShift للمراوغة وQ للصد بالترس. استخدم الأزرار الظاهرة على الهاتف.')],
 [T('Food, rest and animals','الطعام والنوم والحيوانات'),T('When full, you heal. Eat only when hungry. Use a bed at night and wait for everyone to sleep. Tap a cow for milk, shear sheep for wool, ride a camel or tame a small animal with an apple. Use a rod in water to fish.','تتعافى عند الشبع. تناول الطعام عند الجوع فقط. استخدم السرير ليلاً ليجتمع الجميع على النوم. احلب البقر وجزّ الصوف واركب الجمل أو روّض حيواناً بتفاحة. استخدم الصنارة للصيد.')],
 [T('Your power','قدرتك'),T('Tap the star or press G. Open the journal to spend one point per rank. Each level earns one point. Powers have five ranks. Hold Attack to keep striking. Slide on the left pad to run and jump together.','المس النجمة أو اضغط G. طوّر قدرتك في السجل بنقطة لكل رتبة. تحصل على نقطة لكل مستوى. اسحب على لوحة الاتجاهات للجري والقفز معاً واستمر بضغط الهجوم لتكراره.')],
 [T('Defeat Vesper','اهزم فيسبر'),T('Open Expeditions to track a glowing arch in your world. Press the hand or E to enter. Reach the fifth floor for a relic. Track the next two relics in the journal, then enter the stronghold, descend and activate the altar. Defeat three guardians and use the camp stone to enter the Last Meridian. Only Vesper can unlock the return gate.','تتبّع الأقواس المضيئة في عالمك من قائمة البعثات. استخدم اليد أو E. اجمع أثر الطابق الخامس وتتبع الأثرين المطلوبين بالسجل، ثم ادخل الحصن وانزل إلى المذبح. اهزم الحراس الثلاثة واستعمل مسلة المخيم لدخول عالم الزوال. هزيمة فيسبر تفتح بوابة العودة.')]
 ];
 modal('guide',L('guide'),btn('book',T('Creatures, landmarks and boss rituals','المخلوقات والمنشآت وطقوس الزعماء'),'sunny','guide')+sections.map(v=>'<h3>'+v[0]+'</h3><p>'+v[1]+'</p>').join('')+btn('close',T('Got it','فهمت'),'sunny'),true)
}
function healthBar(p,id){
 const amt=p.lifeLeft?.[id];if(!amt)return '';
 return '<span class="wear"><span style="width:'+Math.ceil(amt*100/gearLife[kindOf(id)])+'%;background:'+(amt<=gearLife[kindOf(id)]*.2?'#ff674c':'#8cf1ad')+'"></span></span>'
}
function itemDetails(p,t){
 const id=kindOf(t);
 return L(t)+(p.lifeLeft?.[t]?' · '+p.lifeLeft[t]+'/'+gearLife[id]:'')+(weapons[id]?' · '+weapons[id][0]+' '+T('damage','ضرر'):'')+(p.bucket?.[t]?' · '+L(p.bucket[t]):'')
}
function rankCard(){
 const n=rankOf(me),t=talents[me.skin];
 return '<div class="talentRow"><div class="spread"><h3>'+T(t[0],t[1])+' · '+n+'/5</h3>'+btn('talent',n===5?T('Max','مكتمل'):T('+1 rank · 1 point','ترقية · نقطة'),me.points&&n<5?'sunny':'')+'</div><p>'+T(t[2],t[3])+' · '+(me.skin===0?2:t[4]-(n-1)*.75)+T('s cooldown',' ث انتظار')+'</p><div class="rankbar">'+Array.from({length:5},(_,i)=>'<i style="background:'+(i<n?t[5]:'#211b32')+'"></i>').join('')+'</div></div>'
}
function powerPreview(){
 const t=talents[skin];
 return '<strong style="color:'+t[5]+'">✦ '+T(t[0],t[1])+'</strong> · '+T(t[2],t[3])
}
function routeText(){
 if(w.meridian.open&&w.boss>=4)return T('Vesper has fallen. Use the bright portal, build, raid other vaults or challenge a guardian again.','هُزم فيسبر. اعبر البوابة المضيئة أو ابنِ واستكشف أو تحدَّ الحراس مجدداً.');
 if(w.boss>=3)return me.realm==='meridian'?T('Reach the altar on the lowest floor. Place the three seals in order to face Vesper.','انزل إلى المذبح السفلي وضع الأختام الثلاثة بالترتيب لمواجهة فيسبر.'):T('All three seals are yours. Use the runestone at camp, X −5, to enter the Last Meridian. Win to reopen the exit.','معك الأختام الثلاثة. المس مسلة المخيم عند س −٥ لدخول عالم فيسبر. اهزمه لفتح المخرج.');
 const k=keeps[w.boss],i=k[5].find(i=>!hasRelic(w,halls[i][9]));
 const req=T('Level ','المستوى ')+k[4]+' · '+L(k[7]);
 if(i!=null)return req+'<br>'+T('Find ','اعثر على ')+L(halls[i][9])+T(' on the lowest floor of ',' في أسفل ')+L(halls[i][0])+' · <bdi>X '+hallDoor(regionFor(i,w),w)+'</bdi>';
 return req+'<br>'+T('Take the second gate on the lowest floor of ','ادخل البوابة الثانية في الطابق الأخير من ')+L(halls[k[5][1]][0])+' · <bdi>X '+hallDoor(regionFor(k[5][1],w),w)+'</bdi>'
}
function campaign(){
 const i=Math.min(w.boss,3),k=keeps[i],j=k[5].find(i=>!hasRelic(w,halls[i][9]))??k[5][1];
 return '<h3>'+T('Defeat Vesper, Star Eater','اهزم فيسبر آكل النجوم')+' · '+Math.min(4,w.boss)+'/4</h3><p>'+routeText()+'</p><div class="wrap">'+(i<3?btn('pinRoute:'+j,T('Track entrance','تتبّع المدخل'),'sunny','map'):'')+btn('atlas',T('Expeditions','الرحلات')+' · '+Object.keys(w.quest.relics).length+'/20','','guide')+(me.realm!=='meridian'?btn('travel:0',T('Return to camp','عد للمخيم'),'','world'):'')+'</div>'+ritualLine(i)
}
function atlasPanel(){
 const q=w.quest;
 const body='<p>'+T('Follow the star to a glowing arch. Press the hand or E to enter. Ladders lead to the great chest on floor 5. Each relic comes with a trophy to display at home. Travel to entrances you have visited.','اتبع النجمة إلى القوس المضيء. اضغط اليد أو E للدخول. اتبع السلالم إلى صندوق الطابق الخامس. لكل أثر تذكار تعرضه في منزلك. يمكنك السفر إلى المداخل التي زرتها.')+'</p>'+
 halls.map((h,i)=>{
  const z=regionFor(i,w),open=q.traveled.includes(z),have=!!q.relics[h[9]],boss=keeps.slice(0,3).find(k=>regionFor(k[5][1],w)===z);
  return '<div class="listrow"><span class="medal" style="color:'+h[5]+'">'+(have?'✓':'◆')+'</span><div class="grow"><strong>'+L(h[0])+'</strong> · <bdi>X '+hallDoor(z,w)+'</bdi><div class="small">'+L(h[9])+' · '+L(h[8])+(boss?'<br>♛ '+L(boss[0]):'')+'</div></div>'+btn('pinRoute:'+i,T('Track','تتبّع'),'','map')+(open?btn('travel:'+z,T('Travel','سفر'),'sunny'):'')+'</div>'
 }).join('');
 modal('atlas',T('Expeditions','الرحلات'),body+btn('map',L('map')),true)
}
function gatePanel(){
 const on=me.realm==='meridian';
 modal('gate',T('The Last Meridian','عالم الزوال'),'<p>'+routeText()+'</p>'+(!on&&w.boss>=3?'<p>'+T('You will respawn inside. The return portal opens only after Vesper falls. Take armor and food.','ستعود للحياة داخل العالم. لن تُفتح بوابة العودة إلا بعد هزيمة فيسبر. أحضر درعاً وطعاماً.')+'</p>'+btn('enterEnd',T('Enter the final world','ادخل العالم الأخير'),'sunny','world'):'')+btn('map',L('map')))
}
function ritualLine(i=Math.min(3,w.boss)){
 return '<div class="wrap">'+keyItems(i).map((t,j)=>'<span class="sigilKey '+(hasRelic(w,t)?'found':'')+'">'+(j+1)+' · '+L(t)+(hasRelic(w,t)?' ✓':'')+'</span>').join('')+'</div>'
}
function ritualPanel(){
 const r=deepMap(me.x,me.y,w);if(!r?.royal)return;
 const i=r.i,ids=keyItems(i),err=eligible(w,me,i);
 const advice=[
 T('Jump over the red thorn wave.','اقفز فوق موجة الشوك الحمراء.'),
 T('Leave the marked water column.','ابتعد عن عمود الماء.'),
 T('Stand between the violet walls.','قف بين الجدارين البنفسجيين.'),
 T('Jump over floor pulses. Dodge falling stars sideways and move into the gap between violet walls.','اقفز فوق النبضات وتفادَ النجوم جانبياً وقف بين الجدارين البنفسجيين.')
 ][i];
 modal('ritual',L(bosses[i]),'<p>'+advice+'</p>'+ritualLine(i)+(err?'<p>'+L(err)+'</p>':'<p>'+T('Attune the shared relics in order.','فعّل آثار الفريق بالترتيب.')+'</p><div class="wrap">'+ids.map((id,j)=>btn('offer:'+id,L(id)+(j<(me.rite||[]).length?' ✓':''),j===(me.rite||[]).length?'sunny':'')).join('')+'</div>')+btn('map',L('map')))
}

function inventory(next='bag',preserve=false){
 tab=next;const p=me,items=Object.keys(p.bag).filter(t=>p.bag[t]>0),offset=preserve?document.querySelector('.inside')?.scrollTop:0;
 if(!items.includes(bagItem))bagItem=items[0];
 let body='<div class="tabs">'+['bag','craft','map'].map(k=>'<button class="tab '+(k===tab?'chosen':'')+'" data-do="'+k+'">'+ico(k)+L(k)+'</button>').join('')+'</div>';
 if(tab==='bag'){
  const t=bagItem,id=kindOf(t);
  if(!t)body+='<h3>'+T('Empty pockets','حقيبة فارغة')+'</h3><p>'+T('Tap a tree to gather wood. Craft planks and a wooden pickaxe.','المس شجرة واجمع الخشب ثم اصنع الألواح وفأساً خشبية.')+'</p>';
  else{
   body+='<div class="items">'+items.map(t=>'<button class="cell '+(t===bagItem?'chosen':'')+'" title="'+itemDetails(p,t)+'" aria-label="'+itemDetails(p,t)+'" data-do="item:'+t+'">'+ico(t)+(isGear(t)?healthBar(p,t):'<i>'+p.bag[t]+'</i>')+(p.bar.includes(t)?'<small>'+(p.bar.indexOf(t)+1)+'</small>':'')+'</button>').join('')+'</div>';
   body+='<div class="listrow">'+ico(t)+'<div class="grow">'+itemDetails(p,t)+'</div>';
   if(food[id])body+=btn('eat:'+t,T('Eat','أكل'),'sunny');
   if(['ruinmap','treasuremap'].includes(t))body+=btn('mapread:'+t,T('Track','تتبّع'),'sunny');
   body+=btn('equip:'+t,['armor','plate'].includes(id)?(p.armor===t?T('Remove','خلع'):T('Wear','ارتداء')):T('Hold','إمساك'),'sunny')+btn('drop:'+t,T('Drop one','إسقاط قطعة'))+'</div>';
   body+='<div class="spread"><h3>'+T('Assign to hotbar','اختيار خانة')+'</h3>'+btn('unpin',T('Empty active slot','تفريغ الخانة الحالية'))+'</div><div class="slots" dir="ltr">'+p.bar.map((a,i)=>'<button class="cell '+(i===p.slot?'chosen':'')+'" data-do="pin:'+i+'" title="'+L(a)+'"><small>'+(i+1)+'</small>'+ico(a)+'</button>').join('')+'</div>';
   body+='<p class="small">'+T('Select an item, then select a slot. Each tool keeps its own durability.','اختر الغرض ثم حدد خانته. لكل أداة متانة خاصة.')+'</p>'
  }
  body+='<div class="row">'+ico(p.held)+(L(p.held)||T('Empty hands','يدان فارغتان'))+' · '+(p.armor?L(p.armor):T('No armor','دون درع'))+'</div>'
 }else if(tab==='craft'){
  body+='<p class="small">'+T('Stand within three tiles of the station. Craft a bench with four planks.','اقترب من المحطة لمسافة ثلاثة مربعات. اصنع طاولة من أربعة ألواح.')+'</p>';
  for(const [item,station,cost,n] of recipes){
   const ok=Object.entries(cost).every(([t,v])=>p.bag[t]>=v)&&(!station||nearby(w,p,station));
   body+='<div class="listrow">'+ico(item)+'<div class="grow">'+L(item)+(n?' ×'+n:'')+'<div class="small">'+Object.entries(cost).map(([t,v])=>L(t)+' '+(p.bag[t]||0)+'/'+v).join(' • ')+(station?' · '+L(station):'')+'</div></div>'+btn('craftit:'+item,T('Make','اصنع'),ok?'sunny':'')+'</div>'
  }
 }else{
  body+=btn('survey',T('World map','خريطة العالم'),'sunny','map')+campaign()+'<div class="spread"><h3>'+T('Level ','المستوى ')+p.lvl+'</h3><span>'+p.xp+' / '+p.lvl*35+' XP</span></div><p>'+T('Available points','النقاط المتاحة')+' · '+p.points+'</p>'+rankCard()+'<div class="wrap">'+['life','power','speed'].map((s,i)=>btn('skill:'+s,(ar?['صحة','قوة','سرعة']:['Health','Power','Speed'])[i]+' '+p[s]+'/5',p.points?'sunny':'')).join('')+'</div><h3>'+T('Your world','عالمك')+'</h3><p>'+T('Seed ','البذرة ')+esc(w.seed)+' · X '+coordX(p.x,p.y)+' / Y '+coordY(p.y)+'<br>'+p.seen.map(L).join(' · ')+'</p>'+btn('book',T('Field guide','دليل العالم'),'sunny','guide')+btn('guide',L('guide'),'','guide');
  const done=p.claimed||[];
  body+='<h3>'+T('Side quests','المهام الجانبية')+' · '+done.length+'/'+trials.length+'</h3>';
  for(const [id,target,en,arab,loot,n] of trials){
   const count=Math.min(target,progress(p,id)),ready=count===target;
   body+='<div class="listrow">'+ico(loot)+'<div class="grow">'+T(en,arab)+'<div class="small">'+count+'/'+target+' · '+L(loot)+' ×'+n+' · 20 XP</div></div>'+(done.includes(id)?'✓':ready?btn('claim:'+id,T('Claim','استلم'),'sunny'):count+'/'+target)+'</div>'
  }
 }
 modal('inventory',L(tab),body,true);if(offset)document.querySelector('.inside').scrollTop=offset
}
function merchant(kind=vendor){
 vendor=kind;
 if(vendor==='luma')return modal('trade',L(vendor),'<p>'+T('Follow the star to the brass bell. Stand over the ladder and hold S or ▼. Bring armor and a friend.','اتبع النجمة حتى الجرس النحاسي. قف على السلم واضغط S أو ▼ للنزول. أحضر درعاً وصديقاً.')+'</p>'+btn('buy:bellcity',T('Mark the entrance','حدد المدخل'),'sunny','map')+(me.marker?'<p dir="ltr">X '+me.marker.x+' · Y '+me.marker.y+'</p>':''));
 if(vendor==='baker'||vendor==='joiner'){
  const baker=vendor==='baker',goods=baker?'pie':'ladder',item=baker?'apple':'log';
  return modal('trade',L(vendor),'<p>'+T(baker?'I’ll bake your two apples into a pie.':'Bring me one log for five ladders.',baker?'سأصنع لك فطيرة من تفاحتين.':'أحضر جذعاً مقابل خمسة سلالم.')+'</p><h3>'+ico(item)+' '+(me.bag[item]||0)+' / '+(baker?2:1)+'</h3>'+btn('buy:'+goods,L(goods)+' × '+(baker?1:5),'sunny',goods))
 }
 if(vendor==='scout')return modal('trade',L(vendor),'<p>'+T('Each map costs two coins. Follow the golden star. Reach an unmapped site for a reward.','ثمن الخريطة عملتان. اتبع النجمة الذهبية. ستحصل على مكافأة عند الوصول إلى موقع جديد.')+'</p><h3>'+ico('coin')+' '+(me.bag.coin||0)+'</h3>'+['treasuremap','ruinmap'].map(id=>btn('buy:'+id,L(id),'sunny',id)).join('')+(me.marker?'<p>'+L(me.marker.id)+' · X '+me.marker.x+' · Y '+me.marker.y+'</p>':''));
 if(vendor==='masker'||vendor==='snail'){
  const snail=vendor==='snail',goods=snail?'pie':'ironpick',item=snail?'ore':'gem';
  return modal('trade',L(vendor),'<p>'+T(snail?'Pies fresh from my shell! Start with the single light. Jump up the broken stairs to find the other bells.':'I keep the masks of those who fell here. Ring the three pillars in order of their lights to lift the seal.',snail?'فطائر طازجة من صدفتي! ابدأ بضوء واحد واقفز فوق الدرج المكسور لتجد الأجراس الأخرى.':'أجمع أقنعة من سقطوا هنا. دقّ الأجراس حسب عدد الأضواء لرفع الختم.')+'</p><h3>'+ico(item)+' '+L(item)+' · '+(me.bag[item]||0)+' / 2</h3>'+btn('buy:'+goods,L(goods)+' × '+(snail?3:1),'sunny',goods))
 }
 if(vendor==='miner')return modal('trade',L(vendor),'<h3>'+T('The deep workshop','ورشة الأعماق')+'</h3><p>'+T('Trade three ore for two iron bars and twelve ladders. Repair the item in your hand with one iron bar.','استبدل ثلاثة خامات بسبيكتين واثني عشر سلماً. أصلح أداتك بسبيكة واحدة.')+'</p>'+btn('buy:delivery',T('Trade ore','مبادلة الخام'),'sunny','ore')+btn('buy:fix',L('fix')+' · '+itemDetails(me,me.held),'','hammer'));

 modal('trade',T('Fern’s market','سوق فيرن'),'<h3>'+T('Village requests','مهام القرية')+'</h3><p>'+(me.quests===0?T('Bring 5 planks for 2 hides and 6 coins.','أحضر 5 ألواح مقابل جلدتين و6 عملات.'):me.quests===1?T('Bring 3 crystals for a star wand.','أحضر 3 بلورات مقابل عصا النجوم.'):T('Both quests complete!','أكملت المهمتين!'))+'</p>'+(me.quests<2?btn('buy:quest',T('Deliver','تسليم'),'sunny'):'')+'<h3>'+ico('coin')+' '+(me.bag.coin||0)+'</h3><div class="wrap">'+['apple','meat','hide','rod','gem','ingot','seed'].map(t=>btn('buy:'+t,L(t)+' · '+(['rod','gem'].includes(t)?3:1),'',t)).join('')+'</div>')
}
let chestStamp='';
function storageStamp(){
 const k=key(focus.x,focus.y);
 return JSON.stringify([tile(w,focus.x,focus.y),w.storage[k],w.cacheLife[k],me.bag,me.lifeLeft])
}
function storage(){
 const {x,y}=focus,k=key(x,y),block=tile(w,x,y);
 if(!chestTypes.includes(block)||!sameMap(me,focus)||Math.hypot(me.x-x-.5,me.y-y-1.15)>=5.5){
  if(screen==='storage')closePanel();return
 }
 const list=w.storage[k],old=screen==='storage'?document.querySelector('.inside')?.scrollTop:0;
 chestStamp=storageStamp();
 const heading=T('Treasure chest','صندوق الكنز');
 if(!list){modal('storage',heading,'<p>'+T('Opening…','جارٍ الفتح…')+'</p>');return}
 const entries=b=>Object.keys(b).filter(t=>b[t]>0);
 const full=entries(list).length>0;
 const pane=(bag,get)=>{
  const ids=entries(bag),op=get?'get':'put';
  return '<section class="contents"><h3>'+ico(get?'chest':'bag')+T(get?'Chest':'Your bag',get?'الصندوق':'حقيبتك')+' · '+ids.length+'</h3>'+
   (ids.length?ids.map(id=>{
    const n=bag[id],hp=get?w.cacheLife[k]?.[id]?.hp:me.lifeLeft[id],fill=get?w.cacheLife[k]?.[id]?.fill:me.bucket?.[id],g=relicKeys.has(id),h=g?halls.find(row=>row[9]===id):null;
    const detail=g?T('Shared world relic','أثر مشترك للعالم'):hp?hp+'/'+gearLife[kindOf(id)]+(fill?' · '+L(fill):''):'';
    return '<div class="lootRow'+(g?' sacred':'')+'">'+ico(g?'crest_'+h[0]:id)+'<div class="grow">'+esc(L(id))+(n>1?' ×'+n:'')+(detail?'<small>'+esc(detail)+'</small>':'')+'</div>'+
     (n>1?btn(op+':'+id,'1','single'):'')+btn(op+'Stack:'+id,get?T('Take','خذ'):T('Store','خزّن'),get?'sunny':'')+'</div>'
   }).join(''):'<p class="emptySlot">'+T('Empty','فارغ')+'</p>')+'</section>'
 };
 const bar='<div class="chestBar"><strong id="chestLife" style="color:#ffad97">♥ '+Math.ceil(me.hp)+'</strong>'+(full?btn('takeAll',T('Take all','خذ الكل'),'sunny','bag'):'')+btn('packChest',full?T('Take all & break','خذ الكل واكسر'):T('Break chest','اكسر الصندوق'),'','pick')+btn('close',T('Leave','مغادرة'))+'</div>';
 modal('storage',heading,bar+'<div class="lootGrid">'+pane(list,true)+pane(me.bag,false)+'</div>',true);
 if(old)document.querySelector('.inside').scrollTop=old;
 for(const row of document.querySelectorAll('.lootRow')){
  const label=row.querySelector('.grow').firstChild.textContent;
  for(const button of row.querySelectorAll('button')){
   const verb=button.dataset.do.startsWith('get')?T('Take','خذ'):T('Store','خزّن');
   button.setAttribute('aria-label',verb+' '+(button.classList.contains('single')?T('one ','واحد '):'')+label)
  }
 }
}
function lookInside(x,y){
 if(hollowLocked(w,x,y))return toast(L('nextTone')+' '+((w.chords?.[zone(x)]||0)+1));
 if(sealedCity(w,x,y))return toast(L('cityLock'));
 readied=true;focus={x,y};send({op:'use',x,y});storage()
}

function emotes(){modal('smile',L('smile'),'<div class="wrap">'+(ar?['تلويح','رقص','بكاء','احتفال','تويرك','قلب','نوم','ضحك','مندهش']:['Wave','Dance','Cry','Cheer','Twerk','Heart','Sleep','Laugh','Surprise']).map((t,i)=>btn('emote:'+i,['👋','🎵','😢','🎉','🕺','❤️','💤','😂','😮'][i]+' '+t)).join('')+'</div>')}
function people(){
 const owner=w.owner===me.id;
 modal('group',L('group')+' · '+active(w).length+'/10','<span hidden id="roomCount">'+active(w).length+'</span><div class="spread"><h3>'+(w.title?esc(w.title):T('Room','الغرفة'))+' <code>'+code+'</code></h3>'+btn('copy',T('Copy code','نسخ الكود'))+'</div>'+btn('invite',T('Copy invite link','نسخ رابط الدعوة'),'sunny','key')+'<input readonly hidden dir="ltr" id="inviteLink" aria-label="'+T('Invite link','رابط الدعوة')+'"><p>'+T('Anyone with your code can join. Share it with friends only.','يمكن لأي شخص معه الكود الانضمام. شاركه مع أصدقائك فقط.')+'</p>'+active(w).map(p=>'<div class="listrow"><div class="grow">'+esc(p.name)+(w.owner===p.id?' ★':'')+(p.sleep?' 💤':'')+'</div>'+(owner&&p!==me?btn('kick:'+p.id,T('Kick','طرد'))+btn('ban:'+p.id,T('Ban','حظر'),'danger'):'')+'</div>').join('')+btn('visibility',me.show?T('Hide my location','إخفاء موقعي'):T('Show my location','إظهار موقعي'))+(owner?rules(w,true)+btn('rules',T('Save room rules','حفظ الإعدادات'),'sunny'):''))
}
function chatLines(){if(!$('messages'))return;const el=$('messages');el.innerHTML=w.chat.map(m=>'<div class="chatline small" dir="auto"><b>'+esc(m.name)+'</b>  '+esc(m.msg)+'</div>').join('');el.scrollTop=el.scrollHeight;unread=0}
function chat(){modal('chat',L('chat')+' · '+code,'<div id="messages" class="scroll"></div><div class="row"><input id="compose" maxlength="160" dir="auto" placeholder="'+T('Message the room','رسالة للغرفة')+'">'+btn('send',T('Send','إرسال'),'sunny')+'</div>');chatLines();$('compose').focus()}

let mapState=null;
function explorerMap(index=-1){
 if(!me)return;
 const ids=Object.keys(me.charted||{}),id=ids[index]||mapKey(me);
 const area=me.charted?.[id]||{bits:{},marks:{}},pos=id===mapKey(me)?me:area.last||me;
 mapState={id,x:pos.x,y:pos.y,level:pos.y,scale:pos.y>=324?10:pos.y>=96?5:6};
 const maps=ids.length<2?'':'<h3>'+T('Visited areas','المناطق التي زرتها')+'</h3><div class="wrap">'+ids.map((k,i)=>{
  const a=me.charted[k];
  const name=k.startsWith('home')?T('House','منزل')+' · '+houseNumber(a.last.x):L(a.name);
  return btn('showArea:'+i,name,k===id?'sunny':'')
 }).join('')+'</div>';
 const marks=Object.values(area.marks);
 if(me.homeBed&&mapKey(me.homeBed)===id)marks.push({id:'bed',...me.homeBed});
 mapState.marks=marks;
 const list=marks.map((m,i)=>btn('focusSpot:'+i,L(m.id)+' · <bdi>'+coordX(m.x,m.y)+', '+coordY(m.y)+'</bdi>','','')).join('');
 modal('survey',T('World map','خريطة العالم'),'<div class="mapTools">'+btn('panMap:center',T('Center','موقعي'),'sunny','world')+btn('panMap:out','−')+btn('panMap:in','+')+'<span id="mapPosition" dir="ltr"></span></div><canvas width="688" height="'+(innerHeight<460?207:290)+'" id="exploreMap" aria-label="'+T('Explored terrain','المناطق المكتشفة')+'"></canvas><div class="mapKey">'+T('Drag to explore · Gold marks discoveries · White marks you','اسحب لتحريك الخريطة · الذهبي للاكتشافات · الأبيض لموقعك')+'</div><h3>'+T('Discovered places','الأماكن المكتشفة')+' · '+marks.length+'</h3><div class="wrap">'+list+'</div><p>'+T('Biomes visited','البيئات التي زرتها')+' · '+me.seen.map(L).join(' · ')+'</p>'+maps,true);
 const cv=$('exploreMap');let start=null;
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);start={x:mapState.x,y:mapState.y,u:e.clientX,v:e.clientY,id:e.pointerId}};
 cv.onpointermove=e=>{
  if(e.pointerId!==start?.id)return;
  const f=cv.width/cv.clientWidth/mapState.scale;
  mapState.x=start.x+(start.u-e.clientX)*f;mapState.y=start.y+(start.v-e.clientY)*f;
  if(!mapState.queued)mapState.queued=requestAnimationFrame(drawSurvey)
 };
 cv.onpointercancel=cv.onpointerup=()=>{start=null};
 cv.onwheel=e=>{e.preventDefault();panSurvey(e.deltaY>0?'out':'in')};
 drawSurvey()
}
function panSurvey(dir,n){
 if(!mapState)return;
 if(dir==='center')return explorerMap();
 if(dir==='spot'){const m=mapState.marks[n];mapState.x=m.x;mapState.y=m.y}
 else mapState.scale=clamp(mapState.scale*(dir==='in'?1.65:1/1.65),.34,12);
 drawSurvey()
}
function drawSurvey(){
 const cv=$('exploreMap');if(!cv||!mapState||!w)return;
 const a=cv.getContext('2d'),{x,y,id,scale:s,marks}=mapState,U=cv.width,V=cv.height;
 mapState.queued=0;
 const X=v=>Math.floor((v-x)*s+U/2),Y=v=>Math.floor((v-y)*s+V/2);
 $('mapPosition').textContent='X '+coordX(x,mapState.level)+'   Y '+Math.round((mapState.level>=324?336:mapState.level>=252?275:0)-y);
 a.fillStyle='#19172d';a.fillRect(0,0,U,V);a.imageSmoothingEnabled=false;
 const area=me.charted?.[id],bits=area?.bits||{};
 a.fillStyle='#392c49';
 for(let u=X(F(x/32)*32)-32*s*35;u<U;u+=32*s)a.fillRect(F(u),0,1,V);
 for(let v=Y(F(y/32)*32)-32*s*17;v<V;v+=32*s)a.fillRect(0,F(v),U,1);
 const shape={water:'#398ad9',lava:'#ff713f',stone:'#6c6082',cutstone:'#847998',brick:'#bf745e',ore:'#bf895e',gem:'#bc8bfd',ladder:'#dfae5b',wood:'#a9704d',ice:'#90d8f4',sand:'#e1b55f',bed:'#fc8878',tree:'#368852',chest:'#ffca44',relic:'#ffca44',cottage:'#dd7952',waydoor:'#fff092',basalt:'#65404c'};
 for(let i=F((x-U/2/s)/4);i<=F((x+U/2/s)/4);i++){
  for(let j=F((y-V/2/s)/4);j<=F((y+V/2/s)/4);j++){
   if(!((bits[key(i,j>>5)]||0)&(1<<(j&31))))continue;
   const fine=s<1?2:1;
   for(let dx=0;dx<4;dx+=fine){
    const u=i*4+dx,h=height(w,u),pal=palettes[bio(w,u)];
    for(let dy=0;dy<4;dy+=fine){
     const v=j*4+dy;
     if(mapKey({x:u,y:v})!==id)continue;
     const block=tile(w,u,v);
     a.fillStyle=shape[block]||(block?(v<=h?pal[0]:pal[4]):v<h?'#81bdd1':'#40354d');
     a.fillRect(X(u),Y(v),Math.max(1,X(u+fine)-X(u)),Math.max(1,Y(v+fine)-Y(v)))
    }
   }
  }
 }
 const pin=(u,v,t,color)=>{
  const i=X(u),j=Y(v);if(i<0||i>U||j<0||j>V)return;
  a.fillStyle='#25192e';a.fillRect(i-5,j-5,11,11);a.fillStyle=color;a.fillRect(i-3,j-3,7,7);
  if(t){a.font='bold 14px system-ui';a.textAlign='center';a.strokeStyle='#24162a';a.lineWidth=4;
   const left=clamp(i,52,U-52),top=Math.max(15,j-12);
   a.strokeText(t,left,top);a.fillText(t,left,top)}
 };
 const slots=[];
 for(const m of marks){
  const u=X(m.x),v=Y(m.y);
  if(u<0||u>U||v<0||v>V)continue;
  const show=!slots.some(([x,y])=>Math.abs(u-x)<108&&Math.abs(v-y)<28);
  if(show)slots.push([u,v]);pin(m.x,m.y,show?L(m.id):'',gold)
 }
 for(const q of active(w))if(q!==me&&q.show&&Number.isFinite(q.x)&&mapKey(q)===id)pin(q.x,q.y,q.name,teal);
 if(mapKey(me)===id)pin(me.x,me.y,'','#fff');
}

// Static pixel layers are rasterized once. Signs, wisps, bells and cloth animate independently.
const cottages=[];
let buriedVista;
function cottage(style,roof=style){
 const ck=style*8+roof;
 if(cottages[ck])return cottages[ck];
 return cottages[ck]=art(136,132,()=>{
  c.translate(68,132);
  const [tile,light,shade,wall]=[
   ['#d14c35','#ff9960','#90313b','#f0bd85'],
   ['#247c82','#64cbad','#244960','#edba70'],
   ['#bf6c28','#ffcc5b','#783346','#ffe2ad'],
   ['#a54782','#f89db7','#692951','#fee5b7'],
   ['#375ba2','#7abaec','#2d3563','#d0dfef'],
   ['#558240','#bedd59','#365442','#e2cc92'],
   ['#8452bb','#c392fb','#4c387d','#e4bbc9'],
   ['#397d98','#6cf2db','#305071','#f2cf91']
  ][roof];
  const beam='#7d4036',timber='#bb6d3b';
  // Chimney, plaster, masonry foundation and half-timbering.
  sq(28,-116,13,50,'#944039');
  for(let i=0;i<10;i++){box(29,-114+i*5,11,1,'#d76a47');box(29+(i%2)*6,-113+i*5,5,3,'#bf5240')}
  sq(26,-119,17,6,beam);box(27,-119,15,2,'#f0a364');
  sq(-52,-70,104,69,wall);
  for(let i=0;i<32;i++)box(-49+F(rand(33,i)*94),-62+F(rand(34,i)*55),4,2,'#9556432b');
  for(let x=-52;x<52;x+=13){sq(x,-9,12,9,'#765266');box(x,-9,12,2,'#be9180')}
  for(const x of [-51,-16,12,47]){sq(x,-66,5,60,beam);box(x,-66,2,60,timber)}
  for(const d of [-1,1]){
   line(d*48,-48,d*29,-66,beam,4);line(d*48,-46,d*29,-64,timber,1);
   const x=d*31-10;
   sq(x-2,-47,24,25,beam);sq(x,-45,20,19,'#875043');
   for(const dx of [1,11])for(const dy of [1,10]){
    box(x+dx,-45+dy,8,8,'#fcac47');box(x+dx,-45+dy,8,5,'#ffdb78');box(x+dx,-45+dy,2,3,cream)
   }
   sq(x-3,-25,26,5,timber);
   for(let i=-2;i<22;i+=3){const y=-26-(i%7);panelPixel(x+i,y,5,5,'#48824a');box(x+i+1,y,2,2,i%2?cream:'#fd5c53')}
  }
  panelPixel(-12,-42,24,42,ink,4);panelPixel(-10,-40,20,40,beam,3);
  for(let x=-8;x<=6;x+=4)box(x,-37,3,36,timber);
  for(const y of [-33,-10])box(-10,y,20,2,beam);
  sq(-4,-30,8,8,'#9d5833');box(-3,-29,6,5,gold);sq(5,-17,2,3,gold);
  sq(-54,-66,108,5,beam);box(-54,-65,108,1,'#e08c45');
  // Overlapping shingle courses and a shop crest.
  for(let i=0;i<8;i++){
   const w=23+i*6,top=-117+i*6;
   sq(-w,top,w*2,9,shade);box(-w,top,w*2,5,tile);box(-w,top,w*2,1,light);
   for(let x=-w+2;x<w-6;x+=9){box(x,top+1,1,6,shade);box(x+2,top+5,6,1,light)}
  }
  sq(-23,-120,46,5,shade);box(-23,-120,46,2,light);
  for(let i=0;i<7;i++){
   const w=3+i*3;
   box(-w-1,-105+i*5,w*2+2,7,ink);box(-w,-104+i*5,w*2,6,wall);
   box(-w,-104+i*5,3,6,beam);box(w-3,-104+i*5,3,6,beam)
  }
  sq(-11,-89,22,21,beam);box(-10,-88,20,19,shade);
  c.drawImage(iconCanvas(['pie','hammer','map'][style]),-9,-87,18,18);
  for(let k=0;k<11;k++){
   const x=-44+8*k;
   box(x,-61,8,3,k%2?light:tile);
   panelPixel(x,-60,8,5,k%2?cream:tile,2)
  }
 })
}
function drawVillage(x,y,t,lamps,plan){
 if(y<0||y-157>H)return;
 for(const [j,h] of plan.lots.entries()){
  const u=x+h*S+8;
  if(u<-73||u>W+73)continue;
  c.drawImage(cottage(j,w.geo?(F(rand(w.s,plan.base,400)*8)+3*j)%8:j),u-68,y-132);
  if(!low)for(let i=0;i<4;i++){
   const f=(t*.53+i*.25+j*.2)%1;
   c.globalAlpha=.52*(1-f);
   panelPixel(u+31+13*f+Math.sin(t+i)*3,y-124-f*27,6+6*f,6+4*f,cream,2)
  }
  c.globalAlpha=1;
  for(const d of [-31,31])lamps.push([u+d,y-37,35])
 }
}
function towerVista(){
 if(buriedVista)return buriedVista;
 return buriedVista=art(448,176,()=>{
  const stone='#27435f',patina='#4b9397',dark='#15253e',lit='#82f5d7';
  const sky=c.createLinearGradient(0,0,0,176);
  sky.addColorStop(0,'#111a32');sky.addColorStop(.68,'#266979');sky.addColorStop(1,'#529699');
  c.fillStyle=sky;c.fillRect(0,0,448,176);
  // Broken aqueduct and a second city in silhouette across the chasm.
  for(let l=0;l<2;l++)for(let j=0;j<24;j++){
   const x=j*20+(l?-3:-8),y=F(rand(l+21,j)*66)+47+l*38,hue=l?'#19324b':'#25516b';
   box(x,y,18,176-y,hue);box(x-2,y,22,3,hue);
   for(let k=0;k<4;k++)box(x+2*k,y-4*k,18-k*4,5,hue);
   box(x+9,y-26,1,18,hue);
   for(let k=0;k<12;k++)if(rand(j,k+l*42)>.65)box(x+4+k%3*4,y+4+F(k/3)*10,2,5,l?'#49818a':'#4fa2a2')
  }
  for(let i=0;i<7;i++){
   const x=64*i;
   for(let j=0;j<11;j++){
    const inset=F(27*Math.sqrt(j/10)),col=j===10?patina:stone;
    box(x+inset,j*3,64-2*inset,4,col);
    box(x+inset,j*3,2,4,patina);box(x+62-inset,j*3,2,4,dark)
   }
   for(let j=0;j<3;j++)box(x+13+15*j,4,10,3,dark);
   for(let k=0;k<3;k++){box(x+30,30+k*8,4,6,dark);box(x+31,31+k*8,1,4,patina)}
   if(i!==3){sq(x+29,54,6,10,patina);box(x+31,55,2,8,lit);dotStar(x+32,65,teal)}
  }
  for(let i=0;i<=7;i++){
   const x=64*i;
   sq(x-8,0,16,176,stone,dark);
   for(let j=0;j<176;j+=15){box(x-7,j,14,2,dark);box(x-6,j+2,12,1,'#3e6482')}
   box(x-3,0,6,176,dark);box(x-2,0,1,176,patina);
   for(let j of [25,34,138,149,161]){
    sq(x-11,j,22,6,stone,dark);box(x-10,j,20,2,patina)
   }
   for(let j=0;j<4;j++){box(x-1-j,101+j*2,j*2+2,3,teal);box(x-1-j,114-j*2,j*2+2,3,patina)}
   for(let j=0;j<2;j++)box(x+12+j*17,151+j*7,12,176,stone)
  }
  for(const x of [140,280]){
   sq(x-4,0,36,6,'#ae7655');box(x-1,6,30,38,'#145063');
   for(let j=0;j<15;j++)box(x-1+j,44+j,30-2*j,1,'#145063');
   box(x+2,6,2,36,patina);box(x+24,6,2,36,patina);
   for(let j=0;j<8;j++)for(const d of [-1,1])box(x+13+d*j,17+j*2,2,3,gold);
   box(x+11,26,6,12,teal)
  }
  for(let j=0;j<448;j+=16){
   box(j,167,16,9,dark);box(j+1,167,14,2,patina);box(j+3,171,10,1,teal)
  }
 })
}
function tollBell(x,y,scale,t,open){
 c.save();c.translate(F(x),F(y));c.rotate(Math.sin(t*1.6)*.08);c.scale(scale,scale);
 const trim=open?teal:gold,cast=open?'#378e95':'#c88036',shadow=open?'#245065':'#7a4148';
 sq(-2,-4,4,6,shadow);sq(-2,15,4,5,trim);
 for(const [y,r,n] of [[0,4,3],[2,6,4],[5,7,6],[10,8,3],[12,10,4]]){
  box(-r-1,y-1,r*2+2,n+2,ink);box(-r,y,r*2,n,shadow);box(-r,y,r*2-3,n,cast);box(-r+1,y,2,n,trim)
 }
 box(-6,4,12,1,trim);box(-10,13,20,1,trim);box(-8,14,5,1,cream);
 dotStar(0,8,open?cream:teal);c.restore()
}
function buriedCity(x,y,t,lamps,won){
 c.drawImage(towerVista(),x,y);
 const u=x+232;
 for(let j=0;j<7;j++){sq(u-3,y+j*8,6,7,'#966144');box(u-2,y+j*8+1,4,5,ink)}
 tollBell(u,y+58,2.45,t,won);
 lamps.push([u,y+78,94],[x+78,y+91,86],[x+386,y+91,86]);
 if(!low)for(let j=0;j<34;j++){
  const a=(t*(.1+rand(3,j)*.09)+rand(4,j))%1;
  box(x+rand(6,j)*448+Math.sin(t+j)*3,y+158-142*a,j%2+1,2,j%4?teal:gold)
 }
}
function landmarks(left,right,top,bot,ox,oy,t,lamps){
 for(let z=zone(left)-1;z<=zone(right)+1;z++){
  const region=terrain(w,z),plan=region.ridge||region,x=plan.base*S-ox,y=-oy,peak=x+28*S+8,mouth=x+14*S+8;
  const a=region.hall;
  if(a&&top<=a.y&&bot>=a.y-a.h&&left<=region.base+a.x+a.r&&right>=region.base+a.x-a.r){
   const mid=(region.base+a.x)*S-ox,fy=a.y*S-oy;
   c.drawImage(hallArt(a),mid-a.r*S,fy-a.h*S);
   for(let h=-a.r+3;h<a.r;h+=7)lamps.push([mid+h*S,fy-76,98]);
   if(!low)for(let j=0;j<21;j++){
    const x=mid+F((rand(j,a.h)*2-1)*a.r*S)+F(4*Math.sin(t+j)),y=fy-F((j*31+t*(4+j%8))%(a.h*S));
    if(x>0&&x<W)box(x,y,1+j%2,2,['#ffc989','#69cbe3','#b5e965','#ff7c53'][a.style])
   }
  }
  for(const cave of region.caves||(region.cave?[region.cave]:[]))caveMouth({base:region.base,cave},region.base*S-ox,y,t,lamps);
  if(plan.city&&top<=50&&bot>=38&&x+42*S>=0&&mouth<W)buriedCity(x+14*S,y+39*S,t,lamps,w.cityWins?.[plan.base]===3);
  if(plan.city&&top<=0&&bot>=-4&&mouth>=-26&&mouth<=W+26){
   for(let d of [-1,1]){sq(mouth+d*11-2,y-37,4,36,cocoa);box(mouth+11*d-2,y-33,1,31,amber)}
   sq(mouth-16,y-40,32,6,'#305067');box(mouth-16,y-40,32,2,teal);
   tollBell(mouth,y-30,.85,t,true);lamps.push([mouth,y-21,36]);
   for(let j=0;j<3;j++)box(mouth-4+j,y-9+j*2,9-2*j,2,cream)
  }
  if(plan.peak&&bot>=-plan.peak-5&&top<=1&&peak>=-185&&peak<W+185){
   const v=y-plan.peak*S;
   for(const d of [-10,-7,7,10]){
    const u=peak+d*S,h=y+height(w,plan.base+28+d)*S;
    pine(u,h,38+Math.abs(d),d===7||d===-7?'#91cddb':'#4c9284','#205567')
   }
   sq(peak-1,v-42,3,42,cocoa);sq(peak-2,v-45,5,5,gold);
   for(let j=0;j<24;j++){
    const a=v-39+Math.sin(j*.3-t*4)*2+F(j/9);
    box(peak+2+j,a,1,13-F(j/5),j<2?gold:'#b2334c');box(peak+2+j,a,1,10-F(j/5),'#f25948');
    if(j>6&&j<13)box(peak+2+j,a+5-Math.abs(j-9)*.5,1,5-Math.abs(j-9),cream)
   }
   if(plan.city&&!low)for(let j=0;j<29;j++)box(peak-159+(t*12+rand(9,j)*288)%288,v-105+(t*18+rand(5,j)*174)%174,2,2,'#f7ffffdd')
  }
  const pit=(region.base+(region.pit??-27))*S-ox+8;
  if(!region.rift||pit<-55||pit>W+55||top>65||bot<-3)continue;
  for(let d of [-1,1]){
   const u=pit+d*34;
   sq(u-1,y-25,3,25,cocoa);sq(u-8,y-31,17,17,'#8e2942');
   for(let j=0;j<5;j++)box(u-6+j*3,y-30,2,2,gold);
   panelPixel(u-5,y-26,11,8,cream,2);box(u-3,y-19,7,3,cream);
   for(let s of [-1,1])box(u-1+s*3,y-23,3,3,ink);
   box(u,y-18,1,2,ink)
  }
  for(let j=Math.max(0,top);j<=Math.min(64,bot);j++){
   box(pit-24,y+j*S,48,16,'#541d35');
   for(let d of [-1,1])for(let i=0;i<4;i++){
    const h=y+j*S+i*4;
    box(pit+d*21-3,h,6,4,'#a33e36');box(pit+d*23-1,h,2,4,rand(i,j)>.55?amber:red)
   }
   if(j%5===0)lamps.push([pit,y+j*S,69]);
   if(!low)for(let i=0;i<2;i++)box(pit-20+rand(i,j)*39,y+j*S+16-((t*26+i*7+j*11)%32),2,3,i?gold:amber)
  }
  lamps.push([pit,y,62])
 }
}

// Silhouettes and materials echo the chamber directly beneath each opening.
function caveMouth(plan,x,y,t,lamps){
 const p=plan.cave,span=p.wide*S,left=F(x+p.lip*S),right=left+span;
 if(right< -32||left>W+32||y< -58||y>H+118)return;
 if(w.hollows){
  c.drawImage(mouthArt(p),left-44,y-116);
  const mid=(left+right)/2;
  if(!low)for(let j=0;j<6;j++){
   const py=(33*j+t*(6+j))%53;
   box(mid+F((rand(plan.base,j)*2-1)*span*.48)+Math.sin(t+j)*4,y-py,2,2,['#d4ef67',ice,gold,'#ff6851',cream,gold,'#ffd9b2','#ff9bc7'][p.kind])
  }
  for(const d of [-1,1]){const u=mid+d*(span/2-2);lamps.push([u,y-13,38])}
  for(let j=0;j<3;j++){const yy=y-11+2*j+F(Math.sin(t*3));box(left+2+j,yy-1,11-j*2,4,ink);box(left+3+j,yy,9-j*2,2,cream)}
  return
 }
 const v=p.kind,H0=[24,37,43,30,44,29,50,27][v]+p.frame*3;
 const accent=['#8ee373','#76dcff','#ffce72','#ff7943','#c6faff','#ffaf44','#f6e4c6','#fa83c7'][v];
 const stone=['#49624a','#464574','#815041','#562e42','#5288ad','#734337','#827168','#644273'][v];
 const cap=(i)=>F(H0*(v===1?1-Math.abs(i-.5)*1.18:v===2||v===5?.92:v===7?.67+.28*Math.sin(i*5):Math.sqrt(Math.max(0,1-(2*i-1)**2))*.76+.24));
 for(let u=-6;u<span+6;u+=3){
  const f=(u+6)/(span+12),h=cap(f);
  box(left+u,y-h,3,h+15,ink);box(left+u,y-h,3,7,stone);
  box(left+u,y-h,3,2,accent);
  if((u+6)%9===0)box(left+u,y-h+7,2,3+F(rand(plan.base,u)*7),stone)
 }
 const mid=left+span/2;
 for(const d of [-1,1]){
  const a=d===1?right:left-7;
  for(let j=0;j<Math.floor(H0/8)-1;j++){
   const b=y-j*7;
   sq(a+(j%2)*2,b-7,9,7,stone);box(a+1,b-6,5,1,accent)
  }
  if(v===0)for(let j=0;j<4;j++){const h=12+F(rand(plan.base,j,d)*24);box(a+3-d*j*4,y-H0+7,2,h,'#589143');box(a+2-d*j*4,y-H0+5+h,4,4,accent)}
  if(v===1||v===4)for(let j=0;j<3;j++){
   const u=a+d*j*4,h=(v===4?18:26)+j*6;
   for(let m=0;m<h;m+=3){const z=F(4-m/h*4);box(u-z,y-(v===4?H0-4-m:m+7),2*z+1,3,m%2?accent:'#659be7')}
  }
  if(v===2||v===5){sq(a,y-H0+5,7,H0-5,stone);box(a+2,y-H0+7,2,H0-9,'#bc8249')}
  if(v===3)for(let j=0;j<4;j++){const u=(t*.36+rand(plan.base,j,d))%1;box(a-d*j*3,y-4-u*42,2,2,u>.58?gold:accent)}
  if(v===6)for(let j=0;j<3;j++){const h=F(H0*.75)-j*6;line(a+3,y-3,a+4+d*(j+1)*4,y-h,accent,3);box(a+2+d*(j+1)*4,y-h-2,5,4,cream)}
  if(v===7)for(let j=0;j<3;j++){const h=23-j*6,u=a+d*j*8;box(u,y-h,3,h,cream);sq(u-5,y-h-4,13,7,accent);box(u-3,y-h-4,3,2,cream)}
 }
 if(v===2||v===5){sq(left-9,y-H0,span+18,7,stone);box(left-7,y-H0+1,span+14,1,accent)}
 if(v===2||v===6){sq(mid-6,y-H0+2,12,10,accent);box(mid-4,y-H0+6,3,3,ink);box(mid+1,y-H0+6,3,3,ink)}
 const hx=mid+F(span*.17)*p.side;
 box(hx,y-H0+9,1,11,'#ba936c');sq(hx-3,y-H0+19,7,9,accent);box(hx-1,y-H0+21,2,4,cream);
 lamps.push([hx,y-H0+20,34])
}
// Cached, distinct silhouettes keep the mouths readable on small screens.
const mouthImages=new Map(),hallImages=new Map();
function mouthArt(p){
 const v=p.kind,span=p.wide*16,id=v+':'+span+':'+p.frame;
 if(mouthImages.has(id))return mouthImages.get(id);
 const img=art(span+88,120,()=>{
  c.translate(44+span/2,116);
  const r=span/2+5,h=42+p.frame*4,K='#20192f',dark='#322239';
  const crown=(x,y,w,h,col)=>panelPixel(x-w,y-h,w*2,h,col,F(h/4));
  const shard=(x,y,H,w,col,light,dir=1)=>{
   for(let i=0;i<H;i+=3){
    const d=F(i*dir*.21),q=Math.max(1,F(w*(i/H>.6?(1-i/H)*2.5:1)));
    box(x+d-q-1,y-i-3,2*q+2,3,K);box(x+d-q,y-i-3,2*q,3,col);box(x+d-q,y-i-3,q,3,light);box(x+d-q,y-i-3,1,3,cream)
   }
  };
  const post=(x,H,tone)=>{sq(x-5,-H,11,H,tone);box(x-4,-H,2,H,'#faad62');for(let i=4;i<H;i+=10)box(x-5,-i,11,2,cocoa)};
  const sides=[-1,1];
  if(v!==3&&v!==5&&v!==7){
   for(let x=-r;x<=r;x+=3)box(x,-F(h*.72*Math.sqrt(1-(x/r)**2)),3,F(h*.72*Math.sqrt(1-(x/r)**2))+4,K)
  }
  if(v===0){
   for(const d of sides){
    for(let i=0;i<5;i++)line(d*(r+11-i*4),-2,d*(r-9-i*2),-h,'#66353a',7);
    line(d*r,-4,d*(r-12),-h,'#c37940',4);line(d*(r+12),-1,d*r,-26,'#a05134',3);
    line(d*(r-6),-h+14,0,-h+7,cocoa,10);
    for(let j=0;j<4;j++){
     const x=d*(r-11)-j*6,y=-h+12-(j%2)*7;
     box(x,y,2,16+j*3,'#569044');box(x-1,y+14+j*3,4,4,mint)
    }
   }
   for(const [x,y,w0] of [[0,h+1,r+6],[-r,h-9,22],[r,h-2,23],[6,h+18,26]]){
    crown(x,-y+11,w0,25,'#23463d');crown(x,-y+5,w0-1,21,'#3d813d');crown(x-3,-y-6,w0-5,12,'#7bb93f');box(x-9,-y-18,12,3,'#c7db50')
   }
   sigilArt('leaf',0,-h+4,mint,2)
  }else if(v===1){
   for(const d of sides)for(let j=0;j<4;j++)shard(d*(r+j*5-6),0,[h+18,h-16,h+7,25][j]+d*6,7,j%2?'#4b438a':'#246496',j%2?'#b790ff':'#54dcff',d*(j===0?-.75:1));
   shard(0,-h+13,28,7,'#337acc',ice,0);
   for(let i=0;i<4;i++)dotStar((i-2)*10,-h+7-i*3,cream)
  }else if(v===2){
   for(const d of sides){
    post(d*r,h,'#995b47');sq(d*r-9,-h,19,7,amber);sq(d*r-10,-8,20,7,'#ce7040');
    box(d*r-4,-h+8,9,18,'#b83444');box(d*r-2,-h+9,2,14,gold)
   }
   for(let j=0;j<6;j++){const u=F((r+14)*(6-j)/6);sq(-u,-h-4*j,2*u,5,'#b56945');box(-u,-h-4*j,u*2,1,'#ffbd68')}
   sq(-8,-h-14,16,15,cocoa);sigilArt('star',-1,-h-8,gold,2)
  }else if(v===3){
   for(let i=-r;i<r;i+=3){const v=F(rand(h,i)*12);box(i,-v,3,v+5,K);box(i,-v,3,3,'#ff7835')}
   for(const d of sides)for(let j=0;j<4;j++){
    const x=d*(r+j*5-6),q=F(h*(.25+rand(p.frame,j,d)*.94));
    sq(x-5,-q,11,q,'#422337');box(x-4,-q,9,3,'#a94135');box(x-4,-q,3,15,'#723345');box(x,-q+11,2,F(q*.3),'#ff5732');box(x-4,-q+2,8,1,gold)
   }
  }else if(v===4){
   for(let i=0;i<6;i++)crown(0,-h+12-i*6,F((r+21)*(1-i*.112)),12,['#386394','#5398c9','#72c6db','#8edaf6','#c5ecff','#ecfdff'][i]);
   for(let i=-r-8;i<r+9;i+=6)for(let n=0;n<3;n++)box(i+n,-h+9+n*5,6-2*n,(4-n)*(2+F(rand(h,i)*5)),n===1?'#ade5fb':'#e6ffff');
   for(const d of sides){shard(d*r,0,h-5,12,blue,ice,d);shard(d*(r+14),0,29,9,blue,ice,-d)}
  }else if(v===5){
   box(-r,-32,2*r,34,K);
   for(const d of sides){post(d*r,35,cocoa);sq(d*r-7,-37,15,6,cocoa);line(d*r,-15,d*(r-14),-32,amber,4)}
   sq(-r-12,-39,2*r+24,7,'#a36338');box(-r-11,-38,2*r+21,1,gold);
   post(-r-6,h+24,cocoa);line(-r-6,-h-5,9,-h-20,cocoa,4);sq(-r-11,-h-22,r+42,5,'#a86136');
   line(22,-h-19,22,-h+5,ink,1);sq(16,-h+5,13,9,'#736173');box(17,-h+5,11,2,amber);
   for(const x of [-r+5,-r+19])sq(x,-7,6,6,ink);sq(-r+1,-17,26,11,'#695260');box(-r+2,-16,24,3,amber);sigilArt('crystal',-r+14,-20,teal)
  }else if(v===6){
   for(const d of sides){
    line(d*r,-30,d*(r+25),-h-14,'#86626a',9);line(d*r,-30,d*(r+27),-h-17,'#efbc84',5);
    sq(d*(r+27)-2,-h-20,7,6,cream)
   }
   crown(0,-15,r+14,h+5,'#a67465');crown(-1,-22,r+12,h+4,'#ddb386');crown(-2,-h+6,r+1,12,cream);
   for(const d of sides){
    const x=d*F(r*.63);crown(x,-32,10,18,K);box(x-4,-40,8,3,'#ff9243');
    box(d*r-4,-25,10,25,'#d9a77b');box(d*r-4,-19,4,16,cream)
   }
   box(-3,-32,7,7,cocoa);for(let i=-r+6;i<=r-4;i+=9)sq(i-3,-20,6,7+(i&3),cream)
  }else{
   for(const [x,q,l] of [[-r,h+10,28],[r,h-9,22],[-r-14,23,14],[r+13,21,14],[2,h+27,17]]){
    if(x===2){line(1,-q,r,-31,'#aa72a2',6);line(r,-31,r,-3,'#aa72a2',7)}else sq(x-4,-q,8,q,'#d99ebc');
    crown(x,-q+8,l,14,'#843769');crown(x,-q+3,l+1,14,'#d9478a');crown(x,-q-3,l-7,14,'#ff7b98');
    for(let j=-1;j<=1;j++)box(x+j*8-2,-q-8+(j?3:0),5,3,cream);
    for(let j=-2;j<=2;j++)box(x+j*5,-q+3,2,4,'#ffb076')
   }
  }
 });
 if(mouthImages.size>=32)mouthImages.clear();
 mouthImages.set(id,img);return img
}
function hallArt(a){
 const k=[a.style,a.r,a.h].join('/');
 if(hallImages.has(k))return hallImages.get(k);
 const r=a.r*16,H=a.h*16,v=a.style,accent=['#e29c61','#59dded','#95cc76','#ff6e48'][v];
 const bg=art((a.r*2+1)*16,H,()=>{
  c.translate(r+8,H);
  box(-r-8,-H,2*r+16,H,['#271c36','#14203d','#182837','#351b32'][v]);
  for(let u=-r;u<=r;u+=12){
   const h=F(rand(r,u)*H*.54);
   box(u-5,-h,10,h,'#0e10214d');box(u,-H,4,F(rand(u,r)*47),'#0e102153')
  }
  for(let i=-Math.ceil(r/88);i<=Math.ceil(r/88);i++){
   const x=i*88,Y=i%3?99:130;
   if(v===0||v===3){
    for(let d of [-1,1]){
     sq(x+d*36-6,-Y,13,Y,v?'#543143':'#46405b');box(x+d*36-5,-Y,3,Y,'#815063');
     for(let n=0;n<6;n++)sq(x+d*(35-n*6)-5,-Y-n*5,13,10,v?'#694243':'#49405e');
     if(v===3){box(x+d*29,-Y+7,2,Y-6,'#a33b38');box(x+d*29,-12,4,10,accent)}
    }
    box(x-11,-Y-13,22,52,v?'#803044':'#723958');box(x-10,-Y+35,20,2,accent);
    sigilArt(v?'flame':'mask',x-1,-Y+3,accent,2)
   }else if(v===1){
    for(let n=-2;n<3;n++){
     let h=F(rand(x,n)*85)+35;
     for(let j=0;j<h;j+=4){const u=x+n*(12+F(j*.095)),w0=Math.min(11,h-j);
      box(u-w0,-j-4,w0*2,4,'#24517b');box(u-w0,-j-4,w0,4,'#337290');box(u-w0,-j-4,1,4,'#57c3d7')}
    }
    line(x-52,-Y,x+43,-Y+18,ink,2);line(x,-Y+10,x,-Y+36,cocoa,1);sq(x-8,-Y+36,16,9,'#633d42')
   }else{
    for(let j=0;j<H;j+=4){
     const u=x+F(Math.sin(j*.056+i)*14);box(u-9,-j-3,19,5,'#46374b');box(u-6,-j-3,3,5,'#625052');
     if(j%28===0)panelPixel(u-22,-j,27,9,'#3d7258',3)
    }
    for(let q=0;q<3;q++){const u=x+q*8+11;box(u,-H,2,42+16*q,'#538163');box(u,-H+42+16*q,3,4,accent)}
   }
  }
  for(let j=0;j<70;j++)box(F(rand(j,r)*2*r-r),-F(rand(r,j)*H),2,2,accent+'61')
 });
 if(hallImages.size>=6)hallImages.clear();hallImages.set(k,bg);return bg
}

const facadeCache={},wingCache=new Map();
function facade(i){
 if(facadeCache[i])return facadeCache[i];
 const h=halls[i],tint=h[5],rock=['#66526e','#366364','#695568','#36557a','#725049'][i%5],high=['#956f7c','#4d9592','#99798c','#5d80a2','#a66f49'][i%5];
 return facadeCache[i]=art(124,156,()=>{
  c.translate(62,156);
  const depth=76+(i%3)*12;
  for(const d of [-1,1]){
   const x=d*37,hh=depth+((i%4===1?d:1)*12);
   sq(x-9,-hh,18,hh,rock);
   for(let n=0;n<hh-6;n+=9){box(x-8,-hh+n,16,1,ink);box(x-7,-hh+n+1,14,1,high);box(x-7+(n%2)*7,-hh+n,1,9,ink)}
   for(let n=0;n<3;n++){sq(x-12,-hh+n*5,24,4,high);box(x-9,-hh+n*5,18,1,tint)}
   for(let j=0;j<3+i%4;j++)box(x-10+j*2,-hh-j*4,20-j*4,4,j%2?tint:rock);
   sq(x-3,-hh+23,7,16,ink);box(x-1,-hh+24,3,12,tint);
   for(let n=0;n<5;n++){box(x-2+n,-hh+46+n*2,4,3,tint)}
  }
  panelPixel(-31,-depth,62,depth,rock,6);box(-32,-depth+14,64,3,high);
  const type=i%5;
  for(let j=0;j<8;j++){
   const w=type===0?40-4*j:type===1?36-2*j:type===2?23+Math.floor(6*Math.cos(j)):type===3?39-F(j*j*.56):j===7?39:30;
   sq(-w,-depth+7-j*4,2*w,4,j%2?high:rock);box(-w,-depth+7-j*4,2*w,1,j%2?tint:ink)
  }
  if(type===4)for(let n=-3;n<=3;n++)sq(n*10-2,-depth-28,5,6,high);
  for(const d of [-1,1]){
   sq(23*d-4,-57,8,57,high);box(23*d-3,-57,2,57,tint);
   for(let y of [-58,-50,-12,-5])sq(23*d-6,y,12,4,rock)
  }
  for(let n=0;n<9;n++)box(-23+n*2,-51-n*2,46-4*n,4,n%2?high:rock);
  panelPixel(-17,-47,34,47,ink,7);box(-16,-33,32,33,ink);
  panelPixel(-10,-depth+2,20,21,ink,4);sigilArt(h[4],-1,-depth+11,tint,3)
 })
}
function surfaceLore(l,r,ox,oy,t,lamps){
 for(let z=zone(l)-1;z<=zone(r)+1;z++){
  if(!z||hallIndex(z,w)<0)continue;
  const x=hallDoor(z,w),u=x*S-ox+8,v=height(w,x)*S-oy,i=hallIndex(z,w);
  if(u<-86||u>W+86||v<0||v>H+155)continue;
  if(tile(w,x,height(w,x)-1)==='waydoor'){
   c.drawImage(facade(i),u-62,v-156);
   lamps.push([u,v-38,58])
  }
 }
}
function wing(r,floor){
 const k=r.id+'_'+(floor%2);
 if(wingCache.has(k))return wingCache.get(k);
 if(wingCache.size>10)wingCache.clear();
 const high=r.height*16,tint=r.tint,variant=r.i%5,royal=r.royal;
 const wall=art(144,high,()=>{
  const dark=['#281f3f','#13263a','#2c2136','#152540','#192e36'][variant];
  const stone=['#644769','#36546b','#724857','#455177','#395859'][variant];
  const roof=['#8b667b','#548184','#926059','#6775ae','#518178'][variant];
  const g=c.createLinearGradient(0,0,0,high);
  g.addColorStop(0,'#101428');g.addColorStop(1,dark);c.fillStyle=g;c.fillRect(0,0,144,high);
  for(let j=0;j<high;j+=9)for(let a=-18;a<144;a+=18){
   const x=a+(j%2)*9;
   box(x,j,17,8,stone+'36');box(x+1,j,14,1,roof+'42')
  }
  const base=high-16;
  for(const x of [31,72,113]){
   const roofH=x===72?20:34;
   for(let j=0;j<6;j++)box(x-17+2*j,roofH-3*j,34-4*j,4,stone);
   box(x-17,roofH,34,base-roofH,stone);
   box(x-14,roofH+1,28,base-roofH-5,'#11192c');
   for(let j=0;j<5;j++)box(x-14+j*2,roofH-j*2,28-j*4,3,'#11192c');
   for(let j=0;j<18;j++)box(x+rand(x,j)*23-12,roofH+rand(2,j)*(base-roofH),1,2,tint+'92');
   for(let j=0;j<6;j++)box(x-14,base-6-3*j,28,3,tint+['42','36','2c','22','19','10'][j]);
   if(!r.end){
    box(x-1,roofH+5,2,base-roofH-9,stone);
    box(x-14,roofH+16,28,2,stone)
   }
   sq(x-18,base-3,36,4,roof,dark);
   if(x!==72&&!r.end){
    const item=r.motif;
    if(['leaf','petal','honey','wing'].includes(item)){
     for(let a=0;a<6;a++)box(x-12+4*a,roofH,2,9+rand(x,a)*24,tint+'91')
    }else if(['rail','clock','wheel','anchor'].includes(item)){
     for(let j=0;j<5;j++)sq(x-2,roofH+j*7,5,6,stone,dark);
     sigilArt(item,x-1,roofH+42,tint,2)
    }else if(['scroll','cloth','mask','harp'].includes(item)){
     for(let j=0;j<4;j++)for(let a=-12;a<10;a+=4)box(x+a,base-11-j*8,3,6,a%8?tint+'91':roof)
    }else{
     for(let j=0;j<6;j++)box(x+j*4-11,base-7,3,-8-rand(j,2)*23,tint+'6e')
    }
   }
  }
  for(let x of [0,144]){
   sq(x-9,0,18,base,stone,dark);box(x-6,0,3,base,roof);box(x+4,0,4,base,dark);
   for(let j=0;j<high;j+=11){box(x-8,j,16,1,dark);box(x-8,j+1,16,1,roof)}
   for(let j of [16,21,base-14,base-7]){sq(x-12,j,24,4,roof,dark);box(x-10,j,20,1,tint)}
  }
  box(55,16,34,48,dark);box(57,16,30,46,stone);
  for(let j=0;j<15;j++)box(57+j,62,30-2*j,15-j,stone);
  for(let d of [59,83])box(d,16,2,46,tint+'98');
  sigilArt(r.motif,71,41,tint,4);
  box(0,16,144,3,dark);box(0,17,144,1,roof);
  if(royal){for(let x of [14,128]){line(x,18,72,34,tint);line(x,18,72,42,roof)}}
 });
 wingCache.set(k,wall);return wall
}
function drawInterior(r,ox,oy,t){
 box(0,0,W,H,r.end?'#100d28':'#1c1629');
 if(r.end){
  for(let i=0;i<145;i++){
   const xx=F(rand(w.meridian.seed,i,4)*W),yy=F(rand(w.meridian.seed,i,5)*H);
   if(i%13===0)dotStar(xx,yy,r.tint);else box(xx,yy,1,1,cream)
  }
 }
 const x=(r.base-r.width)*S-ox;
 c.save();c.beginPath();c.rect(x,r.top*S-oy,r.width*S*2+16,(r.bottom-r.top)*S+16);c.clip();
 for(let n=0;n<5;n++){
  const base=(r.top+n*r.height)*S-oy;
  if(base>H||base+r.height*S<0)continue;
  for(let j=Math.max(0,F(-x/144));j<=(r.width*2+1)/9&&x+j*144<W;j++)c.drawImage(wing(r,n),x+j*144,base)
 }
 if(!low)for(let k=0;k<45;k++){
  const a=t*.1+rand(k,2);
  box((rand(k,4)*W+Math.sin(a)*8-ox*.18%W+W)%W,H-((a%1)*H),2,k%2+1,r.tint+'ab')
 }
 c.restore()
}
function feature(t,x,y,i,j,time,lamps){
 const r=deepMap(i,j,w),u=x+8,v=y+16;
 const tint=t==='returngate'&&!w.meridian.open?'#fa566e':r?.tint||halls[hallIndex(zone(i),w)]?.[5]||gold;
 if(t==='trove'||t==='casket'){
  const high=t==='trove';
  sq(x-2,y+4,20,12,high?'#862f58':'#663c32');sq(x-2,y+1,20,7,high?'#cc5681':'#b37c45');
  for(const z of [x+1,x+12])box(z,y+2,3,13,high?gold:tint);
  sq(x+6,y+6,4,5,cream);if(high)sigilArt(r.motif,u-1,y-12,tint,2);
  dotStar(x+4,y-3+2*Math.sin(time*4),cream);lamps.push([u,y,48]);return
 }
 if(t==='springwell'||t==='supply'){
  sq(x-1,y+9,18,7,'#694a5f');box(x-1,y+9,18,2,tint);
  c.drawImage(iconCanvas(t==='springwell'?'lifeheart':'pie'),x,y-10+Math.sin(time*3)*2,16,16);return
 }
 if(t==='sigil'){
  for(let z=0;z<4;z++){sq(u-20+z*4,v-4-z*5,40-z*8,4,'#62495c');box(u-19+4*z,v-4-z*5,38-z*8,1,tint)}
  sigilArt(r.motif,u-1,v-35+Math.sin(time*3)*2,tint,3);lamps.push([u,v-30,75]);return
 }
 for(let n=0;n<5;n++)panelPixel(u-16+n*2,v-47+n*3,32-n*4,47-n*3,[ink,tint,'#594567',tint+'bb','#281e40'][n],6);
 for(let n=0;n<8;n++){
  const f=(time*.56+rand(i,n))%1;
  box(u-7+n*2,v-3-f*25,2,2,n%2?tint:cream)
 }
 for(const d of [-1,1]){
  sq(u+d*16-2,v-35,5,35,'#564768');box(u+16*d,v-30,1,28,tint);
  for(const z of [38,33,7])sq(u+d*16-4,v-z,9,4,'#bd875a')
 }
 if(t==='returngate'&&!w.meridian.open){line(u-8,v-29,u+7,v-10,red,2);line(u+7,v-29,u-8,v-10,red,2)}
 else dotStar(u,v-39,tint);
 lamps.push([u,v-18,51]);
 const name=t==='waydoor'?L(halls[hallIndex(zone(i),w)][0]):L(t);
 textAt(name,u,v-54,9,cream)
}
function talentEffect(a,p,ox,oy,t){
 if(!a)return;
 const elapsed=w.age-a.at,x=(a.type<=3?p.x:a.x)*16-ox,y=(a.type<=3?p.y:a.y)*16-oy-10,color=talents[a.type][5];
 if(a.type===6){
  for(const [i,pt] of a.nodes.entries()){
   const f=clamp((elapsed-i*.04)*2.2,0,1);
   const xx=x+(pt[0]*16-ox-x)*f,yy=y+(pt[1]*16-oy-10-y)*f-16*Math.sin(Math.PI*f);
   line(x,y,xx,yy,color+'60');dotStar(xx,yy,cream)
  }
 }else if(a.type===0){for(let i=0;i<8;i++)box(x-i*p.face*6,y-4+Math.sin(t*9+i)*4,5,5,i%2?gold:color)}
 else for(let i=0;i<26;i++){
  const rad=a.type===3?18:a.type===4?64+8*a.n:a.type===5?104*(1-elapsed/1.3):elapsed*145;
  const xx=x+Math.cos(t*2+i*6.28/26)*rad,yy=y+Math.sin(t*2+i*6.28/26)*rad*(a.type===4?.25:1);
  if(a.type===4)line(xx,yy,xx+2,yy-11,color,2);else if(i%4===0)dotStar(xx,yy,color);else box(xx,yy,2,2,color)
 }
}

const motion=new Map();
let W=0,H=0,camX=0,camY=0,stage,skyCache,skyKey='',overlay,pointer=null;
const S=16,palettes=[
 ['#95d63d','#55a538','#297c45','#22594b','#a86543','#764033'],
 ['#ffda70','#eab447','#c07132','#965730','#e1a654','#b27246'],
 ['#f9ffff','#b1e8fa','#72b1c1','#4973a4','#93859f','#5b577d'],
 ['#b6e442','#4dbe54','#278555','#156157','#9c5b39','#673743'],
 ['#c8ca45','#72974a','#32695d','#214451','#956343','#60474a'],
 ['#f58134','#c73f33','#883434','#4b2d40','#614354','#392f46'],
 ['#8de6be','#2ac698','#238395','#135371','#e9ae6a','#bb7e47'],
 ['#ffa9fc','#bf64dd','#8246ad','#4b3d83','#8c679c','#59416c']
];
for(const q of seasons)palettes.push(q.slice(3,9));
function resize(){
 const el=w?$('stage'):$('dust');if(!el)return;
 const ratio=w?clamp(Math.min(innerWidth/490,innerHeight/260),1,3.8)*zoom:3;
 W=el.width=Math.round(innerWidth/ratio);H=el.height=Math.round(innerHeight/ratio);
 stage=el.getContext('2d',{alpha:!w});stage.imageSmoothingEnabled=false;
 overlay=art(W,H,()=>{});skyKey='';if(w){camX=F(me.x*S-W/2);camY=F(me.y*S-H*.57)}
}
function dust(t){
 c=stage;c.clearRect(0,0,W,H);if(low)return;
 for(let i=0;i<36;i++){
  const x=(rand(i,9)*W+Math.sin(t*.6+i)*4+t*2)%W,y=H*(.52+rand(i,6)*.47)+Math.sin(i+t)*5;
  c.globalAlpha=.5+.45*Math.sin(i+t*2);box(x,y,1+Number(i%5===0),1,'#fffb9a')
 }
 c.globalAlpha=1
}
function sky(t,b,day,pal){
 const cache=[W,H,b,Math.floor(day*24)].join(':');
 if(cache!==skyKey){
  skyKey=cache;skyCache=art(W,H,()=>{
   let grad=c.createLinearGradient(0,0,0,H*.7);
   let top=b>=8?seasons[b-8][9]:['#50bfe6','#66bde7','#6eb2df','#3bbfc5','#68b4b0','#90527a','#4cb6ea','#9584ee'][b];
   grad.addColorStop(0,day<.15?'#151933':day<.54?'#62578c':top);
   grad.addColorStop(.8,day<.15?'#504e85':day<.7?'#ffac72':'#ffefbf');grad.addColorStop(1,'#fff2cb');c.fillStyle=grad;c.fillRect(0,0,W,H);
   if(day<.55)for(let i=0;i<90;i++)box(rand(i,0)*W,rand(i,1)*H*.57,1,1,cream)
  })
 }
 c.drawImage(skyCache,0,0);
 const n=isNight(w),clock=w.time%1200,progress=n?((clock+510)%1200)/535:(clock-25)/665;
 const x=F(progress*W),y=F(H*.51-Math.sin(progress*Math.PI)*H*.33);
 c.globalAlpha=.16;panelPixel(x-19,y-19,38,38,cream,8);c.globalAlpha=1;panelPixel(x-11,y-11,22,22,n?'#f9faff':'#fff6a9',5);panelPixel(x-9,y-9,18,18,'#ffffdc',4);
 if(n){box(x-6,y-5,4,3,'#c2caeb');box(x-3,y+4,4,3,'#c2caeb')}
 if(!low)for(let i=0;i<10;i++){
  const xx=F(((rand(i,1)*W*2-camX*.04+t*(1+i%3))%(W+90)+W+90)%(W+90))-45,yy=F(H*.4*rand(i+5,6));
  c.globalAlpha=.66;panelPixel(xx-25,yy,55,7,'#fff5e3',3);panelPixel(xx-18,yy-5,30,9,'#fff5e3',3);panelPixel(xx-3,yy-11,16,17,'#fff5e3',3);c.globalAlpha=1
 }
 const horizon=H*.57,drift=F(clamp(camY+H*.57,-185,130)*.22);
 for(let layer=0;layer<3;layer++){
  const par=[.1,.19,.34][layer],pos=F(camX*par);
  const shift=F(pos/96)*96,stamp=[W,H,shift,b,day<.32,day<.4,w.s].join('_');
  if(ranges[layer]?.stamp!==stamp)ranges[layer]={stamp,pic:art(W+102,H+86,()=>{
  c.save();c.translate(0,43);
  const cols=day<.32?['#4a4775','#363762','#252853']:b===5?['#bf7995','#955b7c','#5d4869']:b===7?['#bca7f8','#8c6fcd','#6d4ba3']:['#9dcedf','#62afc8','#398e98'];
  for(let i=-2;i<W+106;i+=2){
   const k=i+shift+layer*159,h=F(horizon+H*(-.075+layer*.064)-Math.abs(Math.sin(k*.019)*.7+Math.sin(k*.057)*.09+Math.sin(k*.008)*.4)*H*(.19-layer*.04)+rand(w.s,k,layer)*2);
   box(i,h,2,H,cols[layer]);
   if(!layer&&h<horizon-H*.216)box(i,h,2,4+rand(w.s,k,34)*10,day<.4?'#77769a':'#e1f6ff');
   if(layer===2&&i%6===0)pine(i,h+10,10+F(rand(w.s,k,4)*24),cols[2],day<.4?'#252853':pal[3])
  }
  c.restore()
  })};
  c.drawImage(ranges[layer].pic,shift-pos,-43-drift)
 }
}
function pine(x,y,h,a,b){
 for(let j=0;j<3;j++)for(let r=0;r<6;r++)box(x-r-1,y-h+j*h*.21+r*h*.053,r*2+2,Math.ceil(h*.073),j===2?b:a)
 box(x-1,y-h*.24,2,h*.25,b)
}
const treeCache={};
function tree(ix,x,y,b,pal){
 let variant=Math.abs(ix%3),cache=b+' '+variant;
 if(!treeCache[cache])treeCache[cache]=art(94,115,()=>{
  const height=51+variant*8;
  if(b===1||b===5){
   sq(44,72,7,43,b===1?'#86bf48':'#643846');sq(34,88,9,5,pal[2]);sq(32,79,5,13,pal[2]);sq(51,82,9,5,pal[2]);sq(57,75,4,11,pal[1]);box(45,74,2,40,pal[1]);return
  }
  box(41,115-height,13,height,'#533049');box(43,115-height,8,height,'#995035');box(44,115-height,3,height,'#c1743b');box(51,115-height,2,height,'#743741');
  for(let i=0;i<11;i++)box(44+F(rand(3,i)*7),115-F(rand(45,i)*height),2,5,'#723a35');
  for(let j of [-1,1]){line(45,78,45+j*17,59,cocoa,6);line(45,104,45+j*10,111,cocoa,4)}
  if(b===10){
   sq(43,52,9,60,'#98d1c4');for(let j=0;j<12;j++){const span=9+Math.floor(Math.sqrt(j)*7);box(47-span,27+j*3,span*2,4,pal[j<7?1:2])}
   for(let i=0;i<11;i++)panelPixel(25+rand(4,i)*38,37+rand(7,i)*16,5,4,cream,1);
   box(18,62,58,3,pal[0]);return
  }
  if(b===12){for(let d=-1;d<=1;d++){const xx=44+d*13;for(let j=0;j<7;j++){
   const yy=106-11*j+Math.abs(d)*7;sq(xx,yy,6,11,pal[1]);box(xx,yy,6,2,pal[0]);if(j>2)line(xx,yy,xx+(j%2?12:-12),yy-6,pal[1],3)
  }}return}
  if(b===14||b===11){for(let d of [-1,1])for(let j=0;j<4;j++){
   const v=40+11*j,xx=45+d*6*j;
   line(45,110,xx,v+10,pal[3],6);line(xx,v+10,xx+d*2,v-6,pal[1],6);panelPixel(xx-2,v-8,8,6,pal[0])
  }return}
  if(b===2||b===15){
   for(let j=0;j<4;j++){const wid=14+j*4;for(let r=0;r<wid;r++){let yy=26+j*12+r;box(47-r,yy,2*r+1,3,pal[3]);box(47-r,yy-3,2*r,2,r>wid-7?pal[1]:pal[0])}}return
  }
  const base=109-height;
  for(let i=0;i<42;i++){
   let x=44+Math.round(Math.sin(i*3.1+i*i)*rand(i,2)*30),y=base+8-F(i*.96)+Math.abs(x-46)*.41,r=10+F(rand(variant,i)*9);
   const shade=i<12?3:i<27?2:1;
   panelPixel(x-r,y-r,r*2,r*1.5,pal[shade],5);panelPixel(x-r+1,y-r-2,r*1.8,r,pal[shade-1],4);
   for(let j=0;j<7;j++)box(x-r+rand(i,j)*r*2,y-r+rand(variant,j,i)*9,2+rand(j,i)*4,2,pal[shade-1]);
   if(b===3&&i<7)box(x,y,1,20+rand(0,i)*22,pal[2]);
   if(i%7===4){panelPixel(x-2,y,5,5,b>=8?pal[0]:red);box(x-1,y,2,1,cream)}
  }
 });
 c.drawImage(treeCache[cache],x-39,y-115)
}
function structure(x,y,z,b){
 const col=['#e64f31','#d28c48','#618eb9','#377f77','#889853','#963148','#589ca5','#a36bdd'][b];
 let h=b===2||b===5?76:45;
 const start=x-48;box(start,y-h,96,h,'#53374b');box(start+4,y-h+4,88,h-4,b===0?'#bd7245':'#8e6870');
 for(let i=0;i<7;i++){box(start+2+i*14,y-h,4,h,'#573448')}
 for(let j of [-32,20]){sq(x+j,y-30,13,17,'#ffd876',cocoa);box(x+j+6,y-30,2,17,cocoa);box(x+j,y-22,13,2,cocoa)}
 for(let i=0;i<8;i++){box(start-6+i*5,y-h-i*4,108-i*10,6,'#5b3344');box(start-4+i*5,y-h-i*4,104-i*10,3,col)}
 if(b===2||b===4||b===5){for(let j of [-52,42]){box(x+j,y-h-25,16,h+25,'#57465d');for(let i=0;i<3;i++)box(x+j+i*6,y-h-32,4,8,'#57465d')}}
 if(b===0){box(x-11,y-26,22,26,'#563544');box(x-8,y-23,16,23,'#985232');box(x+4,y-12,3,3,gold)}
}
const tileset={};
function ground(t,i,j,b,top,pal){
 const v=F(rand(w.s,i,j)*5),k=t+b+v+top;
 if(tileset[k])return tileset[k];
 return tileset[k]=art(16,16,()=>{
  const grass=['grass','violet'].includes(t);
  let [a,d,h]=({stone:['#70617a','#4d445e','#8d8392'],ore:['#6b556b','#483e52','#f59a63'],gem:['#665478','#4b3a56','#c776ff'],sand:['#e9b764','#d2944e','#fae28f'],ice:['#91cfe5','#6ba5d1','#e4fcff'],basalt:['#674156','#48293c','#85505d'],brick:['#a65a50','#6a3b45','#d6885d'],wood:['#c98047','#8a4935','#efad64'],bedrock:[ink,'#1d1a32','#543953']})[t]||[pal[4],pal[5],'#c28452'];
  box(0,0,16,16,a);
  if(finishById[t])[a,d,h]=finishById[t].slice(3);
  if(finishById[t])box(0,0,16,16,a);
  if(t==='wood'||t==='brick'||finishById[t]){
   for(let u of [0,8]){box(0,u,16,1,d);box(1,u+1,15,1,h);box(u,u,1,8,d);box(u+2,u+4,4,1,d)}
  }else{
   for(let n=0;n<13;n++){
    let x=rand(n,v,7)*15,y=rand(n,v,6)*15;let r=n%3+1;
    box(x,y,r+1,r,n%4?d:h);if(r>1)box(x+1,y,r,1,n%4?a:cream)
   }
   if(t==='ore'||t==='gem')for(let n=0;n<4;n++){let x=2+F(rand(v,n)*11),y=1+F(rand(n,4)*12);panelPixel(x-1,y-1,6,6,d);box(x,y,4,4,h);box(x,y,2,1,cream)}
  }
  if(grass||top&&t==='dirt'){
   box(0,0,16,7,pal[3]);box(0,0,16,5,pal[1]);box(0,0,16,2,pal[0]);
   for(let n=0;n<8;n++){let r=rand(n,v,91)*4;box(n*2,3,2,r,pal[2]);box(n*2,6,2,r,pal[3]);box(n*2,0,1,r,pal[0])}
  }
  if(t==='glass'){box(0,0,16,16,'#6ab4c9');box(1,1,14,14,ice);line(1,9,8,2,cream,2);box(7,0,2,16,cocoa)}
 })
}
function paintTile(t,x,y,i,j,b,pal,Tm,lamps){
 if(tones.includes(t)){
  const n=tones.indexOf(t),lit=(w.chords?.[zone(i)]||0)>n,col=lit?teal:gold;
  sq(x+3,y-6,10,20,'#403753');sq(x+1,y+11,14,5,'#866252');
  sq(x+1,y-9,14,6,'#725262');box(x+2,y-9,12,1,col);
  for(let q=0;q<=n;q++)box(x+7-n*2+4*q,y-7,2,3,col);
  sigilArt('harp',x+7,y+4,col,1);lamps.push([x+8,y-3,lit?64:39]);
  if(lit)dotStar(x+8,y-15+Math.sin(Tm*3)*2,cream);return
 }
 if(Object.hasOwn(trophies,t)){
  c.drawImage(iconCanvas(t),x-1,y-2);lamps.push([x+8,y+8,32]);
  if(!low)dotStar(x+13,y-2+Math.sin(Tm*3),trophies[t][5]);
  return
 }
 if(deepFeatures.includes(t)){feature(t,x,y,i,j,Tm,lamps);return}
 if(t==='cutstone'){
  const r=deepMap(i,j,w),tint=r.tint;
  box(x,y,16,16,'#241d36');
  for(let v of [1,8]){box(x+1,y+v,15,6,'#484562');box(x+1,y+v,14,1,'#716487');box(x+v,y+v,1,6,'#30283e')}
  box(x,y,16,2,tint);box(x+2,y+2,10,1,tint+'8f');return
 }
 if(t==='tree'){tree(i,x,y+16,b,pal);return}
 if(solid(t)&&t!=='door'&&t!=='doorTop'){
  const top=t==='dirt'&&!tile(w,i,j-1);c.drawImage(ground(t,i,j,b,top,pal),x,y);
  if(t==='grass'||t==='violet'){
   for(let a=0;a<6;a++){let h=rand(i,a)*5;box(x+a*3,y-h,1,h,pal[a%2]);if(h>3)box(x+a*3+1,y-h,1,2,pal[1])}
   if(rand(3,i)<.3){box(x+7,y-5,1,5,pal[2]);panelPixel(x+5,y-7,5,4,i%2?cream:'#ff7164');box(x+7,y-6,1,1,gold)}
  }return
 }
 switch(t){
 case 'homeExit':break;
 case 'cottage':box(x+11,y+2,3,3,gold);box(x-2,y+14,20,2,'#d08350');break;
 case 'openTop':case 'doorTop':break;
 case 'door':case 'open':{
  const h=t==='door'?14:3; sq(x+1,y-15,h,31,'#984d32');box(x+2,y-14,2,29,'#cf8044');
  if(h===14){sq(x+5,y-11,6,7,'#ffc47c');box(x+1,y-1,13,2,cocoa);box(x+11,y+3,2,2,gold);box(x+3,y+11,9,1,amber)}break}
 case 'gate':{
  for(let d of [-1,1]){sq(x+4+d*22,y-28,8,44,'#593860');box(x+5+d*22,y-25,2,40,'#f4823c');dotStar(x+8+d*22,y-31,gold)}
  sq(x-20,y-36,56,7,'#593354');panelPixel(x-3,y-24,22,22,amber,5);panelPixel(x,y-21,16,16,ink,4);
  box(x+2,y-14+Math.sin(Tm*2),12,3,cream);box(x+7,y-16,3,7,red);lamps.push([x+8,y-14,76]);break}
 case 'water':case 'lava':{
  const level=w.flow[key(i,j)]||0;
  if(t==='lava'&&tile(w,i,j-1)!=='lava'&&i%3===0)lamps.push([x+8,y,58+4*Math.sin(Tm*4+i)]);
  const h=tile(w,i,j-1)===t?0:F(1.3+Math.sin(Tm*3+i)*1.2+level*(t==='water'?1.4:2.3));
  c.globalAlpha=t==='water'?.64:.95;box(x,y+h,16,16-h,t==='water'?'#129cdb':'#ff4120');c.globalAlpha=1;
  if(h>0)box(x,y+h,16,2,t==='water'?'#acf7ff':'#ffdc60');
  box(x+F((i+Tm*5+24000)%10),y+9,4,1,t==='water'?ice:gold);break}
 case 'spike':case 'trap':for(let u of [0,5,10]){for(let j=0;j<4;j++)box(x+u+j*.7,y+13-j*3,6-j,3,j===3?red:ice)}break;
 case 'spent':case 'chest':case 'relic':{
  const full=t==='relic'||t==='chest';sq(x,y+5,16,11,'#ae5528');sq(x,y+(t==='spent'?0:3),16,5,'#de7923');
  for(let a of [2,12])box(x+a,y+4,2,12,full?gold:'#e0b692');
  box(x,y+8,16,2,cocoa);sq(x+6,y+7,4,5,gold);
  if(t==='relic'&&hollowChest(w,i,j)){
   const col=hollowLocked(w,i,j)?gold:teal;
   box(x+2,y-3,12,3,col);for(let u of [2,7,12])box(x+u,y-6,2,4,col);
   sq(x+5,y+6,6,6,col);box(x+7,y+7,2,4,ink)
  }
  if(full){dotStar(x+4,y-4+Math.sin(Tm*4)*2,cream);lamps.push([x+7,y+4,26])}break}
 case 'chair':
  for(const u of [1,12])sq(x+u,y+10,3,6,cocoa);
  sq(x-1,y-5,3,15,'#954735');sq(x-2,y-6,5,3,amber);
  sq(x-1,y+7,17,4,'#aa5935');box(x,y+7,15,1,gold);box(x+2,y+8,12,2,'#df7455');break;
 case 'bench':for(const u of [1,12])sq(x+u,y+9,3,7,cocoa);sq(x-2,y+4,20,5,'#df8c43');box(x-2,y+4,20,1,gold);break;
 case 'bed':sq(x,y+7,16,8,red);box(x+1,y+7,5,5,cream);box(x,y+13,16,2,cocoa);break;
 case 'obelisk':case 'altar':{
  panelPixel(x-3,y-12,22,28,'#413753',3);panelPixel(x,y-10,16,23,'#736981',2);
  box(x-5,y+12,26,4,ink);box(x-3,y+12,22,2,'#ae95b0');
  let yy=y-F(Math.sin(Tm*2)*2);
  for(let i=0;i<4;i++)box(x+7-i,yy-4+i,2+i*2,8-2*i,teal);
  dotStar(x+8,yy,cream);lamps.push([x+8,yy,38]);break}
 case 'seed':{const grown=w.age-w.planted[key(i,j)]>(protects(w,i,j)?22:65);box(x+7,y+(grown?1:10),2,grown?15:6,green);panelPixel(x+3,y+8,6,4,mint);panelPixel(x+8,y+6,6,4,green);if(grown)panelPixel(x+5,y+1,6,6,red);break}
 case 'heart':tree(i,x,y+16,7,palettes[7]);c.drawImage(iconCanvas('heart'),x,y-30);lamps.push([x+8,y-16,105]);break;
 default:c.drawImage(iconCanvas(t),x,y,16,16);if(['torch','lantern','furnace'].includes(t)){lamps.push([x+7,y+4,72]);box(x+6,y+Math.sin(Tm*15)*2,3,5,gold)}
 }
}
function textAt(str,x,y,sz=10,col=cream){
 c.font='bold '+sz+'px Arial';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#241831';c.lineJoin='round';c.strokeText(str,F(x),F(y));c.fillStyle=col;c.fillText(str,F(x),F(y))
}

// One small, bounded set of rasterized terrain patches, shared by all views of this world.
// Water, plants, chests, creatures and lights remain live. Only edits touching a patch redraw it.
const pictures=new Map(),halos=new Map(),ranges=[];
function invalidatePatches(x,y){
 for(const v of [y,y+1])pictures.delete((x>>3)+','+(v>>3))
}
function newSnapshot(prev,next){
 for(const area of ['tiles','meridian']){
  const a=area==='tiles'?prev.tiles:prev.meridian?.tiles,b=area==='tiles'?next.tiles:next.meridian?.tiles;
  if(!a||!b)continue;
  for(const k in b)if(a[k]!==b[k])invalidatePatches(...k.split(',').map(Number));
  for(const k in a)if(!(k in b))invalidatePatches(...k.split(',').map(Number))
 }
}
function lightDisk(r){
 const d=Math.round(r/2)*2;
 if(!halos.has(d))halos.set(d,art(d*2,d*2,()=>{
  const g=c.createRadialGradient(d,d,3,d,d,d);g.addColorStop(0,'#000');g.addColorStop(.4,'#000c');g.addColorStop(1,'#0000');
  c.fillStyle=g;c.fillRect(0,0,d*2,d*2)
 }));
 return halos.get(d)
}
function drawHome(ox,oy,t,lamps){
 const n=houseNumber(me.x),u=n*32*S-ox+8,y=336*S-oy;
 const tone=['#407875','#994653','#6263a4'][Math.abs(n)%3];
 box(0,0,W,H,'#1b162b');
 const dark='#432635',light='#da8c4e';
 for(let r=0;r<14;r++){
  const v=y-112+r*8;
  box(u-120,v,240,8,'#603541');box(u-120,v,240,7,r%2?'#995541':'#a96144');
  box(u-120,v,240,1,'#ba7349');
  for(let j=0;j<4;j++)box(u-115+j*61+r%2*28,v,2,7,'#713c3b')
 }
 for(const d of [-1,1]){
  for(const a of [22,106]){
   const i=u+d*a-4;box(i,y-112,9,112,dark);box(i+2,y-111,4,110,'#80433a');box(i+2,y-109,1,108,light)
  }
  const x=u+d*55;
  sq(x-17,y-81,34,42,dark);box(x-14,y-78,28,36,isNight(w)?'#2c3369':'#8ef0ed');
  if(isNight(w))dotStar(x+5,y-73,cream);else panelPixel(x-9,y-75,10,10,'#ffeda2',3);
  for(let r=-14;r<14;r++)box(x+r,y-49-F(5*Math.sin(r*.16)),1,7+F(5*Math.sin(r*.16)),'#407374');
  box(x-1,y-80,2,40,dark);box(x-16,y-62,32,2,dark);
  for(const s of [-1,1]){box(x+s*18-3,y-82,6,43,tone);box(x+s*18-4,y-58,8,3,gold)}
  sq(x-23,y-84,46,5,tone);box(x-21,y-41,42,4,light);
  box(x-19,y-102,38,3,dark);
  for(let k=0;k<6;k++)box(x-17+4*k,y-107-k%4,3,5+k%4,[teal,amber,red,cream][k%4]);
  lamps.push([x,y-60,45])
 }
 for(let k=0;k<5;k++)box(u-120+k*48,y-98,48,5,dark);
 sq(u-14,y-39,28,40,dark);box(u-11,y-36,22,36,'#91502e');
 for(let k=0;k<4;k++)box(u-9+5*k,y-35,2,35,light);
 sq(u-8,y-31,16,11,tone);box(u-3,y-26,6,2,cream);box(u-1,y-28,2,6,cream);
 sq(u+5,y-16,4,4,gold);box(u-37,y-3,74,3,tone);
 for(let k=-34;k<36;k+=8)box(u+k,y-3,3,1,cream);
 dotStar(u,y-47+Math.sin(t*3),gold);lamps.push([u,y-26,61])
}
function terrainPatch(cx,cy,vault,inside){
 const id=cx+','+cy,room=inside?homeCenter(me.x):vault?.base;
 const prior=pictures.get(id);
 if(prior&&prior.room===room)return prior;
 const live=[],still=[],a=cx*8,b0=cy*8;
 for(let i=a;i<a+8;i++){
  if(inside&&Math.abs(i-room)>8||vault&&Math.abs(i-room)>vault.width)continue;
  const b=bio(w,i);
  for(let j=b0;j<b0+8;j++){
   if(inside?(j<328||j>336):vault?(j<vault.top||j>vault.bottom):j>=96)continue;
   const block=tile(w,i,j);if(!block)continue;
   const stable=solid(block)&&block!=='door'&&block!=='doorTop';
   (stable?still:live).push([block,i,j,b])
  }
 }
 const img=still.length?art(128,136,()=>{
  for(const [block,i,j,b] of still)drawFixed(block,(i-a)*S,(j-b0)*S+8,i,j,b)
 }):null;
 const pic={room,img,live};
 if(pictures.size>=88)pictures.delete(pictures.keys().next().value);
 pictures.set(id,pic);return pic
}
function drawTerrain(l,r,top,bot,ox,oy,vault,inside,t,lamps){
 const transparent=[],animated=[];
 for(let cy=top>>3;cy<=(bot+6)>>3;cy++)for(let cx=(l-2)>>3;cx<=(r+2)>>3;cx++){
  const pic=terrainPatch(cx,cy,vault,inside);
  if(pic.img&&cy*8<=bot)c.drawImage(pic.img,cx*128-ox,cy*128-oy-8);
  if(pic.live.length)animated.push(pic.live)
 }
 for(const group of animated)for(const [block,i,j,b] of group){
  if(i<l-2||i>r+2||j<top||j>bot+6)continue;
  const x=i*S-ox,y=j*S-oy;
  if(block==='water'){transparent.push([block,x,y,i,j,b]);continue}
  if(j>bot&&block!=='tree'&&block!=='heart'&&!deepFeatures.includes(block))continue;
  paintTile(block,x,y,i,j,b,palettes[b],t,lamps)
 }
 return transparent
}

function drawFixed(block,x,y,i,j,b){
   if(block==='wood'&&j===-5&&terrain(w,zone(i)).village&&terrain(w,zone(i)).lots.some(center=>Math.abs(i-zone(i)*64-center)<=3)){
    // The shingled roof is the walkable tile. Keep the shop crests in view.
    box(x,y+12,16,4,'#6b3837');box(x,y+12,16,1,'#ffbc60');box(x,y+13,2,3,ink)
   }else if(block==='brick'&&j>=38&&j<=51&&insideCity(w,i,45)){
    box(x,y,16,16,'#23314b');
    for(let h of [0,8]){
     box(x+1,y+h,15,7,'#34546c');box(x+1,y+h,15,2,'#609294');
     box(x+h,y+h,1,7,ink);box(x+4,y+h+4,5,1,'#21374d')
    }
    if(j===44||j===50){box(x,y,16,2,teal);box(x+1,y+2,12,1,'#80b5a3')}
   }else paintTile(block,x,y,i,j,b,palettes[b],0,null)
}
function render(t){
 c=stage;const p=me,b=bio(w,p.x),pal=palettes[b],clock=w.time%1200,day=w.effect==='dark'||w.effect==='blood'?.14:clamp(Math.min((clock+40)/115,(750-clock)/115),0,1);
 camX=F(p.x*S-W*.5);const target=p.y*S-H*.57;
 camY=Math.abs(target-camY)>H*.4?target:camY+(target-camY)*.12;
 const ox=camX,oy=F(camY),l=F(ox/S)-1,r=F((ox+W)/S)+1,top=F(oy/S)-1,bot=F((oy+H)/S)+1,lamps=[];
 const indoors=p.y>=324,vault=indoors?null:deepMap(p.x,p.y,w);
 if(indoors)drawHome(ox,oy,t,lamps);
 else if(!vault){
 if(top<8)sky(t,b,day,pal);else box(0,0,W,H,'#301e36');
 for(let z=zone(l)-1;z<=zone(r)+1;z++){
  const a=z*64,bi=bio(w,a);
  const plan=terrain(w,z);
  if(plan.village&&top<=1&&bot>=-8)drawVillage(a*S-ox,-oy,t,lamps,plan);
  else if(!plan.village&&top<=8&&bot>=-10&&bi<8&&(w.land!==6||plan.site!=null)&&Math.abs(a*S-ox-W/2)<W/2+600)ruins((a+(plan.site||0))*S-ox,(bi===6?112:0)-oy,bi,t)
 }
 if(b>=8&&!low&&top<2){
  for(let j=0;j<20;j++){
   const u=(rand(w.s,j)*W+t*4+12*Math.sin(j+t)-ox*.24%W+W*2)%W;
   box(u,(rand(j,5)*H+t*(b===10?-8:9)%H+H)%H,2+j%2,2,pal[j%2]+'cc')
  }
 }
 surfaceLore(l,r,ox,oy,t,lamps);
 for(let i=l-2;i<=r+2;i++){
  const b=bio(w,i),h=height(w,i),x=i*S-ox;
  const soil=Math.max(0,h*S-oy);
  if(soil<H&&soil<10*S-oy)box(x,soil,16,Math.min(H,10*S-oy)-soil,'#3b2b42');
  if(bot>10){
   const u=i>>3;
   if(i===l-2||i===u*8)for(let v=Math.max(10,top)>>3;v<=Math.min(57,bot)>>3;v++){
    const k='rock'+u+','+v;
    let base=pictures.get(k);
    if(!base){
     base=art(128,128,()=>{
      for(let a=u*8;a<u*8+8;a++)for(let j=Math.max(10,v*8);j<Math.min(58,v*8+8);j++){
       const x=(a&7)*16,y=(j&7)*16,tone=rand(w.s,a,j);
       box(x,y,16,16,tone<.32?'#31223d':tone>.67?'#432b49':'#382641');
       if(tone<.38){box(x+2,y+3,7,2,'#513655');box(x+6,y+6,6,1,'#2b1d37')}
       if(tone<.05)dotStar(x+7,y+7,'#896493')
      }
     });
     if(pictures.size>=88)pictures.delete(pictures.keys().next().value);
     pictures.set(k,base)
    }
    c.drawImage(base,u*128-ox,v*128-oy)
   }
  }
  if(bot>=58&&top<=67){
   const lineY=58*S-oy,base=65*S-oy;
   box(x,lineY,16,7*S,'#502245');
   for(let k=0;k<6;k++)box(x,base-12*(k+1),16,12,['#ee6636','#ca4237','#ae363b','#963145','#802844','#642143'][k]);
   for(let k=0;k<4;k++){
    const h=F(19+Math.sin((i*4+k)*.16)*9+rand(w.s,i*4+k,1)*8);
    box(x+k*4,base-h,4,h,'#5e2540');
    box(x+k*4,lineY,4,3+rand(w.s,i*4+k,2)*11,'#2e2039')
   }
   if(rand(w.s,i,13)<.28){box(x+2,lineY,9,114,'#392039');box(x+3,lineY,1,114,'#6d2d44');box(x-1,base-11,15,11,'#392039')}
   if(!low){const a=(t*14+rand(i,2)*82)%82;box(x+8+3*Math.sin(t+i),base-a,2,2,a<38?'#ffd861':'#ff794c')}
  }
  if(!w.hollows&&(w.land===6?terrain(w,zone(i)).caves.some(q=>q.lip===i-zone(i)*64):i-zone(i)*64===(terrain(w,zone(i)).cave?.lip??-20))&&b!==6){
   sq(x-4,h*S-oy-15,3,16,cocoa);sq(x-11,h*S-oy-21,20,10,'#8c5435');
   c.drawImage(iconCanvas('pick'),x-7,h*S-oy-21,11,10)
  }
 }
 landmarks(l,r,top,bot,ox,oy,t,lamps);
 }else drawInterior(vault,ox,oy,t);
 const transparent=drawTerrain(l,r,top,bot,ox,oy,vault,indoors,t,lamps);
 for(const a of w.hazards||[]){
  const x=a.x*S-ox,y=a.y*S-oy,fired=a.at<=w.age;
  const tint=a.kind==='eclipse'?'#ed73ff':['leviathan','cantor'].includes(a.kind)?teal:'#ff7037';
  if(!sameMap(p,a))continue;
  const zones=a.kind==='pulse'?[[-69,-21,138,21]]:a.kind==='lance'?[[-20,-144,40,145]]:a.kind==='rayfall'?[[-18,-80,36,100]]:['sprout','snare'].includes(a.kind)?[[-30,-21,60,22]]:a.kind==='bellknight'?[[-56,-16,112,16]]:a.kind==='cantor'?[[-18,-80,36,128]]:a.kind==='antler'?[[-42,-16,84,17]]:a.kind==='leviathan'?[[-21,-96,42,192]]:[[-102,-49,73,97],[29,-49,73,97]];
  for(const [i,j,v,h] of zones){
   c.globalAlpha=fired?.82:.25+Math.sin(t*12)*.16;box(x+i,y+j,v,h,tint);
   c.globalAlpha=1;box(x+i,y+j+h-2,v,2,tint);
   if(fired)for(let k=0;k<v;k+=5)box(x+i+k,y+j+h*(rand(k,3)-.5),2,h*.75,cream)
  }
  if(!fired)textAt('!',x,y-31,16,red)
 }
 for(const m of w.mobs){
  const x=m.x*S-ox,y=m.y*S-oy;if(x<-36||x>W+36||y<-35||y>H+50||m.gone)continue;
  if(!sameMap(p,m))continue;
  if(m.flash>w.age)c.globalAlpha=.54;beast(m,x,y,t);c.globalAlpha=1;
  if(m.owner)dotStar(x,y-35,gold);
  if(m.iced>w.age){box(x-11,y-21,22,21,'#78eeff88');dotStar(x+6,y-18,ice)}
  if(m.npc){
   const high=online&&active(w).some(q=>Math.abs(q.x-m.x)<2.75&&Math.abs(q.y-m.y)<2);
   textAt(L(m.kind).split(',')[0].split(' ')[0],x,y-(high?45:m.village!=null?33:28),9,gold)
  }
  if(m.city!=null){lamps.push([x,y-19,56]);textAt(L(m.kind),x,y-51,8,m.kind==='cantor'?teal:gold)}
  if(['camel','sheep','cow'].includes(m.kind)&&distance(p,m)<3.8&&Math.abs(p.x-m.x)>1.55&&!p.riding&&!w.mobs.some(other=>other!==m&&(other.npc||other.id<m.id&&['cow','sheep','camel'].includes(other.kind))&&distance(m,other)<3.7))textAt(L(m.kind),x,y-(m.kind==='camel'?47:36),8,cream);
  if(m.fuseAt)textAt(Math.max(0,m.fuseAt-w.age).toFixed(1)+' !',x,y-39,11,gold);
  if(m.boss)lamps.push([x,y-22,92]);
  if(!m.npc&&m.max){
   const hostile=!m.animal,yy=F(y-(m.boss?54:m.city!=null?41:m.kind==='camel'?38:26)),xx=F(x)-8;
   const tone=hostile?'#ff4954':'#43e5a8';
   box(xx-1,yy-1,20,5,ink);box(xx,yy,18,3,'#593044');
   const hp=clamp(Math.ceil(18*m.hp/m.max),0,18);
   box(xx,yy,hp,3,tone);box(xx,yy,hp,1,hostile?'#ff9391':'#aeffbf');
   const u=xx-9;
   if(hostile){
    box(u,yy-3,8,6,ink);box(u+1,yy-1,6,5,tone);
    for(const d of [1,6]){box(u+d,yy-3,1,3,tone);box(u+d+(d===1?1:-1),yy,1,2,ink)}
    box(u+3,yy+3,2,2,tone)
   }else{
    box(u,yy-1,7,5,ink);box(u+3,yy-2,4,4,tone);box(u+1,yy,4,3,tone);
    box(u+3,yy+1,2,1,'#227466');box(u+5,yy-1,1,2,cream)
   }
  }
 }
 for(const a of w.blasts){
  const dt=w.age-a.at;if(dt>.78)continue;
  for(let i=0;i<21;i++){let rr=dt*(34+rand(i,12)*52);box(a.x*S-ox+Math.cos(i*2.4)*rr,a.y*S-oy-8+Math.sin(i*2.4)*rr+dt*dt*48,5-dt*5,6-dt*5,[gold,amber,cream,red][i%4])}
 }
 for(const d of w.drops)if(sameMap(d,p))c.drawImage(iconCanvas(d.item),F(d.x*S-ox)-6,F(d.y*S-oy-13+Math.sin(t*4)*2),12,12);
 for(const q of active(w)){
  if(!Number.isFinite(q.x)||q.dead>w.age||!sameMap(p,q))continue;
  talentEffect(q.field,q,ox,oy,t);
  let x=q.x*S-ox,y=q.y*S-oy;
  if(q!==p&&motion.has(q.id)){
   const a=motion.get(q.id),k=low?.45:.29;
   a.x+=(q.x-a.x)*k;a.y+=(q.y-a.y)*k;x=a.x*S-ox;y=a.y*S-oy
  }
  if(q!==p&&q.show&&(x<14||x>W-14||y<16||y>H)){textAt((x<14?'‹ ':'')+q.name+(x>W-14?' ›':''),clamp(x,25,W-25),clamp(y-20,45,H-47),9,gold);continue}
  let em=q.emoteEnd>w.age?q.emote:q.sleep?6:-1;
  if(q.pet)beast({kind:q.pet,face:q.face},x-q.face*21,y,t);
  if(q.riding){beast({kind:'camel',face:q.face},x,y,t);y-=20+F(Math.abs(Math.sin(t*6))*2)}
  if(q.sleep){
   c.save();c.translate(F(x+11),F(y-7));c.rotate(-Math.PI/2);hero(q.skin,0,0,1,t,0,kindOf(q.armor),6);c.restore();
   box(x-3,y-10+Math.sin(t*3),16,9,'#bc4753');box(x-4,y-10+Math.sin(t*3),3,9,cream);
   for(let z=0;z<3;z++)textAt('z',x-8+3*z,y-14-((t*7+z*6)%20),8+z,ice);continue
  }
  if(q.flash>w.age)c.globalAlpha=.5;
  hero(q.skin,x,y,q.seat?1:q.face,t,Math.abs(q.vx)>.5,kindOf(q.armor),q.seat?-1:em,q.block,Math.abs(q.vy)>1,q.seat?clamp((w.age-q.seat.at)/.27,0,1):0);c.globalAlpha=1;
  if(q.scorch>w.age)for(let i=0;i<6;i++){
   const h=4+F(3*Math.sin(t*19+i));
   box(x-6+i*2,y-h,3,h,'#f64b23');box(x-6+i*2,y-h*.62,2,h*.62,gold)
  }
  const weapon=q.seat?'':q.swing>w.age?q.strike:kindOf(q.held);
  c.save();c.translate(F(x+q.face*5),F(y-5));c.scale(q.face,1);
  c.rotate(q.mining?Math.sin(t*15)*.9:q.swing>w.age?.6-(q.swing-w.age)*5:-.25);
  if(weapon)c.drawImage(iconCanvas(weapon),-1,-12,14,14);
  if(q.swing>w.age){box(10,-8,15,1,cream);if(['bow','gun','wand'].includes(weapon))box(25+(.25-q.swing+w.age)*360,-9,10,2,gold)}
  c.restore();
  if(q.mining){
   const dig=q.mining,bx=dig.x*S-ox,by=dig.y*S-oy,f=clamp((w.age-dig.start)/dig.duration,0,1);
   for(let i=0;i<F(12*f);i++)line(bx+7,by+8,bx+rand(i,9)*15,by+rand(i,12)*15,ink);
   box(bx-2,by-5,20,4,ink);box(bx-1,by-4,18*f,2,gold);for(let i=0;i<4;i++)box(bx+rand(i,F(t*9))*18,by-3+rand(i,F(t*8))*13,2,2,cream)
  }
  if(online)textAt(q.name,x,y-(q.skin===6?37:27),9,q===p?gold:cream);
  if(em>=0)textAt(['👋','♫','😢','🎉','🕺','❤','Zzz','😂','!'][em],x,y-(online?42:32)-(q.skin===6?10:0),13,em===5?red:gold);
  lamps.push([x,y-10,q.held==='torch'?74:38])
 }
 for(const [a,x,y,i,j,b] of transparent)paintTile(a,x,y,i,j,b,palettes[b],t,lamps);
 if(pointer&&!touch&&!screen){
  const i=F((pointer.x+ox)/S),j=F((pointer.y+oy)/S);c.strokeStyle=Math.hypot(p.x-i-.5,p.y-j-1.15)<5.5?'#fff9ad':'#ff7367';c.lineWidth=1;c.strokeRect(i*S-ox+.5,j*S-oy+.5,15,15)
 }
 const darkness=indoors?.16:vault?.13:insideCity(w,p.x,p.y)?.3:Math.max((1-day)*.64,clamp((p.y-height(w,p.x)-2)/7,0,p.y>=58?.48:.87));
 if(darkness>.03){
  c=overlay.getContext('2d');c.clearRect(0,0,W,H);box(0,0,W,H,'rgba(8,6,30,'+darkness+')');c.globalCompositeOperation='destination-out';
  for(const [x,y,r] of lamps.slice(-50)){
   if(x+r<0||x-r>W||y+r<0||y-r>H)continue;
   const disk=lightDisk(r);c.drawImage(disk,F(x-disk.width/2),F(y-disk.height/2))
  }
  c.globalCompositeOperation='source-over';c=stage;c.drawImage(overlay,0,0)
 }
 if(!vault&&!low&&p.y<height(w,p.x)+4){
  if(w.weather==='fog')box(0,0,W,H,'#d8e2e84f');
  if(['storm','rain'].includes(w.weather)||w.effect==='meteor'){
   let meteor=w.effect==='meteor';for(let i=0;i<(meteor?15:95);i++){
    const y=(rand(i,91)*H+t*(b===2?24:180))%H,x=(W+rand(i,17)*W+y*(b===1?2:-.28))%W;
    if(b===2)box(x,y,2,2,'#fff9');else line(x,y,x+(b===1?8:-1),y+(b===1?1:5),meteor?gold:b===1?'#ebbb63a6':'#b8f2ff9c',meteor?2:1)
   }
   if(w.weather==='storm'&&w.age-w.strikeAt<.22){
    box(0,0,W,H,'#fffa');let x=W*.72;
    for(let i=0;i<9;i++){const end=x+rand(w.s,i,F(w.strikeAt))*19-10;line(x,i*H/20,end,(i+1)*H/20,'white',2);x=end}
   }
  }
 }

 if(w.dream!=null){c.globalAlpha=Math.min(.8,(w.age-w.dream)*.38);box(0,0,W,H,'#161131');c.globalAlpha=1}
 if(me.marker){
  const q=me.marker;let xx=q.x*S-ox,yy=q.y*S-oy;
  xx=clamp(xx,27,W-25);yy=clamp(yy,53,H-55);dotStar(xx,yy,gold);textAt(L(q.id)+' · '+Math.round(distance(me,q)),xx,yy-7,9,gold)
 }
}

let syncAt=0,saveAt=0,clock=0,dirty='',lastFrame=0,lastHUD=0,slot=0,custom='',lastError=0,offlineTick=0,stat='',lastHp=0,holdAt=0,primaryHeld=false,readied=false;
function gameSave(){
 if(!w||online)return;
 if(!saveSlot(savedId,w)){
  const error=T('Storage full or unavailable. World was not saved.','التخزين غير متاح أو ممتلئ. لم يُحفظ العالم.');message(error);return false
 }
 return true
}
async function request(body,leaving=false){
 const r=await fetch('https://plouphy.tuftedocean64.chatgpt.site/api/world',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),keepalive:leaving,...(!leaving&&globalThis.AbortSignal?.timeout?{signal:AbortSignal.timeout(9000)}:{})});
 if(!r.ok)throw Error('network');return await r.json()
}
function getRules(){return {pvp:+$('pvp')?.value===1,loss:+$('loss').value,difficulty:+$('difficulty').value}}
async function start(id=''){
 if(netBusy)return;
 username=$('name').value.trim();if(!username||/[^\p{L}\p{M}\p{N} _-]/u.test(username)){message(L('badname'));$('name').focus();return}
 save('name',username);save('skin',skin);const seed=$('seed')?.value.trim()||form.seed;
 if(mode==='solo'){
  savedId=id||randomKey().slice(0,12);
  w=id?read('solo:'+savedId,null):world(seed,+$('difficulty').value,false,+$('loss').value);
  if(!w)return message(T('Save unavailable','الحفظ غير متاح'));
  if(!id)w.title=$('worldName').value.trim();
  migrate(w);me=w.people.self??=makePlayer(username,skin);me.skin=skin;me.name=username;
  online=false;code='';launch();gameSave();return
 }
 const tag=generation;
 const storageKey='player:'+username.toLowerCase();token=read(storageKey,'')||randomKey();save(storageKey,token);
 netBusy=true;message(T('Connecting…','جارٍ الاتصال…'));
 const req={op:mode==='host'?'create':'join',name:username,skin,token,seed,...(mode==='host'?{...getRules(),title:$('worldName').value.trim()}:{code:$('code').value})};
 try{
  const result=await request(req);
  if(tag!==generation||!$('name'))return;
  if(result.error)return message(L(result.error));
  ({w,code}=result);me=w.people[result.id];session=me.session;online=true;
  save('roomNames',{...read('roomNames',{}),[code]:w.title||''});
  save('rooms',[code,...read('rooms',[]).filter(r=>r!==code)].slice(0,12));
  launch();toast(T('Room ','الغرفة ')+code,4200)
 }catch{if(tag===generation)message(L('network'))}finally{netBusy=false}
}
function quit(){
 if(!w)return;
 if(themeRequested){finalTheme.pause();themeRequested=false}
 if(online)request({op:'leave',code,token,session},true).catch(()=>{});
 else if(gameSave()===false){if(!confirm(T('The save failed. Leave anyway?','لم يتم الحفظ. هل تريد الخروج؟')))return}
 home()
}
let delayedPanel='';
function updatePanel(){
 if(screen==='inventory')inventory(tab,true);
 else if(screen==='storage')storage();
 else if(screen==='trade')merchant();
 else if(screen==='ritual')ritualPanel();
 else if(screen==='group')people()
}
function send(a,refresh=false){
 if(!w)return;
 if(online){
  if(pending.length>30)return message(L('busy'));
  pending.push({...a,nseq:++seq});if(refresh)delayedPanel=screen;syncAt=0
 }else{act(w,me,a);if(refresh)updatePanel();notes()}
 if(['attack','special','mine','build','craft','roll','use','emote'].includes(a.op))sfx(a.op);
 if(['store','takeAll','packChest'].includes(a.op))sfx('loot');
 hud(true)
}
let nextChestCheck=0;
function notes(){
 if(me.dead>w.age&&screen&&screen!=='gear')closePanel();
 if(screen==='storage'){
  const life=$('chestLife');if(life){const value='♥ '+Math.ceil(me.hp);if(life.textContent!==value)life.textContent=value}
  if(!sameMap(me,focus)||Math.hypot(me.x-focus.x-.5,me.y-focus.y-1.15)>=5.5)closePanel();
  else if(w.age>nextChestCheck){nextChestCheck=w.age+.14;if(chestStamp!==storageStamp())storage()}
 }
 if(me.hp<lastHp)sfx('hurt');lastHp=me.hp;
 for(const [n,m,t,v] of me.notes){
  if(n<=lastNote)continue;lastNote=n;
  if(m==='nextTone'||m==='unlatched')sfx('level');
  if(m==='loot'||m==='level'||m==='treasure')sfx('loot');if(m==='ate')sfx('eat');if(m==='broke')sfx('hit');
  toast(L(m)+(t?' '+L(t):'')+(v?' '+v:''))
 }
}
async function sync(){
 if(netBusy||!online||!w||document.hidden)return;
 const tag=generation,prev=me;
 const {x,y,vx,vy,face,born,block}=me;
 const packet={op:'sync',token,session,code,input:{x,y,vx,vy,face,born,block,stand:!me.seat,session,commands:pending.slice(0,16)}};
 netBusy=true;
 try{
  const result=await request(packet);
  if(generation!==tag||!w)return;
  if(result.error){
   if(['banned','left','badcode','full'].includes(result.error)){home();toast(L(result.error),4000);return}
   throw Error(result.error)
  }
  const mine=result.w.people[result.id];
  if(result.w.people){
   for(const [id,q] of Object.entries(result.w.people)){
    if(id===result.id||!Number.isFinite(q.x))continue;
    const a=motion.get(id);
    if(!a||Math.abs(a.x-q.x)>5||Math.abs(a.y-q.y)>6)motion.set(id,{x:q.x,y:q.y});
   }
  }
  if(mine.born===prev.born&&mine.seat?.at===prev.seat?.at&&Math.abs(mine.x-x)<2&&Math.abs(mine.y-y)<3&&mine.dead<=result.w.age){
   for(const prop of ['x','y','vx','vy','face','grounded','coyote'])mine[prop]=prev[prop];
   if(mine.flash===prev.flash)mine.knock=prev.knock
  }
  if(mine.dead>result.w.age&&screen)closePanel();
  pending=pending.filter(a=>a.nseq>mine.seq);
  newSnapshot(w,result.w);w=result.w;me=mine;
  const last=w.chat.at(-1);
  if(last&&last.id!==latest){latest=last.id;if(screen==='chat')chatLines();else if(last.name!==me.name){unread++;toast(last.name+' · '+last.msg.slice(0,42));}}
  if(delayedPanel&&!pending.length){if(screen===delayedPanel)updatePanel();delayedPanel=''}
  notes();hud(true);
 }catch{if(tag===generation&&performance.now()>lastError){toast(L('network'));lastError=performance.now()+5000}}
 finally{if(tag===generation)netBusy=false}
}
const pressedTouches=new Map();
let repeating=0,padScale=read('padSize',100);
function arcIcon(path,color="#fff7df"){
 return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+path+'" fill="'+color+'" stroke="#241a38" stroke-width="3.6" stroke-linejoin="round"/></svg>'
}
function controls(){
 if(!$('thumbs'))return;
 resetControls();
 $('thumbs').hidden=!touch;
 $('world').classList.toggle('touchplay',touch);
 $('thumbs').style.setProperty('--size',String(padScale/100));
 const key=(id,icon,label)=>'<button class="touch k-'+id+'" data-hold="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon+'</button>';
 const dir=(id,label)=>key(id,'<b></b>',label);
 $('thumbs').innerHTML='<div class="dpad" id="dpad" role="group" aria-label="'+T('Move','الحركة')+'">'+dir('up',T('Up','أعلى'))+dir('left',T('Left','يسار'))+'<i></i>'+dir('right',T('Right','يمين'))+dir('down',T('Down','أسفل'))+'</div>'+
 '<div class="combat">'+key('roll',arcIcon('M3 7h10l9 13-9 13H3l9-13z M19 7h10l9 13-9 13H19l9-13z')+'<small></small>',T('Dodge','مراوغة'))+key('block',ico('shield'),T('Guard','دفاع'))+key('special',ico('spear'),T('Heavy strike','ضربة قوية'))+key('use',ico('palm'),T('Interact','تفاعل'))+key('attack',ico('sword'),T('Attack','هجوم'))+key('jump',arcIcon('M20 3L4 20h9v8h14v-8h9z M12 33h16v4H12z'),T('Jump','قفز'))+key('cast',arcIcon('M20 2l5 12 13 1-10 9 4 13-12-7-12 7 4-13L2 15l13-1z','#ffdf5d')+'<small></small>',talents[me.skin][1*ar])+'</div>';
 $('dpad').classList.toggle('analog',analog);
 if(analog)$('dpad').insertAdjacentHTML('beforeend','<span id="stick"></span>');
 $('actions').innerHTML=(online?square('chat')+square('group'):'')+square('smile')+square('map')+square('bag')+square('gear');
 $('thumbs').querySelector('.k-cast').style.setProperty('--aura',talents[me.skin][5])
}
function padKeys(e){
 const r=$('dpad').getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 const result=[],rate=sensitivity/100,dead=(analog?.073:.098)/rate;
 if(analog){
  const f=Math.min(1,.34/Math.max(.001,Math.hypot(x,y)));
  $('stick').style.transform='translate3d('+Math.round(x*f*r.width)+'px,'+Math.round(y*f*r.height)+'px,0)';
 }
 if(Math.abs(x)>dead)result.push(x>0?'right':'left');
 if(Math.abs(y)>(analog?.185/rate:dead))result.push(y>0?'down':'up');
 input.axis=analog?clamp(Math.abs(x)*rate*3.5,.28,1):1;
 return result
}
function reconcileTouches(){
 if(![...pressedTouches.values()].some(q=>q.pad)){input.axis=1;if($('stick'))$('stick').style.transform=''}
 const next=new Set();
 for(const q of pressedTouches.values())for(const k of q.held)next.add(k);
 for(const b of document.querySelectorAll('#thumbs [data-hold]')){
  const k=b.dataset.hold,on=next.has(k);
  b.classList.toggle('down',on);
  if(k==='up'||k==='jump')continue;
  if(!!input[k]!==on)control(k,on);
  if(screen)break
 }
 const rise=next.has('jump')||next.has('up');if(!!input.jump!==rise)control('jump',rise)
}
function castHud(){
 const b=document.querySelector('#thumbs .k-cast');
 if(!b||!touch)return;
 const seconds=Math.max(0,Math.ceil((me.recast||0)-w.age));
 b.classList.toggle('cool',!!seconds);const timer=b.querySelector('small'),label=String(seconds||'');if(timer.textContent!==label)timer.textContent=label;
 const roll=document.querySelector('#thumbs .k-roll'),strike=document.querySelector('#thumbs .k-special');
 roll.classList.toggle('cool',me.coolRoll>w.age);
 const rd=me.coolRoll>w.age?String(Math.ceil(me.coolRoll-w.age)):'',rollTime=roll.querySelector('small');if(rollTime.textContent!==rd)rollTime.textContent=rd;strike.classList.toggle('cool',me.special>w.age)
}

function launch(){
 nextChestCheck=0;survey(w,me);pictures.clear();motion.clear();rumbleAt=-10;popAt=w.age-1;scoreIndex=-1;lastWin=-1;earlyWarning=0;lastBars='';nextMap=0;lastRadar={};
 generation++;screen='';root.innerHTML='<section id="world"><canvas tabindex="0" id="stage"></canvas><div id="status"></div><div id="radar" data-do="survey" title="'+T('World map · M','خريطة العالم · M')+'" role="button" tabindex="0" aria-label="'+T('World map','خريطة العالم')+'"><canvas width="156" height="72" id="mini"></canvas><span id="cord" dir="ltr"></span></div><div id="vital"></div><div id="warning" role="alert" hidden></div><div id="guardian" hidden></div><button class="btn" data-do="ride" id="ride" hidden></button><button type="button" id="feed" class="btn" data-do="feed" hidden></button><div id="info"  class="hudplate"></div><div id="alert"></div><div id="actions"></div><div id="hotbar" class="hudplate"></div><div id="hint"></div><div id="thumbs"></div><div id="nearby"></div></section><div id="modal" hidden></div><div id="toast" role="status"></div>';
 resetControls();readied=false;primaryHeld=false;dirty=stat='';pending=[];delayedPanel='';seq=me.seq||0;lastNote=me.nid||0;latest=w.chat.at(-1)?.id||0;lastHp=me.hp;slot=0;custom='';pointer=null;syncAt=0;saveAt=0;lastFrame=performance.now();controls();bindStage();resize();hud(true);render(lastFrame*.001);
 if(!online&&w.age<1&&me.y===0&&Math.abs(me.x)<3)toast(T('Tap a tree to gather wood','المس شجرة لجمع الخشب'),2200)
}
function slots(){return me.bar}
function select(n){
 const t=slots()[n];if(n===me.slot&&t&&food[t])return send({op:'eat',item:t});
 send({op:'assign',slot:n,item:t})
}
let lastRadar={},nextMap=0,lastWin=-1,earlyWarning=0,lastBars='',bannerEnd=0;
function miniMap(p){
 if(!$('mini'))return;
 const now=performance.now(),xx=F(p.x),yy=F(p.y);
 const cord='X '+coordX(p.x,p.y)+'   Y '+coordY(p.y);
 if($('cord').textContent!==cord)$('cord').textContent=cord;
 if(now<nextMap||screen==='survey')return;
 if(lastRadar.x===xx&&lastRadar.y===yy&&lastRadar.night===isNight(w)&&now<lastRadar.until)return;
 lastRadar={x:xx,y:yy,night:isNight(w),until:now+960};
 nextMap=now+(low?850:440);
 const a=$('mini').getContext('2d');a.fillStyle=isNight(w)?'#24233f':'#78c1dc';a.fillRect(0,0,156,72);
 for(let i=-26;i<26;i++){
  const x=xx+i,b=bio(w,x),h=height(w,x);
  a.fillStyle='#38223c';a.fillRect((i+26)*3,Math.max(0,(h-yy+12)*3),3,72);
  for(let j=-12;j<12;j++){
   const y=yy+j,t=tile(w,x,y);
   if(!t){if(insideCity(w,x,y)||terrain(w,zone(x)).rift&&Math.abs(x-zone(x)*64-(terrain(w,zone(x)).pit??-27))<2&&y>=0&&y<65){a.fillStyle=insideCity(w,x,y)?'#164857':'#9c3835';a.fillRect((i+26)*3,(j+12)*3,3,3)}continue}
   a.fillStyle=deepFeatures.includes(t)?(t==='trove'||t==='casket'?gold:teal):({cutstone:'#5e5c88',water:'#227ed2',lava:'#ff5a32',grass:palettes[b][0],tree:'#228452',dirt:'#9d5f45',relic:gold,chest:gold,spent:'#ac734b',ore:'#e9a67b',gem:'#cf86fc',ladder:'#e1ae69',gate:red,obelisk:teal,wood:'#ca8451',brick:'#cb7560',ice:'#c3f3ff',sand:'#ffe09a',heart:'#ff6388',torch:gold})[t]||'#776780';
   a.fillRect((i+26)*3,(j+12)*3,3,3)
  }
 }
 function mark(x,y,color,border=false){
  const dx=F(79+(x-p.x)*3),dy=F(36+(y-p.y)*3);
  if(!border&&(dx<0||dx>=156||dy<0||dy>=72))return;
  a.fillStyle=ink;a.fillRect(clamp(dx,3,153)-3,clamp(dy,3,69)-3,6,6);
  a.fillStyle=color;a.fillRect(clamp(dx,3,153)-2,clamp(dy,3,69)-2,4,4)
 }
 for(const q of w.mobs)if(sameMap(q,p)&&(q.npc||q.boss||q.city!=null||q.kind==='camel'))mark(q.x,q.y,q.boss||q.city!=null?red:gold);
 for(const q of active(w))if(q!==p&&q.show&&sameMap(q,p))mark(q.x,q.y,teal);
 if(p.marker)mark(p.marker.x,p.marker.y,gold,true);
 mark(p.x,p.y,'white')
}
function banner(title,detail,duration=4200){
 const a=$('warning');a.hidden=false;a.innerHTML='<strong>'+esc(title)+'</strong><span>'+esc(detail)+'</span>';bannerEnd=performance.now()+duration;
 note(335,210,.48,.055,'triangle');note(402,295,.65,.06,'triangle',.3)
}
function gauge(p){
 miniMap(p);
 const shortage=[p.hp<=maxhp(p)*.25?T('Low health','الصحة منخفضة'):'',p.food<=25?T('Hungry','جائع'):'',p.air<=25?T('Swim up!','اصعد للسطح!'):''].filter(Boolean).join(' · ');
 if(shortage!==lastBars){
  $('vital').textContent=shortage;lastBars=shortage;
  if(shortage){note(345,231,.32,.08);note(345,231,.32,.08,'sine',.4)}
 }
 if(p.y<96&&w.next-w.age<=300&&earlyWarning!==w.next){
  earlyWarning=w.next;
  banner(L(eventTypes[(F((w.next-540)/900)+w.s)%5]),T('Take shelter  •  ','احتمِ الآن  •  ')+fmt(Math.ceil(w.next-w.age)))
 }
 if(w.wonAt!=null&&w.age-w.wonAt<.9&&lastWin!==w.wonAt){
  banner(T('Vesper defeated','هُزم فيسبر'),T('The return portal is open. Your world lives on.','بوابة العودة مفتوحة. عالمك مستمر.'),5700);
  lastWin=w.wonAt
 }
 if(performance.now()>bannerEnd)$('warning').hidden=true;
 const boss=w.mobs.find(m=>m.boss&&!m.gone&&sameMap(m,p)),bar=$('guardian');bar.hidden=!boss;
 if(boss)bar.innerHTML='<span>'+(boss.x<p.x-10?'◀ ':boss.x>p.x+10?'▶ ':'')+L(boss.kind)+' · '+Math.ceil(100*boss.hp/boss.max)+'%</span><i style="width:'+Math.ceil(100*boss.hp/boss.max)+'%"></i>';
 const foodBox=$('feed');foodBox.hidden=!p.riding;
 if(p.riding){
  const v=Math.ceil(p.mount?.food??100);
  const label=T('Feed','أطعم')+' · '+v+'%';
  if(foodBox.textContent!==label){foodBox.textContent=label;foodBox.classList.toggle('danger',v<=15)}
 }
 const camel=w.mobs.find(m=>m.kind==='camel'&&distance(m,p)<3.8&&!m.gone);
 const ride=$('ride'),label=p.riding?T('Dismount','ترجل'):T('Ride','اركب');
 ride.hidden=!p.riding&&!camel;if(ride.textContent!==label)ride.textContent=label
}
const fmt=s=>F(s/60)+':'+String(F(s%60)).padStart(2,'0');
function hud(force=false){
 if(!w||!$('status'))return;
 if(online&&screen==='group'&&$('roomCount')&&$('roomCount').textContent!==active(w).length+'')people();
 const p=me,night=isNight(w),clock=w.time%1200,hour=F((clock*1.2+360)%1440);
 const here=structureAt(w,p);
 const label=(heard&&heard===here&&!placeTheme.paused?'♫ ':'')+L(here||place(w,p.x,p.y-.1))+(p.y>=96?'':' · '+fmt(hour))+(online?' · '+code:'');
 if($('info').textContent!==label)$('info').textContent=label;
 let newstat=[Math.ceil(p.hp/maxhp(p)*10),Math.ceil(p.food/10),F(p.air),F((p.mount?.food??-10)/10)].join(':');
 if(newstat!==stat){
  stat=newstat;
  const row=(t,n)=>'<div>'+Array.from({length:10},(_,i)=>i<n?ico(t):ico(t).replace('ico','ico dim')).join('')+'</div>';
  $('status').innerHTML=row('lifeheart',Math.ceil(p.hp/maxhp(p)*10))+row('meat',Math.ceil(p.food/10))+(p.riding?'<div class="camelGauge">'+ico('camel')+'<meter min="0" max="100" low="15" high="65" optimum="90" value="'+(p.mount?.food??100)+'"></meter></div>':'')+(p.air<100?'<div class="hudplate">O₂ '+Math.ceil(p.air)+'%</div>':'');
 }
 castHud();gauge(p);slot=p.slot;const s=slots(),list=slot+' '+s.map(t=>t+me.bag[t]+'_'+me.lifeLeft[t]+(me.bucket?.[t]||'')).join('|')+ar;
 if(list!==dirty){
  dirty=list;$('hotbar').innerHTML=s.map((t,i)=>'<button aria-label="'+(L(t)||T('Empty','فارغ'))+' '+(i+1)+'" title="'+itemDetails(p,t)+'" class="cell '+(slot===i?'active':'')+'" data-do="slot:'+i+'"><small>'+(i+1)+'</small>'+ico(t)+(isGear(t)?healthBar(p,t):me.bag[t]>1?'<i>'+me.bag[t]+'</i>':'')+'</button>').join('')
 }
 let hint=itemDetails(p,p.held)||T('Empty hands','يدان فارغتان');
 if(p.y>=324)hint=T('Use the door to go outside','استخدم الباب للخروج');
 else if(p.y<96&&nearby(w,p,'cottage',1))hint=T('Enter home · ','ادخل المنزل · ')+(touch?T('Hand','اليد'):'E');
 else if(!p.mining&&w.age<48&&!p.bag.log&&!p.bag.wood&&!p.held)hint=touch?T('Tap a tree · Craft in your bag','المس شجرة · اصنع من الحقيبة'):T('Tap a tree  •  C to craft','المس شجرة  •  C للصناعة');
 else if(p.mining)hint=T('Mining','التعدين')+' '+F(100*clamp((w.age-p.mining.start)/p.mining.duration,0,1))+'%';
 else if(food[p.held])hint+=T(' · tap again to eat',' · المس مرة ثانية للأكل');
 else if(!touch&&w.age<100)hint+=T(' · B Bag   C Craft   E Use',' · B الحقيبة   C الصناعة   E تفاعل');
 const vault=deepMap(p.x,p.y,w);
 if(vault&&!p.mining){
  const i=clamp(F((p.y-vault.top+.5)/vault.height),1,5);
  hint=T('Floor ','الطابق ')+i+'/5 · '+(i<5?T('Down at X ','انزل عند س ')+(vault.paths[i-1].x):vault.royal?T('Altar X ','المذبح س ')+vault.base:T('Relic X ','الأثر س ')+vault.stash.at(-1).x)
  const door=nearestStation(p,vault);
  if(door&&door.t!=='homedoor'&&door.t!=='balcony'&&!(door.t==='sigil'&&w.mobs.some(m=>m.boss&&!m.gone&&sameMap(m,p))))hint=L(door.t)+' · '+(touch?T('Tap hand','المس اليد'):'E');
  if(i===5&&(!door||door.t==='sigil'&&vault.end&&w.meridian.open||door.t==='homedoor')){
   const passage=vault.gates.find(a=>a.y===vault.bottom-1&&(a.t==='vaultdoor'||a.t==='returngate'));
   if(passage&&(vault.end?w.meridian.open:w.quest.relics[halls[vault.i][9]]))hint=L(passage.t)+' · X '+passage.x;
   else if(!vault.royal&&tile(w,vault.stash[2].x,vault.stash[2].y)==='spent')hint=L('homedoor')+' · X '+vault.base
  }
 }else if(!p.mining&&zone(p.x)&&nearGate(p))hint=L(halls[hallIndex(zone(p.x),w)][0])+' · '+(touch?T('Tap hand','المس اليد'):'E');
 if(!touch&&!p.mining&&p.y<96&&w.age>=48)hint+='  ✦ G '+(p.recast>w.age?Math.ceil(p.recast-w.age)+'s':talents[p.skin][+ar]);
 if(p.seat)hint=T('Seated · move to stand','جالس · تحرك للنهوض');
 else if(!p.mining&&hollowsBook.includes(here)){
  const n=w.chords?.[zone(p.x)]||0;
  hint=n===3?T('Crowned chest unlocked','فُتح الصندوق المتوّج'):T('Ring the pillars in order · ','المس الأعمدة بالترتيب · ')+(n+1)+' / 3'
 }else if(!p.mining&&w.hollows&&Math.abs(p.y)<.3&&tile(w,p.x,0)==='ladder')hint=T('Hold Down to enter','اضغط مطولاً للأسفل للدخول');
 if($('hint').textContent!==hint)$('hint').textContent=hint;
 let alert='';
 const boss=w.mobs.find(m=>m.boss);
 if(w.next-w.age<=300)alert=L(eventTypes[(F((w.next-540)/900)+w.s)%5])+' · '+T('Shelter in ','احتمِ خلال ')+fmt(w.next-w.age);
 if(w.effect)alert=L(w.effect)+' · '+fmt(w.end-w.age);
 if(boss)$('alert').classList.add('shift');else $('alert').classList.remove('shift');
 if(w.dream!=null)alert=T('Sleeping…','نوم…');else if(me.sleep)alert=T('Waiting for everyone to sleep. E to wake.','بانتظار نوم الجميع. E للاستيقاظ.');
 if(me.y>=96&&me.y<324)alert='';
 if(me.dead>w.age)alert=L('faint');
 if($('alert').textContent!==alert)$('alert').textContent=alert
}
function nearGate(p){
 if(hallIndex(zone(p.x),w)<0)return;
 const x=hallDoor(zone(p.x),w),y=height(w,x)-1;
 return zone(p.x)&&Math.hypot(p.x-x-.5,p.y-y-1)<4.6&&tile(w,x,y)==='waydoor'?{x,y}:null
}
function nearestStation(p,r){
 let best=4.25,found;
 for(const obj of [...r.stash,...r.gates]){
  const d=Math.hypot(p.x-obj.x-.5,p.y-obj.y-1);
  if(d<best&&(tile(w,obj.x,obj.y)===obj.t||chestTypes.includes(tile(w,obj.x,obj.y)))){found=obj;best=d}
 }
 return found
}
function interact(x,y,direct=false){
 if(me.seat&&!direct)return send({op:'use',x:me.seat.x,y:me.seat.y});
 if(!direct&&!me.sleep&&!me.riding){
  const seat=nearby(w,me,'chair',1);
  if(seat&&Math.abs(seat.x+.5-me.x)<1.35)return interact(seat.x,seat.y,true)
 }
 if(!direct){
  const home=nearby(w,me,me.y>=324?'homeExit':'cottage',1);
  if(home)return interact(home.x,home.y,true);
  const r=deepMap(me.x,me.y,w),near=r?nearestStation(me,r):nearGate(me);
  if(near)return interact(near.x,near.y,true);
  if(w.boss>=3&&Math.hypot(me.x+4.5,me.y)<3.75)return interact(-5,-1,true)
 }
 if(me.riding&&!direct)return send({op:'ride'});
 if(me.sleep)return send({op:'sleep'});
 let t=tile(w,x,y);
 const inRange=()=>Math.hypot(x+.5-me.x,y+.5-me.y+.65)<5.5;
 const npc=w.mobs.filter(m=>m.npc&&distance(m,me)<4&&(!direct||Math.abs(x+.5-m.x)<1&&Math.abs(y+.5-m.y)<2)).sort((a,b)=>distance(me,a)-distance(me,b))[0];
 if(npc&&(direct?!t:distance(npc,me)<1.5&&!deepFeatures.includes(t)))return merchant(npc.kind);
 if(!direct){
  const mount=w.mobs.find(m=>m.kind==='camel'&&distance(me,m)<3.6);
  if(mount)return send({op:'ride'});
  const things=[...tones,...deepFeatures,'gate','cottage','homeExit','relic','chest','spent','bed','door','open','seed','obelisk','altar','bench','anvil','furnace','water','heart','chair'];
  let best=4.8;
  for(const id of things){
   const at=nearby(w,me,id,4);if(!at)continue;
   const d=Math.hypot(at.x+.5-me.x,at.y+1-me.y);
   if(d<best){best=d;t=id;x=at.x;y=at.y}
  }
 }
 if(!direct&&npc&&!tones.includes(t)&&t!=='chair'&&!deepFeatures.includes(t)&&!['obelisk','relic','bench','altar','bed','chest','spent','door'].includes(t))return merchant(npc.kind);
 if(!inRange())return toast(L('reach'));
 if(chestTypes.includes(t))return lookInside(x,y);
 if(t==='sigil')return w.mobs.some(m=>m.boss&&!m.gone&&sameMap(m,me))?toast(L('awake')):ritualPanel();
 if(t==='obelisk'||t==='gate'){focus={x,y};return gatePanel()}
 if(t==='altar')return inventory('map');
 if(deepFeatures.includes(t))return send({op:'use',x,y});
 if(['bench','anvil','furnace'].includes(t))return inventory('craft');
 if(t==='bed')return send({op:'sleep',x,y});

 send({op:'use',x,y})
}
function primary(x,y,right=false){
 const hand=kindOf(me.held),block=tile(w,x,y);me.face=x+.5<me.x?-1:1;
 if(me.sleep)return send({op:'sleep'});
 if(tones.includes(block)||['cottage','homeExit'].includes(block)||deepFeatures.includes(block)||chestTypes.includes(block))return interact(x,y,true);
 if(!block||block==='water'){
  for(const dx of [0,-1,1])for(let j=0;j<=3;j++){
   const id=tile(w,x+dx,y+j);
   if((j<2||id!=='trove'&&id!=='casket')&&deepFeatures.includes(id))return interact(x+dx,y+j,true)
  }
 }
 const nearMob=w.mobs.find(m=>!m.gone&&Math.abs(m.x-x-.5)<(m.kind==='camel'?1.35:.9)&&Math.abs(m.y-.65-y)<1.65&&distance(m,me)<3.85);
 if(nearMob?.npc&&!block)return merchant(nearMob.kind);
 if(nearMob?.animal&&(right||!block&&!weapons[hand]&&!miners.includes(hand)&&!buildable.includes(hand)))return send({op:'pet',id:nearMob.id});
 if(hand==='bucket'&&!right)return send({op:'bucket',x,y});
 const tool=miners.includes(hand);
 if(right||['relic','obelisk','gate','heart'].includes(block)||!tool&&['chest','bed','open','door','doorTop','openTop','seed','chair','altar','bench','anvil','furnace','water'].includes(block)&&!(block==='water'&&buildable.includes(hand)))return interact(x,y,true);
 if(nearMob?.evil&&(!block||weapons[hand]))return send({op:'attack'});
 if(buildable.includes(hand))return send({op:'build',item:hand,x,y});
 if(!block){
  for(let k=1;k<=5;k++)if(tile(w,x,y+k)==='tree'){y+=k;break}
 }
 if(tool||tile(w,x,y)&&!weapons[hand])return send({op:'mine',x,y});
 if(food[hand])return send({op:'eat',item:hand});
 send({op:'attack'})
}
function actHere(right=false){if(!pointer||screen||!w)return;primary(F((pointer.x+camX)/S),F((pointer.y+F(camY))/S),right)}
function bindStage(){
 const cv=$('stage');
 const locate=e=>{const r=cv.getBoundingClientRect();pointer={x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
 cv.onpointermove=locate;cv.onpointerdown=e=>{if(screen)return;locate(e);cv.setPointerCapture(e.pointerId);actHere(e.button===2);primaryHeld=(!me.held||miners.includes(kindOf(me.held)))&&e.button===0&&!screen;holdAt=performance.now()+350};
 cv.onpointerup=cv.onpointercancel=()=>{primaryHeld=false};cv.oncontextmenu=e=>e.preventDefault();
 cv.onwheel=e=>{if(!screen)select((slot+7+Math.sign(e.deltaY))%7)}
}
function control(k,v){
 if(!w||screen)return;
 if(k==='jump'&&v&&!input.jump)sfx('jump');
 input[k]=v;
 if(!v)return;
 if(k==='use')interact(F(me.x+me.face),F(me.y-1));
 if(k==='attack'){send({op:'attack'});repeating=performance.now()+390}
 if(k==='cast')send({op:'cast'});
 if(k==='special'||k==='roll')send({op:k})
}
const keys={KeyG:'cast',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowDown:'down',KeyS:'down',KeyW:'jump',Space:'jump',ArrowUp:'jump',KeyF:'attack',KeyE:'use',KeyQ:'block',KeyR:'special',ShiftLeft:'roll',ShiftRight:'roll'};
document.addEventListener('keydown',e=>{
 if(e.code==='Escape'){e.preventDefault();if(screen)closePanel();else if(w)settings();return}
 if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'){if(e.key==='Enter'&&!e.isComposing){if(screen==='setup')start(form.slotId);if(screen==='chat')action('send')}return}
 if(e.repeat||!w)return;
 if(e.code==='KeyM'){if(screen==='survey')closePanel();else explorerMap();return}
 if(e.code==='Enter'&&e.target.id==='radar')return explorerMap();
 if(screen){if(['KeyB','KeyC','KeyV','KeyJ'].includes(e.code))closePanel();return}
 if(keys[e.code]){e.preventDefault();control(keys[e.code],true)}
 else if(/^Digit[1-7]$/.test(e.code))select(+e.code.slice(-1)-1);
 else if(e.code==='KeyB')inventory();else if(e.code==='KeyC')inventory('craft');else if(e.code==='KeyJ')inventory('map');else if(e.code==='KeyV')emotes();else if(e.code==='Enter'&&online)chat();
});
document.addEventListener('keyup',e=>{if(keys[e.code])control(keys[e.code],false)});
window.addEventListener('blur',()=>{resetControls();primaryHeld=false});
document.addEventListener('pointerdown',e=>{
 unlock();const pad=e.target.closest('#dpad'),b=e.target.closest('[data-hold]'),el=pad||b;
 if(!el||screen||!w)return;
 e.preventDefault();el.setPointerCapture(e.pointerId);
 pressedTouches.set(e.pointerId,{pad:!!pad,held:pad?padKeys(e):[b.dataset.hold]});
 reconcileTouches()
});
document.addEventListener('pointermove',e=>{
 const q=pressedTouches.get(e.pointerId);
 if(!q?.pad||screen||!w)return;
 q.held=padKeys(e);reconcileTouches()
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(ev,e=>{
 if(pressedTouches.delete(e.pointerId)&&!screen&&w)reconcileTouches()
});

root.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b){if(e.target===$('modal'))closePanel();return}
 e.preventDefault();b.blur();unlock();sfx('click');action(b.dataset.do)
});
function action(cmd){
 const [a,v]=cmd.split(':');
 if(a==='close'){if(screen==='setup'){generation++;netBusy=false}return closePanel()}
 if(a==='language'){
  ar=!ar;save('ar',ar);setGameLanguage();let open=screen;
  if(!w)home();else{controls();hud(true)}
  if(open==='gear')settings();return
 }
 if(a==='expand'){
  const q=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
  if(!q)toast(T('Fullscreen is unavailable here','ملء الشاشة غير متاح'));else q.catch(()=>toast(T('Fullscreen is unavailable here','ملء الشاشة غير متاح')));return
 }
 if(['analog','sensitivity','mixLevel'].includes(a)){
  const old=document.querySelector('.inside')?.scrollTop||0;
  if(a==='analog'){analog=!!+v;touch=true;save('touch',true);save('analog',analog);controls()}
  if(a==='sensitivity'){sensitivity=+v;save(a,sensitivity)}
  if(a==='mixLevel'){mixLevel=+v/100;save(a,+v);adjustGain()}
  settings();document.querySelector('.inside').scrollTop=old;return
 }
 if(a==='locationTunes'){structureMusic=!structureMusic;save('structureTunes',structureMusic);if(!structureMusic)stopLocation();return settings()}
 if(a==='audio'){sound=!sound;save('audio',sound);if(sound)unlock();else{stopLocation();audioCtx?.suspend();finalTheme.pause();themeRequested=false}return screen?settings():home()}
 if(a==='touch'){touch=!touch;save('touch',touch);controls();return settings()}
 if(a==='low'){low=!low;save('low',low);return settings()}
 if(a==='padSize'){padScale=+v;save('padSize',padScale);controls();return settings()}
 if(a==='zoom'){zoom=Number(v);save('zoom',zoom);resize();return settings()}
 if(a==='gear')return settings();
 if(a==='guide')return guide();if(a==='book')return fieldGuide();
 if(a==='worldList'||a==='solo'&&read('saves',[]).length)return listWorlds();
 if(a==='newSlot'||a==='chooseSlot')return setup('solo',v||'');
 if(a==='editSlot')return editSlot(v);
 if(a==='askDelete'||a==='keepSlot')return slotEditor(a==='askDelete');
 if(a==='returnSlots')return backToWorlds();
 if(['saveSlot','removeSlot','copySlot'].includes(a))return changeSlot(a);
 if(a==='hostMenu'){username=$('name').value.trim();return hostMenu()}
 if(a==='selectRoom')return hostOperation('roomInfo',{code:v});
 if(['solo','host','join'].includes(a))return setup(a);
 if(a==='skin'){skin=+v;$('previewTrait').innerHTML=powerPreview();document.querySelectorAll('.characters .cell').forEach((b,i)=>{b.classList.toggle('chosen',i===skin);b.setAttribute('aria-pressed',String(i===skin))});return}
 if(a==='recent'){$('code').value=v;return start()}
 if(a==='start'||a==='load')return start(v||'');
 if(!w)return;
 if(a==='showArea')return explorerMap(+v);
 if(a==='survey')return explorerMap();
 if(a==='panMap')return panSurvey(v);
 if(a==='focusSpot')return panSurvey('spot',+v);
 if(a==='feed')return send({op:'feed'});
 if(a==='exit')return quit();
 if(a==='atlas')return atlasPanel();
 if(a==='enterEnd'){send({op:'use',...focus});return closePanel()}
 if(a==='talent')return send({op:'talent'},true);
 if(a==='pinRoute'||a==='travel'){send({op:a,index:+v,z:+v});return closePanel()}
 if(a==='slot')return select(+v);
 if(['bag','craft','map'].includes(a))return inventory(a);
 if(a==='item'){bagItem=v;return inventory('bag',true)}
 if(a==='equip'){send({op:'equip',item:v});return closePanel()}
 if(a==='pin'){send({op:'assign',slot:+v,item:bagItem},true);return}
 if(a==='unpin'){send({op:'assign',slot:me.slot,item:''},true);return}
 if(a==='ride')return send({op:'ride'});
 if(a==='mapread'){send({op:'readMap',item:v});return closePanel()}
 if(['drop','eat','skill','claim'].includes(a))return send({op:a,item:v},true);
 if(a==='craftit')return send({op:'craft',item:v},true);
 if(['get','put','getStack','putStack'].includes(a))return send({op:'store',item:v,...focus,get:a.startsWith('get'),stack:a.endsWith('Stack')},true);
 if(a==='takeAll')return send({op:a,...focus},true);
 if(a==='packChest'){send({op:a,...focus});return closePanel()}
 if(a==='buy')return send({op:'trade',vendor,item:v},true);
 if(a==='offer'){
  const r=deepMap(me.x,me.y,w),last=r?.royal&&keyItems(r.i).at(-1)===v;
  send({op:'ritual',item:v},!last);if(last)closePanel();return
 }
 if(a==='smile')return emotes();
 if(a==='emote'){send({op:a,n:+v});return closePanel()}
 if(a==='chat')return chat();
 if(a==='group')return people();
 if(a==='send'){if($('compose').value.trim())send({op:'chat',msg:$('compose').value});$('compose').value='';$('compose').focus();return}
 if(a==='invite'&&online){
  const url=new URL(location.pathname,location.origin);url.searchParams.set('room',code);
  const input=$('inviteLink');
  const selectLink=()=>{if(input?.isConnected){input.value=url.href;input.hidden=false;input.focus();input.select()}};
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url.href).then(()=>toast(T('Invite link copied','تم نسخ رابط الدعوة'))).catch(selectLink);
  else selectLink();
  return
 }
 if(a==='copy'){navigator.clipboard?.writeText(code).then(()=>toast(T('Code copied','نُسخ الكود'))).catch(()=>toast(code));if(!navigator.clipboard)toast(code);return}
 if(a==='kick'||a==='ban'){if(confirm(T('Remove this player from the room?','إخراج اللاعب من الغرفة؟')))send({op:a,pid:v},true);return}
 if(a==='visibility')return send({op:a},true);
 if(a==='rules'){send({op:a,...getRules()});return closePanel()}
}
function loop(ms){
 requestAnimationFrame(loop);if(document.hidden||ms-lastFrame<(w?7:32))return;
 const dt=Math.min(.12,Math.max(0,(ms-lastFrame)/1000)),t=ms*.001;lastFrame=ms;
 ambience(t);wildSound(t);
 if(!w){dust(t);return}
 if(online&&ms>=syncAt){syncAt=ms+215;sync()}
 if(online||screen!=='gear'){
  if(!screen&&input.attack&&ms>=repeating&&pending.length<3&&!(me.cool>w.age)){send({op:'attack'});repeating=ms+205}
  if(!screen&&primaryHeld&&!me.mining&&!pending.length&&ms>holdAt){actHere();holdAt=ms+190}
  me.block=!!(input.block&&firstItem(me,'shield'));
  let left=dt;while(left>0){const d=Math.min(1/50,left);move(w,me,input,d);if(!online)step(w,d);left-=d}
  notes();
  if(ms>lastHUD){hud();lastHUD=ms+110}
 }
 if(!online&&ms>saveAt){
  const tag=generation;
  const commit=()=>{if(tag===generation&&w&&!online)gameSave()};
  if(window.requestIdleCallback)window.requestIdleCallback(commit,{timeout:1100});else commit();
  saveAt=ms+6500
 }
 if(online||screen!=='gear')render(t)
}
window.addEventListener('resize',()=>{resize();if(w)render(performance.now()/1000)});
document.addEventListener('visibilitychange',()=>{resetControls();if(document.hidden){gameSave();audioCtx?.suspend()}else{if(sound&&audioCtx)audioCtx.resume().catch(()=>{});syncAt=0;lastFrame=performance.now()}});
window.addEventListener('pagehide',gameSave);
if(apkMode){
 window.plouphyBack=()=>{if(screen)closePanel();else if(w)settings();else location.href='plouphy://close'};
 window.plouphyPause=()=>{if(w){resetControls();primaryHeld=false;gameSave();if(!screen)settings()}}
}
home();
const playQuery=new URLSearchParams(location.search);
if(playQuery.get('room')||playQuery.get('play')==='join')setup('join');
else if(playQuery.get('play')==='host')setup('host');
else if(/^[0-6]$/.test(playQuery.get('hero')||'')){skin=Number(playQuery.get('hero'));setup('solo')}
requestAnimationFrame(loop);

})();