(() => {
  const $ = id => document.getElementById(id);
  const prompts = {
    sonkarar:[
      "Bir yıl boyunca sadece fısıldayarak mı konuşurdun, yoksa her cümleni şarkı söyleyerek mi?","Çok zengin ama hiç tatil yapamamak mı, orta halli ama her ay tatile çıkmak mı?","Geçmişte bir günü değiştirmek mi, geleceğinden bir günü görmek mi?","Herkesin düşüncelerini duymak mı, herkesin senin düşüncelerini duyması mı?","Ömür boyu ücretsiz yemek mi, ücretsiz seyahat mi?","Bir daha asla film izlememek mi, bir daha asla müzik dinlememek mi?","Her zaman 10 dakika geç kalmak mı, her yere 1 saat erken gitmek mi?","Telefonundaki son 20 fotoğrafı herkese göstermek mi, son 20 mesajını okumak mı?","Bir hafta elektriksiz yaşamak mı, bir hafta internetsiz yaşamak mı?","Her tartışmada haklı olmak ama arkadaş kaybetmek mi, haksızken mutlu kalmak mı?","Dünyanın en iyi işine sahip olmak ama yalnız çalışmak mı, sıradan işte harika ekiple çalışmak mı?","Bir daha tatlı yememek mi, bir daha tuzlu atıştırmalık yememek mi?","Hayatının soundtrack'inin herkesçe duyulması mı, iç sesinin hoparlörden çıkması mı?","Bir günlüğüne görünmez olmak mı, bir günlüğüne ışınlanabilmek mi?","Her şeyi hatırlamak mı, kötü anıları tamamen unutmak mı?"],
    side:["Issız adada tek başına kalmak mı, hiç tanımadığın 10 kişiyle kalmak mı?","Bir daha kahve içememek mi, bir daha çay içememek mi?","Sürekli yaz mı, sürekli kış mı?","Geçmişe yolculuk mu, geleceğe yolculuk mu?","Sınırsız para ama az boş zaman mı, bol boş zaman ama sınırlı para mı?","Her zaman doğruyu söylemek mi, herkesin sana doğruyu söylemesi mi?","Bir ay telefonsuz yaşamak mı, bir ay arkadaşlarınla görüşmemek mi?","Sadece ev yemeği mi, sadece restoran yemeği mi?","Hayat boyu aynı şehirde yaşamak mı, her yıl ülke değiştirmek mi?","Bir daha oyun oynamamak mı, bir daha dizi/film izlememek mi?","En sevdiğin yemeği her gün yemek mi, her gün yeni bir yemek denemek mi?","Bir günlüğüne ünlü olmak mı, bir günlüğüne görünmez olmak mı?"],
    group:["Zombi istilasında gruptan ilk kim hayatta kalır?","Issız adada liderliği kim üstlenir?","Gizli bir milyoner çıkma ihtimali en yüksek kişi kim?","Bir yarışma programını kazanma ihtimali en yüksek kişi kim?","En kötü yalancı kim?","Bir günlüğüne ünlü olsa en çok değişecek kişi kim?","Grubun en iyi dedektifi kim olur?","Yanlışlıkla viral olma ihtimali en yüksek kişi kim?","Bir uzaylıyla arkadaş olabilecek kişi kim?","En iyi restoranı kim seçer?","Bir macerada haritayı kaybedecek kişi kim?","Grubun en soğukkanlısı kim?","En beklenmedik yeteneği kimden çıkar?","Bir hafta boyunca plansız yaşayabilecek kişi kim?","Bir reality şovda finale kim kalır?","Grupta en iyi poker suratına sahip kişi kim?","Bir suç gizemini ilk kim çözer?","En komik bahaneyi kim uydurur?","Bir gecede ünlü olsa bunu en iyi kim yönetir?","Grubun en iyi pazarlıkçısı kim?"],
    court:["Arkadaş grubunda son dakika plan iptal etmek suç sayılmalı mı?","Bir arkadaşının sırrını, onu korumak için başkasına anlatmak haklı görülebilir mi?","Restoranda herkes kendi hesabını mı ödemeli, hesap bölüşülmeli mi?","Bir oyunda kazanmak için kuralın açıklarından yararlanmak etik mi?","Geç kalmak, haber verildiyse affedilebilir mi?","Bir arkadaşın kötü bir ilişki içindeyse fikrini söylemek zorunda mısın?","Spoiler vermek sosyal bir suç mudur?","Grup tatilinde planı çoğunluk mu, en çok araştıran kişi mi belirlemeli?","Birinin doğum gününü unutmak affedilmez mi?","Mesaja geç dönmek kabalık mıdır?"],
    estimate:[
      {q:"Dünyanın kaydedilmiş en uzun insanının boyu kaç santimetreydi?",a:272},
      {q:"Dünyanın en uzun insanının ayakkabı numarası yaklaşık kaçtı?",a:68},
      {q:"Amerika Birleşik Devletleri ile Hindistan'ın başkentleri arasındaki kuş uçuşu mesafe yaklaşık kaç kilometredir?",a:12000},
      {q:"Nil Nehri'nin uzunluğu yaklaşık kaç kilometredir?",a:6650},
      {q:"Dünyanın en derin noktası deniz seviyesinin yaklaşık kaç metre altındadır?",a:10900},
      {q:"Bir mavi balinanın kalbi yaklaşık kaç kilogramdır?",a:180},
      {q:"Bir deve kuşunun gözü yaklaşık kaç santimetre çapındadır?",a:5},
      {q:"Dünyanın en büyük çölü yaklaşık kaç milyon km² alana sahiptir?",a:14},
      {q:"Everest Dağı'nın yüksekliği kaç metredir?",a:8849},
      {q:"Dünya ile Ay arasındaki ortalama mesafe kaç kilometredir?",a:384400},
      {q:"Bir insanın hayatı boyunca ortalama kaç litre gözyaşı ürettiği tahmin edilir?",a:65},
      {q:"Dünyanın en büyük karınca türünün kraliçesi yaklaşık kaç santimetre uzunluğa ulaşabilir?",a:5},
      {q:"Japonya ile Türkiye arasındaki kuş uçuşu mesafe yaklaşık kaç kilometredir?",a:8500},
      {q:"Dünyanın en uzun mağara sisteminin keşfedilmiş uzunluğu yaklaşık kaç kilometredir?",a:680},
      {q:"Bir yetişkin zürafanın dili yaklaşık kaç santimetre uzunluğundadır?",a:50},
      {q:"Dünyanın en yüksek şelalesi yaklaşık kaç metre yükseklikten dökülür?",a:979},
      {q:"Bir kutup ayısının ağırlığı en fazla yaklaşık kaç kilograma ulaşabilir?",a:700},
      {q:"Dünya üzerindeki bilinen en yaşlı ağaç yaklaşık kaç yaşındadır?",a:5000},
      {q:"Mariana Çukuru'nun en derin noktası yaklaşık kaç kilometredir?",a:11},
      {q:"Bir insanın ince bağırsağının uzunluğu yaklaşık kaç metredir?",a:6},
      {q:"Dünyanın en büyük yolcu gemisi yaklaşık kaç metre uzunluğundadır?",a:365},
      {q:"Bir arının bir kilogram bal üretmek için yaklaşık kaç çiçeği ziyaret etmesi gerekir?",a:4000000},
      {q:"Sahra Çölü'nün yüzölçümü yaklaşık kaç milyon km²'dir?",a:9.2},
      {q:"Dünyanın çevresi ekvatorda yaklaşık kaç kilometredir?",a:40075},
      {q:"Bir filin gebelik süresi yaklaşık kaç gündür?",a:660},
      {q:"Dünyanın en büyük adası Grönland'ın yüzölçümü yaklaşık kaç bin km²'dir?",a:2166},
      {q:"Bir insanın ortalama yaşamında kalbi yaklaşık kaç milyar kez atar?",a:3},
      {q:"Uluslararası Uzay İstasyonu Dünya çevresinde yaklaşık kaç dakikada tur atar?",a:90},
      {q:"Dünyanın en uzun demiryolu tünelinin uzunluğu yaklaşık kaç kilometredir?",a:57},
      {q:"Bir deve tek seferde yaklaşık kaç litre su içebilir?",a:100},
      {q:"Dünyanın en büyük aktif yanardağının deniz seviyesinden yüksekliği yaklaşık kaç metredir?",a:4170},
      {q:"Bir insanın saç teli yılda yaklaşık kaç santimetre uzar?",a:15},
      {q:"Dünyanın en büyük mercan resifi sistemi yaklaşık kaç kilometre uzunluğundadır?",a:2300},
      {q:"Bir kangurunun tek sıçrayışta yatayda ulaşabildiği mesafe yaklaşık kaç metredir?",a:9},
      {q:"Dünyanın en yüksek binası yaklaşık kaç metre yüksekliğindedir?",a:828},
      {q:"Bir insanın akciğerlerinin toplam yüzey alanı yaklaşık kaç metrekaredir?",a:70},
      {q:"Dünya üzerindeki en büyük bilinen buzdağlarından birinin alanı yaklaşık kaç km² olabilir?",a:4000},
      {q:"Bir timsahın yaşam süresi uygun koşullarda yaklaşık kaç yıla ulaşabilir?",a:100},
      {q:"Dünyanın en uzun kara hayvanı olan zürafanın boyu yaklaşık kaç metreye ulaşabilir?",a:5.8},
      {q:"Dünya'nın Güneş etrafındaki yörüngesinin uzunluğu yaklaşık kaç milyon kilometredir?",a:940}
    ],
    names:[
      {name:"Şahan Gökbakar",category:"Türk komedyenler"},{name:"Cem Yılmaz",category:"Türk komedyenler"},{name:"Tarkan",category:"Türk şarkıcılar"},{name:"Hadise",category:"Türk şarkıcılar"},{name:"Kenan İmirzalıoğlu",category:"Türk oyuncular"},{name:"Kıvanç Tatlıtuğ",category:"Türk oyuncular"},{name:"Meryem Uzerli",category:"Türk oyuncular"},{name:"Engin Altan Düzyatan",category:"Türk oyuncular"},{name:"Acun Ilıcalı",category:"Ünlüler"},{name:"Barış Manço",category:"Türk şarkıcılar"},{name:"Leonardo DiCaprio",category:"Dünya yıldızları"},{name:"Johnny Depp",category:"Dünya yıldızları"},{name:"Tom Cruise",category:"Dünya yıldızları"},{name:"Robert Downey Jr",category:"Dünya yıldızları"},{name:"Benedict Cumberbatch",category:"Dünya yıldızları"},{name:"Cristiano Ronaldo",category:"Futbolcular"},{name:"Lionel Messi",category:"Futbolcular"},{name:"Neymar",category:"Futbolcular"},{name:"Arda Güler",category:"Futbolcular"},{name:"Sergen Yalçın",category:"Futbolcular"},{name:"Naruto Uzumaki",category:"Anime karakterleri"},{name:"Monkey D Luffy",category:"Anime karakterleri"},{name:"Satoru Gojo",category:"Anime karakterleri"},{name:"Light Yagami",category:"Anime karakterleri"},{name:"Walter White",category:"Dizi karakterleri"},{name:"Sherlock Holmes",category:"Kurgu karakterler"},{name:"Harry Potter",category:"Kurgu karakterler"},{name:"Darth Vader",category:"Kurgu karakterler"},{name:"Cleopatra",category:"Tarihi kişiler"},{name:"Albert Einstein",category:"Tarihi kişiler"}
    ]
  };
  const rosterModes = {
    football:{label:"Futbol efsaneleri",people:["Lionel Messi","Cristiano Ronaldo","Zinedine Zidane","Ronaldinho","Ronaldo Nazário","Andrés Iniesta","Xavi","Thierry Henry","Kylian Mbappé","Erling Haaland","Neymar","Luka Modrić","Sergio Ramos","Virgil van Dijk","Manuel Neuer","Iker Casillas","Roberto Carlos","Andrea Pirlo"]},
    anime:{label:"Anime evreni",people:["Goku","Vegeta","Naruto","Sasuke","Luffy","Zoro","Gojo","Sukuna","Levi Ackerman","Eren Yeager","Itachi","Madara","Light Yagami","L","Saitama","Killua","Meruem","Ichigo"]},
    film:{label:"Film karakterleri",people:["Darth Vader","Joker","Indiana Jones","Jack Sparrow","Rocky Balboa","Terminator","John Wick","Forrest Gump","Neo","Ellen Ripley","Tony Montana","Marty McFly","Hannibal Lecter","Amélie","James Bond","Willy Wonka"]},
    series:{label:"Dizi karakterleri",people:["Walter White","Jesse Pinkman","Saul Goodman","Sherlock Holmes","Thomas Shelby","Michael Scott","Jon Snow","Tyrion Lannister","Eleven","Dexter Morgan","Ezel Bayraktar","Polat Alemdar","Behzat Ç.","Mecnun Çınar","Bihter Ziyagil","Burhan Altıntop"]},
    heroes:{label:"Süper kahramanlar",people:["Spider-Man","Batman","Superman","Wonder Woman","Iron Man","Thor","Hulk","Black Panther","Wolverine","Deadpool","Doctor Strange","Captain America","Flash","Aquaman","Green Lantern","Scarlet Witch"]},
    celebs:{label:"Ünlüler",people:["Tarkan","Cem Yılmaz","Şahan Gökbakar","Hadise","Beyoncé","Taylor Swift","Rihanna","Eminem","Barış Manço","Ajda Pekkan","Acun Ilıcalı","Kenan İmirzalıoğlu","Kıvanç Tatlıtuğ","Seda Sayan"]},
    mixed:{label:"Karışık evren",people:["Lionel Messi","Naruto","Darth Vader","Tarkan","Batman","Walter White","Goku","Cem Yılmaz","Spider-Man","Jack Sparrow","Taylor Swift","Luffy","John Wick","Şahan Gökbakar"]}
  };
  const state={game:"",players:[],round:0,score:{},used:[],story:[],current:null,mode:"",roster:[],picks:[],revealed:false};
  let namePool=[];
  function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
  function escape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function open(game){state.game=game;state.round=0;state.used=[];state.story=[];state.revealed=false;state.picks=[];$("partySetup").classList.remove('hidden');$("partyPlay").classList.add('hidden');$("partyModal").classList.remove('hidden');document.body.style.overflow='hidden';
    const titles={sonkarar:"Son Karar",dream:"Rüya Kadro",court:"Mahkeme",liar:"Kim Yalan Söylüyor?",side:"Tarafını Seç",group:"Grubun Kararı",story:"Hikâyeyi Tamamla",estimate:"Yaklaş Bakalım",names:"Karışık İsimler"};
    $("partyTitle").textContent=titles[game];$("partySubtitle").textContent=game==='dream'?'Kadro modunu seç, oyuncular sırayla seçim yapsın.':'Tek telefon · Sunucu yönetir · Herkes birlikte oynar';
    const extra=$("partyExtraSetup");extra.innerHTML='';
    if(game==='dream')extra.innerHTML=`<label class="setup-label" for="rosterMode">Kadro modu</label><select id="rosterMode" class="party-input">${Object.entries(rosterModes).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('')}</select><p class="party-note">Her oyuncu sırayla 5 kişilik kadrosunu kurar. Finalde grup kadroları birlikte değerlendirir.</p>`;
    if(game==='liar')extra.innerHTML='<p class="party-note">Telefonu oyunculara sırayla gösterin. Herkes kendi gizli kelimesini görsün; ardından sohbet ederek farklı kelimeyi bulmaya çalışın.</p>';
    if(game==='names')extra.innerHTML=`<label class="setup-label" for="nameDifficulty">Zorluk</label><select id="nameDifficulty" class="party-input"><option value="easy">Kolay</option><option value="medium" selected>Orta</option><option value="hard">Zor</option></select><label class="setup-label" for="nameCategory" style="margin-top:10px">İsim havuzu</label><select id="nameCategory" class="party-input"><option value="all">Karışık</option>${[...new Set(prompts.names.map(x=>x.category))].map(c=>`<option>${c}</option>`).join('')}</select>`;
  }
  function start(){
    const players=$("partyPlayers").value.split(',').map(x=>x.trim()).filter(Boolean);
    if(players.length<2||players.length>10){alert('Lütfen 2 ile 10 arasında oyuncu adı gir.');return}
    state.players=players;state.score={};players.forEach(p=>state.score[p]=0);state.round=0;state.used=[];state.story=[];state.picks=[];state.revealed=false;
    if(state.game==='dream'){const mode=$("rosterMode").value;state.mode=mode;state.roster=shuffle(rosterModes[mode].people);state.picks=players.map(()=>[])}
    if(state.game==='names'){const c=$("nameCategory").value;namePool=shuffle(prompts.names.filter(x=>c==='all'||x.category===c));}
    $("partySetup").classList.add('hidden');$("partyPlay").classList.remove('hidden');next(true);
  }
  function pickUnused(arr){const available=arr.map((x,i)=>({x,i})).filter(o=>!state.used.includes(o.i));if(!available.length)state.used=[];const pool=arr.map((x,i)=>({x,i})).filter(o=>!state.used.includes(o.i));const v=pool[Math.floor(Math.random()*pool.length)];state.used.push(v.i);return v.x}
  function scramble(name,difficulty){let chars=[...name.toLocaleUpperCase('tr-TR')].filter(c=>/[A-ZÇĞİÖŞÜ]/.test(c));if(difficulty==='easy'){chars=chars.sort(()=>Math.random()-.5)}else if(difficulty==='medium'){chars=chars.sort(()=>Math.random()-.5)}else{chars=chars.sort(()=>Math.random()-.5)}let result=chars.join('');if(result===name.replace(/\s/g,'').toLocaleUpperCase('tr-TR'))result=chars.reverse().join('');return result}
  function setPrompt(emoji,kicker,prompt,hint=''){$("partyEmoji").textContent=emoji;$('partyKicker').textContent=kicker;$('partyPrompt').textContent=prompt;$('partyHint').textContent=hint}
  function scoreBoard(){return `<div class="party-dynamic-card"><h4>PUAN TABLOSU</h4>${state.players.map(p=>`<div class="party-player-row"><b>${escape(p)}</b><span>${state.score[p]||0} puan</span><span><button data-score="${escape(p)}" data-delta="1">+1</button> <button data-score="${escape(p)}" data-delta="-1">−1</button></span></div>`).join('')}</div>`}
  function next(initial=false){
    state.round++;state.revealed=false;let html='';const g=state.game;
    $('partyRound').textContent=`TUR ${state.round}`;$('partyModeLabel').textContent='SUNUCU EKRANI';$('partyNext').textContent='Sonraki tur →';
    if(g==='sonkarar'||g==='side'||g==='group'){
      const arr=g==='sonkarar'?prompts.sonkarar:g==='side'?prompts.side:prompts.group;setPrompt(g==='group'?'🙋':'🔀',g==='group'?'GRUP OYLAMASI':g==='side'?'İKİ SEÇENEK':'SON KARAR',pickUnused(arr),g==='group'?'Herkes bir kişiyi veya cevabı söylesin. Grupça karar verin.': 'Herkes sırayla seçimini söylesin ve nedenini anlatsın.');
      if(g==='group')$('partyNext').textContent='Yeni soru →';
      html=g==='sonkarar'?`<div class="party-dynamic-card"><h4>İSTEĞE BAĞLI GRUP OYLAMASI</h4><p class="party-note">Tartışmadan sonra el kaldırarak oylayın. Bu modda otomatik puan yok.</p></div>`:'';
    } else if(g==='court'){
      const q=pickUnused(prompts.court);setPrompt('⚖️','DAVA KONUSU',q,'Savunma ve iddia tarafları argümanlarını sunsun. Jüri son kararı versin.');
      const shuffled=shuffle(state.players);const a=shuffled[0],b=shuffled[1],jury=shuffled.slice(2);html=`<div class="party-dynamic-card"><h4>ROLLER</h4><div class="party-player-row"><b>İddia makamı</b><span>${escape(a)}</span></div><div class="party-player-row"><b>Savunma</b><span>${escape(b)}</span></div><div class="party-player-row"><b>Jüri</b><span>${jury.length?jury.map(escape).join(', '):'Grubun geri kalanı / izleyiciler'}</span></div><p class="party-note">İki tarafın konuşması için yaklaşık 1 dakika verin. Jüri el kaldırarak karar versin.</p></div>${scoreBoard()}`;
    } else if(g==='liar'){
      const topic=pickUnused(['Bir tatil planı','Bir restoranda yaşanan olay','Bir okul anısı','Bir süper güç','Bir suç gizemi','Bir kayıp eşya']);const liar=state.players[Math.floor(Math.random()*state.players.length)];const wordPairs=[['Roma','Paris'],['Kediler','Köpekler'],['Uzay gemisi','Denizaltı'],['Eski bir saat','Cep telefonu'],['Piyano','Gitar'],['Gizli geçit','Gizli oda'],['Altın anahtar','Gümüş anahtar'],['Kırmızı şemsiye','Siyah şemsiye'],['Dedektif','Savcı'],['Ada','Yarımada']];const pair=wordPairs[Math.floor(Math.random()*wordPairs.length)];const secret=pair[0],differentSecret=pair[1];
      state.liar=liar;state.liarTopic=topic;state.liarSecret=secret;state.liarDifferentSecret=differentSecret;setPrompt('🕵️','GİZLİ ROL TURU',`${topic} hakkında konuşun.`, 'Telefonu oyunculara sırayla göster. Herkes kendi bilgisini görsün; sonra sorularla yalancıyı bulun.');
      html=`<div class="party-dynamic-card"><h4>GİZLİ BİLGİLER — TELEFONU SIRAYLA GÖSTER</h4>${state.players.map(p=>`<div class="party-player-row"><b>${escape(p)}</b><button data-secret="${escape(p)}">Bilgiyi göster</button></div>`).join('')}<div id="secretReveal" class="party-hidden-info hidden"></div><p class="party-note">Oyuncular kelimelerini gördükten sonra telefonu sunucuya geri verin. Herkes sırayla konuşsun; kelimelerin farklı olduğunu kimseye söylemeyin. Sonunda farklı kelimeyi taşıyan oyuncuyu oylayın.</p></div>${scoreBoard()}`;
    } else if(g==='dream'){
      const player=state.players[(state.round-1)%state.players.length];const playerIdx=state.players.indexOf(player);const roster=state.roster.filter(x=>!state.picks[playerIdx].includes(x));const picks=shuffle(roster).slice(0,Math.min(4,roster.length));state.currentDreamPlayer=player;state.currentDreamOptions=picks;
      if(state.players.every((p,i)=>state.picks[i].length>=5)){setPrompt('🏆','KADROLAR TAMAMLANDI','Rüya kadrolar hazır!','Her oyuncunun 5 kişilik kadrosu aşağıda. Grupça kadroları değerlendirin.');html=`<div class="party-dynamic-card"><h4>TAMAMLANAN KADROLAR</h4>${state.players.map((p,i)=>`<div class="party-player-row"><b>${escape(p)}</b><span>${state.picks[i].map(escape).join(' · ')}</span></div>`).join('')}<p class="party-note">Grup, her kadroya 10 üzerinden puan verebilir. Değerlendirme arkadaş grubunun kararına bırakılır.</p></div>${scoreBoard()}`;$('partyNext').textContent='Kuruluma dön';$('partyNext').onclick=()=>{$('partyPlay').classList.add('hidden');$('partySetup').classList.remove('hidden')};$('partyDynamic').innerHTML=html;return;}
      setPrompt('🌟','KADRO KURMA',`${player}, sıradaki seçimini yap!`,`${rosterModes[state.mode].label} · ${state.picks[playerIdx].length}/5 seçim tamamlandı`);
      html=`<div class="party-dynamic-card"><h4>SEÇİLEBİLECEK İSİMLER</h4><div class="party-chip-grid">${picks.map((x,i)=>`<button class="party-chip" data-roster="${i}">${escape(x)}</button>`).join('')}</div><p class="party-note">Bir isme dokunarak oyuncunun kadrosuna ekle. Her oyuncu 5 isim seçince kadroları karşılaştırın.</p></div><div class="party-dynamic-card"><h4>KADROLAR</h4>${state.players.map((p,i)=>`<div class="party-player-row"><b>${escape(p)}</b><span>${state.picks[i].length}/5 · ${state.picks[i].map(escape).join(', ')||'Henüz seçim yok'}</span></div>`).join('')}</div>`;
      if(state.players.every((p,i)=>state.picks[i].length>=5)){$('partyNext').textContent='Kadroları göster';html=`<div class="party-dynamic-card"><h4>TAMAMLANAN KADROLAR</h4>${state.players.map((p,i)=>`<div class="party-player-row"><b>${escape(p)}</b><span>${state.picks[i].map(escape).join(' · ')}</span></div>`).join('')}<p class="party-note">Grup, her kadroya 10 üzerinden puan verebilir. Bu modda kadro değerlendirmesi arkadaş grubunun kararına bırakılır.</p></div>`;}
    } else if(g==='story'){
      const player=state.players[(state.round-1)%state.players.length];if(state.round===1)setPrompt('📖','HİKÂYE BAŞLANGICI','Gece yarısı kapı üç kez çaldı. Kapıyı açtığımızda…','Sırayla herkes bir cümle eklesin. Hikâyeyi bozmak serbest!');else setPrompt('✍️','SIRA SENDE',`${player}, hikâyeye bir cümle ekle.`, 'Bir sonraki oyuncuya devretmek için cümleni gönder.');
      html=`<div class="party-dynamic-card"><h4>HİKÂYE</h4><div class="party-story" id="storyText">${state.story.map((x,i)=>`${i+1}. ${escape(x.player)}: ${escape(x.text)}`).join('\n')||'Hikâye burada birikecek…'}</div><label class="setup-label" for="storyInput">${escape(player)}'ın cümlesi</label><textarea id="storyInput" class="party-input" rows="2" placeholder="Bir cümle yaz..."></textarea><button class="party-action" id="addStory">Cümleyi ekle</button></div>`;
    } else if(g==='estimate'){
      const q=pickUnused(prompts.estimate);state.current=q;setPrompt('🎯','TAHMİN SORUSU',q.q,'Herkes tahminini söylesin; sunucu cevapları girsin. Gerçek cevaba en yakın tahmin 1 puan alır.');
      html=`<div class="party-dynamic-card"><h4>TAHMİNLER</h4>${state.players.map(p=>`<div class="party-player-row"><b>${escape(p)}</b><input type="number" data-estimate="${escape(p)}" placeholder="Tahmin" inputmode="numeric"></div>`).join('')}<button class="party-action" id="checkEstimates">Sonuçları hesapla</button><div id="estimateResult"></div></div>${scoreBoard()}`;
    } else if(g==='names'){
      const diff=$('nameDifficulty').value;let pool=namePool;if(diff==='easy')pool=pool.filter(x=>x.name.length<=14);if(diff==='hard')pool=pool.filter(x=>x.name.length>=12);if(!pool.length)pool=namePool;
      const entry=pickUnused(pool);state.current=entry;const parts=entry.name.trim().split(/\s+/);const scrambledName=parts.map(part=>scramble(part,diff)).join('   ');setPrompt('🔤',entry.category.toLocaleUpperCase('tr-TR'),scrambledName,'Ad ve soyad ayrı ayrı karıştırıldı. Her kelimenin harfleri kendi içinde karışık. Doğru cevabı bilen oyuncuya 1 puan ver.');
      html=`<div class="party-dynamic-card"><h4>CEVAP KONTROLÜ</h4><button class="party-action" id="revealName">Cevabı göster</button><div id="nameAnswer" class="party-result hidden">${escape(entry.name)}</div><div class="party-player-row" style="margin-top:10px"><span>Doğru bilen oyuncu</span><select id="nameWinner" class="party-input" style="max-width:180px"><option value="">Seç...</option>${state.players.map(p=>`<option>${escape(p)}</option>`).join('')}</select><button class="party-action" id="awardName">+1 puan</button></div></div>${scoreBoard()}`;
    }
    $('partyDynamic').innerHTML=html;
  }
  function close(){ $('partyModal').classList.add('hidden');document.body.style.overflow=''; }
  document.querySelectorAll('[data-party]').forEach(card=>card.addEventListener('click',()=>open(card.dataset.party)));
  $('partyClose').addEventListener('click',close);$('partyModal').addEventListener('click',e=>{if(e.target===$('partyModal'))close()});
  $('partyBegin').addEventListener('click',start);
  $('partyNext').addEventListener('click',()=>{if(state.game==='dream'&&state.players.every((p,i)=>state.picks[i].length>=5)){$('partyPlay').classList.add('hidden');$('partySetup').classList.remove('hidden');return}next()});
  $('partyBack').addEventListener('click',()=>{$('partyPlay').classList.add('hidden');$('partySetup').classList.remove('hidden')});
  $('partyReset').addEventListener('click',()=>{if(confirm('Bu oyunu baştan başlatmak istiyor musun?')){$('partyPlay').classList.add('hidden');$('partySetup').classList.remove('hidden')}});
  $('partyDynamic').addEventListener('click',e=>{
    const secret=e.target.closest('[data-secret]');if(secret){const p=secret.dataset.secret;const box=$('secretReveal');box.classList.remove('hidden');box.textContent=`${p}: Gizli kelimen “${p===state.liar?state.liarDifferentSecret:state.liarSecret}”. Kelimeyi doğrudan söylemeden konuş.`;return}
    const roster=e.target.closest('[data-roster]');if(roster){const i=Number(roster.dataset.roster),p=state.currentDreamPlayer,idx=state.players.indexOf(p),name=state.currentDreamOptions[i];if(name&&state.picks[idx].length<5){state.picks[idx].push(name);next()}return}
    const score=e.target.closest('[data-score]');if(score){const p=score.dataset.score;state.score[p]=Math.max(0,(state.score[p]||0)+Number(score.dataset.delta));const values=$('partyDynamic').querySelectorAll('[data-score]');values.forEach(b=>{if(b.dataset.score===p)b.closest('.party-player-row').querySelector('span').textContent=state.score[p]+' puan'});return}
    if(e.target.id==='addStory'){const input=$('storyInput');if(input.value.trim()){const p=state.players[(state.round-1)%state.players.length];state.story.push({player:p,text:input.value.trim()});next()}return}
    if(e.target.id==='revealName'){$('nameAnswer').classList.remove('hidden');return}
    if(e.target.id==='awardName'){const p=$('nameWinner').value;if(p){state.score[p]=(state.score[p]||0)+1;const el=$('partyDynamic').querySelector(`[data-score="${CSS.escape(p)}"]`);if(el)el.closest('.party-player-row').querySelector('span').textContent=state.score[p]+' puan';}return}
    if(e.target.id==='checkEstimates'){
      const vals=[...$('partyDynamic').querySelectorAll('[data-estimate]')].map(i=>({p:i.dataset.estimate,v:Number(i.value)})).filter(x=>Number.isFinite(x.v)&&x.v!==0);if(!vals.length)return;const target=state.current.a;const best=Math.min(...vals.map(x=>Math.abs(x.v-target)));const winners=vals.filter(x=>Math.abs(x.v-target)===best);winners.forEach(x=>state.score[x.p]=(state.score[x.p]||0)+1);$('estimateResult').innerHTML=`<div class="party-result">Doğru cevap: ${target.toLocaleString('tr-TR')}<br>En yakın: ${winners.map(x=>escape(x.p)).join(', ')} (+1 puan)</div>`;return;
    }
  });
  $('partyDynamic').addEventListener('change',e=>{});
})();
