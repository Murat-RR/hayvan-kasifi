// ================= BÜYÜYEN DELİK =================
// A hole follows the finger, swallows anything smaller than itself and grows.
// Every map ends the same way: the rocket (finishes the level) and, bigger than it, the T-Rex (super star).
// r = radius in world units, n = how many on the map, c = tags used by missions, card = album card it unlocks.
const ROCKET={e:"🚀",r:180,n:1,tr:"Roket",en:"Rocket",c:["tasit"],rocket:true};
const TREX=(tr,say)=>({e:"🦖",r:207,n:1,tr,say,en:"T-Rex",c:["dino"],card:["d","trex"],trex:true});
const MARBLE=(id,col,tr,en,tag)=>({id,draw:"marble",col,r:12,n:9,tr,en,c:["misket",tag]});
const HOLE_MAPS=[
 {id:"park",icon:"🐾",name:"Hayvan parkı",ground:{type:"check",a:"#8cc96b",b:"#97d175",edge:"#6a4a2b",out:"#5d9b4a"},
  items:[
   {e:"🍓",r:13,n:10,tr:"Çilek",en:"Strawberry",c:["meyve","kirmizi"]},{e:"🍎",r:15,n:10,tr:"Elma",en:"Apple",c:["meyve","kirmizi"]},
   {e:"🍌",r:15,n:8,tr:"Muz",en:"Banana",c:["meyve"]},{e:"🍊",r:15,n:8,tr:"Portakal",en:"Orange",c:["meyve"]},
   {e:"⚽",r:14,n:10,tr:"Top",en:"Ball",c:["oyuncak"]},{e:"🧱",r:14,n:10,tr:"Lego",en:"Brick",c:["oyuncak","kirmizi"]},
   {e:"🥚",r:14,n:10,tr:"Dinozor yumurtası",en:"Egg",c:["yumurta"]},{e:"🦴",r:16,n:10,tr:"Fosil",en:"Fossil",c:["fosil"]},
   {e:"🐁",r:13,n:6,tr:"Fare",en:"Mouse",c:["hayvan"]},{e:"🐇",r:16,n:6,tr:"Tavşan",en:"Rabbit",c:["hayvan"]},
   {e:"🐿️",r:15,n:6,tr:"Sincap",en:"Squirrel",c:["hayvan"]},{e:"🦔",r:15,n:5,tr:"Kirpi",en:"Hedgehog",c:["hayvan"]},
   {e:"🍉",r:26,n:6,tr:"Karpuz",en:"Watermelon",c:["meyve"]},{e:"🚲",r:30,n:7,tr:"Bisiklet",en:"Bike",c:["tasit"]},
   {e:"🐢",r:24,n:5,tr:"Kaplumbağa",en:"Turtle",c:["hayvan"]},{e:"🐧",r:28,n:4,tr:"Penguen",en:"Penguin",c:["hayvan"],card:["a","penguen"]},
   {e:"🦩",r:30,n:4,tr:"Flamingo",en:"Flamingo",c:["hayvan"],card:["a","flamingo"]},{e:"🦥",r:28,n:3,tr:"Tembel hayvan",en:"Sloth",c:["hayvan"],card:["a","tembel"]},
   {e:"🚗",r:46,n:4,tr:"Araba",en:"Car",c:["tasit","kirmizi"]},{e:"🚓",r:46,n:5,tr:"Polis arabası",en:"Police car",c:["tasit","polis"]},
   {e:"🌳",r:50,n:7,tr:"Ağaç",en:"Tree",c:[]},{e:"🐆",r:44,n:4,tr:"Leopar",en:"Leopard",c:["hayvan","kedi"],card:["a","leopar"]},
   {e:"🐊",r:50,n:3,tr:"Timsah",en:"Crocodile",c:["hayvan"],card:["a","timsah"]},{e:"🦘",r:46,n:3,tr:"Kanguru",en:"Kangaroo",c:["hayvan"],card:["a","kanguru"]},
   {e:"🦍",r:48,n:3,tr:"Goril",en:"Gorilla",c:["hayvan"],card:["a","goril"]},{e:"🦧",r:44,n:3,tr:"Orangutan",en:"Orangutan",c:["hayvan"],card:["a","orangutan"]},
   {e:"🚌",r:76,n:2,tr:"Otobüs",en:"Bus",c:["tasit"]},{e:"🐅",r:64,n:3,tr:"Kaplan",en:"Tiger",c:["hayvan","kedi"],card:["a","kaplan"]},
   {e:"🦓",r:66,n:3,tr:"Zebra",en:"Zebra",c:["hayvan"],card:["a","zebra"]},{e:"🐪",r:72,n:2,tr:"Deve",en:"Camel",c:["hayvan"],card:["a","deve"]},
   {e:"🦛",r:78,n:2,tr:"Su aygırı",en:"Hippo",c:["hayvan"],card:["a","suaygiri"]},{e:"🦏",r:76,n:2,tr:"Gergedan",en:"Rhino",c:["hayvan"],card:["a","gergedan"]},
   {e:"🏠",r:95,n:3,tr:"Ev",en:"House",c:[]},{e:"🦒",r:100,n:2,tr:"Zürafa",en:"Giraffe",c:["hayvan"],card:["a","zurafa"]},
   {e:"🐘",r:105,n:3,tr:"Fil",en:"Elephant",c:["hayvan"],card:["a","fil"]},{e:"🦣",r:110,n:2,tr:"Mamut",en:"Mammoth",c:["hayvan"]},
   {e:"🏰",r:135,n:2,tr:"Kale",en:"Castle",c:[]},ROCKET,TREX("T-Rex","Ti Reks")],
  tiers:[{e:"🍓",r:16},{e:"🐧",r:30,say:"Artık penguenleri ve bisikletleri yutabilirsin!"},{e:"🐆",r:50,say:"Artık leoparları ve arabaları yutabilirsin!"},
    {e:"🐅",r:78,say:"Artık kaplanları ve otobüsleri yutabilirsin!"},{e:"🐘",r:110,say:"Artık filleri ve zürafaları yutabilirsin!"}],
  missions:[{tag:"kedi",n:2,icon:"🐅",say:"Görev: iki büyük kedi yut! Leopar ya da kaplan!"},{tag:"polis",n:3,icon:"🚓",say:"Görev: üç polis arabası yut!"},
    {tag:"yumurta",n:4,icon:"🥚",say:"Görev: dört dinozor yumurtası bul!"},{tag:"fosil",n:4,icon:"🦴",say:"Görev: dört fosil bul!"},{tag:"hayvan",n:6,icon:"🐾",say:"Görev: altı hayvan yut!"}]},

 {id:"seker",icon:"🍭",name:"Şeker diyarı",ground:{type:"check",a:"#f9cfe0",b:"#fcdde9",edge:"#d0679a",out:"#e8a3c3"},
  items:[
   {e:"🍬",r:13,n:14,tr:"Şeker",en:"Candy",c:["seker"]},{e:"🍭",r:15,n:12,tr:"Lolipop",en:"Lollipop",c:["seker","lolipop"]},
   {e:"🍫",r:15,n:12,tr:"Çikolata",en:"Chocolate",c:["seker"]},{e:"🍪",r:14,n:12,tr:"Kurabiye",en:"Cookie",c:["seker"]},
   {e:"🧁",r:16,n:10,tr:"Kek",en:"Cupcake",c:["seker"]},{e:"🍩",r:16,n:10,tr:"Donut",en:"Donut",c:["seker","donut"]},
   {e:"🍓",r:13,n:10,tr:"Çilek",en:"Strawberry",c:["meyve","kirmizi"]},{e:"🍒",r:13,n:10,tr:"Kiraz",en:"Cherry",c:["meyve","kirmizi"]},
   {e:"🍦",r:16,n:10,tr:"Dondurma",en:"Ice cream",c:["seker"]},
   {e:"🍰",r:26,n:8,tr:"Pasta",en:"Cake",c:["seker"]},{e:"🍨",r:26,n:7,tr:"Dondurma kasesi",en:"Ice cream",c:["seker"]},
   {e:"🥧",r:28,n:6,tr:"Turta",en:"Pie",c:[]},{e:"🍯",r:26,n:6,tr:"Bal",en:"Honey",c:[]},{e:"🍮",r:25,n:6,tr:"Puding",en:"Pudding",c:["seker"]},
   {e:"🍿",r:26,n:6,tr:"Patlamış mısır",en:"Popcorn",c:[]},
   {e:"🎂",r:48,n:5,tr:"Doğum günü pastası",en:"Birthday cake",c:["seker"]},{e:"🎁",r:46,n:6,tr:"Hediye",en:"Gift",c:["hediye","kirmizi"]},
   {e:"🎈",r:42,n:6,tr:"Balon",en:"Balloon",c:["kirmizi"]},{e:"🍉",r:40,n:5,tr:"Karpuz",en:"Watermelon",c:["meyve"]},{e:"🧸",r:44,n:5,tr:"Oyuncak ayı",en:"Teddy bear",c:[]},
   {e:"🛝",r:70,n:3,tr:"Kaydırak",en:"Slide",c:[]},{e:"🎠",r:74,n:3,tr:"Atlıkarınca",en:"Carousel",c:[]},{e:"🎪",r:78,n:3,tr:"Sirk çadırı",en:"Circus tent",c:[]},
   {e:"🏠",r:95,n:3,tr:"Şeker ev",en:"Candy house",c:[]},{e:"🎡",r:105,n:2,tr:"Dönme dolap",en:"Ferris wheel",c:[]},{e:"🎢",r:110,n:2,tr:"Hız treni",en:"Roller coaster",c:[]},
   {e:"🏰",r:135,n:2,tr:"Şeker kalesi",en:"Candy castle",c:[]},ROCKET,TREX("Çikolata T-Rex","Çikolata Ti Reks")],
  tiers:[{e:"🍬",r:16},{e:"🍰",r:30,say:"Artık pastaları yutabilirsin!"},{e:"🎂",r:50,say:"Artık doğum günü pastalarını yutabilirsin!"},
    {e:"🎠",r:78,say:"Artık atlıkarıncaları yutabilirsin!"},{e:"🎡",r:110,say:"Artık dönme dolabı yutabilirsin!"}],
  missions:[{tag:"lolipop",n:5,icon:"🍭",say:"Görev: beş lolipop yut!"},{tag:"donut",n:4,icon:"🍩",say:"Görev: dört donut yut!"},
    {tag:"hediye",n:3,icon:"🎁",say:"Görev: üç hediye yut!"},{tag:"kirmizi",n:6,icon:"🔴",say:"Görev: altı kırmızı şey yut!"}]},

 {id:"oda",icon:"🔵",name:"Misket odası",ground:{type:"planks",a:"#d9a873",b:"#e2b583",edge:"#8a5a2b",out:"#a8743f"},
  items:[
   MARBLE("misket-k","#e53935","Kırmızı misket","Red marble","kirmizi"),MARBLE("misket-m","#1e63d6","Mavi misket","Blue marble","mavi"),
   MARBLE("misket-y","#2fa84f","Yeşil misket","Green marble","yesil"),MARBLE("misket-s","#f2c200","Sarı misket","Yellow marble","sari"),
   {e:"🧱",r:14,n:12,tr:"Lego",en:"Brick",c:["lego","kirmizi"]},{e:"🎲",r:14,n:10,tr:"Zar",en:"Dice",c:[]},
   {e:"🪀",r:14,n:8,tr:"Yoyo",en:"Yo-yo",c:[]},{e:"🧩",r:14,n:10,tr:"Yapboz",en:"Puzzle",c:[]},{e:"🖍️",r:14,n:10,tr:"Boya kalemi",en:"Crayon",c:[]},
   {e:"⚽",r:24,n:6,tr:"Top",en:"Ball",c:["top"]},{e:"🏀",r:26,n:6,tr:"Basketbol topu",en:"Basketball",c:["top"]},
   {e:"🪁",r:28,n:5,tr:"Uçurtma",en:"Kite",c:[]},{e:"🥁",r:26,n:6,tr:"Davul",en:"Drum",c:[]},{e:"🧸",r:26,n:6,tr:"Oyuncak ayı",en:"Teddy bear",c:[]},
   {e:"🤖",r:44,n:5,tr:"Robot",en:"Robot",c:[]},{e:"🚂",r:46,n:4,tr:"Oyuncak tren",en:"Toy train",c:[]},{e:"🎸",r:46,n:4,tr:"Gitar",en:"Guitar",c:[]},
   {e:"📚",r:40,n:5,tr:"Kitaplar",en:"Books",c:[]},{e:"🛹",r:42,n:4,tr:"Kaykay",en:"Skateboard",c:[]},
   {e:"🪑",r:62,n:4,tr:"Sandalye",en:"Chair",c:[]},{e:"📺",r:66,n:3,tr:"Televizyon",en:"TV",c:[]},{e:"🚲",r:64,n:3,tr:"Bisiklet",en:"Bike",c:[]},
   {e:"🛏️",r:78,n:3,tr:"Yatak",en:"Bed",c:[]},{e:"🛋️",r:78,n:2,tr:"Kanepe",en:"Sofa",c:[]},
   {e:"🏠",r:95,n:3,tr:"Oyuncak ev",en:"Toy house",c:[]},{e:"⛺",r:100,n:3,tr:"Oyun çadırı",en:"Play tent",c:[]},
   {e:"🏰",r:135,n:2,tr:"Oyuncak kale",en:"Toy castle",c:[]},ROCKET,TREX("Oyuncak T-Rex","Oyuncak Ti Reks")],
  tiers:[{e:"🧱",r:16},{e:"⚽",r:30,say:"Artık topları yutabilirsin!"},{e:"🤖",r:50,say:"Artık robotları yutabilirsin!"},
    {e:"🛏️",r:78,say:"Artık yatakları yutabilirsin!"},{e:"⛺",r:110,say:"Artık oyun çadırlarını yutabilirsin!"}],
  missions:[{tag:"kirmizi",n:5,icon:"🔴",say:"Görev: beş kırmızı şey yut!"},{tag:"mavi",n:5,icon:"🔵",say:"Görev: beş mavi misket yut!"},
    {tag:"yesil",n:5,icon:"🟢",say:"Görev: beş yeşil misket yut!"},{tag:"lego",n:4,icon:"🧱",say:"Görev: dört Lego yut!"},{tag:"top",n:3,icon:"⚽",say:"Görev: üç top yut!"}]},

 {id:"sehir",icon:"🚗",name:"Araba şehri",ground:{type:"road",a:"#7d8591",b:"#858e9a",edge:"#3f444b",out:"#5a6068"},
  items:[
   {e:"🔩",r:12,n:12,tr:"Cıvata",en:"Bolt",c:[]},{e:"🔧",r:14,n:12,tr:"İngiliz anahtarı",en:"Wrench",c:[]},{e:"🛞",r:15,n:12,tr:"Tekerlek",en:"Wheel",c:["tekerlek"]},
   {e:"🚦",r:16,n:10,tr:"Trafik lambası",en:"Traffic light",c:[]},{e:"🚧",r:16,n:10,tr:"Bariyer",en:"Barrier",c:[]},{e:"🔑",r:13,n:10,tr:"Anahtar",en:"Key",c:[]},
   {e:"🏁",r:15,n:10,tr:"Yarış bayrağı",en:"Flag",c:[]},{e:"🛢️",r:16,n:8,tr:"Varil",en:"Barrel",c:[]},
   {e:"🛴",r:26,n:6,tr:"Scooter",en:"Scooter",c:["tasit"]},{e:"🛹",r:26,n:6,tr:"Kaykay",en:"Skateboard",c:["tasit"]},
   {e:"🚲",r:30,n:7,tr:"Bisiklet",en:"Bike",c:["tasit"]},{e:"🛵",r:28,n:6,tr:"Motor",en:"Scooter",c:["tasit"]},{e:"🏍️",r:30,n:5,tr:"Motosiklet",en:"Motorcycle",c:["tasit"]},
   {e:"🚗",r:44,n:6,tr:"Araba",en:"Car",c:["tasit","kirmizi"]},{e:"🚕",r:44,n:5,tr:"Taksi",en:"Taxi",c:["tasit"]},{e:"🚙",r:44,n:5,tr:"Cip",en:"Jeep",c:["tasit"]},
   {e:"🏎️",r:46,n:5,tr:"Yarış arabası",en:"Race car",c:["tasit","yaris","kirmizi"]},{e:"🚓",r:44,n:5,tr:"Polis arabası",en:"Police car",c:["tasit","polis"]},
   {e:"🚑",r:46,n:4,tr:"Ambulans",en:"Ambulance",c:["tasit"]},{e:"🛻",r:46,n:4,tr:"Kamyonet",en:"Pickup",c:["tasit"]},
   {e:"🚐",r:60,n:3,tr:"Minibüs",en:"Van",c:["tasit"]},{e:"🚜",r:62,n:3,tr:"Traktör",en:"Tractor",c:["tasit"]},{e:"🚒",r:72,n:3,tr:"İtfaiye",en:"Fire truck",c:["tasit","kirmizi"]},
   {e:"🚌",r:76,n:3,tr:"Otobüs",en:"Bus",c:["tasit"]},{e:"🚚",r:74,n:3,tr:"Kamyon",en:"Truck",c:["tasit"]},{e:"🚛",r:80,n:2,tr:"Tır",en:"Lorry",c:["tasit"]},
   {e:"⛽",r:95,n:2,tr:"Benzin istasyonu",en:"Gas station",c:[]},{e:"🏪",r:100,n:2,tr:"Market",en:"Shop",c:[]},{e:"🚂",r:105,n:2,tr:"Tren",en:"Train",c:["tasit"]},
   {e:"🏗️",r:110,n:2,tr:"Vinç",en:"Crane",c:[]},{e:"🏟️",r:135,n:2,tr:"Stadyum",en:"Stadium",c:[]},ROCKET,TREX("Dev T-Rex","Dev Ti Reks")],
  tiers:[{e:"🛞",r:16},{e:"🚲",r:30,say:"Artık bisikletleri yutabilirsin!"},{e:"🏎️",r:50,say:"Artık arabaları yutabilirsin!"},
    {e:"🚌",r:80,say:"Artık otobüsleri ve tırları yutabilirsin!"},{e:"🚂",r:110,say:"Artık trenleri yutabilirsin!"}],
  missions:[{tag:"polis",n:3,icon:"🚓",say:"Görev: üç polis arabası yut!"},{tag:"yaris",n:3,icon:"🏎️",say:"Görev: üç yarış arabası yut!"},
    {tag:"tekerlek",n:4,icon:"🛞",say:"Görev: dört tekerlek yut!"},{tag:"kirmizi",n:5,icon:"🔴",say:"Görev: beş kırmızı şey yut!"}]},
];
const SIB_R=226;
const acc=n=>n==="Aslan"?"Aslan'ı":"Kurt'u"; // Aslan'ı / Kurt'u
// maps are fuller than before: half again as many of everything
HOLE_MAPS.forEach(m=>m.items.forEach(k=>{if(!k.rocket&&!k.trex)k.n=Math.ceil(k.n*1.5)}));
// the last steps are the same everywhere: rocket (finishes the level), T-Rex (super star), the brother (crown)
HOLE_MAPS.forEach(m=>m.tiers.push({e:"🚀",r:180,say:"Artık roketi yutabilirsin! Roketi yutunca bölüm biter. İstersen önce büyümeye devam et!"},{e:"🦖",r:207,say:"Artık Ti Reks'i yutabilirsin! Süper yıldız için onu bul!"},{sib:true,r:SIB_R}));
// growth per map: eating everything (except rocket, T-Rex, brother) reaches size 252,
// so the rocket opens at ~60% of the map, the T-Rex at ~80%, the brother at ~95%
HOLE_MAPS.forEach(m=>{const sum=m.items.filter(k=>!k.rocket&&!k.trex).reduce((t,k)=>t+k.r*k.r*k.n,0);m.grow=(252*252-28*28)/sum});
const hkey=k=>k.id||k.e;
const HOLE_ITEMS=[];{const seen=new Set();HOLE_MAPS.forEach(m=>m.items.forEach(k=>{if(!seen.has(hkey(k))){seen.add(hkey(k));HOLE_ITEMS.push(k)}}))}
const COUNT_WORDS=["Bir!","İki!","Üç!","Dört!","Beş!","Altı!"];
const HOLE_W=3000,HOLE_H=2250,HOLE_TIME=120,EAT=.92;
const holeIcon=k=>k.draw==="marble"?`<span class="marble" style="--c:${k.col}"></span>`:k.kid?`<img class="kidicon" src="${KIDS[k.kid].img}" alt="">`:k.e;
const tierIcon=t=>t.sib?`<img class="kidicon" src="${KIDS[KIDS[who].other].img}" alt="">`:t.e;

// ----- hole faces: a lion for Aslan, a wolf for Kurt -----
const HOLE_SKINS={
  lion:{rim:"#f4ae3a",inner:"#3a2208",glow:"255,205,90",iris:"#c98416",
    back(g,x,y,R){const n=18;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,cx=x+Math.cos(a)*R*1.14,cy=y+Math.sin(a)*R*1.14;g.fillStyle=i%2?"#d9781a":"#b85d12";g.beginPath();g.arc(cx,cy,R*.27,0,7);g.fill()}
      for(const a of [-2.25,-.89]){const cx=x+Math.cos(a)*R*1.3,cy=y+Math.sin(a)*R*1.3;g.fillStyle="#f0a63a";g.beginPath();g.arc(cx,cy,R*.26,0,7);g.fill();g.fillStyle="#f8cf96";g.beginPath();g.arc(cx,cy,R*.14,0,7);g.fill()}}},
  wolf:{rim:"#c9d1d9",inner:"#1b2430",glow:"140,210,255",iris:"#5fb2ff",
    back(g,x,y,R){const n=24;g.fillStyle="#8b95a1";g.beginPath();for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2,rr=R*(i%2?1.32:1.08);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?g.lineTo(px,py):g.moveTo(px,py)}g.fill();
      for(const a of [-2.2,-.94]){const t=[[a-.3,1.06],[a,1.85],[a+.3,1.06]],ti=[[a-.16,1.14],[a,1.62],[a+.16,1.14]];
        g.fillStyle="#6b7581";g.beginPath();t.forEach(([b,r],i)=>{const px=x+Math.cos(b)*R*r,py=y+Math.sin(b)*R*r;i?g.lineTo(px,py):g.moveTo(px,py)});g.fill();
        g.fillStyle="#f2a7b6";g.beginPath();ti.forEach(([b,r],i)=>{const px=x+Math.cos(b)*R*r,py=y+Math.sin(b)*R*r;i?g.lineTo(px,py):g.moveTo(px,py)});g.fill()}}}
};
// two big eyes sitting on the top of the rim; they look where the hole is going, blink, squint happily after a gulp, open wide when blocked
function drawEyes(g,x,y,R,lx,ly,skin,blink,happy,wide){
  const er=Math.max(7,R*.2)*(wide?1.12:1);
  for(const a of [-1.92,-1.22]){const ex=x+Math.cos(a)*R*1.02,ey=y+Math.sin(a)*R*1.02;
    g.lineWidth=er*.16;g.strokeStyle="#2a1a10";
    if(blink||happy){g.fillStyle=skin.rim;g.beginPath();g.arc(ex,ey,er,0,7);g.fill();g.beginPath();happy?g.arc(ex,ey+er*.3,er*.6,Math.PI*1.15,Math.PI*1.85):(g.moveTo(ex-er*.7,ey),g.lineTo(ex+er*.7,ey));g.stroke();continue}
    g.fillStyle="#fff";g.beginPath();g.arc(ex,ey,er,0,7);g.fill();g.stroke();
    const px=ex+lx*er*.38,py=ey+ly*er*.38;g.fillStyle=skin.iris;g.beginPath();g.arc(px,py,er*.55,0,7);g.fill();
    g.fillStyle="#000";g.beginPath();g.arc(px,py,er*.3,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(px-er*.15,py-er*.18,er*.12,0,7);g.fill()}
}
function holeStats(){const P=prof();P.hole=P.hole||{best:0,badges:0};P.hole.maps=P.hole.maps||{};P.got=P.got||{a:[],d:[],t:[]};return P.hole}
function holeCard(){const H=holeStats();
  return `<button class="btn world holew" data-a="go" data-v="h"><div class="holeart"><div class="hl"></div><span style="left:18%;top:20%">🍭</span><span style="left:66%;top:14%">🚗</span><span style="left:72%;top:62%">🦖</span><span style="left:14%;top:64%">🐾</span></div>
    <div class="label">🕳️</div><div class="count">🏅 ${H.badges}</div></button>`}
function holeMaps(){
  const H=holeStats();
  const open=i=>i===0||(H.maps[HOLE_MAPS[i-1].id]||{}).done;
  view(`<div class="screen"><div class="bar">${homeBtn}${kidFace(who)}<div class="grow"></div>${sayBtn}</div>
    <div class="maps">${HOLE_MAPS.map((m,i)=>{const s=H.maps[m.id]||{};return `<button class="btn mapcard map-${m.id} ${open(i)?"":"locked"}" data-a="map" data-v="${i}"><span class="big">${open(i)?m.icon:"🔒"}</span>
      <span class="mstat">${s.done?"⭐":""}${s.super?"🌟":""}${s.crown?"👑":""}</span></button>`}).join("")}</div></div>`,
  {home:()=>go(""),again:ask,map(i){i=+i;if(!open(i)){sfx("no");return say(["Bu harita kilitli. Önce "+HOLE_MAPS[i-1].name+" haritasında roketi yut!"])}sfx("ok");holeMenu(HOLE_MAPS[i].id)}});
  function ask(){const n=HOLE_MAPS.filter((m,i)=>open(i)).pop();say(["Büyüyen delik!",n.name+" seni bekliyor!"])}
  ask();
}
function holeMenu(mapId){
  const map=HOLE_MAPS.find(m=>m.id===mapId);
  view(`<div class="screen"><div class="bar"><button class="btn icon" data-a="back" aria-label="Geri">⬅️</button><div class="grow"><span class="mapname">${map.icon}</span></div>${sayBtn}</div>
    <div class="modes"><button class="btn mode" data-a="play" data-v="free"><span class="big">♾️</span></button>
      <button class="btn mode" data-a="play" data-v="timed"><span class="big">⏱️</span></button></div></div>`,
  {back:holeMaps,play:m=>{sfx("ok");holeGame(mapId,m==="timed")},again:ask});
  function ask(){say([map.name+"!","Süresiz mi oynamak istersin, süreli mi?"])}
  ask();
}

function holeGame(mapId,timed){
  const P=prof(),H=holeStats(),map=HOLE_MAPS.find(m=>m.id===mapId),TIERS=map.tiers;
  const mission=rnd(map.missions);
  view(`<div class="hole-screen" style="background:${map.ground.out}"><canvas id="hc"></canvas>
    <div class="hud-top"><div class="hudl"><button class="btn icon" data-a="home" aria-label="Geri">🏠</button>${kidFace(who)}</div>
      <div class="mission"><span class="mi">${mission.icon}</span><span class="dots">${"<i></i>".repeat(mission.n)}</span></div>
      ${timed?`<div class="timer"><span>${HOLE_TIME}</span></div>`:`<div class="timer free">♾️</div>`}</div>
    <div class="sizebar"><div class="track"><div class="fill"></div></div>${TIERS.map(t=>`<span class="tier">${tierIcon(t)}</span>`).join("")}</div></div>`,
  {home:()=>holeMenu(mapId)});
  const cv=app.querySelector("#hc"),ctx=cv.getContext("2d");
  const fillEl=app.querySelector(".sizebar .fill"),tierEls=[...app.querySelectorAll(".tier")],dotEls=[...app.querySelectorAll(".mission i")],timerEl=app.querySelector(".timer");
  let dpr=1,cw=0,ch=0;
  function resize(){dpr=Math.min(2,window.devicePixelRatio||1);cw=cv.clientWidth;ch=cv.clientHeight;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}
  resize();window.addEventListener("resize",resize);

  const kidPics={};Object.keys(KIDS).forEach(k=>{const im=new Image();im.src=KIDS[k].img;kidPics[k]=im;im.onload=()=>{for(const key in sprites)if(key.startsWith(k))delete sprites[key]}});
  // --- sprites: each kind drawn once into a small canvas (with its shadow), then only copied ---
  const sprites={};
  function sprite(k){const key=(k.kid||hkey(k))+k.r;if(sprites[key])return sprites[key];
    const px=k.r<40?128:k.r<100?220:320,c=document.createElement("canvas");c.width=c.height=px;const g=c.getContext("2d");
    g.fillStyle="rgba(30,20,10,.22)";g.beginPath();g.ellipse(px/2,px*.8,px*.34,px*.1,0,0,7);g.fill();
    if(k.kid){const im=kidPics[k.kid];if(im&&im.complete&&im.naturalWidth){const h=px*.95,w=h*im.naturalWidth/im.naturalHeight;g.drawImage(im,(px-w)/2,px*.02,w,h)}else{delete sprites[key];g.font=`${Math.round(px*.6)}px sans-serif`;g.textAlign="center";g.fillText("🧒",px/2,px*.5)}return c}
    if(k.draw==="marble"){const R=px*.34,cx=px/2,cy=px*.47,gr=g.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);
      gr.addColorStop(0,"#fff");gr.addColorStop(.25,k.col);gr.addColorStop(1,"rgba(0,0,0,.55)");g.fillStyle=k.col;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.fillStyle=gr;g.fill();
      g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=px*.03;g.beginPath();g.arc(cx,cy,R*.62,3.6,4.6);g.stroke()}
    else{g.fillStyle="#000";g.font=`${Math.round(px*.78)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(k.e,px/2,px*.47)}
    return sprites[key]=c}

  // --- world ---
  const items=[];
  const place=(k,x,y)=>items.push({k,r:k.r,x,y,alive:true,eat:0,wob:0});
  const free=(x,y,r)=>items.every(o=>Math.hypot(o.x-x,o.y-y)>o.r+r+8)&&Math.hypot(x-HOLE_W/2,y-HOLE_H/2)>r+90;
  // rocket and T-Rex in opposite corners, so reaching the T-Rex means going around the rocket
  const corners=shuffle([[.12,.15],[.88,.15],[.12,.85],[.88,.85]]);
  map.items.filter(k=>k.trex).forEach(k=>place(k,HOLE_W*corners[0][0],HOLE_H*corners[0][1]));
  map.items.filter(k=>k.rocket).forEach(k=>place(k,HOLE_W*(1-corners[0][0]),HOLE_H*(1-corners[0][1])));
  const sib=KIDS[who].other,SIB={id:"kardes-"+sib,kid:sib,r:SIB_R,n:1,tr:KIDS[sib].name,en:sib==="kurt"?"Little brother":"Big brother",c:[],sibling:true};
  const sc=corners.find(c=>c!==corners[0]&&!(Math.abs(c[0]-(1-corners[0][0]))<.01&&Math.abs(c[1]-(1-corners[0][1]))<.01));place(SIB,HOLE_W*sc[0],HOLE_H*sc[1]);
  map.items.filter(k=>!k.trex&&!k.rocket).sort((a,b)=>b.r-a.r).forEach(k=>{const n=k.n+(k.c.includes(mission.tag)?2:0);
    for(let i=0;i<n;i++){for(let t=0;t<40;t++){const x=k.r+20+Math.random()*(HOLE_W-2*k.r-40),y=k.r+20+Math.random()*(HOLE_H-2*k.r-40);if(free(x,y,k.r)){place(k,x,y);break}}}});
  items.forEach(o=>{sprite(o.k);const c=o.k.c||[];if(o.k.rocket||o.k.trex||o.k.sibling)return;
    if(c.includes("hayvan")&&o.r<120){const a=Math.random()*Math.PI*2,sp=55-o.r*.25;o.mv={kind:"walk",sp,turn:0};o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp*.6}
    else if(c.includes("tasit")&&o.r>=40&&o.r<=80&&Math.random()<.6){const sp=70+Math.random()*30;o.mv={kind:"drive",sp};o.vx=(Math.random()<.5?-1:1)*sp;o.vy=0}});

  // --- state ---
  const hole={x:HOLE_W/2,y:HOLE_H/2,R:28,Rd:28,lx:0,ly:.4};
  const SKIN=who==="aslan"?HOLE_SKINS.lion:HOLE_SKINS.wolf;let nextBlink=performance.now()+2500,blinkAt=-1e9;
  let scale=cw/750,camX=hole.x,camY=hole.y,finger=null,last=performance.now(),raf=0,over=false,blockedAt=-1e9,gulpAt=-1e9;
  const fresh=[];
  function toast(e){const t=document.createElement("div");t.className="toast";t.innerHTML=`📖 <span>${e}</span>`;app.querySelector(".hole-screen").appendChild(t);setTimeout(()=>t.remove(),2200)}
  let gotTrex=false,gotSib=false;
  let tierIdx=0,got=0,said=new Set(),nextName=0,nextBoing=0,toldBig=false,biggest=map.items[0],timeLeft=HOLE_TIME,lastSec=HOLE_TIME;
  const toWorld=(sx,sy)=>({x:camX+(sx-cw/2)/scale,y:camY+(sy-ch/2)/scale});

  // --- finger: the hole slides toward wherever the finger is; lifting the finger stops it ---
  const pt=e=>{const b=cv.getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top}};
  cv.addEventListener("pointerdown",e=>{finger=pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  cv.addEventListener("pointermove",e=>{if(finger)finger=pt(e)});
  const lift=()=>{finger=null};cv.addEventListener("pointerup",lift);cv.addEventListener("pointercancel",lift);

  function swallow(o,now){
    o.alive=false;o.eat=now;o.ox=o.x;o.oy=o.y;o.rot=(Math.random()<.5?-1:1)*(1.5+Math.random()*2);gulpAt=now;
    hole.R=Math.sqrt(hole.R*hole.R+map.grow*o.r*o.r);
    if(o.r>biggest.r)biggest=o.k;
    const key=hkey(o.k);if(!o.k.sibling&&!P.got.t.includes(key)){P.got.t.push(key);fresh.push(holeIcon(o.k))}
    if(o.k.card){const [w,id]=o.k.card;if(!P.got[w].includes(id)&&!P.seen[w].includes(id)){P.got[w].push(id);toast(holeIcon(o.k))}}
    if(o.k.rocket)return end("rocket");
    if(o.k.trex){gotTrex=true;sfx("win");burst(app.querySelector(".mission"));say(["Süper yıldız!","Ti Reks'i yuttun! Şimdi roketi bul!"]);return}
    if(o.k.sibling){gotSib=true;sfx("win");burst(app.querySelector(".mission"));say([`Vay! ${acc(KIDS[o.k.kid].name)} da yuttun!`,"Taç kazandın! Şimdi roketi bul!"]);return}
    if(o.k.c.includes(mission.tag)&&got<mission.n){got++;dotEls[got-1].classList.add("on");sfx("ok");
      if(got===mission.n){siren();H.badges++;save();say([COUNT_WORDS[got-1],"Görev tamam! Rozet kazandın!"]);burst(app.querySelector(".mission"))}
      else say([COUNT_WORDS[got-1]])}
    else if(!said.has(key)&&!speaking&&now>nextName){said.add(key);nextName=now+1600;say([(o.k.say||o.k.tr)+"!",{t:o.k.en+"!",lang:"en-US"}])}
    else gulpSound(o,now);
  }
  let chain=0,lastGulp=0,noise=null;const SCALE=[0,2,4,5,7,9,11,12,14,16];
  function gulpSound(o,now){chain=now-lastGulp<450?Math.min(chain+1,SCALE.length-1):0;lastGulp=now;
    try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,c=o.k.c||[],up=Math.pow(2,SCALE[chain]/12);
      const tone=(type,f1,f2,len,vol)=>{const os=AC.createOscillator(),g=AC.createGain();os.type=type;os.frequency.setValueAtTime(f1,t);os.frequency.exponentialRampToValueAtTime(f2,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len+.04);os.connect(g).connect(AC.destination);os.start(t);os.stop(t+len+.06)};
      const base=Math.max(150,720-o.r*3.2)*up;
      if(c.includes("hayvan"))tone("sine",base*1.6,base*2.4,.09,.1);
      else if(c.includes("seker")){if(!noise){noise=AC.createBuffer(1,AC.sampleRate*.12,AC.sampleRate);const dd=noise.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length)}
        const n=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();n.buffer=noise;f.type="bandpass";f.frequency.value=2200*up;g.gain.value=.25;n.connect(f).connect(g).connect(AC.destination);n.start(t)}
      else if(c.includes("tasit")){tone("square",base*.9,base*.9,.07,.05);setTimeout(()=>{try{const t2=AC.currentTime,os=AC.createOscillator(),g=AC.createGain();os.type="square";os.frequency.value=base*1.2;g.gain.setValueAtTime(.05,t2);g.gain.exponentialRampToValueAtTime(.001,t2+.1);os.connect(g).connect(AC.destination);os.start(t2);os.stop(t2+.12)}catch(_){}},80)}
      else tone("sine",base,base*.35,.16,.12);
    }catch(_){}}
  function confettiAt(x,y){const host=app.querySelector(".hole-screen");if(!host)return;for(let k=0;k<18;k++){const sp=document.createElement("span");sp.className="fx";sp.textContent=rnd(["⭐","✨","🎉","🌟"]);
    sp.style.left=x+"px";sp.style.top=y+"px";sp.style.setProperty("--dx",(Math.random()*500-250)+"px");sp.style.setProperty("--dy",(Math.random()*-400-60)+"px");sp.style.setProperty("--r",(Math.random()*360)+"deg");host.appendChild(sp);setTimeout(()=>sp.remove(),1200)}}
  function pop(r){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
    o.type="sine";o.frequency.setValueAtTime(Math.max(140,700-r*3),t);o.frequency.exponentialRampToValueAtTime(90,t+.18);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.22)}catch(_){}}
  function siren(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type="triangle";
    for(let i=0;i<4;i++){o.frequency.setValueAtTime(660,t+i*.3);o.frequency.linearRampToValueAtTime(880,t+i*.3+.15)}g.gain.setValueAtTime(.12,t);g.gain.linearRampToValueAtTime(.001,t+1.25);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+1.3)}catch(_){}}
  function tick(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.frequency.value=1200;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.09)}catch(_){}}

  function update(dt,now){
    // the drawn size follows the real size smoothly, and the camera follows the drawn size slowly: no jumps
    hole.Rd+=(hole.R-hole.Rd)*Math.min(1,dt*3);
    const step=[28,48,75,110,155,205,250].filter(v=>v<=hole.R).pop()||28;
    const target=cw/Math.min(Math.max(step*1.25*15,750),HOLE_W*1.05);scale+=(target-scale)*Math.min(1,dt*1.6);
    if(finger){const w=toWorld(finger.x,finger.y),dx=w.x-hole.x,dy=w.y-hole.y,d=Math.hypot(dx,dy);
      if(d>2){const max=620/scale,sp=Math.min(max,d*5);const st=Math.min(d,sp*dt);hole.x+=dx/d*st;hole.y+=dy/d*st;hole.lx+=(dx/d-hole.lx)*Math.min(1,dt*6);hole.ly+=(dy/d-hole.ly)*Math.min(1,dt*6)}}
    hole.x=Math.max(hole.R*.5,Math.min(HOLE_W-hole.R*.5,hole.x));hole.y=Math.max(hole.R*.5,Math.min(HOLE_H-hole.R*.5,hole.y));
    const vw=cw/scale,vh=ch/scale;
    const tx=vw>=HOLE_W?HOLE_W/2:Math.max(vw/2,Math.min(HOLE_W-vw/2,hole.x)),ty=vh>=HOLE_H?HOLE_H/2:Math.max(vh/2,Math.min(HOLE_H-vh/2,hole.y));
    camX+=(tx-camX)*Math.min(1,dt*8);camY+=(ty-camY)*Math.min(1,dt*8);
    const R=hole.R;
    for(const o of items){if(!o.alive||!o.mv||o.teeter)continue;
      if(o.mv.kind==="walk"){if(now>o.mv.turn){o.mv.turn=now+2000+Math.random()*2500;const a=Math.random()*Math.PI*2;o.vx=Math.cos(a)*o.mv.sp;o.vy=Math.sin(a)*o.mv.sp*.6}
        // little ones run from a hole that could swallow them, but slower than the hole
        const hd=Math.hypot(o.x-hole.x,o.y-hole.y);if(o.r<R*EAT&&o.r<30&&hd<R+140&&hd>1){o.x+=(o.x-hole.x)/hd*o.mv.sp*1.4*dt;o.y+=(o.y-hole.y)/hd*o.mv.sp*1.4*dt}}
      o.x+=o.vx*dt;o.y+=o.vy*dt;
      if(o.x<o.r||o.x>HOLE_W-o.r){o.vx=-o.vx;o.x=Math.max(o.r,Math.min(HOLE_W-o.r,o.x))}if(o.y<o.r||o.y>HOLE_H-o.r){o.vy=-o.vy;o.y=Math.max(o.r,Math.min(HOLE_H-o.r,o.y))}}
    for(const o of items){if(!o.alive)continue;const dx=o.x-hole.x,dy=o.y-hole.y;if(Math.abs(dx)>R+o.r||Math.abs(dy)>R+o.r)continue;
      const d=Math.hypot(dx,dy);
      if(o.r<R*EAT){if(d<R-o.r*.35){if(o.r<R*.55||(o.teeter&&now-o.teeter>280))swallow(o,now);else if(!o.teeter)o.teeter=now}else o.teeter=0;if(over)return}
      else if(d<R+o.r*.3){o.wob=now;blockedAt=now;if(now>nextBoing){nextBoing=now+1800;sfx("no");if(!toldBig&&!speaking){toldBig=true;say(["Bu çok büyük! Halka kırmızı yanıyor. Önce küçük şeyleri yutup büyü!"])}}}}
    while(tierIdx+1<TIERS.length&&TIERS[tierIdx+1].r<R*EAT){tierIdx++;tierEls[tierIdx].classList.add("on","pulse");sfx("win");confettiAt((hole.x-camX)*scale+cw/2,(hole.y-camY)*scale+ch/2);const tl=TIERS[tierIdx].sib?`Artık ${acc(KIDS[sib].name)} yutabilirsin! En büyük hedef o!`:TIERS[tierIdx].say;if(tl)say([tl])}
    if(R>H.best)H.best=R;
    if(timed){timeLeft-=dt;const s=Math.max(0,Math.ceil(timeLeft));if(s!==lastSec){lastSec=s;timerEl.firstChild.textContent=s;timerEl.style.setProperty("--p",(s/HOLE_TIME*100)+"%");
      if(s===10)say(["On saniye kaldı!"]);if(s<=5&&s>0)tick();if(s===0)end("time")}}
  }

  const G=map.ground;
  function ground(l,t,vw,vh){
    const T=200,x0=Math.max(0,Math.floor(l/T)),x1=Math.min(HOLE_W/T,Math.ceil((l+vw)/T)),y0=Math.max(0,Math.floor(t/T)),y1=Math.min(HOLE_H/T,Math.ceil((t+vh)/T));
    for(let ty=y0;ty<y1;ty++)for(let tx=x0;tx<x1;tx++){
      ctx.fillStyle=G.type==="planks"?(ty%2?G.a:G.b):(tx+ty)%2?G.a:G.b;ctx.fillRect(tx*T,ty*T,T,T);
      if(G.type==="planks"){ctx.fillStyle="rgba(90,55,20,.18)";ctx.fillRect(tx*T,ty*T,T,3);if((tx+ty*3)%4===0)ctx.fillRect(tx*T,ty*T,3,T)}
      if(G.type==="road"){ctx.fillStyle="rgba(255,255,255,.75)";ctx.fillRect(tx*T+30,ty*T+97,70,6)}}
    ctx.strokeStyle=G.edge;ctx.lineWidth=14;ctx.strokeRect(-7,-7,HOLE_W+14,HOLE_H+14);
  }
  function draw(now){
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=G.out;ctx.fillRect(0,0,cw,ch);
    ctx.setTransform(dpr*scale,0,0,dpr*scale,dpr*(cw/2-camX*scale),dpr*(ch/2-camY*scale));
    const vw=cw/scale,vh=ch/scale,l=camX-vw/2,t=camY-vh/2,r=l+vw,b=t+vh;
    ground(l,t,vw,vh);
    // items on the ground, only those on screen
    for(const o of items){if(!o.alive)continue;if(o.x+o.r<l||o.x-o.r>r||o.y+o.r<t||o.y-o.r>b)continue;
      let x=o.x;if(now-o.wob<350)x+=Math.sin(now*.06)*o.r*.08*(1-(now-o.wob)/350);
      const s=o.r*2.3;
      if(o.teeter){const a=Math.atan2(hole.y-o.y,hole.x-o.x),k=Math.min(1,(now-o.teeter)/280);ctx.save();ctx.translate(x+Math.cos(a)*o.r*.25*k,o.y+Math.sin(a)*o.r*.25*k);ctx.rotate(Math.sin(now*.05)*.12*k+Math.cos(a)*.25*k);ctx.drawImage(sprite(o.k),-s/2,-s/2,s,s);ctx.restore();continue}
      if(o.mv){const bob=o.mv.kind==="walk"?Math.abs(Math.sin(now/130+o.x))*o.r*.12:0;ctx.save();ctx.translate(x,o.y-bob);if(o.vx>0)ctx.scale(-1,1);ctx.drawImage(sprite(o.k),-s/2,-s/2,s,s);ctx.restore();continue}
      ctx.drawImage(sprite(o.k),x-s/2,o.y-s/2,s,s)}
    // hole dressed as the player's animal: fur and ears behind, the dark hole, the rim, a glowing ring (red under something too big)
    const hx=hole.x,hy=hole.y,Rd=hole.Rd,red=now-blockedAt<300,gp=Math.max(0,1-(now-gulpAt)/250);
    SKIN.back(ctx,hx,hy,Rd);
    const gr=ctx.createRadialGradient(hx,hy-Rd*.15,Rd*.1,hx,hy,Rd);gr.addColorStop(0,"#000");gr.addColorStop(.8,"#0b0714");gr.addColorStop(1,SKIN.inner);
    ctx.fillStyle=gr;ctx.beginPath();ctx.arc(hx,hy,Rd,0,7);ctx.fill();
    ctx.lineWidth=Rd*.12;ctx.strokeStyle=SKIN.rim;ctx.beginPath();ctx.arc(hx,hy,Rd+Rd*.04,0,7);ctx.stroke();
    const ring=red?"255,60,60":SKIN.glow,rw=Math.max(4,Rd*.07)*(1+gp*.6);
    ctx.lineWidth=rw*2.4;ctx.strokeStyle=`rgba(${ring},${red?.35:.22})`;ctx.beginPath();ctx.arc(hx,hy,Rd+Rd*.12+rw*.6,0,7);ctx.stroke();
    ctx.lineWidth=rw*.8;ctx.strokeStyle=`rgba(${ring},.95)`;ctx.beginPath();ctx.arc(hx,hy,Rd+Rd*.12,0,7);ctx.stroke();
    // falling: pulled in slowly then faster, turning, shrinking and fading into the dark
    for(const o of items){if(o.alive||!o.eat)continue;const dur=220+o.r*2.4,t=(now-o.eat)/dur;if(t>=1){o.eat=0;continue}
      const e=t*t*(3-2*t),x=o.ox+(hx-o.ox)*Math.min(1,e*1.3),y=o.oy+(hy-o.oy)*Math.min(1,e*1.3),s=o.r*2.3*(1-e*.85);
      ctx.save();
      if(t>.3){ctx.beginPath();ctx.arc(hx,hy,Rd,0,7);ctx.clip()}
      ctx.translate(x,y+(t>.3?(t-.3)*o.r*.8:0));ctx.rotate(o.rot*e);ctx.scale(1,1-.45*Math.min(1,e*1.6));
      ctx.drawImage(sprite(o.k),-s/2,-s/2,s,s);
      if(t>.3){ctx.fillStyle=`rgba(5,3,12,${Math.min(.9,(t-.3)*1.4)})`;ctx.beginPath();ctx.arc(0,0,s*.55,0,7);ctx.fill()}
      ctx.restore()}
    // the size you started with, as a faint ring: you can see how much you grew
    if(hole.Rd>45){ctx.save();ctx.setLineDash([6,8]);ctx.lineWidth=3;ctx.strokeStyle="rgba(255,255,255,.45)";ctx.beginPath();ctx.arc(hx,hy,28,0,7);ctx.stroke();ctx.restore()}
    if(now>nextBlink){blinkAt=now;nextBlink=now+2500+Math.random()*3000}
    drawEyes(ctx,hx,hy,Rd,hole.lx,hole.ly,SKIN,now-blinkAt<140,now-gulpAt<320,red);
    fillEl.style.width=Math.min(100,hole.Rd/maxR*100)+"%";
  }
  function frame(now){if(over)return;const dt=Math.min(.05,(now-last)/1000);last=now;update(dt,now);if(!over)draw(now);raf=requestAnimationFrame(frame)}
  raf=requestAnimationFrame(t=>{last=t;frame(t)});
  // tier markers placed by the size they need
  const maxR=TIERS[TIERS.length-1].r/EAT;tierEls.forEach((el,i)=>{el.style.left=`calc(${Math.min(97,TIERS[i].r/EAT/maxR*100)}% - 22px)`});tierEls[0].classList.add("on");
  window.__hole={hole,items,end:w=>end(w)}; // test hook
  onLeave=()=>{over=true;cancelAnimationFrame(raf);window.removeEventListener("resize",resize);save()};
  say([map.name+"!",timed?"İki dakikan var! Roketi bulup yutabilir misin?":"Deliği parmağınla gezdir. Küçük şeyleri yut ve büyü!",mission.say]);

  // how: "rocket" level done, "super" T-Rex eaten, "time" timed mode ran out before the rocket
  function end(how){if(over)return;over=true;cancelAnimationFrame(raf);
    const M=H.maps[mapId]=H.maps[mapId]||{};if(how!=="time"){M.done=true;if(gotTrex)M.super=true;if(gotSib)M.crown=true}save();
    const ok=how!=="time",idx=HOLE_MAPS.findIndex(m=>m.id===mapId),next=how==="rocket"&&HOLE_MAPS[idx+1];
    setTimeout(()=>{
      view(`<div class="screen result">
        <div class="winrow">${kidImg(who,"cheer")}<div class="wincol">
          <div class="stars">${[0,1,2].map(k=>`<span class="${ok?"":"off"}">⭐</span>`).join("")}</div>
          ${ok&&(gotTrex||gotSib)?`<div class="bonus">${gotTrex?"🌟":""}${gotSib?"👑":""}</div>`:""}
          ${got>=mission.n?`<div class="badge-won">🏅 ${mission.icon}</div>`:""}
          ${fresh.length?`<div class="newtoys">📖 ${fresh.slice(0,10).join(" ")}</div>`:""}</div></div>
        <div class="row"><button class="btn" data-a="again" aria-label="Tekrar">🔁</button>${next?`<button class="btn nextmap" data-a="next" aria-label="Sonraki harita">${next.icon}➡️</button>`:""}<button class="btn" data-a="maps" aria-label="Haritalar">🗺️</button><button class="btn" data-a="home" aria-label="Ana ekran">🏠</button></div></div>`,
      {again:()=>holeGame(mapId,timed),next:()=>holeMenu(next.id),maps:holeMaps,home:()=>go("")});
      if(ok){sfx("win");burst(app.querySelector(".stars"))}
      const news=fresh.length?["Yeni kartlar defterine eklendi!"]:[];
      say(ok?["Roketi yuttun! Bölüm tamam!",...(gotTrex?["Süper yıldız da kazandın!"]:[]),...(gotSib?["Taç da kazandın!"]:[]),...(next?[next.name+" haritası açıldı!"]:[]),...news]
        :["Süre bitti! Roketi yutamadık.","Bir daha deneyelim mi?",...news]);
    },ok?650:200);
  }
}
