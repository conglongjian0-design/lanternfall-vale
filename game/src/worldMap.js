// Lanternfall Vale world definition: districts, landmarks, quests, beacons.
// v2.0: 6 districts, 40 named landmarks, 6 main quests + 18 side quests,
// 7 lightable beacons, 12 villagers with their own lines.
export const WORLD = { w: 3200, h: 2200 };
export const districts = [
  {name:'Emberwick Town',x:250,y:1250,w:900,h:700,color:'#8fbf6f',label:'🏘 EMBERWICK TOWN'},
  {name:'Mirror Lake',x:1250,y:1350,w:800,h:600,color:'#7ec8e3',label:'🌊 MIRROR LAKE'},
  {name:'Pinewood Forest',x:200,y:200,w:1000,h:800,color:'#4e7a4a',label:'🌲 PINEWOOD FOREST'},
  {name:'Sunspire Peaks',x:1350,y:150,w:850,h:750,color:'#cfd8dc',label:'🏔 SUNSPIRE PEAKS'},
  {name:'Golden Dunes',x:2300,y:1200,w:750,h:750,color:'#e8c97a',label:'🏜 GOLDEN DUNES'},
  {name:'Ruins of Aurel',x:2350,y:250,w:700,h:700,color:'#b09a7a',label:'🏛 RUINS OF AUREL'},
];
export const landmarks = [
  // Emberwick Town (7)
  {name:'Lantern Tower',x:620,y:1450,icon:'🗼',color:'#ff7043'},
  {name:'Market Square',x:820,y:1680,icon:'⛲',color:'#42a5f5'},
  {name:'Clock Tower',x:470,y:1620,icon:'🕰️',color:'#5d4037'},
  {name:'Courier Post Office',x:700,y:1820,icon:'📮',color:'#c62828'},
  {name:'Blacksmith Forge',x:960,y:1450,icon:'⚒️',color:'#37474f'},
  {name:'Apple Orchard',x:420,y:1360,icon:'🍎',color:'#c62828'},
  {name:'Town Gate',x:1080,y:1800,icon:'🚪',color:'#6d4c41'},
  // Mirror Lake (6)
  {name:'Harbor Pier',x:1450,y:1650,icon:'⚓',color:'#26a69a'},
  {name:'Fisher Dock',x:1320,y:1880,icon:'🎣',color:'#0277bd'},
  {name:'Lotus Pond',x:1680,y:1820,icon:'🪷',color:'#ec407a'},
  {name:'Ferry Landing',x:1850,y:1520,icon:'⛵',color:'#00838f'},
  {name:'Reed Marsh',x:1520,y:1420,icon:'🌿',color:'#558b2f'},
  {name:'Pearl Grotto',x:1950,y:1750,icon:'🦪',color:'#8e24aa'},
  // Pinewood Forest (7)
  {name:'Old Windmill',x:1050,y:1150,icon:'🌾',color:'#d4a017'},
  {name:'Ancient Oak',x:560,y:620,icon:'🌳',color:'#2e7d32'},
  {name:'Mushroom Hollow',x:820,y:420,icon:'🍄',color:'#c62828'},
  {name:'Hunter Cabin',x:380,y:880,icon:'🛖',color:'#6d4c41'},
  {name:'Firefly Grove',x:900,y:760,icon:'✨',color:'#f9a825'},
  {name:'Mossy Shrine',x:640,y:300,icon:'🪨',color:'#546e7a'},
  {name:'Owl Roost',x:1080,y:560,icon:'🦉',color:'#4e342e'},
  // Sunspire Peaks (7)
  {name:'Crystal Cave',x:1750,y:520,icon:'💎',color:'#ab47bc'},
  {name:'Sky Bridge',x:2150,y:820,icon:'🌉',color:'#8d6e63'},
  {name:'Frost Beacon',x:1550,y:300,icon:'🔥',color:'#ff5722'},
  {name:'Glacier Gate',x:1900,y:300,icon:'🧊',color:'#29b6f6'},
  {name:'Eagle Nest',x:2050,y:480,icon:'🦅',color:'#5d4037'},
  {name:'Summit Cairn',x:1680,y:220,icon:'⛰️',color:'#78909c'},
  {name:'Hot Spring',x:1980,y:700,icon:'♨️',color:'#ef6c00'},
  // Golden Dunes (6)
  {name:'Oasis Camp',x:2650,y:1550,icon:'⛺',color:'#ef6c00'},
  {name:'Sun Dial',x:2450,y:1350,icon:'☀️',color:'#f9a825'},
  {name:'Mirage Well',x:2850,y:1350,icon:'💧',color:'#0288d1'},
  {name:'Caravan Rest',x:2400,y:1700,icon:'🐪',color:'#8d6e63'},
  {name:'Cactus Garden',x:2900,y:1750,icon:'🌵',color:'#2e7d32'},
  {name:'Buried Arch',x:2620,y:1850,icon:'🏺',color:'#a1887f'},
  // Ruins of Aurel (7)
  {name:'Dragon Shrine',x:2700,y:560,icon:'🐉',color:'#c62828'},
  {name:'Broken Colonnade',x:2500,y:420,icon:'🏛️',color:'#8d6e63'},
  {name:'Sunken Library',x:2880,y:380,icon:'📚',color:'#283593'},
  {name:'Ember Vault',x:2520,y:760,icon:'🔐',color:'#bf360c'},
  {name:'Stone Guardian',x:2920,y:720,icon:'🗿',color:'#546e7a'},
  {name:'Moon Gate',x:2680,y:860,icon:'🌙',color:'#4527a0'},
  {name:'Relic Market',x:2420,y:600,icon:'🧭',color:'#00695c'},
];
export const questRoute = [
  {name:'1 · Take the Sun Lantern',x:620,y:1450},
  {name:'2 · Cross Mirror Lake pier',x:1450,y:1650},
  {name:'3 · Climb to Crystal Cave',x:1750,y:520},
  {name:'4 · Cross the Sky Bridge',x:2150,y:820},
  {name:'5 · Light the Dragon Shrine',x:2700,y:560},
  {name:'6 · Rest at Oasis Camp',x:2650,y:1550},
];
// 18 side quests: visit the named place and press E (or walk into its ring).
export const sideQuests = [
  {name:'Deliver flour to the Forge',place:'Blacksmith Forge',x:960,y:1450,done:false},
  {name:'Wind the Clock Tower',place:'Clock Tower',x:470,y:1620,done:false},
  {name:'Post a letter home',place:'Courier Post Office',x:700,y:1820,done:false},
  {name:'Pick orchard apples',place:'Apple Orchard',x:420,y:1360,done:false},
  {name:'Greet the Town Gate guard',place:'Town Gate',x:1080,y:1800,done:false},
  {name:'Mend the fisher nets',place:'Fisher Dock',x:1320,y:1880,done:false},
  {name:'Count the lotus blooms',place:'Lotus Pond',x:1680,y:1820,done:false},
  {name:'Ring the ferry bell',place:'Ferry Landing',x:1850,y:1520,done:false},
  {name:'Find a pearl in the grotto',place:'Pearl Grotto',x:1950,y:1750,done:false},
  {name:'Carve your name on the Oak',place:'Ancient Oak',x:560,y:620,done:false},
  {name:'Gather glow mushrooms',place:'Mushroom Hollow',x:820,y:420,done:false},
  {name:'Rest at the Hunter Cabin',place:'Hunter Cabin',x:380,y:880,done:false},
  {name:'Watch the fireflies dance',place:'Firefly Grove',x:900,y:760,done:false},
  {name:'Soak in the Hot Spring',place:'Hot Spring',x:1980,y:700,done:false},
  {name:'Spot the summit eagle',place:'Eagle Nest',x:2050,y:480,done:false},
  {name:'Tell the time by the Sun Dial',place:'Sun Dial',x:2450,y:1350,done:false},
  {name:'Water the Cactus Garden',place:'Cactus Garden',x:2900,y:1750,done:false},
  {name:'Read the Sunken Library',place:'Sunken Library',x:2880,y:380,done:false},
];
// 7 beacons: walk into the ring to light each one for the whole vale.
export const beacons = [
  {name:'Emberwick Beacon',x:770,y:1330,lit:false},
  {name:'Lake Beacon',x:1450,y:1520,lit:false},
  {name:'Pinewood Beacon',x:560,y:480,lit:false},
  {name:'Frost Beacon',x:1550,y:300,lit:false},
  {name:'Sky Beacon',x:2150,y:700,lit:false},
  {name:'Dune Beacon',x:2650,y:1420,lit:false},
  {name:'Dragon Beacon',x:2700,y:430,lit:false},
];
export const roads = [
  [[620,1450],[820,1680],[1200,1700],[1450,1650],[1700,1300],[1750,900],[1750,520]],
  [[1750,520],[1950,700],[2150,820],[2450,700],[2700,560]],
  [[2700,560],[2700,1100],[2650,1550]],
  [[620,1450],[700,1000],[1050,1150],[1400,1000]],
  [[820,1680],[1500,1900],[2200,1800],[2650,1550]],
  [[470,1620],[620,1450],[560,900],[560,620],[640,300]],
  [[1450,1650],[1680,1820],[1950,1750],[2400,1700],[2650,1550]],
  [[1750,520],[1680,300],[1550,300]],
  [[2150,820],[2680,860],[2700,560]],
];
export function seededRandom(seed){let s=seed;return()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}
export const trees=[];{const r=seededRandom(42);for(let i=0;i<420;i++)trees.push({x:80+r()*3040,y:80+r()*2040,s:.7+r()*.9})}
export const houses=[];{const r=seededRandom(7);for(let i=0;i<46;i++)houses.push({x:330+r()*720,y:1330+r()*540,w:44+r()*30,h:34+r()*22,c:['#ffe0b2','#ffccbc','#dcedc8','#bbdefb','#f8bbd0'][i%5]})}
export const npcs=[
  {name:'Mira the Baker',x:760,y:1600,c:'#e91e63',line:'Fresh rolls for the road, courier!'},
  {name:'Old Fen',x:900,y:1520,c:'#3f51b5',line:'Seven beacons, one vale. Light them all.'},
  {name:'Sailor June',x:1500,y:1580,c:'#009688',line:'The lake is calm today. Cross safe.'},
  {name:'Hermit Ash',x:1820,y:600,c:'#795548',line:'Crystals hum before a storm, you know.'},
  {name:'Nomad Zef',x:2580,y:1480,c:'#ff9800',line:'The dunes shift, but the oasis remembers.'},
  {name:'Postmaster Rue',x:730,y:1760,c:'#c62828',line:'Eighteen errands on the board. Pick any!'},
  {name:'Fisher Tam',x:1360,y:1820,c:'#0277bd',line:'Nets mended, luck returns. That is the rule.'},
  {name:'Warden Ivy',x:600,y:700,c:'#2e7d32',line:'The old oak has watched a thousand couriers.'},
  {name:'Smith Brann',x:1010,y:1400,c:'#37474f',line:'Flour first, then I shoe the horse-cart.'},
  {name:'Sage Lumen',x:2820,y:460,c:'#283593',line:'The library sank, but its stories float.'},
  {name:'Guide Sana',x:2100,y:760,c:'#6a1b9a',line:'Sky Bridge sways. Walk, do not run.'},
  {name:'Keeper Odo',x:660,y:1380,c:'#ef6c00',line:'Your lantern is the vale\u2019s heartbeat.'},
];
export const collectibles=[];{const r=seededRandom(99);for(let i=0;i<30;i++)collectibles.push({x:150+r()*2900,y:150+r()*1900,taken:false})}
