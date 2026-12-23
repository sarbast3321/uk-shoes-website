/* ============================================================
   Default catalog — editable from the Admin panel
   ============================================================ */
const IMG = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=82`;

const DEFAULT_STORE = {
  name: "UK SHOES",
  tagline: "Step Different",
  location: "Kani Mohammadke, Duhok 42001, Iraq",
  phone: "+964 750 894 5879",
  instagram: "https://www.instagram.com/uk.shoess",
  email: "hello@ukshoes.iq",
  hours: "Sat–Thu · 10:00 AM – 10:00 PM",
  lat: 36.856111, lng: 43.024844
};

const DEFAULT_PRODUCTS = [
  { id:"p1", name:"Air Crimson 1", brand:"Nike", category:"Sneakers", price:185000, oldPrice:220000, rating:4.9, badge:"Bestseller", colors:["#e63946","#f1f1f1","#1d1d1d"], sizes:["39","40","41","42","43","44","45"], stock:24, featured:true,
    image:IMG("1542291026-7eec264c27ff"), images:[IMG("1542291026-7eec264c27ff"),IMG("1595950653106-6c9ebd614d3a"),IMG("1600185365483-26d7a4cc7519")],
    description:"A street icon reimagined. Premium leather upper, responsive cushioning and a silhouette that turns heads on every block." },
  { id:"p2", name:"Cloud Runner 90", brand:"Adidas", category:"Sports", price:142000, oldPrice:0, rating:4.8, badge:"New", colors:["#f5f5f5","#2a5cff","#111"], sizes:["38","39","40","41","42","43","44"], stock:31, featured:true,
    image:IMG("1491553895911-0055eca6402d"), images:[IMG("1491553895911-0055eca6402d"),IMG("1608231387042-66d1773070a5")],
    description:"Featherlight everyday trainer with a cloud-soft midsole. Built for long days and longer nights." },
  { id:"p3", name:"Desert Trek Boot", brand:"Timberland", category:"Boots", price:235000, oldPrice:270000, rating:4.7, badge:"Sale", colors:["#8b5a2b","#1d1d1d"], sizes:["40","41","42","43","44","45"], stock:12, featured:true,
    image:IMG("1525966222134-fcfa99b8ae77"), images:[IMG("1525966222134-fcfa99b8ae77"),IMG("1549298916-b41d501d3772")],
    description:"Rugged, waterproof and ready for anything. Wheat nubuck leather with a grip that never slips." },
  { id:"p4", name:"Court Classic Low", brand:"Converse", category:"Sneakers", price:98000, oldPrice:0, rating:4.6, badge:"", colors:["#1d1d1d","#f5f5f5","#ffd23f"], sizes:["37","38","39","40","41","42","43"], stock:40, featured:true,
    image:IMG("1549298916-b41d501d3772"), images:[IMG("1549298916-b41d501d3772"),IMG("1514989940723-e8e51635b782")],
    description:"The low-top that never goes out of style. Canvas upper, vulcanized sole and endless ways to wear it." },
  { id:"p5", name:"Midnight Runner", brand:"Puma", category:"Sports", price:156000, oldPrice:180000, rating:4.8, badge:"Sale", colors:["#1d1d1d","#22d3ee"], sizes:["39","40","41","42","43","44"], stock:18, featured:true,
    image:IMG("1552346154-21d32810aba3"), images:[IMG("1552346154-21d32810aba3"),IMG("1595950653106-6c9ebd614d3a")],
    description:"Sleek, fast and dangerously comfortable. A darked-out runner for the city after dark." },
  { id:"p6", name:"Oxford Noir", brand:"Clarks", category:"Formal", price:175000, oldPrice:0, rating:4.5, badge:"", colors:["#1d1d1d","#4a2c1a"], sizes:["40","41","42","43","44","45"], stock:15, featured:false,
    image:IMG("1614252757525-b1b2675d84c1"), images:[IMG("1614252757525-b1b2675d84c1")],
    description:"Sharp leather Oxford for the days that demand a little more. Hand-finished and built to last." },
  { id:"p7", name:"Retro Court 84", brand:"New Balance", category:"Sneakers", price:168000, oldPrice:195000, rating:4.7, badge:"Bestseller", colors:["#ffd23f","#f1f1f1","#2a5cff"], sizes:["38","39","40","41","42","43","44"], stock:22, featured:true,
    image:IMG("1600185365483-26d7a4cc7519"), images:[IMG("1600185365483-26d7a4cc7519"),IMG("1542291026-7eec264c27ff")],
    description:"Throwback tennis energy with modern comfort. Suede panels and a chunky retro sole." },
  { id:"p8", name:"Summer Slide", brand:"Birkenstock", category:"Sandals", price:89000, oldPrice:0, rating:4.4, badge:"", colors:["#8b5a2b","#1d1d1d","#ffd23f"], sizes:["38","39","40","41","42","43"], stock:35, featured:false,
    image:IMG("1603487742131-4160ec999306"), images:[IMG("1603487742131-4160ec999306")],
    description:"The easy-go slide. Contoured footbed, adjustable strap and all-day comfort." },
  { id:"p9", name:"Trail Blazer GTX", brand:"Salomon", category:"Boots", price:265000, oldPrice:0, rating:4.9, badge:"New", colors:["#1d1d1d","#22d3ee"], sizes:["40","41","42","43","44","45"], stock:9, featured:true,
    image:IMG("1606107557195-0e29a4b5b4aa"), images:[IMG("1606107557195-0e29a4b5b4aa"),IMG("1525966222134-fcfa99b8ae77")],
    description:"All-terrain performance with street-ready style. Waterproof membrane and aggressive grip." },
  { id:"p10", name:"Kids First Steps", brand:"Nike", category:"Kids", price:72000, oldPrice:85000, rating:4.8, badge:"Sale", colors:["#22d3ee","#2a5cff","#f5f5f5"], sizes:["28","29","30","31","32","33"], stock:28, featured:false,
    image:IMG("1519457474555-2b5c24df4a13"), images:[IMG("1519457474555-2b5c24df4a13")],
    description:"Little feet, big dreams. Soft, flexible and made for first steps and first adventures." },
  { id:"p11", name:"Loafer Luxe", brand:"Tommy Hilfiger", category:"Formal", price:198000, oldPrice:0, rating:4.6, badge:"", colors:["#4a2c1a","#1d1d1d"], sizes:["40","41","42","43","44"], stock:14, featured:false,
    image:IMG("1614252757525-b1b2675d84c1"), images:[IMG("1614252757525-b1b2675d84c1")],
    description:"Polished loafers that work from the office to the evening. Cushioned for all-day wear." },
  { id:"p12", name:"Court Queen", brand:"Puma", category:"Sneakers", price:129000, oldPrice:150000, rating:4.7, badge:"Sale", colors:["#f5f5f5","#ffd23f","#e63946"], sizes:["37","38","39","40","41","42"], stock:20, featured:false,
    image:IMG("1595950653106-6c9ebd614d3a"), images:[IMG("1595950653106-6c9ebd614d3a"),IMG("1491553895911-0055eca6402d")],
    description:"Clean lines, bold details. A everyday sneaker that pairs with literally everything." }
];

/* Items imported from your Instagram posts are placed first */
const ALL_DEFAULT_PRODUCTS = [...(window.IMPORTED_PRODUCTS||[]), ...DEFAULT_PRODUCTS];

const DEFAULT_HOME = {
  header: {
    brandFirst:"UK", brandSecond:"SHOES",
    logoImage:"assets/logo.jpg",
    navHome:"Home", navShop:"Collection", navAbout:"Our Story", navContact:"Contact", navAdmin:"Admin",
    searchPlaceholder:"Search sneakers, boots, brands..."
  },
  hero: {
    eyebrow:"Duhok, Iraq · Est. 2018",
    line1:"STEP", line2:"DIFFER", line3:"ENT.",
    desc:"Fresh kicks, rare finds and everyday essentials. Curated by UK SHOES in Kani Mohammadke — for the people who never follow the crowd.",
    btn1:"Shop the collection", btn2:"Our story",
    stat1Value:"10K+", stat1Label:"Community",
    stat2Value:"146", stat2Label:"Posts shared",
    stat3Value:"500+", stat3Label:"Styles",
    badge1Title:"NEW DROP", badge1Text:"Just landed",
    badge2Title:"★ 4.9", badge2Text:"Loved in Duhok",
    floatNote:"Premium comfort. Street presence.",
    scroll:"Scroll to explore",
    image:""
  },
  marquee: { items:["FRESH KICKS","RARE FINDS","UK SHOES","STEP DIFFERENT","DUHOK · IRAQ"] },
  featured: { eyebrow:"The Edit", title:"Featured", accent:"drops", lead:"Hand-picked pairs making waves right now.", link:"View all", count:4 },
  categories: {
    eyebrow:"Find your lane", title:"Shop by", accent:"category",
    exploreLabel:"Explore",
    items:[
      { name:"Sneakers", icon:"👟", image:"" },
      { name:"Sports",   icon:"🏃", image:"" },
      { name:"Boots",    icon:"🥾", image:"" },
      { name:"Formal",   icon:"👞", image:"" },
      { name:"Sandals",  icon:"🩴", image:"" },
      { name:"Kids",     icon:"🧒", image:"" }
    ]
  },
  story: {
    eyebrow:"Who we are", title:"More than a", accent:"shoe store.",
    lead:"We're a crew in Kani Mohammadke obsessed with finding pairs that feel as good as they look. From the first drop to the last restock, every shoe is picked with purpose.",
    body:"Whether you're chasing performance, making a statement, or just need something that lasts — we've got a pair with your name on it. Come find us, or shop from wherever you are.",
    btn:"Read our story", handle:"@uk.shoess", handleSub:"10K+ strong on Instagram",
    image:"",
    profileImage:"assets/profile.jpg"
  },
  lookbook: {
    eyebrow:"The Vibe",
    title:"More than",
    accent:"shoes.",
    lead:"A look built around confidence, movement, and detail.",
    cards:[
      { image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80", num:"01", title:"Signature Detail" },
      { image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", num:"02", title:"Bold Energy" },
      { image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80", num:"03", title:"Street Ready" }
    ]
  },
  cta: { eyebrow:"Ready?", title:"Your next pair is waiting.", desc:"Explore the full collection and find the pair that moves with you.", btn:"Shop now" },
  footer: { tagline:"Premium footwear, curated for the streets of Duhok and beyond. Step different.", explore:"Explore", categories:"Categories", visit:"Visit Us", note:"Made for the steps you take." }
};
const CATEGORIES = ["All","Sneakers","Sports","Boots","Formal","Sandals","Kids"];

/* localStorage helpers */
const DB = {
  key:"ukshoes_v1",
  read(){ try{ return JSON.parse(localStorage.getItem(this.key)) || null }catch(e){ return null } },
  write(d){ localStorage.setItem(this.key, JSON.stringify(d)) },
  init(){
    let d = this.read();
    if(!d || !d.products){
      d = { products:ALL_DEFAULT_PRODUCTS, store:DEFAULT_STORE, home:DEFAULT_HOME, orders:[], settings:{ maintenance:false, showFeatured:true } };
      this.write(d);
    } else {
      const imported = window.IMPORTED_PRODUCTS || [];
      const known = new Set(d.products.map(p => p.sourceUrl || p.id));
      const fresh = imported.filter(p => !known.has(p.sourceUrl));
      if(fresh.length){ d.products = [...fresh, ...d.products]; this.write(d) }
      if(!d.home) d.home = JSON.parse(JSON.stringify(DEFAULT_HOME));
      else {
        for(const k of Object.keys(DEFAULT_HOME)){
          if(typeof DEFAULT_HOME[k]==="object" && !Array.isArray(DEFAULT_HOME[k])) d.home[k] = {...DEFAULT_HOME[k], ...(d.home[k]||{})};
          else if(d.home[k]===undefined) d.home[k] = DEFAULT_HOME[k];
        }
        this.write(d);
      }
    }
    return d;
  },
  get(){ return this.init() },
  save(d){ this.write(d) }
};

const money = n => n === 0 ? "Ask for price" : new Intl.NumberFormat("en-US").format(Math.round(n)) + " IQD";

