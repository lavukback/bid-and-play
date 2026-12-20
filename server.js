import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Render health check endpoint
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

const fallback = {
  food: ["Kısır", "Adana Kebap", "Mantı", "Suşi", "Lahmacun", "İskender", "Pizza", "Mercimek Çorbası", "Künefe", "Hamburger"],
  dessert: ["San Sebastian Cheesecake", "Baklava", "Tiramisu", "Profiterol", "Kazandibi", "Magnolia", "Künefe", "Sufle", "Dondurma", "Trileçe"],
  tech: ["Kablosuz kulaklık", "Mekanik klavye", "Akıllı saat", "Taşınabilir SSD", "Oyun kolu", "Monitör", "Tablet", "Powerbank", "Mikrofon", "Webcam"],
  travel: ["Deniz manzaralı otel gecesi", "Uçak bileti", "Butik kahvaltı", "Spa paketi", "Müze kartı", "Tekne turu", "Şehir içi ulaşım kartı", "Gurme akşam yemeği", "Doğa yürüyüşü turu", "Konser bileti"],
  pizza: ["Mozzarella", "Taze fesleğen", "San Marzano domates", "Parmesan", "Mantar", "Siyah zeytin", "Sucuk", "Ananas", "Konserve mısır", "Aşırı acı sos"],
  burger: ["Dana smash köfte", "Cheddar", "Karamelize soğan", "Turşu", "Gevrek marul", "Özel burger sosu", "Çıtır bacon", "Olgun domates", "Fazla pişmiş köfte", "Bayat peynir"],
  cuisine: ["Japon suşisi", "İtalyan risottosu", "Meksika tacosu", "Tayland pad thai", "Hint butter chicken", "İspanyol paellası", "Gürcü haçapurisi", "Kore bibimbap", "İngiliz jöleli yemeği", "İskandinav surströmming"],
  istanbul: ["Moda", "Bebek", "Nişantaşı", "Caddebostan", "Etiler", "Balat", "Kadıköy", "Bağcılar", "Esenyurt", "Sultangazi"],
  series: ["Ezel", "Avrupa Yakası", "Kurtlar Vadisi", "Aşk-ı Memnu", "Behzat Ç.", "Leyla ile Mecnun", "Şahsiyet", "Yargı", "İşler Güçler", "İkinci Bahar"],
  characters: ["Ezel Bayraktar", "Polat Alemdar", "Süleyman Çakır", "Behzat Ç.", "Bihter Ziyagil", "Burhan Altıntop", "Mecnun Çınar", "Yılmaz karakteri (İşler Güçler)", "Harun (Behzat Ç.)", "Aslı (Avrupa Yakası)"],
  destinations: ["İtalya", "Yunanistan", "Japonya", "Maldivler", "İsviçre", "İspanya", "Tayland", "Hindistan", "İzlanda", "Fas"],
  animechars: ["Goku (Dragon Ball)", "Naruto Uzumaki", "Monkey D. Luffy", "Roronoa Zoro", "Itachi Uchiha", "Levi Ackerman", "Satoru Gojo", "Eren Yeager", "Light Yagami", "Vegeta"],
  wwe: ["The Undertaker", "John Cena", "Randy Orton", "Rey Mysterio", "Edge", "Roman Reigns", "Triple H", "The Rock", "Shawn Michaels", "Batista"],
  anime: ["Attack on Titan", "Death Note", "One Piece", "Naruto: Shippuden", "Fullmetal Alchemist: Brotherhood", "Hunter x Hunter", "Steins;Gate", "Demon Slayer", "Cowboy Bebop", "Dragon Ball Z"],
  villains: ["Joker (The Dark Knight)", "Darth Vader (Star Wars)", "Thanos (Marvel)", "Hannibal Lecter", "Sauron (The Lord of the Rings)", "Madara Uchiha (Naruto)", "Sōsuke Aizen (Bleach)", "Frieza (Dragon Ball)", "Griffith (Berserk)", "Lord Voldemort (Harry Potter)"],
  marvel: ["Thor", "Hulk", "Iron Man", "Doctor Strange", "Scarlet Witch", "Thanos", "Captain Marvel", "Loki", "Black Panther", "Spider-Man"],
  dc: ["Superman", "Batman", "Wonder Woman", "The Flash", "Aquaman", "Darkseid", "Green Lantern", "Shazam", "Martian Manhunter", "Doomsday"],
  animebattle: ["Goku", "Saitama", "Naruto Uzumaki", "Satoru Gojo", "Monkey D. Luffy", "Ichigo Kurosaki", "Madara Uchiha", "Levi Ackerman", "Eren Yeager", "Vegeta"],
  seriesbattle: ["John Wick", "Geralt of Rivia", "Homelander", "Walter White", "The Terminator", "Sherlock Holmes", "Darth Vader", "Neo (The Matrix)", "Eleven (Stranger Things)", "Jack Reacher"],
  wwebattle: ["The Undertaker", "Stone Cold Steve Austin", "The Rock", "John Cena", "Hulk Hogan", "Shawn Michaels", "Triple H", "Brock Lesnar", "Randy Orton", "Roman Reigns"],
  mythology: ["Zeus", "Poseidon", "Hades", "Athena", "Thor (Norse mythology)", "Odin", "Loki (Norse mythology)", "Ra", "Anubis", "Hercules"],
  footballlegends: ["Lionel Messi", "Cristiano Ronaldo", "Pelé", "Diego Maradona", "Zinedine Zidane", "Ronaldinho", "Ronaldo Nazário", "Thierry Henry", "Johan Cruyff", "Kylian Mbappé"]
};

// Expanded curated pools: choose a fresh random set for each auction.
const expandedPools = {"series": ["Aşk Laftan Anlamaz", "Medcezir", "İçerde", "Çukur", "Söz", "Ufak Tefek Cinayetler", "Kiralık Aşk", "Erkenci Kuş", "Kara Sevda", "Fatmagül'ün Suçu Ne?", "Yaprak Dökümü", "Kavak Yelleri", "Öyle Bir Geçer Zaman ki", "Muhteşem Yüzyıl", "Diriliş Ertuğrul", "Kuruluş Osman", "Payitaht Abdülhamid", "Vatanım Sensin", "Ulan İstanbul", "Poyraz Karayel", "Paramparça", "Kara Para Aşk", "Güneşi Beklerken", "Adını Feriha Koydum", "küçük Kadınlar", "Doktorlar", "Arka Sokaklar", "Çocuklar Duymasın", "Yahşi Cazibe", "Jet Sosyete", "Gibi", "Prens", "Ayak İşleri", "Kardeş Payı", "Düğün Dernek", "Gelsin Hayat Bildiği Gibi", "Kızılcık Şerbeti", "Yalı Çapkını", "Kızıl Goncalar", "Bahar", "İnci Taneleri", "Aile", "Ömer", "Camdaki Kız", "Masumlar Apartmanı", "Doğduğun Ev Kaderindir", "Kırmızı Oda", "Masum", "Fi", "Dip", "Alef", "Bozkır", "Sıfır Bir", "Halka", "Ramo", "Çarpışma", "Eşkıya Dünyaya Hükümdar Olmaz", "Teşkilat", "Yabancı Damat", "Asmalı Konak", "Bir İstanbul Masalı", "Deli Yürek", "Kuzey Güney", "Kurt Seyit ve Şura", "Gönülçelen", "Gönül Dağı", "Seksenler", "Baba Candır", "Aile Arasında", "No: 309", "Dolunay", "Aşk Yeniden", "İnadına Aşk", "Kiraz Mevsimi", "Her Yerde Sen", "Afili Aşk", "Sefirin Kızı", "Sen Çal Kapımı", "Ateş Kuşları", "Üç Kız Kardeş", "Alparslan Büyük Selçuklu", "Uyanış Büyük Selçuklu", "Destan", "Barbaroslar", "Mehmed: Fetihler Sultanı", "Yargı", "Taş Kağıt Makas", "Hudutsuz Sevda", "Sahipsizler", "Kara Ağaç Destanı", "Gaddar", "Deha", "İlk ve Son", "Kuvvetli Bir Alkış", "Kimler Geldi Kimler Geçti", "Bir Başkadır", "Kulüp", "Pera Palas'ta Gece Yarısı", "Erşan Kuneri", "Var Bunlar", "Dünya Bu"], "characters": ["Ali Rıza Bey", "Süleyman Yaman", "Şevket Tekinoğlu", "Ferhunde Yıldız", "Fikret Tekinoğlu", "Oğuz Ayhan", "Nedim Karaçay", "Cemre Çelebi", "Cenk Karaçay", "Civan", "Yamaç Koçovalı", "Vartolu Sadettin", "Sena Koçovalı", "Cumali Koçovalı", "İdris Koçovalı", "Mahir Kara", "Kara", "Sarp Yılmaz", "Mert Karadağ", "Melek Yılmaz", "Mehmet Karahanlı", "Memati Baş", "Abdülhey Çoban", "Testere Necmi", "Laz Ziya", "İskender Büyük", "Hızır Çakırbeyli", "Meryem Çakırbeyli", "Behzat Ç.", "Harun Sinanoğlu", "Akbaba", "Hayalet", "Şule", "Ercüment Çözer", "Nevra Elmas", "Agâh Beyoğlu", "Nevra", "Cevdet", "Azize Günay", "Hilal", "Leon", "Halim", "Bihter Ziyagil", "Behlül Haznedar", "Adnan Ziyagil", "Firdevs Yöreoğlu", "Nihal Ziyagil", "Peyker Yöreoğlu", "Burhan Altıntop", "Aslı Sütçüoğlu", "Volkan Sütçüoğlu", "Cem Sütçüoğlu", "Makbule", "Şesu", "Mecnun Çınar", "İsmail Abi", "Yavuz", "Aksakallı Dede", "Ezel Bayraktar", "Ramiz Karaeski", "Cengiz Atay", "Eyşan Tezcan", "Ali Kırgız", "Kenan Birkan", "Ömer Uçar", "Elif Denizer", "Tahir Kaleli", "Nefes Zorlu", "Vedat Sayar", "Yiğit Koçovalı", "Süreyya", "Faruk Boran", "Esma Boran", "Fikret Boran", "Murat Boran", "Can Divit", "Sanem Aydın", "Emre Divit", "Leyla Aydın", "Aylin Yılmaz", "Ferit Aslan", "Nazlı Pınar", "Demir Yılmaz", "Zeynep Yılmaz", "Yıldız Yılmaz", "Ender Çelebi", "Kaya Ekinci", "Şahika Ekinci", "Seyran Şanlı", "Ferit Korhan", "Kazım Şanlı", "Halis Ağa", "Abidin", "Suna Şanlı", "Orhan Korhan", "Gülgün Korhan", "Doğa Korkmaz", "Fatih Ünal", "Pembe Ünal", "Abdullah Ünal", "Alev Arslan", "Nursema Ünal", "Metehan Ünal", "Kıvılcım Arslan", "Ömer Ünal", "Bahar Özden", "Evren Yalkın", "Seren", "Rengin Çevik", "Çağla", "Ateş Arcalı", "Leyla", "Mira Beylice", "Yaman Koper", "Eylül Buluter", "Selim Serez", "Ender Serez", "Kuzey Tekinoğlu", "Cemre Çayak", "Güney Tekinoğlu", "Handan Tekinoğlu", "Ali Güntan", "Eda Yıldız", "Serkan Bolat", "Aydan Bolat", "Engin Sezgin", "Ceren Başar", "Melo", "Kerem Bürsin karakteri"], "anime": ["Neon Genesis Evangelion", "Code Geass", "Monster", "Vinland Saga", "Jujutsu Kaisen", "Chainsaw Man", "My Hero Academia", "JoJo's Bizarre Adventure", "Tokyo Ghoul", "Black Clover", "Bleach", "One Punch Man", "Mob Psycho 100", "Spy x Family", "Haikyuu!!", "Blue Lock", "Slam Dunk", "Your Lie in April", "Violet Evergarden", "Fruits Basket", "Clannad", "Anohana", "Made in Abyss", "Psycho-Pass", "Parasyte", "Erased", "The Promised Neverland", "Berserk", "Trigun", "Samurai Champloo", "Hajime no Ippo", "Kuroko's Basketball", "Dr. Stone", "Fire Force", "Fairy Tail", "Magi: The Labyrinth of Magic", "Noragami", "Soul Eater", "Durarara!!", "Baccano!", "Great Teacher Onizuka", "Gintama", "Re:Zero", "That Time I Got Reincarnated as a Slime", "Overlord", "Konosuba", "Mushoku Tensei", "The Rising of the Shield Hero", "Sword Art Online", "Log Horizon", "No Game No Life", "The Seven Deadly Sins", "Akame ga Kill!", "Kill la Kill", "Fate/Zero", "Fate/stay night: Unlimited Blade Works", "Hellsing Ultimate", "Black Lagoon", "D.Gray-man", "Inuyasha", "Rurouni Kenshin", "Yu Yu Hakusho", "Sailor Moon", "Cardcaptor Sakura", "Pokémon", "Digimon Adventure", "Yu-Gi-Oh!", "Beyblade", "Doraemon", "Crayon Shin-chan", "Detective Conan", "Case Closed", "Lupin the Third", "Astro Boy", "The Apothecary Diaries", "Frieren: Beyond Journey's End", "Delicious in Dungeon", "Solo Leveling", "Kaiju No. 8", "Dandadan", "Oshi no Ko", "Bocchi the Rock!", "Kaguya-sama: Love Is War", "Komi Can't Communicate", "The Disastrous Life of Saiki K.", "Classroom of the Elite", "Food Wars!", "Initial D", "Wangan Midnight", "Banana Fish", "Nana", "Paradise Kiss", "March Comes in Like a Lion", "Barakamon", "A Place Further than the Universe", "Land of the Lustrous", "Ranking of Kings", "To Your Eternity", "Mushishi", "Mononoke", "The Tatami Galaxy", "FLCL", "Serial Experiments Lain", "Ergo Proxy", "Texhnolyze", "Pluto", "Orb: On the Movements of the Earth"], "animechars": ["Edward Elric", "Alphonse Elric", "Roy Mustang", "Riza Hawkeye", "Mikasa Ackerman", "Armin Arlert", "Erwin Smith", "Reiner Braun", "Annie Leonhart", "Goku Black", "Future Trunks", "Piccolo", "Gohan", "Frieza", "Cell", "Broly", "Kakashi Hatake", "Sakura Haruno", "Shikamaru Nara", "Hinata Hyuga", "Gaara", "Jiraiya", "Orochimaru", "Minato Namikaze", "Obito Uchiha", "Rock Lee", "Neji Hyuga", "Tsunade", "Nami", "Sanji", "Nico Robin", "Franky", "Brook", "Jinbe", "Trafalgar Law", "Portgas D. Ace", "Shanks", "Boa Hancock", "Yuji Itadori", "Megumi Fushiguro", "Nobara Kugisaki", "Ryomen Sukuna", "Kento Nanami", "Maki Zenin", "Toji Fushiguro", "Denji", "Power", "Aki Hayakawa", "Makima", "L Lawliet", "Ryuk", "Genos", "Tatsumaki", "Gon Freecss", "Kurapika", "Hisoka", "Killua Zoldyck", "Ichigo Kurosaki", "Rukia Kuchiki", "Byakuya Kuchiki", "Tanjiro Kamado", "Nezuko Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira", "Kyojuro Rengoku", "Izuku Midoriya", "Katsuki Bakugo", "Shoto Todoroki", "All Might", "Eijiro Kirishima", "Sailor Moon", "Ash Ketchum", "Pikachu", "Doraemon", "Shin-chan", "Spike Spiegel", "Vash the Stampede", "Thorfinn", "Askeladd", "Kenshin Himura", "Yusuke Urameshi", "Hiei", "Kurama", "Sōsuke Aizen", "Kenpachi Zaraki", "Rangiku Matsumoto", "Shoto Aizawa", "Endeavor", "Tomura Shigaraki", "Dabi", "Toga Himiko", "Asta", "Yuno", "Noelle Silva", "Yami Sukehiro", "Natsu Dragneel", "Erza Scarlet", "Gray Fullbuster", "Lucy Heartfilia", "Anya Forger", "Loid Forger", "Yor Forger", "Maomao", "Frieren", "Fern", "Stark", "Rimuru Tempest", "Anos Voldigoad", "Sung Jin-woo", "Jin Mori", "Kageyama Shigeo", "Reigen Arataka", "Koro-sensei", "Nagisa Shiota", "Kaguya Shinomiya", "Miyuki Shirogane", "Haruhi Suzumiya", "Violet Evergarden", "Holo", "Rin Okumura", "Allen Walker", "Dio Brando", "Jotaro Kujo", "Joseph Joestar", "Josuke Higashikata", "Giorno Giovanna", "Maka Albarn", "Black Star", "Inuyasha", "Sesshomaru", "Kagome Higurashi", "Conan Edogawa", "Lelouch Lamperouge", "C.C.", "Light Yagami", "Misa Amane", "Saitama", "Fubuki", "Garou", "Saber", "Rin Tohsaka", "Gilgamesh"], "seriesbattle": ["Thomas Shelby", "Arthur Shelby", "John Shelby", "Polly Gray", "Alfie Solomons", "Jon Snow", "Daenerys Targaryen", "Tyrion Lannister", "Arya Stark", "Cersei Lannister", "Jaime Lannister", "The Hound", "Walter White", "Jesse Pinkman", "Saul Goodman", "Gus Fring", "Mike Ehrmantraut", "Kim Wexler", "Dexter Morgan", "Debra Morgan", "Wednesday Addams", "Enid Sinclair", "Sherlock Holmes", "John Watson", "Professor Moriarty", "Geralt of Rivia", "Yennefer", "Ciri", "Homelander", "Billy Butcher", "Starlight", "Hughie Campbell", "Eleven", "Jim Hopper", "Dustin Henderson", "Max Mayfield", "Steve Harrington", "Rick Grimes", "Daryl Dixon", "Michonne", "Negan", "Joel Miller", "Ellie Williams", "Din Djarin", "Grogu", "Ahsoka Tano", "Obi-Wan Kenobi", "Anakin Skywalker", "Loki", "Wanda Maximoff", "Vision", "Daredevil", "Jessica Jones", "Frank Castle", "Lucifer Morningstar", "Chloe Decker", "Michael Scott", "Dwight Schrute", "Jim Halpert", "Pam Beesly", "Barney Stinson", "Ted Mosby", "Robin Scherbatsky", "Sheldon Cooper", "Leonard Hofstadter", "Penny", "Rachel Green", "Ross Geller", "Chandler Bing", "Monica Geller", "Joey Tribbiani", "Fleabag", "Villanelle", "Elliot Alderson", "Mr. Robot", "Omar Little", "Stringer Bell", "Tony Soprano", "Carmela Soprano", "Don Draper", "Peggy Olson", "Ezel Bayraktar", "Polat Alemdar", "Behzat Ç.", "Süleyman Çakır", "Yamaç Koçovalı", "Vartolu Sadettin", "Bihter Ziyagil", "Behlül Haznedar", "Mecnun Çınar", "Burhan Altıntop", "Can Divit", "Sanem Aydın", "Yaman Koper", "Mira Beylice", "Seyran Şanlı", "Ferit Korhan", "Doğa Korkmaz", "Kıvılcım Arslan", "Bahar Özden", "Agâh Beyoğlu", "Ercüment Çözer", "Ramiz Karaeski", "Cengiz Atay", "Eyşan Tezcan", "Ned Stark", "Brienne of Tarth", "Sansa Stark", "The Professor", "Tokyo", "Berlin", "Nairobi", "Lisbeth Salander", "Thomas Anderson", "Neo", "Morpheus", "Trinity", "Jack Bauer", "House", "Gregory House", "Olivia Pope", "Annalise Keating", "Rue Bennett", "Cassie Howard", "Maddy Perez"], "animebattle": ["Edward Elric", "Roy Mustang", "Mikasa Ackerman", "Armin Arlert", "Erwin Smith", "Reiner Braun", "Annie Leonhart", "Goku Black", "Trunks", "Piccolo", "Gohan", "Frieza", "Cell", "Broly", "Kakashi Hatake", "Sakura Haruno", "Shikamaru Nara", "Hinata Hyuga", "Gaara", "Jiraiya", "Orochimaru", "Minato Namikaze", "Obito Uchiha", "Rock Lee", "Neji Hyuga", "Tsunade", "Nami", "Sanji", "Nico Robin", "Franky", "Brook", "Jinbe", "Trafalgar Law", "Portgas D. Ace", "Shanks", "Boa Hancock", "Yuji Itadori", "Megumi Fushiguro", "Nobara Kugisaki", "Sukuna", "Kento Nanami", "Maki Zenin", "Toji Fushiguro", "Denji", "Power", "Aki Hayakawa", "Makima", "L Lawliet", "Ryuk", "Genos", "Tatsumaki", "Gon Freecss", "Kurapika", "Hisoka", "Killua Zoldyck", "Ichigo Kurosaki", "Rukia Kuchiki", "Byakuya Kuchiki", "Tanjiro Kamado", "Nezuko Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira", "Kyojuro Rengoku", "Izuku Midoriya", "Katsuki Bakugo", "Shoto Todoroki", "All Might", "Eijiro Kirishima", "Anya Forger", "Loid Forger", "Yor Forger", "Frieren", "Fern", "Stark", "Maomao", "Sung Jin-woo", "Rimuru Tempest", "Asta", "Yuno", "Noelle Silva", "Yami Sukehiro", "Natsu Dragneel", "Erza Scarlet", "Gray Fullbuster", "Lucy Heartfilia", "Spike Spiegel", "Vash the Stampede", "Thorfinn", "Askeladd", "Kenshin Himura", "Yusuke Urameshi", "Hiei", "Kurama", "Sōsuke Aizen", "Kenpachi Zaraki", "Dio Brando", "Jotaro Kujo", "Joseph Joestar", "Giorno Giovanna", "Saitama", "Garou", "Lelouch Lamperouge", "Saber", "Gilgamesh", "Koro-sensei", "Nagisa Shiota", "Kaguya Shinomiya", "Miyuki Shirogane", "Shinra Kusakabe", "Arthur Boyle", "Senku Ishigami", "Chrome", "Kyo Sohma", "Tohru Honda", "Violet Evergarden", "Holo", "Rin Okumura", "Allen Walker", "Yato", "Hiyori Iki", "Shinichi Kudo", "Conan Edogawa", "Ash Ketchum", "Pikachu", "Sailor Moon", "Usagi Tsukino"]};
Object.entries(expandedPools).forEach(([key, extra]) => { fallback[key] = [...new Set([...fallback[key], ...extra])]; });

// Additional discovery pools for non-character auctions. The first 10 entries
// in each base category remain the familiar/popular tier.
const discoveryPools = {
 food: ["Döner dürüm", "Çökertme kebabı", "Ali nazik", "Hünkar beğendi", "İçli köfte", "Etli ekmek", "Pide", "Kokoreç", "Tantuni", "Çiğ köfte", "Balık ekmek", "Mantarlı risotto", "Ramen", "Pho", "Bibimbap", "Pad see ew", "Gyoza", "Falafel", "Poke bowl", "Tavuk schnitzel", "Lazanya", "Gnocchi", "Paella", "Tandır", "Keşkek", "Arnavut ciğeri", "Midye dolma", "Atom meze", "Çerkez tavuğu", "Fırın sütlaç"],
 dessert: ["Şekerpare", "Revani", "Aşure", "Lokma", "Tulumba", "Kadayıf", "Fıstıklı sarma", "Dondurmalı irmik helvası", "Ayva tatlısı", "Kabak tatlısı", "Supangle", "Çikolatalı fondan", "Crème brûlée", "Panna cotta", "Macaron", "Cannoli", "Churros", "Mochi", "Dorayaki", "Pavlova", "Limon tartı", "Red velvet", "Havuçlu kek", "San Sebastian", "Waffle", "Krep", "Baked Alaska", "Sticky toffee pudding"],
 tech: ["Nintendo Switch", "PlayStation 5", "Xbox Series X", "E-kitap okuyucu", "Akıllı yüzük", "VR gözlüğü", "Drone", "Aksiyon kamerası", "Fotoğraf makinesi", "Projektör", "NAS depolama", "Grafik tablet", "3D yazıcı", "Robot süpürge", "Espresso makinesi", "Elektrikli scooter", "Taşınabilir monitör", "Mekanik numpad", "Ergonomik koltuk", "Wi-Fi mesh sistemi", "Gimbal", "Podcast mikrofonu", "Akıllı ev hub'ı", "Mini PC"],
 travel: ["Kapadokya balon turu", "Likya Yolu yürüyüşü", "Karadeniz yayla turu", "Bozcaada hafta sonu", "Mardin taş ev oteli", "Paris müze gezisi", "Roma şehir turu", "Kyoto tapınak rotası", "Bali villa tatili", "New York Broadway bileti", "Kuzey ışıkları turu", "Safari deneyimi", "Trenle Avrupa turu", "Yelkenli tekne tatili", "Kamp alanı konaklaması", "Termal otel", "Dağ evi kaçamağı", "Gastronomi turu", "Dalış deneyimi", "Formula 1 hafta sonu"],
 pizza: ["Burrata", "Rokfor", "Gorgonzola", "Közlenmiş biber", "Roka", "Kuru domates", "Trüf yağı", "Dana füme", "Jalapeño", "Enginar", "Kabak", "Ricotta", "Pesto", "Karamelize armut", "Prosciutto", "Biberiye", "Kapari", "Acı bal", "Taze kekik", "Patlıcan"],
 burger: ["Patates röşti", "Blue cheese", "Soğan halkası", "Jalapeño turşusu", "Barbekü sos", "Trüflü mayonez", "Yumurta", "Avokado", "Mantar sote", "Pulled beef", "Çıtır tavuk", "Kimchi", "Coleslaw", "Brioche ekmeği", "Pretzel ekmeği", "Hardal", "Chipotle sos", "Köz biber", "Ananas", "Füme peynir"],
 cuisine: ["Peru ceviche", "Vietnam pho", "Lübnan tabbouleh", "Fas tajin", "Etiyopya injera", "Filipin adobo", "Endonezya nasi goreng", "Yunan musakka", "Portekiz bacalhau", "Polonya pierogi", "Macar gulaş", "Levant shawarma", "Kore bulgogi", "Japon okonomiyaki", "Çin dim sum", "Singapur laksa", "Brezilya feijoada", "Arjantin empanada", "Fransız ratatouille", "İsveç köftesi"],
 istanbul: ["Kuzguncuk", "Arnavutköy", "Çengelköy", "Fener", "Karaköy", "Galata", "Cihangir", "Samatya", "Yeldeğirmeni", "Acıbadem", "Ataköy", "Yeşilköy", "Büyükada", "Heybeliada", "Emirgan", "Kireçburnu", "Beylerbeyi", "Ortaköy", "Suadiye", "Göktürk"],
 destinations: ["Porto", "Prag", "Budapeşte", "Dubrovnik", "Kopenhag", "Seul", "Taipei", "Singapur", "Meksiko City", "Buenos Aires", "Cape Town", "Petra", "Seyşeller", "Madeira", "Tiflis", "Bükreş", "Edinburgh", "Londra", "Amsterdam", "Barselona"],
 marvel: ["Ant-Man", "Wasp", "Hawkeye", "Black Widow", "Vision", "Falcon", "Winter Soldier", "Doctor Doom", "Magneto", "Professor X", "Jean Grey", "Storm", "Cyclops", "Nightcrawler", "Rogue", "Daredevil", "Punisher", "Moon Knight", "Ms. Marvel", "Namor", "Silver Surfer", "Ghost Rider", "Blade", "Groot", "Rocket Raccoon", "Star-Lord", "Gamora", "Nebula", "Ultron", "Red Skull", "Kingpin", "Mysterio", "Green Goblin", "Venom", "Carnage"],
 dc: ["Cyborg", "Green Arrow", "Supergirl", "Batgirl", "Nightwing", "Robin", "Catwoman", "Poison Ivy", "Harley Quinn", "Bane", "Riddler", "Penguin", "Lex Luthor", "Blue Beetle", "Static Shock", "Black Adam", "Peacemaker", "Raven", "Starfire", "Beast Boy", "Zatanna", "Constantine", "Superboy", "Red Hood", "Deathstroke", "Sinestro", "Brainiac", "Lobo", "Hawkman", "Hawkgirl"],
 wwe: ["Kane", "Rey Mysterio", "Edge", "Chris Jericho", "Kurt Angle", "Rikishi", "Mick Foley", "Booker T", "Rob Van Dam", "Jeff Hardy", "Matt Hardy", "Razor Ramon", "Diesel", "Ric Flair", "Batista", "CM Punk", "Daniel Bryan", "AJ Styles", "Seth Rollins", "Cody Rhodes", "Drew McIntyre", "Gunther", "Becky Lynch", "Charlotte Flair", "Rhea Ripley", "Trish Stratus", "Lita", "Asuka", "Bianca Belair", "Rey Mysterio"],
 wwebattle: ["Kane", "Rey Mysterio", "Edge", "Chris Jericho", "Kurt Angle", "Mick Foley", "Booker T", "Rob Van Dam", "Jeff Hardy", "Ric Flair", "CM Punk", "Daniel Bryan", "AJ Styles", "Seth Rollins", "Cody Rhodes", "Drew McIntyre", "Gunther", "Becky Lynch", "Charlotte Flair", "Rhea Ripley", "Trish Stratus", "Lita", "Asuka", "Bianca Belair"],
 mythology: ["Ares", "Apollo", "Artemis", "Hermes", "Aphrodite", "Hephaestus", "Demeter", "Persephone", "Hera", "Dionysus", "Achilles", "Odysseus", "Medusa", "Perseus", "Theseus", "Athena", "Horus", "Isis", "Set", "Bastet", "Gilgamesh", "Ishtar", "Enkidu", "Amaterasu", "Susanoo", "Izanagi", "Izanami", "Quetzalcoatl", "Kukulkan", "Maui", "Anansi", "Cernunnos"],
 footballlegends: ["Franz Beckenbauer", "Gerd Müller", "Marco van Basten", "Ruud Gullit", "George Best", "Bobby Charlton", "Eusébio", "Ferenc Puskás", "Paolo Maldini", "Franco Baresi", "Alessandro Nesta", "Fabio Cannavaro", "Cafu", "Dani Alves", "Marcelo", "Carles Puyol", "Sergio Busquets", "David Silva", "Xabi Alonso", "Cesc Fàbregas", "David Villa", "Fernando Torres", "Luis Suárez", "Luis Figo", "Rivaldo", "Kaká", "Roberto Baggio", "Andrea Pirlo", "Gianluigi Buffon", "Iker Casillas", "Manuel Neuer", "Oliver Kahn", "Philipp Lahm", "Bastian Schweinsteiger", "Toni Kroos", "Mesut Özil", "Robert Lewandowski", "Zlatan Ibrahimović", "Didier Drogba", "Samuel Eto'o", "Mohamed Salah", "Kevin De Bruyne", "Wayne Rooney", "Steven Gerrard", "Frank Lampard", "Eric Cantona", "Dennis Bergkamp", "Luka Modrić", "Karim Benzema", "Erling Haaland", "Jude Bellingham", "Vinícius Júnior", "Hakan Çalhanoğlu", "Arda Turan", "Rüştü Reçber", "Nihat Kahveci", "Burak Yılmaz", "Kenan Yıldız"],
 villains: ["Green Goblin", "Kingpin", "Loki", "Ultron", "Red Skull", "Hela", "Killmonger", "Doctor Doom", "Magneto", "Venom", "Carnage", "Bane", "Lex Luthor", "Riddler", "Two-Face", "Penguin", "Harley Quinn", "Poison Ivy", "Reverse-Flash", "Sinestro", "Dio Brando", "Sukuna", "Mahito", "Orochimaru", "Pain", "Obito Uchiha", "Light Yagami", "Meruem", "Shou Tucker", "Griffith", "Azula", "Fire Lord Ozai", "Scar", "Jafar", "Cruella de Vil", "Hans Gruber", "Agent Smith"],
  food: ["İskender kebap", "Mantı", "Lahmacun", "Adana kebap", "Döner kebap", "Kokoreç", "Karnıyarık", "İmam bayıldı", "Menemen", "Hünkar beğendi", "Pide", "Su böreği", "İçli köfte", "Çiğ köfte", "Tantuni", "Cağ kebabı", "Balık ekmek", "Kumpir", "Midye dolma", "Kuru fasulye", "Etli ekmek", "Sarma", "Dolma", "Keşkek", "Güveç", "Paella", "Ramen", "Pho", "Pad thai", "Tacos", "Burrito", "Lasagna", "Risotto", "Schnitzel", "Bibimbap", "Biryani", "Poutine", "Goulash", "Ceviche", "Falafel"],
  dessert: ["Baklava", "Künefe", "Sütlaç", "Kazandibi", "Tavuk göğsü", "Profiterol", "Tiramisu", "San Sebastian cheesecake", "Magnolia", "Trileçe", "Revani", "Şekerpare", "Lokma", "Tulumba", "Aşure", "Dondurma", "Sufle", "Pavlova", "Cheesecake", "Brownie", "Macaron", "Crème brûlée", "Mochi", "Churros", "Waffle", "Pankek", "Tart", "Ekler", "Paris-Brest", "Cannoli"],
};
Object.entries(discoveryPools).forEach(([key, extra]) => { fallback[key] = [...new Set([...(fallback[key] || []), ...extra])]; });
const popularPools = Object.fromEntries(Object.keys(fallback).map(key => [key, (fallback[key] || []).slice(0, 10)]));
const pickRandom = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);
function chooseAuctionItems(category, tier = "mixed", recentItems = []) {
  const pool = [...new Set(fallback[category] || fallback.food)];
  const recent = new Set((Array.isArray(recentItems) ? recentItems : []).map(x => String(x)));
  const fresh = pool.filter(x => !recent.has(x));
  const source = fresh.length >= 10 ? fresh : pool;
  const popular = source.filter(x => (popularPools[category] || []).includes(x));
  const discovery = source.filter(x => !(popularPools[category] || []).includes(x));
  let chosen = [];
  if (tier === "popular") chosen = pickRandom(popular.length >= 10 ? popular : source, 10);
  else if (tier === "discovery") chosen = pickRandom(discovery.length >= 10 ? discovery : source, 10);
  else {
    chosen = [...pickRandom(popular, Math.min(6, popular.length)), ...pickRandom(discovery, Math.min(3, discovery.length))];
    const remaining = source.filter(x => !chosen.includes(x));
    chosen.push(...pickRandom(remaining, Math.max(0, 10 - chosen.length)));
    if (chosen.length < 10) chosen.push(...pickRandom(pool.filter(x => !chosen.includes(x)), 10 - chosen.length));
  }
  return pickRandom(chosen, 10);
}

const sampleTen = (arr) => [...arr].sort(() => Math.random() - 0.5).slice(0, 10);
const curatedCategories = new Set(Object.keys(expandedPools));

app.post("/api/generate-auction", async (req, res) => {
  const { category = "food", tier = "mixed", recentItems = [] } = req.body || {};
  const labels = {
  "food": "Yemek İhalesi",
  "dessert": "Tatlı İhalesi",
  "tech": "Teknoloji İhalesi",
  "travel": "Seyahat İhalesi",
  "pizza": "En İyi Pizza",
  "burger": "En İyi Hamburger",
  "cuisine": "Dünya Mutfakları",
  "istanbul": "İstanbul'da Yaşam",
  "series": "Türk Dizileri",
  "characters": "Türk Dizi Karakterleri",
  "destinations": "Tatil Rotaları",
  "animechars": "Anime Karakterleri",
  "wwe": "WWE / SmackDown Güreşçileri",
  "anime": "En İyi Animeler",
  "villains": "En İyi Villain Karakterleri",
  "marvel": "Marvel Savaşı",
  "dc": "DC Savaşı",
  "animebattle": "Anime Evrenleri Savaşı",
  "seriesbattle": "Dizi & Film Karakterleri Savaşı",
  "wwebattle": "Güreş Efsaneleri İhalesi",
  "mythology": "Mitoloji Savaşı",
  "footballlegends": "Futbol Efsaneleri İhalesi",
  "custom": "Sürpriz İhale"
};
  if (Object.hasOwn(fallback, category) && (curatedCategories.has(category) || discoveryPools[category])) {
    return res.json({ title: labels[category] || "İhale", items: chooseAuctionItems(category, tier, recentItems), source: "curated" });
  }

  if (!process.env.OPENAI_API_KEY) {
    const key = Object.hasOwn(fallback, category) ? category : (category === "custom" ? Object.keys(fallback)[Math.floor(Math.random()*Object.keys(fallback).length)] : "food");
    const items = chooseAuctionItems(key, tier, recentItems);
    return res.json({ title: labels[category] || "Sürpriz İhale", items, source: "demo" });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = `Bid & Play adlı iki kişilik oyun için "${labels[category] || category}" kategorisinde 10 farklı, gerçekçi ve kısa ihale ürünü oluştur. Havuz modu: ${tier}. Popüler modda herkesin bildiği ikonik seçenekleri, keşif modunda daha az bilinen ama gerçek seçenekleri, karışık modda çoğunluğu bilinen ve birkaç sürpriz seçeneği kullan. Şu seçenekleri tekrar etme: ${JSON.stringify(recentItems.slice(0,30))}. Ürünler birbirinden farklı ve eğlenceli olsun. Yalnızca JSON döndür: {"items":["..."]}. Tam 10 ürün olsun.`;
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Sen bir parti oyunu içerik tasarımcısısın. Sadece istenen JSON nesnesini üret." },
        { role: "user", content: prompt }
      ],
      temperature: 1
    });
    const parsed = JSON.parse(response.choices[0].message.content || "{}");
    const items = Array.isArray(parsed.items) ? parsed.items.map(x => String(x).trim()).filter(Boolean).slice(0, 10) : [];
    if (items.length !== 10) throw new Error("AI 10 geçerli ürün döndürmedi.");
    res.json({ title: labels[category] || "Sürpriz İhale", items, source: "ai" });
  } catch (error) {
    console.error("AI içerik üretimi başarısız:", error.message);
    const key = Object.hasOwn(fallback, category) ? category : (category === "custom" ? Object.keys(fallback)[Math.floor(Math.random()*Object.keys(fallback).length)] : "food");
    res.status(200).json({ title: labels[category] || "Sürpriz İhale", items: chooseAuctionItems(key, tier, recentItems), source: "fallback", warning: "AI üretimi kullanılamadı; hazır içerik havuzu kullanıldı." });
  }
});



app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(port, () => console.log(`Bid & Play çalışıyor: http://localhost:${port}`));
