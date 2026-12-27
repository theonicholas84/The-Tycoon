export const districts=[{name:'Pusat',desc:'Perkantoran & pekerja',traffic:1.22,power:1.15,color:'#b8a78a',fav:[0,4,0,1,3,5]},{name:'Selatan',desc:'Kuliner & premium',traffic:1.05,power:1.35,color:'#9eb58a',fav:[3,5,0,3,4,2]},{name:'Barat',desc:'Perdagangan & ritel',traffic:1.24,power:1.02,color:'#b9a48c',fav:[1,4,0,1,4,5]},{name:'Timur',desc:'Permukiman & kebutuhan harian',traffic:1.03,power:.87,color:'#a8bb88',fav:[1,2,0,1,2,5]},{name:'Utara',desc:'Pelabuhan & industri',traffic:1.1,power:.95,color:'#a1b4a9',fav:[0,1,2,0,4,3]}];
export const types=[
{name:'Warung makan',icon:'🍜',capital:3000000,price:18000,cost:8500,initial:90,demand:48,capacity:32,staff:0,op:28000,color:'#c96a45',pattern:'ramai siang',decay:.04},
{name:'Toko kelontong',icon:'🛒',capital:4000000,price:15000,cost:10500,initial:140,demand:64,capacity:55,staff:0,op:18000,color:'#528b72',pattern:'stabil',decay:0},
{name:'Laundry',icon:'🧺',capital:5000000,price:12000,cost:2500,initial:100,demand:37,capacity:25,staff:0,op:42000,color:'#6093ac',pattern:'akhir pekan',decay:0},
{name:'Kedai kopi',icon:'☕',capital:7000000,price:26000,cost:9500,initial:100,demand:42,capacity:30,staff:1,op:48000,color:'#855d48',pattern:'premium',decay:.025},
{name:'Toko pakaian',icon:'👕',capital:8000000,price:95000,cost:55000,initial:55,demand:14,capacity:15,staff:0,op:35000,color:'#986da1',pattern:'musiman',decay:0},
{name:'Toko roti',icon:'🥐',capital:9000000,price:22000,cost:9000,initial:100,demand:55,capacity:38,staff:1,op:65000,color:'#d6a04f',pattern:'produksi harian',decay:.12}];
export const properties=[{name:'Lapak pasar',rent:500000,buy:6500000,mult:.78},{name:'Kios kecil',rent:1500000,buy:12000000,mult:1},{name:'Ruko',rent:4000000,buy:24000000,mult:1.35}];
export const money=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
export const wage=1800000;
