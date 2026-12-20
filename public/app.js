const $ = (id) => document.getElementById(id);
const catalog = {
  food: {title:"Yemek İhalesi",emoji:"\ud83e\udd58",label:"YEMEK",items:["Kısır", "Adana Kebap", "Mantı", "Suşi", "Lahmacun", "İskender", "Pizza", "Mercimek Çorbası", "Künefe", "Hamburger"]},
  dessert: {title:"Tatlı İhalesi",emoji:"\ud83c\udf70",label:"TATLI",items:["San Sebastian Cheesecake", "Baklava", "Tiramisu", "Profiterol", "Kazandibi", "Magnolia", "Künefe", "Sufle", "Dondurma", "Trileçe"]},
  tech: {title:"Teknoloji İhalesi",emoji:"\ud83c\udfa7",label:"TEKNOLOJİ",items:["Kablosuz kulaklık", "Mekanik klavye", "Akıllı saat", "Taşınabilir SSD", "Oyun kolu", "Monitör", "Tablet", "Powerbank", "Mikrofon", "Webcam"]},
  travel: {title:"Seyahat İhalesi",emoji:"\ud83c\udf34",label:"SEYAHAT",items:["Deniz manzaralı otel gecesi", "Uçak bileti", "Butik kahvaltı", "Spa paketi", "Müze kartı", "Tekne turu", "Şehir içi ulaşım kartı", "Gurme akşam yemeği", "Doğa yürüyüşü turu", "Konser bileti"]},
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
  villains: {title:"En İyi Villain Karakterleri",emoji:"🦹",label:"VILLAIN KARAKTERİ",items:["Joker (The Dark Knight)", "Darth Vader (Star Wars)", "Thanos (Marvel)", "Hannibal Lecter", "Sauron (The Lord of the Rings)", "Madara Uchiha (Naruto)", "Sōsuke Aizen (Bleach)", "Frieza (Dragon Ball)", "Griffith (Berserk)", "Lord Voldemort (Harry Potter)"]},
  marvel: {title:"Marvel Savaşı",emoji:"🦸",label:"MARVEL KARAKTERİ",items:["Thor", "Hulk", "Iron Man", "Doctor Strange", "Scarlet Witch", "Thanos", "Captain Marvel", "Loki", "Black Panther", "Spider-Man"]},
  dc: {title:"DC Savaşı",emoji:"🦇",label:"DC KARAKTERİ",items:["Superman", "Batman", "Wonder Woman", "The Flash", "Aquaman", "Darkseid", "Green Lantern", "Shazam", "Martian Manhunter", "Doomsday"]},
  animebattle: {title:"Anime Evrenleri Savaşı",emoji:"⚔️",label:"ANİME KARAKTERİ",items:["Goku", "Saitama", "Naruto Uzumaki", "Satoru Gojo", "Monkey D. Luffy", "Ichigo Kurosaki", "Madara Uchiha", "Levi Ackerman", "Eren Yeager", "Vegeta"]},
  seriesbattle: {title:"Dizi & Film Karakterleri Savaşı",emoji:"🎬",label:"DİZİ / FİLM KARAKTERİ",items:["John Wick", "Geralt of Rivia", "Homelander", "Walter White", "The Terminator", "Sherlock Holmes", "Darth Vader", "Neo (The Matrix)", "Eleven (Stranger Things)", "Jack Reacher"]},
  wwebattle: {title:"Güreş Efsaneleri İhalesi",emoji:"🤼",label:"WWE EFSANESİ",items:["The Undertaker", "Stone Cold Steve Austin", "The Rock", "John Cena", "Hulk Hogan", "Shawn Michaels", "Triple H", "Brock Lesnar", "Randy Orton", "Roman Reigns"]},
  mythology: {title:"Mitoloji Savaşı",emoji:"⚡",label:"MİTOLOJİK KARAKTER",items:["Zeus", "Poseidon", "Hades", "Athena", "Thor (Norse mythology)", "Odin", "Loki (Norse mythology)", "Ra", "Anubis", "Hercules"]},
  footballlegends: {title:"Futbol Efsaneleri İhalesi",emoji:"⚽",label:"FUTBOLCU",items:["Lionel Messi", "Cristiano Ronaldo", "Pelé", "Diego Maradona", "Zinedine Zidane", "Ronaldinho", "Ronaldo Nazário", "Thierry Henry", "Johan Cruyff", "Kylian Mbappé"]}
};
const emojiMap = {"Kısır":"🥗","Adana Kebap":"🍢","Mantı":"🥟","Suşi":"🍣","Lahmacun":"🫓","İskender":"🥙","Pizza":"🍕","Mercimek Çorbası":"🍲","Künefe":"🧀","Hamburger":"🍔","San Sebastian Cheesecake":"🍰","Baklava":"🥮","Tiramisu":"☕","Profiterol":"🍫","Kazandibi":"🍮","Magnolia":"🍓","Sufle":"🍫","Dondurma":"🍨","Trileçe":"🍮","Kablosuz kulaklık":"🎧","Mekanik klavye":"⌨️","Akıllı saat":"⌚","Taşınabilir SSD":"💾","Oyun kolu":"🎮","Monitör":"🖥️","Tablet":"📱","Powerbank":"🔋","Mikrofon":"🎙️","Webcam":"📷","Deniz manzaralı otel gecesi":"🏨","Uçak bileti":"✈️","Butik kahvaltı":"🥐","Spa paketi":"🧖","Müze kartı":"🎟️","Tekne turu":"⛵","Şehir içi ulaşım kartı":"🚇","Gurme akşam yemeği":"🍽️","Doğa yürüyüşü turu":"🥾","Konser bileti":"🎫","Mozzarella":"🧀","Taze fesleğen":"🌿","San Marzano domates":"🍅","Parmesan":"🧀","Mantar":"🍄","Siyah zeytin":"🫒","Sucuk":"🥓","Ananas":"🍍","Konserve mısır":"🌽","Aşırı acı sos":"🌶️","Dana smash köfte":"🥩","Cheddar":"🧀","Karamelize soğan":"🧅","Turşu":"🥒","Gevrek marul":"🥬","Özel burger sosu":"🥫","Çıtır bacon":"🥓","Olgun domates":"🍅","Fazla pişmiş köfte":"🥩","Bayat peynir":"🧀","Japon suşisi":"🍣","İtalyan risottosu":"🍚","Meksika tacosu":"🌮","Tayland pad thai":"🍜","Hint butter chicken":"🍛","İspanyol paellası":"🥘","Gürcü haçapurisi":"🧀","Kore bibimbap":"🍲","İngiliz jöleli yemeği":"🍮","İskandinav surströmming":"🐟","Moda":"🌊","Bebek":"⛵","Nişantaşı":"🛍️","Caddebostan":"🏖️","Etiler":"🏙️","Balat":"🏘️","Kadıköy":"🚋","Bağcılar":"🏢","Esenyurt":"🏗️","Sultangazi":"🌳","Ezel":"📺","Avrupa Yakası":"🏙️","Kurtlar Vadisi":"🕶️","Aşk-ı Memnu":"🥀","Behzat Ç.":"🚬","Leyla ile Mecnun":"🌙","Şahsiyet":"🎭","Yargı":"⚖️","İşler Güçler":"🎬","İkinci Bahar":"🌸","Ezel Bayraktar":"🕴️","Polat Alemdar":"🕶️","Süleyman Çakır":"🤵","Bihter Ziyagil":"🌹","Burhan Altıntop":"👔","Mecnun Çınar":"🌙","Yılmaz karakteri (İşler Güçler)":"🎥","Harun (Behzat Ç.)":"🕵️","Aslı (Avrupa Yakası)":"💼","İtalya":"🇮🇹","Yunanistan":"🇬🇷","Japonya":"🇯🇵","Maldivler":"🏝️","İsviçre":"🇨🇭","İspanya":"🇪🇸","Tayland":"🇹🇭","Hindistan":"🇮🇳","İzlanda":"🇮🇸","Fas":"🇲🇦","Goku (Dragon Ball)":"🐉","Naruto Uzumaki":"🍥","Monkey D. Luffy":"🏴‍☠️","Roronoa Zoro":"⚔️","Itachi Uchiha":"🐦‍⬛","Levi Ackerman":"🗡️","Satoru Gojo":"👁️","Eren Yeager":"🪽","Light Yagami":"📓","Vegeta":"💥","The Undertaker":"⚰️","John Cena":"🎺","Randy Orton":"🐍","Rey Mysterio":"🎭","Edge":"🔥","Roman Reigns":"👑","Triple H":"👑","The Rock":"💪","Shawn Michaels":"⭐","Batista":"💥","Attack on Titan":"🪽","Death Note":"📓","One Piece":"🏴‍☠️","Naruto: Shippuden":"🍥","Fullmetal Alchemist: Brotherhood":"⚗️","Hunter x Hunter":"🎣","Steins;Gate":"⌚","Demon Slayer":"⚔️","Cowboy Bebop":"🚀","Dragon Ball Z":"🐉","Joker (The Dark Knight)":"🃏","Darth Vader (Star Wars)":"🌑","Thanos (Marvel)":"💎","Hannibal Lecter":"🎭","Sauron (The Lord of the Rings)":"👁️","Madara Uchiha (Naruto)":"🔥","Sōsuke Aizen (Bleach)":"🌀","Frieza (Dragon Ball)":"👽","Griffith (Berserk)":"🦅","Lord Voldemort (Harry Potter)":"🐍"};
let category = "food", items = [], turn = 0, balance = {A:20,B:20}, collections = {A:[],B:[]}, history = [], source = "demo";
const shuffle = a => [...a].sort(() => Math.random() - .5);
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2300)}
function maxSpend(player){const remaining=5-collections[player].length-1;return balance[player]-Math.max(0,remaining)}
function price(){let n=Math.floor(Number($("priceInput").value));if(!Number.isFinite(n))n=1;return Math.max(1,Math.min(20,n))}
function setPrice(n){$("priceInput").value=Math.max(1,Math.min(20,Math.floor(n)||1));render()}

const imageCache = new Map(); let imageRequestToken = 0;
// Exact encyclopedia page names prevent broad image searches from returning cosplay or unrelated photos.
const imagePageMap = {
  food: {"Kısır":"Kisir","Adana Kebap":"Adana kebabı","Mantı":"Manti (food)","Suşi":"Sushi","Lahmacun":"Lahmacun","İskender":"İskender kebap","Pizza":"Pizza","Mercimek Çorbası":"Lentil soup","Künefe":"Knafeh","Hamburger":"Hamburger"},
  dessert: {"San Sebastian Cheesecake":"Basque cheesecake","Baklava":"Baklava","Tiramisu":"Tiramisu","Profiterol":"Profiterole","Kazandibi":"Kazandibi","Magnolia":"Magnolia pudding","Künefe":"Knafeh","Sufle":"Chocolate soufflé","Dondurma":"Dondurma","Trileçe":"Tres leches cake"},
  tech: {"Kablosuz kulaklık":"Wireless headphones","Mekanik klavye":"Computer keyboard","Akıllı saat":"Smartwatch","Taşınabilir SSD":"Solid-state drive","Oyun kolu":"Game controller","Monitör":"Computer monitor","Tablet":"Tablet computer","Powerbank":"Power bank","Mikrofon":"Microphone","Webcam":"Webcam"},
  travel: {"Deniz manzaralı otel gecesi":"Hotel","Uçak bileti":"Air travel","Butik kahvaltı":"Breakfast","Spa paketi":"Spa","Müze kartı":"Museum","Tekne turu":"Boat tour","Şehir içi ulaşım kartı":"Public transport","Gurme akşam yemeği":"Fine dining","Doğa yürüyüşü turu":"Hiking","Konser bileti":"Concert"},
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
  villains: {"Joker (The Dark Knight)":"Joker (The Dark Knight)","Darth Vader (Star Wars)":"Darth Vader","Thanos (Marvel)":"Thanos","Hannibal Lecter":"Hannibal Lecter","Sauron (The Lord of the Rings)":"Sauron","Madara Uchiha (Naruto)":"Madara Uchiha","Sōsuke Aizen (Bleach)":"Sōsuke Aizen","Frieza (Dragon Ball)":"Frieza","Griffith (Berserk)":"Griffith (Berserk)","Lord Voldemort (Harry Potter)":"Lord Voldemort"},
  marvel: {"Thor":"Thor (Marvel Comics)","Hulk":"Hulk (comics)","Iron Man":"Iron Man","Doctor Strange":"Doctor Strange","Scarlet Witch":"Scarlet Witch","Thanos":"Thanos","Captain Marvel":"Carol Danvers","Loki":"Loki (Marvel Comics)","Black Panther":"Black Panther (character)","Spider-Man":"Spider-Man"},
  dc: {"Superman":"Superman","Batman":"Batman","Wonder Woman":"Wonder Woman","The Flash":"Flash (DC Comics)","Aquaman":"Aquaman","Darkseid":"Darkseid","Green Lantern":"Green Lantern","Shazam":"Shazam (DC Comics)","Martian Manhunter":"Martian Manhunter","Doomsday":"Doomsday (DC Comics)"},
  animebattle: {"Goku":"Son Goku","Saitama":"Saitama (One-Punch Man)","Naruto Uzumaki":"Naruto Uzumaki","Satoru Gojo":"Satoru Gojo","Monkey D. Luffy":"Monkey D. Luffy","Ichigo Kurosaki":"Ichigo Kurosaki","Madara Uchiha":"Madara Uchiha","Levi Ackerman":"Levi Ackerman","Eren Yeager":"Eren Yeager","Vegeta":"Vegeta"},
  seriesbattle: {"John Wick":"John Wick (character)","Geralt of Rivia":"Geralt of Rivia","Homelander":"Homelander (The Boys)","Walter White":"Walter White (Breaking Bad)","The Terminator":"The Terminator (character)","Sherlock Holmes":"Sherlock Holmes","Darth Vader":"Darth Vader","Neo (The Matrix)":"Neo (The Matrix)","Eleven (Stranger Things)":"Eleven (Stranger Things)","Jack Reacher":"Jack Reacher"},
  wwebattle: {"The Undertaker":"The Undertaker","Stone Cold Steve Austin":"Stone Cold Steve Austin","The Rock":"Dwayne Johnson","John Cena":"John Cena","Hulk Hogan":"Hulk Hogan","Shawn Michaels":"Shawn Michaels","Triple H":"Triple H","Brock Lesnar":"Brock Lesnar","Randy Orton":"Randy Orton","Roman Reigns":"Roman Reigns"},
  mythology: {"Zeus":"Zeus","Poseidon":"Poseidon","Hades":"Hades","Athena":"Athena","Thor (Norse mythology)":"Thor","Odin":"Odin","Loki (Norse mythology)":"Loki","Ra":"Ra","Anubis":"Anubis","Hercules":"Heracles"},
  footballlegends: {"Lionel Messi":"Lionel Messi","Cristiano Ronaldo":"Cristiano Ronaldo","Pelé":"Pelé","Diego Maradona":"Diego Maradona","Zinedine Zidane":"Zinedine Zidane","Ronaldinho":"Ronaldinho","Ronaldo Nazário":"Ronaldo (Brazilian footballer)","Thierry Henry":"Thierry Henry","Johan Cruyff":"Johan Cruyff","Kylian Mbappé":"Kylian Mbappé"}
};
async function loadAuctionImage(name, key){
  const img=$("itemImage"), emoji=$("itemEmoji"); if(!img||!emoji)return;
  const token=++imageRequestToken; img.classList.add("hidden"); img.removeAttribute("src"); emoji.classList.remove("hidden");
  if(!name)return;
  const page=imagePageMap[key]?.[name]; if(!page)return;
  try {
    let url=imageCache.get(page);
    if(url===undefined){
      const response=await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page)}`,{headers:{Accept:"application/json"}});
      if(!response.ok)throw new Error("image not found");
      const data=await response.json(); url=data.thumbnail?.source||null; imageCache.set(page,url);
    }
    if(token!==imageRequestToken)return;
    if(url){img.src=url;img.alt=name;img.classList.remove("hidden");emoji.classList.add("hidden");}
  } catch(e) { /* Keep the emoji rather than show an unrelated image. */ }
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
  $("sellA").innerHTML=`A'ya sat <b>$${p}</b>`;$("sellB").innerHTML=`B'ye sat <b>$${p}</b>`;
  $("priceHint").textContent=done?"Yeni bir ihale başlatabilirsin.":`A için üst sınır $${Math.max(0,maxSpend("A"))} · B için üst sınır $${Math.max(0,maxSpend("B"))}`;
  $("listA").innerHTML=collections.A.map(x=>`<li>✓ ${escapeHtml(x)}</li>`).join("")||'<li class="empty">Henüz ürün yok</li>';
  $("listB").innerHTML=collections.B.map(x=>`<li>✓ ${escapeHtml(x)}</li>`).join("")||'<li class="empty">Henüz ürün yok</li>';
  $("historyList").innerHTML=history.map(h=>`<div><span>${h.round}. ${escapeHtml(h.item)} → ${h.player}</span><b>$${h.price}</b></div>`).join("");
  $("finishPanel").classList.toggle("hidden",!done);$("itemCard").classList.toggle("hidden",done);$("price-panel")?.classList.toggle("hidden",done);
  document.querySelector(".price-panel").classList.toggle("hidden",done);document.querySelector(".sell-actions").classList.toggle("hidden",done);
  $("sourceLabel").textContent=source==="ai"?"✦ AI tarafından oluşturuldu":source==="fallback"?"✦ Hazır içerik havuzu (AI yedeği)":"✦ Demo içerik havuzu";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function startGame(key){
  category=key==="surprise"?shuffle(Object.keys(catalog))[0]:key;
  items=shuffle(catalog[category].items);source="demo";
  try{const r=await fetch("/api/generate-auction",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category})});if(r.ok){const data=await r.json();if(Array.isArray(data.items)&&data.items.length===10){items=data.items;source=data.source||"demo";}}}catch(e){/* local fallback remains playable */}
  turn=0;balance={A:20,B:20};collections={A:[],B:[]};history=[];
  $("gameModal").classList.remove("hidden");document.body.style.overflow="hidden";setPrice(1);render();
}
function sell(player){
  const p=price();if(p>maxSpend(player)||collections[player].length>=5){showToast("Bu oyuncunun bütçesi bu satış için yeterli değil.");return}
  const item=items[turn];balance[player]-=p;collections[player].push(item);history.push({round:turn+1,item,player,price:p});turn++;
  setPrice(1);render();
  if(turn===10){showToast("İhaleler tamamlandı! Koleksiyonlar hazır.");}
  else showToast(`${item}, ${player} oyuncusuna $${p} karşılığında satıldı.`);
}
function showCategory(which){
  $("gameCategories").classList.add("hidden");
  $("games").classList.toggle("hidden",which!=="auction");
  $("partyGames").classList.toggle("hidden",which!=="party");
  const target=which==="auction"?$("games"):$("partyGames");
  target.scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll("[data-open-category]").forEach(button=>button.addEventListener("click",()=>showCategory(button.dataset.openCategory)));
document.querySelectorAll("[data-category-back]").forEach(button=>button.addEventListener("click",()=>{
  $("games").classList.add("hidden");$("partyGames").classList.add("hidden");$("gameCategories").classList.remove("hidden");
  $("gameCategories").scrollIntoView({behavior:"smooth",block:"start"});
}));
document.querySelectorAll(".game-card[data-category]").forEach(card=>card.addEventListener("click",()=>{document.querySelectorAll(".game-card").forEach(c=>c.classList.remove("selected"));card.classList.add("selected");startGame(card.dataset.category)}));
$("quickStart").addEventListener("click",()=>showCategory("auction"));
$("surpriseStart").addEventListener("click",()=>startGame("surprise"));
$("closeModal").addEventListener("click",()=>{$("gameModal").classList.add("hidden");document.body.style.overflow=""});
$("gameModal").addEventListener("click",e=>{if(e.target===$("gameModal")){$("gameModal").classList.add("hidden");document.body.style.overflow=""}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("gameModal").classList.contains("hidden")){$("gameModal").classList.add("hidden");document.body.style.overflow=""}});
$("minusPrice").addEventListener("click",()=>setPrice(price()-1));$("plusPrice").addEventListener("click",()=>setPrice(price()+1));
$("priceInput").addEventListener("input",()=>{const n=Number($("priceInput").value);if(n>20)$("priceInput").value=20;render()});
$("priceInput").addEventListener("blur",()=>setPrice(price()));
$("sellA").addEventListener("click",()=>sell("A"));$("sellB").addEventListener("click",()=>sell("B"));
$("historyToggle").addEventListener("click",()=>$("historyList").classList.toggle("hidden"));
$("resetGame").addEventListener("click",()=>{turn=0;balance={A:20,B:20};collections={A:[],B:[]};history=[];items=shuffle(catalog[category].items);source="demo";setPrice(1);render();showToast("Oyun sıfırlandı.")});
$("newGame").addEventListener("click",()=>startGame(category));
