const $ = (id) => document.getElementById(id);
const catalog = {
  food: {title:"Yemek İhalesi",emoji:"\ud83e\udd58",label:"YEMEK",items:["Kısır", "Adana Kebap", "Mantı", "Suşi", "Lahmacun", "İskender", "Pizza", "Mercimek Çorbası", "Künefe", "Hamburger"]},
  dessert: {title:"Tatlı İhalesi",emoji:"\ud83c\udf70",label:"TATLI",items:["San Sebastian Cheesecake", "Baklava", "Tiramisu", "Profiterol", "Kazandibi", "Magnolia", "Künefe", "Sufle", "Dondurma", "Trileçe"]},
  pizza: {title:"En İyi Pizza",emoji:"\ud83c\udf55",label:"PİZZA MALZEMESİ",items:["Mozzarella", "Taze fesleğen", "San Marzano domates", "Parmesan", "Mantar", "Siyah zeytin", "Sucuk", "Ananas", "Konserve mısır", "Aşırı acı sos"]},
  burger: {title:"En İyi Hamburger",emoji:"\ud83c\udf54",label:"HAMBURGER MALZEMESİ",items:["Dana smash köfte", "Cheddar", "Karamelize soğan", "Turşu", "Gevrek marul", "Özel burger sosu", "Çıtır bacon", "Olgun domates", "Fazla pişmiş köfte", "Bayat peynir"]},
  cuisine: {title:"Dünya Mutfakları",emoji:"\ud83c\udf0d",label:"DÜNYA MUTFAĞI",items:["Japon suşisi", "İtalyan risottosu", "Meksika tacosu", "Tayland pad thai", "Hint butter chicken", "İspanyol paellası", "Gürcü haçapurisi", "Kore bibimbap", "İngiliz jöleli yemeği", "İskandinav surströmming"]},
  istanbul: {title:"İstanbul'da Yaşam",emoji:"\ud83c\udf06",label:"İSTANBUL SEMTİ",items:["Moda", "Bebek", "Nişantaşı", "Caddebostan", "Etiler", "Balat", "Kadıköy", "Bağcılar", "Esenyurt", "Sultangazi"]},
  series: {title:"Türk Dizileri",emoji:"\ud83d\udcfa",label:"TÜRK DİZİSİ",items:["Ezel", "Avrupa Yakası", "Kurtlar Vadisi", "Aşk-ı Memnu", "Behzat Ç.", "Leyla ile Mecnun", "Şahsiyet", "Yargı", "İşler Güçler", "İkinci Bahar"]},
  characters: {title:"Türk Dizi Karakterleri",emoji:"\ud83c\udfad",label:"DİZİ KARAKTERİ",items:["Ezel Bayraktar", "Polat Alemdar", "Süleyman Çakır", "Behzat Ç.", "Bihter Ziyagil", "Burhan Altıntop", "Mecnun Çınar", "Yılmaz karakteri (İşler Güçler)", "Harun (Behzat Ç.)", "Aslı (Avrupa Yakası)"]},
  destinations: {title:"Tatil Rotaları",emoji:"\u2708\ufe0f",label:"TATİL ROTASI",items:["İtalya", "Yunanistan", "Japonya", "Maldivler", "İsviçre", "İspanya", "Tayland", "Hindistan", "İzlanda", "Fas"]},
  animechars: {title:"Anime Karakterleri",emoji:"🍥",label:"ANİME KARAKTERİ",items:["Goku (Dragon Ball)", "Naruto Uzumaki", "Monkey D. Luffy", "Roronoa Zoro", "Itachi Uchiha", "Levi Ackerman", "Satoru Gojo", "Eren Yeager", "Light Yagami", "Vegeta"]},
  wwe: {title:"WWE / SmackDown Güreşçileri",emoji:"🤼",label:"WWE GÜREŞÇİSİ",items:["The Undertaker", "John Cena", "Randy Orton", "Rey Mysterio", "Edge", "Roman Reigns", "Triple H", "The Rock", "Shawn Michaels", "Batista"]},
  anime: {title:"En İyi Animeler",emoji:"🎌",label:"ANİME",items:["Attack on Titan", "Death Note", "One Piece", "Naruto: Shippuden", "Fullmetal Alchemist: Brotherhood", "Hunter x Hunter", "Steins;Gate", "Demon Slayer", "Cowboy Bebop", "Dragon Ball Z"]},
  villains: {title:"En İyi Villain Karakterleri",emoji:"🦹",label:"VILLAIN KARAKTERİ",items:["Joker (The Dark Knight)", "Darth Vader (Star Wars)", "Thanos (Marvel)", "Hannibal Lecter", "Sauron (The Lord of the Rings)", "Lord Voldemort (Harry Potter)"]},
  marvel: {title:"Marvel Savaşı",emoji:"🦸",label:"MARVEL KARAKTERİ",items:["Thor", "Hulk", "Iron Man", "Doctor Strange", "Scarlet Witch", "Thanos", "Captain Marvel", "Loki", "Black Panther", "Spider-Man"]},
  dc: {title:"DC Savaşı",emoji:"🦇",label:"DC KARAKTERİ",items:["Superman", "Batman", "Wonder Woman", "The Flash", "Aquaman", "Darkseid", "Green Lantern", "Shazam", "Martian Manhunter", "Doomsday"]},
  seriesbattle: {title:"Dizi & Film Karakterleri Savaşı",emoji:"🎬",label:"DİZİ / FİLM KARAKTERİ",items:["John Wick", "Geralt of Rivia", "Homelander", "Walter White", "The Terminator", "Sherlock Holmes", "Darth Vader", "Neo (The Matrix)", "Eleven (Stranger Things)", "Jack Reacher"]},
  mythology: {title:"Mitoloji Savaşı",emoji:"⚡",label:"MİTOLOJİK KARAKTER",items:["Zeus", "Poseidon", "Hades", "Athena", "Thor (Norse mythology)", "Odin", "Loki (Norse mythology)", "Ra", "Anubis", "Hercules"]},
  footballlegends: {title:"Futbol Efsaneleri İhalesi",emoji:"⚽",label:"FUTBOLCU",items:["Lionel Messi", "Cristiano Ronaldo", "Pelé", "Diego Maradona", "Zinedine Zidane", "Ronaldinho", "Ronaldo Nazário", "Thierry Henry", "Johan Cruyff", "Kylian Mbappé"]},
  turkishartists: {title:"En İyi Türk Sanatçılar",emoji:"🎤",label:"TÜRK SANATÇI",items:["Tarkan","Sezen Aksu","Barış Manço","Ajda Pekkan","Cem Karaca","Sertab Erener","Şebnem Ferah","Teoman","Kenan Doğulu","MFÖ"]},
  turkishrap: {title:"En İyi Türkçe Rapçiler",emoji:"🎙️",label:"TÜRKÇE RAPÇİ",items:["Ceza","Sagopa Kajmer","Şanışer","Ezhel","Norm Ender","Ben Fero","Gazapizm","Fuat Ergin","Murda","Uzi"]},
  worldrap: {title:"Dünya Rapçileri",emoji:"🌍",label:"DÜNYA RAPÇİSİ",items:["Eminem","Tupac Shakur","The Notorious B.I.G.","Kendrick Lamar","Drake","Jay-Z","Snoop Dogg","Nas","Kanye West","50 Cent"]},
  basketball: {title:"Basketbol Efsaneleri",emoji:"🏀",label:"BASKETBOLCU",items:["Michael Jordan","LeBron James","Kobe Bryant","Stephen Curry","Shaquille O’Neal","Magic Johnson","Larry Bird","Kareem Abdul-Jabbar","Kevin Durant","Tim Duncan"]},
  creators: {title:"YouTuber ve Yayıncılar",emoji:"📹",label:"YOUTUBER / YAYINCI",items:["MrBeast","PewDiePie","Enes Batur","Orkun Işıtmak","Ruhi Çenet","Barış Özcan","Danla Bilic","Jahrein","Elraenn","Pqueen"]},
  hollywood: {title:"Hollywood Yıldızları",emoji:"🎬",label:"HOLLYWOOD YILDIZI",items:["Leonardo DiCaprio","Meryl Streep","Tom Hanks","Brad Pitt","Angelina Jolie","Denzel Washington","Tom Cruise","Julia Roberts","Keanu Reeves","Johnny Depp"]},
};

// Expanded, shuffled auction pools (100+ choices per character/series category).
let auctionPoolData = null;
let auctionPoolDataPromise = null;
async function loadAuctionPoolData(){
  if(!auctionPoolDataPromise){
    auctionPoolDataPromise=fetch('/auction-pools.json',{cache:'force-cache'}).then(response=>response.ok?response.json():null).then(data=>{auctionPoolData=data;if(data&&typeof imagePageMap!=="undefined"){for(const key of ["turkishartists","turkishrap","worldrap","basketball","creators","hollywood"]){const values=[...(data[key]?.popular||[]),...(data[key]?.medium||[])];imagePageMap[key]=Object.fromEntries(values.map(name=>[name,name]));}}return data;}).catch(()=>null);
  }
  return auctionPoolDataPromise;
}
function normalizeAuctionTier(tier){return tier==='discovery'?'medium':(['popular','medium'].includes(tier)?tier:'mixed')}
function chooseLocalAuctionItems(key,tier,recentItems=[]){
  const config=auctionPoolData?.[key];
  if(!config)return shuffle(catalog[key]?.items||catalog.food.items);
  const recent=new Set(Array.isArray(recentItems)?recentItems:[]);
  const fresh=values=>values.filter(item=>!recent.has(item));
  const available=values=>{const unseen=fresh(values);return unseen.length>=Math.min(5,values.length)?unseen:values};
  const normalized=normalizeAuctionTier(tier);
  if(normalized==='popular')return shuffle(available(config.popular)).slice(0,10);
  if(normalized==='medium')return shuffle(available(config.medium)).slice(0,10);
  const popular=available(config.popular), medium=available(config.medium);
  return [...shuffle(popular).slice(0,5),...shuffle(medium).slice(0,5)];
}
const emojiMap = {"Kısır":"🥗","Adana Kebap":"🍢","Mantı":"🥟","Suşi":"🍣","Lahmacun":"🫓","İskender":"🥙","Pizza":"🍕","Mercimek Çorbası":"🍲","Künefe":"🧀","Hamburger":"🍔","San Sebastian Cheesecake":"🍰","Baklava":"🥮","Tiramisu":"☕","Profiterol":"🍫","Kazandibi":"🍮","Magnolia":"🍓","Sufle":"🍫","Dondurma":"🍨","Trileçe":"🍮","Kablosuz kulaklık":"🎧","Mekanik klavye":"⌨️","Akıllı saat":"⌚","Taşınabilir SSD":"💾","Oyun kolu":"🎮","Monitör":"🖥️","Tablet":"📱","Powerbank":"🔋","Mikrofon":"🎙️","Webcam":"📷","Deniz manzaralı otel gecesi":"🏨","Uçak bileti":"✈️","Butik kahvaltı":"🥐","Spa paketi":"🧖","Müze kartı":"🎟️","Tekne turu":"⛵","Şehir içi ulaşım kartı":"🚇","Gurme akşam yemeği":"🍽️","Doğa yürüyüşü turu":"🥾","Konser bileti":"🎫","Mozzarella":"🧀","Taze fesleğen":"🌿","San Marzano domates":"🍅","Parmesan":"🧀","Mantar":"🍄","Siyah zeytin":"🫒","Sucuk":"🥓","Ananas":"🍍","Konserve mısır":"🌽","Aşırı acı sos":"🌶️","Dana smash köfte":"🥩","Cheddar":"🧀","Karamelize soğan":"🧅","Turşu":"🥒","Gevrek marul":"🥬","Özel burger sosu":"🥫","Çıtır bacon":"🥓","Olgun domates":"🍅","Fazla pişmiş köfte":"🥩","Bayat peynir":"🧀","Japon suşisi":"🍣","İtalyan risottosu":"🍚","Meksika tacosu":"🌮","Tayland pad thai":"🍜","Hint butter chicken":"🍛","İspanyol paellası":"🥘","Gürcü haçapurisi":"🧀","Kore bibimbap":"🍲","İngiliz jöleli yemeği":"🍮","İskandinav surströmming":"🐟","Moda":"🌊","Bebek":"⛵","Nişantaşı":"🛍️","Caddebostan":"🏖️","Etiler":"🏙️","Balat":"🏘️","Kadıköy":"🚋","Bağcılar":"🏢","Esenyurt":"🏗️","Sultangazi":"🌳","Ezel":"📺","Avrupa Yakası":"🏙️","Kurtlar Vadisi":"🕶️","Aşk-ı Memnu":"🥀","Behzat Ç.":"🚬","Leyla ile Mecnun":"🌙","Şahsiyet":"🎭","Yargı":"⚖️","İşler Güçler":"🎬","İkinci Bahar":"🌸","Ezel Bayraktar":"🕴️","Polat Alemdar":"🕶️","Süleyman Çakır":"🤵","Bihter Ziyagil":"🌹","Burhan Altıntop":"👔","Mecnun Çınar":"🌙","Yılmaz karakteri (İşler Güçler)":"🎥","Harun (Behzat Ç.)":"🕵️","Aslı (Avrupa Yakası)":"💼","İtalya":"🇮🇹","Yunanistan":"🇬🇷","Japonya":"🇯🇵","Maldivler":"🏝️","İsviçre":"🇨🇭","İspanya":"🇪🇸","Tayland":"🇹🇭","Hindistan":"🇮🇳","İzlanda":"🇮🇸","Fas":"🇲🇦","Goku (Dragon Ball)":"🐉","Naruto Uzumaki":"🍥","Monkey D. Luffy":"🏴‍☠️","Roronoa Zoro":"⚔️","Itachi Uchiha":"🐦‍⬛","Levi Ackerman":"🗡️","Satoru Gojo":"👁️","Eren Yeager":"🪽","Light Yagami":"📓","Vegeta":"💥","The Undertaker":"⚰️","John Cena":"🎺","Randy Orton":"🐍","Rey Mysterio":"🎭","Edge":"🔥","Roman Reigns":"👑","Triple H":"👑","The Rock":"💪","Shawn Michaels":"⭐","Batista":"💥","Attack on Titan":"🪽","Death Note":"📓","One Piece":"🏴‍☠️","Naruto: Shippuden":"🍥","Fullmetal Alchemist: Brotherhood":"⚗️","Hunter x Hunter":"🎣","Steins;Gate":"⌚","Demon Slayer":"⚔️","Cowboy Bebop":"🚀","Dragon Ball Z":"🐉","Joker (The Dark Knight)":"🃏","Darth Vader (Star Wars)":"🌑","Thanos (Marvel)":"💎","Hannibal Lecter":"🎭","Sauron (The Lord of the Rings)":"👁️","Madara Uchiha (Naruto)":"🔥","Sōsuke Aizen (Bleach)":"🌀","Frieza (Dragon Ball)":"👽","Griffith (Berserk)":"🦅","Lord Voldemort (Harry Potter)":"🐍"};
let category = "food", items = [], turn = 0, balance = {A:20,B:20}, collections = {A:[],B:[]}, history = [], source = "demo";
let pendingAuctionCategory = null;
let auctionTiersByCategory = {};
try { auctionTiersByCategory = JSON.parse(localStorage.getItem("bidplay_auction_tiers_by_category") || "{}"); } catch(e) { auctionTiersByCategory = {}; }
function getCategoryTier(key){ return normalizeAuctionTier(auctionTiersByCategory[key] || "mixed"); }
function setCategoryTier(key,tier){ auctionTiersByCategory[key]=tier; try{localStorage.setItem("bidplay_auction_tiers_by_category",JSON.stringify(auctionTiersByCategory));}catch(e){} }
function openAuctionPoolChooser(key){
  pendingAuctionCategory=key;
  const cfg=catalog[key];
  $("auctionPoolTitle").textContent=cfg ? cfg.title+" · Havuzunu seç" : "İhale havuzunu seç";
  $("auctionPoolDescription").textContent="Bu tercih yalnızca "+(cfg?.title||"bu kategori")+" için kaydedilir. Diğer ihalelerde farklı havuz seçebilirsin.";
  const selected=getCategoryTier(key);
  document.querySelectorAll('input[name="auctionPoolChoice"]').forEach(r=>r.checked=r.value===selected);
  $("auctionPoolModal").classList.remove("hidden"); document.body.style.overflow="hidden";
}
function closeAuctionPoolChooser(){ $("auctionPoolModal").classList.add("hidden"); pendingAuctionCategory=null; if($("gameModal").classList.contains("hidden")) document.body.style.overflow=""; }

const shuffle = a => [...a].sort(() => Math.random() - .5);
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2300)}
function maxSpend(player){return balance[player]}
function price(){let n=Math.floor(Number($("priceInput").value));if(!Number.isFinite(n))n=1;return Math.max(1,Math.min(20,n))}
function setPrice(n){$("priceInput").value=Math.max(1,Math.min(20,Math.floor(n)||1));render()}

const imageCache = new Map(); let imageRequestToken = 0;
// Exact encyclopedia page names prevent broad image searches from returning cosplay or unrelated photos.
const imagePageMap = {
  food: {"Kısır":"Kisir","Adana Kebap":"Adana kebabı","Mantı":"Manti (food)","Suşi":"Sushi","Lahmacun":"Lahmacun","İskender":"İskender kebap","Pizza":"Pizza","Mercimek Çorbası":"Lentil soup","Künefe":"Knafeh","Hamburger":"Hamburger"},
  dessert: {"San Sebastian Cheesecake":"Basque cheesecake","Baklava":"Baklava","Tiramisu":"Tiramisu","Profiterol":"Profiterole","Kazandibi":"Kazandibi","Magnolia":"Magnolia pudding","Künefe":"Knafeh","Sufle":"Chocolate soufflé","Dondurma":"Dondurma","Trileçe":"Tres leches cake"},
  pizza: {"Mozzarella":"Mozzarella","Taze fesleğen":"Basil","San Marzano domates":"San Marzano tomato","Parmesan":"Parmigiano-Reggiano","Mantar":"Mushroom","Siyah zeytin":"Olive","Sucuk":"Sucuk","Ananas":"Pineapple","Konserve mısır":"Sweet corn","Aşırı acı sos":"Hot sauce"},
  burger: {"Dana smash köfte":"Ground beef","Cheddar":"Cheddar cheese","Karamelize soğan":"Caramelized onion","Turşu":"Pickled cucumber","Gevrek marul":"Lettuce","Özel burger sosu":"Hamburger sauce","Çıtır bacon":"Bacon","Olgun domates":"Tomato","Fazla pişmiş köfte":"Hamburger","Bayat peynir":"Cheese"},
  cuisine: {"Japon suşisi":"Sushi","İtalyan risottosu":"Risotto","Meksika tacosu":"Taco","Tayland pad thai":"Pad thai","Hint butter chicken":"Butter chicken","İspanyol paellası":"Paella","Gürcü haçapurisi":"Khachapuri","Kore bibimbap":"Bibimbap","İngiliz jöleli yemeği":"Jelly (dessert)","İskandinav surströmming":"Surströmming"},
  istanbul: {"Moda":"Moda, Istanbul","Bebek":"Bebek, Istanbul","Nişantaşı":"Nişantaşı","Caddebostan":"Caddebostan","Etiler":"Etiler","Balat":"Balat, Istanbul","Kadıköy":"Kadıköy","Bağcılar":"Bağcılar","Esenyurt":"Esenyurt","Sultangazi":"Sultangazi"},
  series: {"Ezel":"Ezel (TV series)","Avrupa Yakası":"Avrupa Yakası","Kurtlar Vadisi":"Valley of the Wolves","Aşk-ı Memnu":"Aşk-ı Memnu (2008 TV series)","Behzat Ç.":"Behzat Ç. Bir Ankara Polisiyesi","Leyla ile Mecnun":"Leyla ile Mecnun","Şahsiyet":"Persona (TV series)","Yargı":"Yargı (TV series)","İşler Güçler":"İşler Güçler","İkinci Bahar":"İkinci Bahar"},
  characters: {"Ezel Bayraktar":"Ezel Bayraktar","Polat Alemdar":"Polat Alemdar","Süleyman Çakır":"Süleyman Çakır","Behzat Ç.":"Behzat Ç. (character)","Bihter Ziyagil":"Bihter Ziyagil","Burhan Altıntop":"Burhan Altıntop","Mecnun Çınar":"Mecnun Çınar","Yılmaz karakteri (İşler Güçler)":"İşler Güçler","Harun (Behzat Ç.)":"Behzat Ç.","Aslı (Avrupa Yakası)":"Avrupa Yakası"},
  destinations: {"İtalya":"Italy","Yunanistan":"Greece","Japonya":"Japan","Maldivler":"Maldives","İsviçre":"Switzerland","İspanya":"Spain","Tayland":"Thailand","Hindistan":"India","İzlanda":"Iceland","Fas":"Morocco"},
  animechars: {"Goku (Dragon Ball)":"Son Goku","Naruto Uzumaki":"Naruto Uzumaki","Monkey D. Luffy":"Monkey D. Luffy","Roronoa Zoro":"Roronoa Zoro","Itachi Uchiha":"Itachi Uchiha","Levi Ackerman":"Levi Ackerman","Satoru Gojo":"Satoru Gojo","Eren Yeager":"Eren Yeager","Light Yagami":"Light Yagami","Vegeta":"Vegeta"},
  wwe: {"The Undertaker":"The Undertaker","John Cena":"John Cena","Randy Orton":"Randy Orton","Rey Mysterio":"Rey Mysterio","Edge":"Edge (wrestler)","Roman Reigns":"Roman Reigns","Triple H":"Triple H","The Rock":"Dwayne Johnson","Shawn Michaels":"Shawn Michaels","Batista":"Dave Bautista"},
  anime: {"Attack on Titan":"Attack on Titan","Death Note":"Death Note","One Piece":"One Piece","Naruto: Shippuden":"Naruto: Shippuden","Fullmetal Alchemist: Brotherhood":"Fullmetal Alchemist: Brotherhood","Hunter x Hunter":"Hunter × Hunter","Steins;Gate":"Steins;Gate","Demon Slayer":"Demon Slayer: Kimetsu no Yaiba","Cowboy Bebop":"Cowboy Bebop","Dragon Ball Z":"Dragon Ball Z"},
  villains: {"Joker (The Dark Knight)":"Joker (The Dark Knight)","Darth Vader (Star Wars)":"Darth Vader","Thanos (Marvel)":"Thanos","Hannibal Lecter":"Hannibal Lecter","Sauron (The Lord of the Rings)":"Sauron","Lord Voldemort (Harry Potter)":"Lord Voldemort"},
  marvel: {"Thor":"Thor (Marvel Comics)","Hulk":"Hulk (comics)","Iron Man":"Iron Man","Doctor Strange":"Doctor Strange","Scarlet Witch":"Scarlet Witch","Thanos":"Thanos","Captain Marvel":"Carol Danvers","Loki":"Loki (Marvel Comics)","Black Panther":"Black Panther (character)","Spider-Man":"Spider-Man"},
  dc: {"Superman":"Superman","Batman":"Batman","Wonder Woman":"Wonder Woman","The Flash":"Flash (DC Comics)","Aquaman":"Aquaman","Darkseid":"Darkseid","Green Lantern":"Green Lantern","Shazam":"Shazam (DC Comics)","Martian Manhunter":"Martian Manhunter","Doomsday":"Doomsday (DC Comics)"},
  seriesbattle: {"John Wick":"John Wick (character)","Geralt of Rivia":"Geralt of Rivia","Homelander":"Homelander (The Boys)","Walter White":"Walter White (Breaking Bad)","The Terminator":"The Terminator (character)","Sherlock Holmes":"Sherlock Holmes","Darth Vader":"Darth Vader","Neo (The Matrix)":"Neo (The Matrix)","Eleven (Stranger Things)":"Eleven (Stranger Things)","Jack Reacher":"Jack Reacher"},
  mythology: {"Zeus":"Zeus","Poseidon":"Poseidon","Hades":"Hades","Athena":"Athena","Thor (Norse mythology)":"Thor","Odin":"Odin","Loki (Norse mythology)":"Loki","Ra":"Ra","Anubis":"Anubis","Hercules":"Heracles"},
  footballlegends: {"Lionel Messi":"Lionel Messi","Cristiano Ronaldo":"Cristiano Ronaldo","Pelé":"Pelé","Diego Maradona":"Diego Maradona","Zinedine Zidane":"Zinedine Zidane","Ronaldinho":"Ronaldinho","Ronaldo Nazário":"Ronaldo (Brazilian footballer)","Thierry Henry":"Thierry Henry","Johan Cruyff":"Johan Cruyff","Kylian Mbappé":"Kylian Mbappé"}
};
const imageSearchContext = {
  food:"food dish", dessert:"dessert", pizza:"pizza ingredient", burger:"hamburger ingredient", cuisine:"food dish",
  istanbul:"Istanbul neighborhood", series:"Turkish television series", characters:"Turkish television character",
  destinations:"travel destination", animechars:"anime character", wwe:"professional wrestler", anime:"anime series",
  villains:"fictional villain", marvel:"Marvel Comics character", dc:"DC Comics character", seriesbattle:"film or television character",
  mythology:"mythological figure", footballlegends:"footballer", turkishartists:"Turkish singer musician", turkishrap:"Turkish rapper", worldrap:"rapper hip hop artist", basketball:"basketball player", creators:"YouTuber streamer", hollywood:"Hollywood actor actress"
};
const imageFallbackPage = {
  food:"Food", dessert:"Dessert", pizza:"Pizza", burger:"Hamburger", cuisine:"Cuisine", istanbul:"Istanbul",
  series:"Television", characters:"Television", destinations:"Tourism", animechars:"Anime",
  wwe:"Professional wrestling", anime:"Anime", villains:"Villain", marvel:"Spider-Man", dc:"DC Comics",
  seriesbattle:"Film", mythology:"Legend", footballlegends:"Association football", turkishartists:"Singer", turkishrap:"Turkish hip hop", worldrap:"Rapper (musician)", basketball:"Basketball", creators:"YouTube", hollywood:"Actor"
};
function normalizeImageText(value){
  return String(value).toLocaleLowerCase("tr-TR").replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
}
async function fetchWikipediaThumbnail(page){
  if(!page)return null;
  const response=await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page)}`,{headers:{Accept:"application/json"}});
  if(!response.ok)return null;
  const data=await response.json();
  return data.thumbnail?.source||null;
}
async function searchWikipediaThumbnail(name,key){
  const context=imageSearchContext[key]||"";
  const queries=[name,`${name} ${context}`.trim()];
  const ignored=new Set(["the","and","of","in","character","series","film","television","food","dish","turkish","best"]);
  const terms=normalizeImageText(name).split(" ").filter(term=>term.length>2&&!ignored.has(term));
  for(const query of [...new Set(queries)]){
    const params=new URLSearchParams({action:"query",generator:"search",gsrsearch:query,gsrnamespace:"0",gsrlimit:"8",prop:"pageimages",piprop:"thumbnail",pithumbsize:"900",format:"json",origin:"*"});
    const response=await fetch(`https://en.wikipedia.org/w/api.php?${params}`,{headers:{Accept:"application/json"}});
    if(!response.ok)continue;
    const data=await response.json();
    const pages=Object.values(data.query?.pages||{}).filter(page=>page.thumbnail?.source);
    const ranked=pages.map(page=>{
      const title=normalizeImageText(page.title);
      const matches=terms.filter(term=>title.split(" ").includes(term));
      return {page,score:terms.length?matches.length/terms.length:0};
    }).filter(result=>result.score>=0.5).sort((a,b)=>b.score-a.score);
    if(ranked.length)return ranked[0].page.thumbnail.source;
  }
  return null;
}
async function loadAuctionImage(name, key){
  const img=$("itemImage"), emoji=$("itemEmoji"); if(!img||!emoji)return;
  const token=++imageRequestToken; img.classList.add("hidden"); img.removeAttribute("src"); emoji.classList.remove("hidden");
  if(!name)return;
  try {
    const cacheKey=`${key}:${name}`;
    let url=imageCache.get(cacheKey);
    if(url===undefined){
      const page=imagePageMap[key]?.[name];
      try{url=await fetchWikipediaThumbnail(page)}catch(e){}
      if(!url)try{url=await searchWikipediaThumbnail(name,key)}catch(e){}
      if(!url)try{url=await fetchWikipediaThumbnail(imageFallbackPage[key])}catch(e){}
      if(url)imageCache.set(cacheKey,url);
    }
    if(token!==imageRequestToken)return;
    if(url){img.src=url;img.alt=name;img.classList.remove("hidden");emoji.classList.add("hidden");}
  } catch(e) { /* Keep the item label visible when the image service is unavailable. */ }
}
function render(){
  const done=turn>=10, current=items[turn];
  $("modalTitle").textContent=catalog[category]?.title || "Sürpriz İhale";
  $("balanceA").textContent=`$${balance.A.toFixed(2)}`;$("balanceB").textContent=`$${balance.B.toFixed(2)}`;
  $("countA").textContent=`${collections.A.length} / 5 ürün`;$("countB").textContent=`${collections.B.length} / 5 ürün`;
  $("collectionCountA").textContent=`${collections.A.length}/5`;$("collectionCountB").textContent=`${collections.B.length}/5`;
  $("progressA").style.width=`${collections.A.length*20}%`;$("progressB").style.width=`${collections.B.length*20}%`;
  $("roundProgress").style.width=`${turn*10}%`;
  $("roundLabel").textContent=done?"10 TUR TAMAMLANDI":`TUR ${turn+1} / 10`;
  $("itemName").textContent=done?"İhaleler tamamlandı":current;
  loadAuctionImage(done?"":current, category);
  $("itemEmoji").textContent=done?"🏆":(emojiMap[current]||catalog[category]?.emoji||"🎁");
  $("itemCategory").textContent=catalog[category]?.label||"SÜRPRİZ";
  $("priceInput").disabled=done;$("minusPrice").disabled=done||price()<=1;$("plusPrice").disabled=done||price()>=20;
  const p=price(), aok=!done&&collections.A.length<5&&p<=maxSpend("A"), bok=!done&&collections.B.length<5&&p<=maxSpend("B");
  $("sellA").disabled=!aok;$("sellB").disabled=!bok;
  if($("freeA")){ $("freeA").disabled=done||collections.A.length>=5||balance.A>0; $("freeA").textContent=balance.A<=0?"A’ya ücretsiz ver · $0":"A’nın bütçesi bitince açılır"; }
  if($("freeB")){ $("freeB").disabled=done||collections.B.length>=5||balance.B>0; $("freeB").textContent=balance.B<=0?"B’ye ücretsiz ver · $0":"B’nin bütçesi bitince açılır"; }
  $("sellA").innerHTML=`A'ya sat <b>$${p}</b>`;$("sellB").innerHTML=`B'ye sat <b>$${p}</b>`;
  $("priceHint").textContent=done?"Yeni bir ihale başlatabilirsin.":`A için üst sınır $${Math.max(0,maxSpend("A"))} · B için üst sınır $${Math.max(0,maxSpend("B"))}`;
  $("listA").innerHTML=collections.A.map(x=>`<li>✓ ${escapeHtml(x)}</li>`).join("")||'<li class="empty">Henüz ürün yok</li>';
  $("listB").innerHTML=collections.B.map(x=>`<li>✓ ${escapeHtml(x)}</li>`).join("")||'<li class="empty">Henüz ürün yok</li>';
  $("historyList").innerHTML=history.map(h=>`<div><span>${h.round}. ${escapeHtml(h.item)} → ${h.player}</span><b>$${h.price}</b></div>`).join("");
  $("finishPanel").classList.toggle("hidden",!done);$("itemCard").classList.toggle("hidden",done);$("price-panel")?.classList.toggle("hidden",done);
  document.querySelector(".price-panel").classList.toggle("hidden",done);document.querySelector(".sell-actions").classList.toggle("hidden",done);
  $("sourceLabel").textContent=source==="ai"?"✦ AI tarafından oluşturuldu":source==="fallback"?"✦ Hazır içerik havuzu (AI yedeği)":source==="local"?"✦ Cihazındaki hazır içerik havuzu":"✦ Hazır içerik havuzu";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function startGame(key, chosenTier){
  category=key==="surprise"?shuffle(Object.keys(catalog))[0]:key;
  const tier=normalizeAuctionTier(chosenTier || getCategoryTier(category));
  setCategoryTier(category,tier);
  await loadAuctionPoolData();
  const recentKey="bidplay_recent_auction_v2";
  const recentBucket=category+":"+tier;
  let recent={};try{recent=JSON.parse(localStorage.getItem(recentKey)||"{}")}catch(e){recent={}}
  const recentItems=Array.isArray(recent[recentBucket])?recent[recentBucket]:[];
  items=chooseLocalAuctionItems(category,tier,recentItems);source="local";
  try{const r=await fetch("/api/generate-auction",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category,tier,recentItems})});if(r.ok){const data=await r.json();if(Array.isArray(data.items)&&data.items.length===10){items=data.items;source=data.source||"curated";}}}
  catch(e){/* Bundled category pools keep Android playable without the API. */}
  recent[recentBucket]=[...items,...recentItems].filter((x,i,a)=>a.indexOf(x)===i).slice(0,40);
  try{localStorage.setItem(recentKey,JSON.stringify(recent))}catch(e){}
  turn=0;balance={A:20,B:20};collections={A:[],B:[]};history=[];
  $("gameModal").classList.remove("hidden");document.body.style.overflow="hidden";setPrice(1);render();
}
function awardItem(player, amount){
  const p=Math.max(0,Math.floor(Number(amount)||0));
  if(turn>=10||collections[player].length>=5||p>balance[player]){showToast("Bu oyuncu bu ürünü bu şekilde alamıyor.");return}
  const item=items[turn];balance[player]-=p;collections[player].push(item);history.push({round:turn+1,item,player,price:p});turn++;
  setPrice(1);render();
  if(turn===10){showToast("İhaleler tamamlandı! Koleksiyonlar hazır.");}
  else showToast(p===0?`${item}, ${player} oyuncusuna ücretsiz verildi.`:`${item}, ${player} oyuncusuna $${p} karşılığında satıldı.`);
}
function sell(player){awardItem(player,price())}
function giveFree(player){awardItem(player,0)}
function showCategory(which){
  $("gameCategories").classList.add("hidden");
  $("games").classList.toggle("hidden",which!=="auction");
  $("partyGames").classList.toggle("hidden",which!=="party");
  const target=which==="auction"?$("games"):$("partyGames");
  window.scrollTo({left:0,top:target.getBoundingClientRect().top+window.scrollY,behavior:"smooth"});
}
document.querySelectorAll("[data-open-category]").forEach(button=>button.addEventListener("click",()=>showCategory(button.dataset.openCategory)));
document.querySelectorAll("[data-category-back]").forEach(button=>button.addEventListener("click",()=>{
  $("games").classList.add("hidden");$("partyGames").classList.add("hidden");$("gameCategories").classList.remove("hidden");
  window.scrollTo({left:0,top:$("gameCategories").getBoundingClientRect().top+window.scrollY,behavior:"smooth"});
}));
document.querySelectorAll(".game-card[data-category]").forEach(card=>card.addEventListener("click",()=>{document.querySelectorAll(".game-card").forEach(c=>c.classList.remove("selected"));card.classList.add("selected");openAuctionPoolChooser(card.dataset.category)}));
$("auctionPoolStart").addEventListener("click",()=>{if(!pendingAuctionCategory)return;const key=pendingAuctionCategory;const tier=document.querySelector('input[name="auctionPoolChoice"]:checked')?.value||"mixed";setCategoryTier(key,tier);closeAuctionPoolChooser();startGame(key,tier)});
$("auctionPoolClose").addEventListener("click",closeAuctionPoolChooser);
$("auctionPoolCancel").addEventListener("click",closeAuctionPoolChooser);
$("auctionPoolModal").addEventListener("click",e=>{if(e.target===$("auctionPoolModal"))closeAuctionPoolChooser()});
$("quickStart").addEventListener("click",()=>$("gameCategories").scrollIntoView({behavior:"smooth",block:"start"}));
$("surpriseStart").addEventListener("click",()=>openAuctionPoolChooser(shuffle(Object.keys(catalog))[0]));
$("closeModal").addEventListener("click",()=>{$("gameModal").classList.add("hidden");document.body.style.overflow=""});
$("gameModal").addEventListener("click",e=>{if(e.target===$("gameModal")){$("gameModal").classList.add("hidden");document.body.style.overflow=""}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("auctionPoolModal").classList.contains("hidden")){closeAuctionPoolChooser();return;}if(e.key==="Escape"&&!$("gameModal").classList.contains("hidden")){$("gameModal").classList.add("hidden");document.body.style.overflow=""}});
$("minusPrice").addEventListener("click",()=>setPrice(price()-1));$("plusPrice").addEventListener("click",()=>setPrice(price()+1));
$("priceInput").addEventListener("input",()=>{const n=Number($("priceInput").value);if(n>20)$("priceInput").value=20;render()});
$("priceInput").addEventListener("blur",()=>setPrice(price()));
$("sellA").addEventListener("click",()=>sell("A"));$("sellB").addEventListener("click",()=>sell("B"));
$("freeA")?.addEventListener("click",()=>giveFree("A"));$("freeB")?.addEventListener("click",()=>giveFree("B"));
$("historyToggle").addEventListener("click",()=>$("historyList").classList.toggle("hidden"));
$("resetGame").addEventListener("click",async()=>{const tier=getCategoryTier(category);turn=0;balance={A:20,B:20};collections={A:[],B:[]};history=[];items=shuffle(catalog[category].items);source="demo";try{const r=await fetch("/api/generate-auction",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category,tier,recentItems:[]})});if(r.ok){const data=await r.json();if(Array.isArray(data.items)&&data.items.length===10){items=data.items;source=data.source||"curated"}}}catch(e){}setPrice(1);render();showToast("Oyun seçtiğin havuzla sıfırlandı.")});
$("newGame").addEventListener("click",()=>startGame(category));
