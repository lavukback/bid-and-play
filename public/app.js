const $ = (id) => document.getElementById(id);
const catalog = {
  food: {title:"Yemek İhalesi",emoji:"🥘",label:"YEMEK",items:["Kısır","Adana Kebap","Mantı","Suşi","Lahmacun","İskender","Pizza","Mercimek Çorbası","Künefe","Hamburger"]},
  dessert: {title:"Tatlı İhalesi",emoji:"🍰",label:"TATLI",items:["San Sebastian Cheesecake","Baklava","Tiramisu","Profiterol","Kazandibi","Magnolia","Künefe","Sufle","Dondurma","Trileçe"]},
  tech: {title:"Teknoloji İhalesi",emoji:"🎧",label:"TEKNOLOJİ",items:["Kablosuz kulaklık","Mekanik klavye","Akıllı saat","Taşınabilir SSD","Oyun kolu","Monitör","Tablet","Powerbank","Mikrofon","Webcam"]},
  travel: {title:"Seyahat İhalesi",emoji:"🌴",label:"SEYAHAT",items:["Deniz manzaralı otel gecesi","Uçak bileti","Butik kahvaltı","Spa paketi","Müze kartı","Tekne turu","Şehir içi ulaşım kartı","Gurme akşam yemeği","Doğa yürüyüşü turu","Konser bileti"]}
};
const emojiMap = {"Kısır":"🥗","Adana Kebap":"🍢","Mantı":"🥟","Suşi":"🍣","Lahmacun":"🫓","İskender":"🥙","Pizza":"🍕","Mercimek Çorbası":"🍲","Künefe":"🧀","Hamburger":"🍔","San Sebastian Cheesecake":"🍰","Baklava":"🥮","Tiramisu":"☕","Profiterol":"🍫","Kazandibi":"🍮","Magnolia":"🍓","Sufle":"🍫","Dondurma":"🍨","Trileçe":"🍮","Kablosuz kulaklık":"🎧","Mekanik klavye":"⌨️","Akıllı saat":"⌚","Taşınabilir SSD":"💾","Oyun kolu":"🎮","Monitör":"🖥️","Tablet":"📱","Powerbank":"🔋","Mikrofon":"🎙️","Webcam":"📷","Deniz manzaralı otel gecesi":"🏨","Uçak bileti":"✈️","Butik kahvaltı":"🥐","Spa paketi":"🧖","Müze kartı":"🎟️","Tekne turu":"⛵","Şehir içi ulaşım kartı":"🚇","Gurme akşam yemeği":"🍽️","Doğa yürüyüşü turu":"🥾","Konser bileti":"🎫"};
let category = "food", items = [], turn = 0, balance = {A:20,B:20}, collections = {A:[],B:[]}, history = [], source = "demo";
const shuffle = a => [...a].sort(() => Math.random() - .5);
function showToast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2300)}
function maxSpend(player){const remaining=5-collections[player].length-1;return balance[player]-Math.max(0,remaining)}
function price(){let n=Math.floor(Number($("priceInput").value));if(!Number.isFinite(n))n=1;return Math.max(1,Math.min(20,n))}
function setPrice(n){$("priceInput").value=Math.max(1,Math.min(20,Math.floor(n)||1));render()}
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
  category=key==="surprise"?shuffle(["food","dessert","tech","travel"])[0]:key;
  items=shuffle(catalog[category].items);source="demo";
  try{const r=await fetch("/api/generate-auction",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category})});if(r.ok){const data=await r.json();if(Array.isArray(data.items)&&data.items.length===10){items=data.items;source=data.source||"demo";}}}catch(e){/* local fallback remains playable */}
  turn=0;balance={A:20,B:20};collections={A:[],B:[]};history=[];
  $("gameModal").classList.remove("hidden");document.body.style.overflow="hidden";setPrice(1);render();
}
function sell(player){
  const p=price();if(p>maxSpend(player)||collections[player].length>=5){showToast("Bu oyuncunun bütçesi bu satış için yeterli değil.");return}
  const item=items[turn];balance[player]-=p;collections[player].push(item);history.push({round:turn+1,item,player,price:p});turn++;
  setPrice(1);render();
  if(turn===10)showToast("İhaleler tamamlandı! Koleksiyonlar hazır.");
  else showToast(`${item}, ${player} oyuncusuna $${p} karşılığında satıldı.`);
}
document.querySelectorAll(".game-card").forEach(card=>card.addEventListener("click",()=>{document.querySelectorAll(".game-card").forEach(c=>c.classList.remove("selected"));card.classList.add("selected");startGame(card.dataset.category)}));
$("quickStart").addEventListener("click",()=>startGame(category));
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
