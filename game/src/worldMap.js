// Lanternfall Vale world definition: districts, landmarks, roads, quest route.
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
  {name:'Lantern Tower',x:620,y:1450,icon:'🗼',color:'#ff7043'},
  {name:'Market Square',x:820,y:1680,icon:'⛲',color:'#42a5f5'},
  {name:'Harbor Pier',x:1450,y:1650,icon:'⚓',color:'#26a69a'},
  {name:'Old Windmill',x:1050,y:1150,icon:'🌾',color:'#d4a017'},
  {name:'Crystal Cave',x:1750,y:520,icon:'💎',color:'#ab47bc'},
  {name:'Sky Bridge',x:2150,y:820,icon:'🌉',color:'#8d6e63'},
  {name:'Dragon Shrine',x:2700,y:560,icon:'🐉',color:'#c62828'},
  {name:'Oasis Camp',x:2650,y:1550,icon:'⛺',color:'#ef6c00'},
  {name:'Frost Beacon',x:1550,y:300,icon:'🔥',color:'#ff5722'},
];
export const questRoute = [
  {name:'1 · Take the Sun Lantern',x:620,y:1450},
  {name:'2 · Cross Mirror Lake pier',x:1450,y:1650},
  {name:'3 · Climb to Crystal Cave',x:1750,y:520},
  {name:'4 · Cross the Sky Bridge',x:2150,y:820},
  {name:'5 · Light the Dragon Shrine',x:2700,y:560},
  {name:'6 · Rest at Oasis Camp',x:2650,y:1550},
];
export const roads = [
  [[620,1450],[820,1680],[1200,1700],[1450,1650],[1700,1300],[1750,900],[1750,520]],
  [[1750,520],[1950,700],[2150,820],[2450,700],[2700,560]],
  [[2700,560],[2700,1100],[2650,1550]],
  [[620,1450],[700,1000],[1050,1150],[1400,1000]],
  [[820,1680],[1500,1900],[2200,1800],[2650,1550]],
];
export function seededRandom(seed){let s=seed;return()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}
export const trees=[];{const r=seededRandom(42);for(let i=0;i<420;i++)trees.push({x:80+r()*3040,y:80+r()*2040,s:.7+r()*.9})}
export const houses=[];{const r=seededRandom(7);for(let i=0;i<46;i++)houses.push({x:330+r()*720,y:1330+r()*540,w:44+r()*30,h:34+r()*22,c:['#ffe0b2','#ffccbc','#dcedc8','#bbdefb','#f8bbd0'][i%5]})}
export const npcs=[{name:'Mira the Baker',x:760,y:1600,c:'#e91e63'},{name:'Old Fen',x:900,y:1520,c:'#3f51b5'},{name:'Sailor June',x:1500,y:1580,c:'#009688'},{name:'Hermit Ash',x:1820,y:600,c:'#795548'},{name:'Nomad Zef',x:2580,y:1480,c:'#ff9800'}];
export const collectibles=[];{const r=seededRandom(99);for(let i=0;i<30;i++)collectibles.push({x:150+r()*2900,y:150+r()*1900,taken:false})}
