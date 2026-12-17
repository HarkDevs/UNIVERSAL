export const LESSONS_BY_CATEGORY = {
  html: [
    {
      id: 'html-1',
      title: 'HTML nima va uning vazifasi',
      description: 'HTML tilining asoslari, tarixi va veb sahifalardagi roli bilan tanishing',
      duration: 12,
      level: "Boshlang'ich",
      content: `HTML (HyperText Markup Language) — bu veb sahifalarni yaratish uchun ishlatiladigan asosiy belgilash tili. U 1991-yilda Tim Berners-Lee tomonidan yaratilgan va bugungi kunda barcha veb sahifalarning asosi hisoblanadi.

MUHIM: HTML — dasturlash tili emas, balki BELGILASH tili. Bu shuni anglatadiki, u hisob-kitob qilmaydi, mantiqiy qarorlar qabul qilmaydi. Uning vazifasi — sahifadagi tarkibni (matn, rasm, video, havola va h.k.) qanday ko'rsatilishini belgilash.

HTML TEGLAR ORQALI ISHLAYDI

Teg — bu burchakli qavslar ichida yozilgan buyruq. Masalan:

  <h1>Bu sarlavha</h1>
  <p>Bu paragraf</p>

Har bir teg odatda ochiluvchi va yopiluvchi qismdan iborat. Ba'zi teglar esa yakka (bo'sh) bo'ladi — ular yopilishi shart emas. Masalan: <img>, <br>, <input>.

BRAUZER QANDAY ISHLAYDI?

Veb brauzer (Chrome, Firefox, Safari) HTML faylni o'qib, uni ekranda vizual ko'rinishga aylantiradi. Bu jarayon "rendering" deb ataladi. Brauzer HTMLni parse qiladi, DOM (Document Object Model) daraxtini quradi va CSS/JS bilan birgalikda sahifani chizadi.

NEGA HTML O'RGANISH MUHIM?

1. Har qanday veb sayt HTML bilan boshlanadi
2. Frontend dasturlashning birinchi qadami
3. SEO (qidiruv optimizatsiyasi) uchun muhim
4. Boshqa texnologiyalar (CSS, JS) HTML ustiga quriladi
5. Email shablonlari ham HTML bilan yoziladi

HTML HOJJATI TUZILISHI (qisqacha)

<!DOCTYPE html>
<html>
<head>
  <title>Sahifa nomi</title>
</head>
<body>
  <h1>Salom, dunyo!</h1>
</body>
</html>

- <!DOCTYPE html> — bu HTML5 ekanligini bildiradi
- <html> — butun hujjatni o'rab turadi
- <head> — sahifa haqidagi meta-ma'lumotlar
- <body> — foydalanuvchi ko'radigan barcha tarkib

HTML rivojlanib borgan: HTML 1.0 (1991), HTML 4.01 (1999), XHTML (2000), HTML5 (2014 — hozirgi standart). HTML5 zamonaviy veb uchun barcha imkoniyatlarni beradi: video, audio, canvas, geolokatsiya va boshqalar.`,
      tasks: [
        {
          id: 'html-1-t1',
          title: 'HTML haqida 3 ta fakt yozing',
          description: "HTML nima ekanligi va uning vazifasi haqida o'z so'zlaringiz bilan 3 ta fakt yozing",
          reward: 15,
          instructions: [
            'Daftar yoki text faylga HTML haqida 3 ta fakt yozing',
            "Har bir fakt 1-2 gapdan iborat bo'lsin",
            "Faktlardan biri 'HTML nima uchun kerak?' savoliga javob bersin",
          ],
          hint: "Birinchi fakt: 'HTML — bu ...'. Ikkinchi fakt: 'HTML orqali biz ...'. Uchinchi fakt: 'HTMLsiz veb sahifa ...'",
        },
        {
          id: 'html-1-t2',
          title: 'Birinchi HTML faylni yarating',
          description: "Notepad yoki VS Code'da oddiy HTML fayl yarating va brauzerda oching",
          reward: 25,
          instructions: [
            "Kompyuteringizda 'index.html' nomli fayl yarating",
            'Faylga HTML hujjat tuzilishini yozing (DOCTYPE, html, head, body)',
            "body ichiga '<h1>Salom, dunyo!</h1>' yozing",
            'Faylni brauzerda ochib, natijani ko\'ring',
          ],
          hint: 'Fayl kengaytmasi albatta .html bo\'lishi kerak. Aks holda brauzer uni oddiy matn sifatida ko\'rsatadi.',
        },
        {
          id: 'html-1-t3',
          title: "To'g'ri/Noto'g'ri savollarga javob bering",
          description: "Quyidagi gaplarni o'qib, to'g'ri yoki noto'g'ri ekanligini aniqlang",
          reward: 20,
          instructions: [
            "1. HTML dasturlash tili (To'g'ri/Noto'g'ri)",
            "2. HTML 1991-yilda yaratilgan (To'g'ri/Noto'g'ri)",
            "3. HTML faqat veb sayt yaratish uchun kerak (To'g'ri/Noto'g'ri)",
            "4. HTML5 eng so'nggi standart (To'g'ri/Noto'g'ri)",
          ],
          hint: "1 — Noto'g'ri (belgilash tili). 2 — To'g'ri. 3 — Noto'g'ri (email, PDF ham bor). 4 — To'g'ri.",
        },
      ],
    },
    {
      id: 'html-2',
      title: "HTML hujjat tuzilishi va asosiy teglar",
      description: "DOCTYPE, html, head, body teglari va ularning vazifalari haqida to'liq qo'llanma",
      duration: 18,
      level: "Boshlang'ich",
      content: `Har bir HTML hujjati ma'lum bir tuzilishga ega. Bu tuzilishni bilmasangiz, brauzer sahifangizni to'g'ri ko'rsatmaydi.

<!DOCTYPE html>
Bu — hujjat turi deklaratsiyasi. Brauzerga "bu HTML5 hujjati" deb aytadi. Har doim birinchi qatorda turadi.

<html lang="uz">
Bu — "root" element. Butun hujjatni o'rab turadi. lang atributi sahifa tilini bildiradi (SEO va ekran o'qigichlar uchun muhim).

<head>
Bu — sahifa haqidagi ma'lumotlar (meta) saqlanadigan qism. Bu qismdagi elementlar ekranda ko'rinmaydi. Ichida quyidagilar bo'ladi:

• <title> — brauzer tabida ko'rinadigan sarlavha (majburiy!)
• <meta charset="UTF-8"> — belgilar kodlashi (o'zbekcha harflar uchun muhim!)
• <meta name="viewport" content="width=device-width, initial-scale=1.0"> — mobil qurilmalar uchun
• <meta name="description" content="..."> — qidiruv tizimlari uchun tavsif
• <link rel="stylesheet" href="style.css"> — CSS faylni ulash
• <script src="app.js"></script> — JS faylni ulash

<body>
Bu — foydalanuvchi ko'radigan barcha tarkib saqlanadigan qism. Bu yerda:

• Sarlavhalar: <h1> dan <h6> gacha
• Paragraflar: <p>
• Ro'yxatlar: <ul>, <ol>, <li>
• Havolalar: <a>
• Rasmlar: <img>
• Bloklar: <div>
• Semantik bloklar: <header>, <main>, <footer>, <section>, <article>, <nav>

SARLAVHALAR (h1-h6)

<h1>Eng muhim sarlavha</h1>
<h2>Ikkinchi darajali</h2>
...
<h6>Eng kichik sarlavha</h6>

Bir sahifada odatda bitta <h1> bo'lishi kerak (SEO qoidasi). Qolgan sarlavhalar ierarxik tartibda ketadi.

DIV VA SPAN

<div> — blok element, yangi qatordan boshlanadi, to'liq kenglikni egallaydi
<span> — inline element, matn ichida ishlatiladi, faqat kerakli qismni o'rab oladi

Bu ikkisi "neytral" elementlar — o'ziga xos ma'no bermaydi. Faqat guruhlash uchun ishlatiladi.

XATOLAR VA ULARNING OQIBATLARI

1. DOCTYPE yozmaslik → brauzer "quirks mode"ga o'tadi, eski uslubda ko'rsatadi
2. UTF-8 charset yozmaslik → o'zbekcha harflar noto'g'ri ko'rinadi
3. <head> va <body>ni almashtirish → tuzilish buziladi
4. Yopilmagan teglar → keyingi elementlar noto'g'ri render qilinadi

HTML teglari katta-kichik harflarga befarq: <DIV> = <div>. Ammo standart — kichik harflarda yozish.`,
      tasks: [
        {
          id: 'html-2-t1',
          title: "To'liq HTML skeletini yozing",
          description: "Bo'sh qog'ozga yoki text faylga HTML hujjatining to'liq skeletini yozing",
          reward: 20,
          instructions: [
            'DOCTYPE, html, head, body teglarini yozing',
            'head ichida title va meta charset qo\'shing',
            'body ichida bitta h1 va bitta p qo\'shing',
            'lang="uz" atributini qo\'shishni unutmang',
          ],
          hint: '<html lang="uz"> bilan boshlang. Head ichida <meta charset="UTF-8"> eng yuqorida bo\'lsin.',
        },
        {
          id: 'html-2-t2',
          title: "Sarlavhalar ierarxiyasini yarating",
          description: "h1 dan h6 gacha barcha sarlavhalarni ishlatib, kitob mundarijasini yarating",
          reward: 25,
          instructions: [
            "h1 — 'Kitob nomi'",
            "h2 — '1-bob: Kirish'",
            "h3 — '1.1. Muqaddima'",
            "h4, h5, h6 — o'zingiz mazmunli matn bilan to'ldiring",
          ],
          hint: 'Har bir sarlavha alohida qatorda bo\'lsin. <h1> dan <h6> gacha kamayib borish tartibida yozing.',
        },
        {
          id: 'html-2-t3',
          title: 'Meta teglar bilan tajriba',
          description: "head qismiga turli meta teglar qo'shing va ularning vazifasini tushuntiring",
          reward: 25,
          instructions: [
            "meta charset, viewport, description qo'shing",
            "description ichiga sahifangiz haqida 1-2 gap yozing",
            "Har bir meta teg vazifasini yozib chiqing",
          ],
          hint: 'description: <meta name="description" content="Mening birinchi sahifam HTML o\'rganish uchun">',
        },
      ],
    },
    {
      id: 'html-3',
      title: "Matn elementlari va ro'yxatlar",
      description: "Paragraf, matn formatlash, havolalar, ro'yxatlar (ul, ol, dl) bilan ishlash",
      duration: 16,
      level: "Boshlang'ich",
      content: `MATN BILAN ISHLASH

<p> — paragraf (matn bloki)
<br> — qatorni sindirish (yakka teg)
<hr> — gorizontal chiziq (yakka teg)
<strong> — muhim matn (qalin ko'rinadi)
<em> — urg'u berilgan matn (kursiv ko'rinadi)
<b> — qalin (semantik ma'nosiz)
<i> — kursiv (semantik ma'nosiz)
<u> — tagiga chizilgan
<s> — chizilgan (o'chirilgan)
<mark> — sariq fon bilan belgilash
<small> — kichik matn
<sub> — pastki indeks (H₂O)
<sup> — yuqori indeks (x²)
<code> — kod matni (monospace shrift)
<pre> — formatlangan matn (bo'sh joylar saqlanadi)
<blockquote> — iqtibos (katta blok)
<q> — qisqa iqtibos (inline)
<abbr> — qisqartma (title atributi bilan)

Misol:
<p>Bu <strong>juda muhim</strong> matn, lekin bu <em>urg'u berilgan</em> qism.</p>

HAVOLALAR (LINKS)

<a href="https://example.com">Havola matni</a>
<a href="https://example.com" target="_blank">Yangi oynada ochish</a>
<a href="#section1">Sahifa ichidagi bo'limga o'tish</a>
<a href="mailto:info@example.com">Email yuborish</a>
<a href="tel:+998670000000">Telefon qilish</a>
<a href="file.pdf" download>Faylni yuklab olish</a>

Atributlar:
• href — havola manzili (majburiy)
• target="_blank" — yangi tabda ochish
• rel="noopener noreferrer" — xavfsizlik uchun (target="_blank" bilan birga)
• title — ustiga kursor kelganda ko'rinadigan matn

RO'YXATLAR

1) TARTIBSIZ RO'YXAT (unordered list):
<ul>
  <li>Olma</li>
  <li>Banan</li>
  <li>Gilos</li>
</ul>

2) TARTIBLI RO'YXAT (ordered list):
<ol>
  <li>Birinchi qadam</li>
  <li>Ikkinchi qadam</li>
  <li>Uchinchi qadam</li>
</ol>

<ol type="A"> — harflar bilan (A, B, C...)
<ol type="i"> — rim raqamlari
<ol start="5"> — 5 dan boshlash

3) TAVSIF RO'YXATI (definition list):
<dl>
  <dt>HTML</dt>
  <dd>Veb sahifalar uchun belgilash tili</dd>
  <dt>CSS</dt>
  <dd>Uslublar tili</dd>
</dl>

RO'YXATLARNI ICHMA-ICH JOYLASHTIRISH

<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend</li>
</ul>

Bunday ichma-ich ro'yxatlar menyular, kataloglar uchun juda qulay.

SEMANTIK TANLOV

Nima uchun <strong> vs <b>? Ikkisi ham qalin ko'rinadi, lekin:
• <strong> — "bu muhim!" deb ma'no beradi (ekran o'qigichlar urg'u beradi)
• <b> — shunchaki qalin (ma'no yo'q)

Zamonaviy HTML'da semantik teglar afzal ko'riladi.`,
      tasks: [
        {
          id: 'html-3-t1',
          title: "Formatlangan matn yarating",
          description: "Bitta paragraf ichida barcha matn formatlash teglarini ishlating",
          reward: 20,
          instructions: [
            "strong, em, u, s, mark, small teglarini ishlatib gap tuzing",
            "Bitta paragraf ichida barcha 6 ta teg bo'lsin",
            "Matn mazmunli bo'lsin (masalan, o'zingiz haqingizda)",
          ],
          hint: '<p>Men <strong>dasturchi</strong> bo\'lishni xohlayman. Bu <em>juda muhim</em> maqsad...</p>',
        },
        {
          id: 'html-3-t2',
          title: "3 xil ro'yxat yarating",
          description: "ul, ol va dl ro'yxatlarini ishlatib, o'zingiz haqingizdagi ma'lumotlarni yozing",
          reward: 25,
          instructions: [
            "ul — sevimli taomlaringiz (kamida 3 ta)",
            "ol — kunlik tartibingiz (kamida 4 ta)",
            "dl — texnik atamalar va ularning izohi (kamida 3 ta)",
          ],
          hint: "dl ro'yxatda dt va dd juftliklari bo'lsin. Masalan: <dt>HTML</dt><dd>Belgilash tili</dd>",
        },
        {
          id: 'html-3-t3',
          title: "Havolalar bilan sahifa yarating",
          description: "Turli xil havolalar (tashqi, ichki, email, telefon) yarating",
          reward: 30,
          instructions: [
            "Bitta tashqi havola (target=\"_blank\" bilan)",
            "Bitta email havola (mailto:)",
            "Bitta telefon havola (tel:)",
            "Sahifa ichida anchor (#) bilan sakrash",
          ],
          hint: "#section1 uchun sahifada id=\"section1\" bo'lgan element bo'lishi kerak.",
        },
        {
          id: 'html-3-t4',
          title: "Ichma-ich ro'yxat",
          description: "3 daraja ichma-ich ro'yxat yarating (masalan, kompyuter tuzilishi)",
          reward: 35,
          instructions: [
            "Asosiy ro'yxat: 3 bo'lim (masalan: Texnika, Kiyim, Oziq-ovqat)",
            "Har bir bo'lim ichida 2-3 ta sub",
            "Kamida bittasida 3-daraja ham bo'lsin",
          ],
          hint: 'Har bir <li> ichida yangi <ul> yoki <ol> ochish mumkin.',
        },
      ],
    },
    {
      id: 'html-4',
      title: 'Rasmlar, audio, video va jadval',
      description: "Multimedia elementlari va jadvallar bilan ishlash, atributlar haqida",
      duration: 20,
      level: "Boshlang'ich",
      content: `RASMLAR

<img src="rasm.jpg" alt="Tavsif matni">

Atributlar:
• src — rasm manzili (majburiy)
• alt — rasm yuklanmasa yoki ko'rinmasa ko'rinadigan matn (SEO va accessibility uchun MUHIM!)
• width, height — o'lcham (piksel)
• loading="lazy" — scroll qilinganda yuklash (tezlikni oshiradi)

Misol:
<img src="https://example.com/image.jpg" alt="Chiroyli tog' manzarasi" width="500" loading="lazy">

YO'LLAR TURLARI:
• Nisbiy: src="images/logo.png" (loyihadagi fayl)
• Absolyut: src="https://cdn.example.com/logo.png" (tashqi server)
• Data URI: base64 kodlash (kichik rasmlar uchun)

<figure> va <figcaption>:
<figure>
  <img src="chart.png" alt="Savdo grafigi">
  <figcaption>2024-yil savdo ko'rsatkichlari</figcaption>
</figure>

RASMLAR UCHUN ENG YAXSHI AMALIYOTLAR:
1. Alt atributini hech qachon bo'sh qoldirmang (dekorativ bo'lsa ham alt="")
2. Katta rasmlarni WebP/AVIF formatiga o'tkazing
3. width/height qo'yish — layout shift'ni oldini oladi
4. loading="lazy" — pastdagi rasmlar uchun

AUDIO

<audio controls>
  <source src="music.mp3" type="audio/mpeg">
  <source src="music.ogg" type="audio/ogg">
  Brauzeringiz audio qo'llab-quvvatlamaydi.
</audio>

Atributlar: controls (boshqaruv paneli), autoplay, loop, muted, preload

VIDEO

<video controls width="640" height="360" poster="thumb.jpg">
  <source src="video.mp4" type="video/mp4">
  <source src="video.webm" type="video/webm">
  Brauzeringiz video qo'llab-quvvatlamaydi.
</video>

poster — yuklangunga qadar ko'rinadigan rasm

JADVALLAR

<table>
  <caption>O'quvchilar reytingi</caption>
  <thead>
    <tr>
      <th>O'rin</th>
      <th>Ism</th>
      <th>Coin</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>Sardor</td>
      <td>4820</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Malika</td>
      <td>4310</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="2">Jami</td>
      <td>9130</td>
    </tr>
  </tfoot>
</table>

JADVAL TEGLARI:
• <table> — jadval
• <thead> — sarlavha qismi
• <tbody> — asosiy qism
• <tfoot> — pastki qism
• <tr> — qator (table row)
• <th> — sarlavha katakchasi (thead ichida)
• <td> — oddiy katakcha (data)
• <caption> — jadval sarlavhasi

Atributlar:
• colspan="2" — katakchani 2 ustunga cho'zish
• rowspan="2" — katakchani 2 qatorga cho'zish

ZAMONAVIY YONDASHUV

Jadvallar FAQAT jadval ma'lumotlari uchun ishlatilsin! Sahifa layouti uchun flexbox/grid ishlatiladi. 90-yillarda <table> bilan layout qilishgan, lekin bu hozir mutlaqo tavsiya etilmaydi.

VIDEO/AUDIO UCHUN FORMATLAR:
• MP4 — barcha brauzerlar qo'llab-quvvatlaydi (video)
• WebM — yaxshi siqilish (video)
• MP3 — universal (audio)
• OGG — ochiq format`,
      tasks: [
        {
          id: 'html-4-t1',
          title: 'Rasm galereyasi yarating',
          description: "3 ta rasm va har birida to'g'ri alt atributi bilan galereya yarating",
          reward: 25,
          instructions: [
            "3 ta rasm qo'shing (rasm manzillari internetdan bo'lishi mumkin)",
            "Har bir rasmda mazmunli alt atribut bo'lsin",
            "figure va figcaption ishlatib, rasmlarni nomlang",
            "Barcha rasmlarga loading='lazy' qo'shing",
          ],
          hint: "Rasm manzillarini picsum.photos yoki placeholder.com dan olishingiz mumkin. Masalan: https://picsum.photos/400/300",
        },
        {
          id: 'html-4-t2',
          title: "Audio va video qo'shing",
          description: "Sahifaga audio va video elementlarini qo'shing",
          reward: 30,
          instructions: [
            "bitta audio element (controls bilan)",
            "bitta video element (controls va poster bilan)",
            "Har birida kamida 2 ta source (turli formatlar)",
            "Fallback matn yozing (brauzer qo'llab-quvvatlamasa ko'rinadi)",
          ],
          hint: "Bepul sample fayllar: https://www.w3schools.com/html/mov_bbb.mp4",
        },
        {
          id: 'html-4-t3',
          title: "Reyting jadvalini yarating",
          description: "thead, tbody, tfoot bilan to'liq jadval tuzing",
          reward: 35,
          instructions: [
            "Kamida 5 qatorli jadval yarating",
            "thead ichida th sarlavhalar",
            "tbody ichida ma'lumotlar (5 ta o'quvchi)",
            "tfoot ichida jami ma'lumot (colspan bilan)",
            "caption qo'shing",
          ],
          hint: "Ustunlar: O'rin, Ism, Sinf, Coin, Reyting. tfoot'da 'Jami' va yig'indi ko'rsating.",
        },
        {
          id: 'html-4-t4',
          title: "Murakkab jadval (colspan + rowspan)",
          description: "colspan va rowspan ishlatib, murakkab dars jadvali yarating",
          reward: 40,
          instructions: [
            "Dars jadvali: Dushanba-Juma × 4 dars",
            "Ba'zi darslar 2 soatga cho'zilsin (colspan)",
            "Ba'zi darslar 2 kunga davom etsin (rowspan)",
            "thead, tbody, tfoot to'liq ishlatilsin",
          ],
          hint: "colspan='2' katakchani 2 ustunga, rowspan='2' 2 qatorga cho'zadi.",
        },
      ],
    },
    {
      id: 'html-5',
      title: 'Formalar va kiritish maydonlari',
      description: "Foydalanuvchi ma'lumotlarini qabul qilish uchun forma elementlari",
      duration: 22,
      level: "O'rta",
      content: `Formalar — foydalanuvchi bilan muloqot qilishning asosiy usuli. Ro'yxatdan o'tish, kirish, qidiruv, izoh qoldirish — barchasi formalar orqali.

ASOSIY FORMA TUZILISHI

<form action="/submit" method="POST">
  <!-- input elementlar -->
  <button type="submit">Yuborish</button>
</form>

Atributlar:
• action — ma'lumot yuboriladigan URL
• method — GET (URL'da) yoki POST (body'da)
• enctype="multipart/form-data" — fayl yuklash uchun

INPUT TURLARI (type atributi)

1) text — oddiy matn
   <input type="text" name="ism" placeholder="Ismingiz">

2) email — email formatini tekshiradi
   <input type="email" name="email" required>

3) password — yashirin matn
   <input type="password" name="parol">

4) number — faqat raqam
   <input type="number" min="1" max="100" step="1">

5) tel — telefon raqami
   <input type="tel" pattern="[0-9]{9}">

6) url — URL formatini tekshiradi
   <input type="url" name="sayt">

7) date, time, datetime-local
   <input type="date" name="tugilgan_kun">

8) checkbox — bir nechta tanlash
   <input type="checkbox" id="shart" name="shart">
   <label for="shart">Shartlarga roziman</label>

9) radio — faqat bitta tanlash (bir xil name bilan)
   <input type="radio" name="jins" value="erkak">
   <input type="radio" name="jins" value="ayol">

10) file — fayl yuklash
    <input type="file" accept="image/*" multiple>

11) range — slayder
    <input type="range" min="0" max="100" value="50">

12) color — rang tanlash
    <input type="color" value="#6366f1">

13) hidden — foydalanuvchiga ko'rinmaydigan

BARCHA INPUTLAR UCHUN UMUMIY ATRIBUTLAR:
• name — kalit (form ma'lumotlarida shu nom bilan ketadi) — MAJBURIY!
• value — boshlang'ich qiymat
• placeholder — bo'sh paytda ko'rinadigan matn
• required — majburiy to'ldirish
• disabled — o'chirilgan (yuborilmaydi)
• readonly — o'qish uchun, lekin o'zgartirib bo'lmaydi
• maxlength, minlength — belgilar soni
• autofocus — sahifa ochilganda avtomatik fokus

LABEL VA ACCESSIBILITY

<label for="ism">Ismingiz:</label>
<input type="text" id="ism" name="ism">

label'dagi for atributi input'dagi id bilan bir xil bo'lishi kerak. Bu muhim:
• Label ustiga bosganda input'ga fokus tushadi
• Ekran o'qigichlar input'ni to'g'ri o'qiydi

TEXTAREA — ko'p qatorli matn
<textarea name="izoh" rows="5" cols="40"></textarea>

SELECT — tanlash ro'yxati
<select name="shahar">
  <option value="">Tanlang...</option>
  <option value="toshkent">Toshkent</option>
  <option value="samarqand">Samarqand</option>
  <option value="buxoro">Buxoro</option>
</select>

<select multiple> — ko'p tanlash
<optgroup label="Viloyatlar"> — guruhlash

FIELDSET VA LEGEND
<fieldset>
  <legend>Shaxsiy ma'lumotlar</legend>
  <label>Ism: <input type="text"></label>
  <label>Familiya: <input type="text"></label>
</fieldset>

TUGMALAR
<button type="submit">Yuborish</button>   — formani yuboradi
<button type="reset">Tozalash</button>    — barcha maydonlarni tozalaydi
<button type="button">Oddiy</button>      — hech narsa qilmaydi (JS uchun)

FORMALARNI VALIDATSIYA QILISH (HTML5)

required — bo'sh bo'lmasin
minlength, maxlength — belgi soni
min, max — raqam chegarasi
pattern — regex
type="email" — email formatini tekshiradi

HTML5 validatsiya brauzer tomonidan avtomatik amalga oshiriladi. Lekin murakkab validatsiya uchun JavaScript kerak bo'ladi.

XAVFSIZLIK:
• CSRF token (backend tomondan)
• Hech qachon maxfiy ma'lumotlarni URL'da (GET) yubormang — POST ishlatilsin
• File upload'da fayl turini serverda tekshiring`,
      tasks: [
        {
          id: 'html-5-t1',
          title: "Ro'yxatdan o'tish formasi",
          description: "To'liq ro'yxatdan o'tish formasi yarating",
          reward: 30,
          instructions: [
            "Ism (text), Familiya (text), Email, Telefon (tel)",
            "Parol (password) + parolni tasdiqlash",
            "Jins (radio tugmalar), Yoshi (number)",
            "Shartlarga rozilik (checkbox, required)",
            "Barcha inputlarda label bo'lsin",
          ],
          hint: 'Har bir <input> uchun id va unga mos <label for="..."> qo\'ying.',
        },
        {
          id: 'html-5-t2',
          title: "Kontakt formasi",
          description: "Aloqa uchun forma yarating (bog'lanish uchun)",
          reward: 25,
          instructions: [
            "Ism, Email, Mavzu (select), Xabar (textarea)",
            "Mavzu select'da 4-5 ta variant",
            "fieldset + legend bilan guruhlang",
            "Tugma turi submit",
          ],
          hint: "textarea uchun rows va cols qo'yishni unutmang.",
        },
        {
          id: 'html-5-t3',
          title: "Validatsiyali forma",
          description: "HTML5 validatsiya atributlarini ishlatib, kuchli forma yarating",
          reward: 35,
          instructions: [
            "required, minlength, maxlength qo'shing",
            "telefon uchun pattern='[0-9+\\s]{9,15}'",
            "email va url turlaridan foydalaning",
            "number uchun min/max qo'yish",
          ],
          hint: "pattern regexp formatida. Telefon uchun: pattern='^[0-9+\\s()-]{9,15}$'",
        },
        {
          id: 'html-5-t4',
          title: "Fayl yuklash formasi",
          description: "Fayl yuklash imkoniyatini qo'shing",
          reward: 40,
          instructions: [
            "input type='file' qo'shing",
            "accept='image/*' yoki specific turlar",
            "multiple atributini sinab ko'ring",
            "form'ga enctype='multipart/form-data' qo'shing",
          ],
          hint: 'enctype multipart bo\'lmasa, fayllar serverga to\'g\'ri yuborilmaydi.',
        },
      ],
    },
    {
      id: 'html-6',
      title: "Semantik HTML va zamonaviy struktura",
      description: "header, main, footer, section, article — zamonaviy sahifa tuzilishi",
      duration: 18,
      level: "O'rta",
      content: `SEMANTIK HTML NIMA?

"Semantic" — so'zma-so'z "ma'noli" degani. Semantik HTML — bu teglarga mazmunli nom berish. <div> hamma joyda ishlatiladi, lekin <header>, <nav>, <main> kabi teglar sahifa qismlarining ma'nosini brauzerga, qidiruv tizimlariga va ekran o'qigichlarga tushuntiradi.

NIMA UCHUN MUHIM?

1. SEO — qidiruv tizimlari tarkibni yaxshiroq tushunadi
2. Accessibility — ekran o'qigichlar to'g'ri o'qiydi
3. Kod o'qilishi — boshqa dasturchi tez tushunadi
4. Xizmat ko'rsatish — kelajakda o'zgartirish oson
5. Parsing tezligi — brauzer tezroq renderlaydi

ASOSIY SEMANTIK TEGLAR

<header> — sahifa yoki bo'limning yuqori qismi (logo, navigatsiya, sarlavha)
<nav> — navigatsiya havolalari (menyu)
<main> — sahifaning asosiy tarkibi (BIR MARTA ishlatiladi!)
<footer> — pastki qism (mualliflik huquqi, kontaktlar)
<section> — tematik bo'lim (sarlavha bilan)
<article> — mustaqil tarkib (blog post, yangilik, mahsulot)
<aside> — yon tarkib (reklama, tavsiyalar, sidebar)
<figure> — rasm + izoh
<figcaption> — rasm izohi
<details> — ochiladigan/yopiladigan qism
<summary> — details sarlavhasi
<time> — vaqt/sana (datetime atributi bilan)
<mark> — belgilangan matn

ZAMONAVIY SAHIFA STRUKTURASI

<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>Sahifa nomi</title>
</head>
<body>
  <header>
    <h1>Sayt logotipi</h1>
    <nav>
      <ul>
        <li><a href="/">Asosiy</a></li>
        <li><a href="/haqida">Haqida</a></li>
        <li><a href="/aloqa">Aloqa</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h2>Yangiliklar</h2>
      <article>
        <h3>Birinchi yangilik</h3>
        <time datetime="2024-12-15">15-dekabr, 2024</time>
        <p>Yangilik matni...</p>
      </article>
      <article>
        <h3>Ikkinchi yangilik</h3>
        <p>Matn...</p>
      </article>
    </section>

    <aside>
      <h3>Mashhur maqolalar</h3>
      <ul>
        <li><a href="#">Maqola 1</a></li>
        <li><a href="#">Maqola 2</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 UNIVERSAL IT Academy</p>
  </footer>
</body>
</html>

SECTION VS ARTICLE FARQI

<section> — sahifaning bo'limi (bir nechta article o'z ichiga olishi mumkin)
<article> — mustaqil tarkib (alohida joyga ko'chirsangiz ham ma'noli bo'lishi kerak)

Misol: blog sahifasi
- Har bir post — <article>
- Postlar ro'yxati (bo'lim) — <section>

DIV'DAN QACHON FOYDALANISH KERAK?

Faqat CSS/JS uchun konteyner kerak bo'lsa va hech qanday semantik ma'no bermasa — <div> ishlatiladi. Lekin sahifa tuzilishi uchun har doim semantik teglar afzal.

DETAILS VA SUMMARY (ochiladigan qism)

<details>
  <summary>Savol: HTML nima?</summary>
  <p>HTML — bu belgilash tili...</p>
</details>

Bu tayyor akkordeon — JavaScript kerak emas!

TIME ELEMENT

<p>Yig'ilish <time datetime="2024-12-20T14:00">20-dekabr, soat 14:00</time> da</p>

datetime atributi mashina o'qiydigan formatda bo'ladi (ISO 8601).

SEO UCHUN MASLAHATLAR

1. Bir sahifada bitta <h1>
2. Har bir <section> uchun <h2>
3. <article> uchun <h3>
4. Rasm alt atributlari mazmunli
5. Semantik teglar div'dan afzal
6. Meta description va title to'g'ri yozilgan

ANTI-PATTERN (NOTO'G'RI)

❌ <div class="header">, <div class="nav">, <div class="footer">
✅ <header>, <nav>, <footer>

❌ <div class="main">, <div class="content">
✅ <main>, <section>

Bu 90-yillardan qolgan odat. Zamonaviy HTML bunday emas!`,
      tasks: [
        {
          id: 'html-6-t1',
          title: "Semantik sahifa tuzilishini yarating",
          description: "header, nav, main, footer bilan to'liq sahifa yarating",
          reward: 35,
          instructions: [
            "header ichida logo va navigatsiya",
            "main ichida 2 ta section",
            "Har bir section ichida article'lar",
            "aside bilan yon panel",
            "footer bilan pastki qism",
          ],
          hint: "Barcha ma'no qismlarga semantik teg qo'ying. Hech qayerda ortiqcha div ishlatmang.",
        },
        {
          id: 'html-6-t2',
          title: "Blog sahifasi",
          description: "Semantik HTML bilan to'liq blog sahifasi yarating",
          reward: 40,
          instructions: [
            "3 ta article (har biri alohida post)",
            "Har bir article'da: h2 sarlavha, time, p matn",
            "article ichida figure + figcaption",
            "aside bilan 'Mashhur postlar' bo'limi",
          ],
          hint: "time'da datetime='2024-12-15' ko'rinishida yozing.",
        },
        {
          id: 'html-6-t3',
          title: "FAQ (tez-tez so'raladigan savollar)",
          description: "details/summary bilan akkordeon yarating",
          reward: 30,
          instructions: [
            "Kamida 5 ta savol-javob",
            "Har biri <details> ichida",
            "summary'da savol, ichida javob",
            "Bittasi ochilgan holda (open atributi)",
          ],
          hint: "<details open> birinchi element ochiq bo'ladi.",
        },
        {
          id: 'html-6-t4',
          title: "Esksiz/Noto'g'ri kodni to'g'rilang",
          description: "Quyidagi eski uslubdagi kodni semantik HTML ga aylantiring",
          reward: 45,
          instructions: [
            "Berilgan <div class='header'> ni <header> ga aylantiring",
            "<div class='nav'> ni <nav> ga",
            "<div class='main'> ni <main> ga",
            "<div class='footer'> ni <footer> ga",
            "Ichidagi <div class='post'> larni <article> ga",
            "Natijani o'zingiz yozib chiqing",
          ],
          hint: "class atributi qolishi mumkin — lekin semantik teg muhimroq. CSS'ni class bo'yicha yozish o'zgarmaydi.",
        },
      ],
    },
  ],

  css: [
    {
      id: 'css-1',
      title: 'CSS nima va ulanish usullari',
      description: "CSS tilining asoslari, uch xil ulash usuli va selektorlar haqida kirish",
      duration: 15,
      level: "Boshlang'ich",
      content: `CSS (Cascading Style Sheets) — bu veb sahifalarni bezash, ya'ni uslublar berish tili. Agar HTML sahifaning "skeleti" bo'lsa, CSS — uning "kiyimi", "bo'yanishi" va "shakli".

CSS 1996-yilda yaratilgan (Håkon Wium Lie tomonidan) va bugungi kunda CSS3 (aslida modullar to'plami) hukm surmoqda.

CSS NIMA QILA OLADI?
• Ranglar va fonlar
• Shriftlar va matn formati
• Joylashuv (layout) — flexbox, grid
• Animatsiyalar va transition'lar
• Responsive dizayn (mobil uchun moslashuv)
• Hover effektlar va boshqa interaktiv holatlar

CSS'NI HTML'GA ULASHNING 3 USULI

1) INLINE CSS (teg ichida):
<p style="color: red; font-size: 18px;">Matn</p>
❌ Kamchilik: takrorlash, boshqarish qiyin
✅ Ishlatish: faqat tez tuzatish uchun

2) INTERNAL CSS (head ichida):
<head>
  <style>
    p { color: red; }
  </style>
</head>
⚠️ Kichik sahifalar uchun OK, katta loyihalar uchun emas

3) EXTERNAL CSS (alohida fayl) — TAVSIYA ETILADI:
<head>
  <link rel="stylesheet" href="style.css">
</head>

style.css:
p {
  color: red;
}

✅ Afzalliklari: qayta ishlatish, keshlash, jamoada ishlash oson

CSS SINTAKSISI

selektor {
  xususiyat: qiymat;
  xususiyat: qiymat;
}

Misol:
h1 {
  color: #6366f1;
  font-size: 32px;
  text-align: center;
}

Qoidalar:
• Selektor — qaysi elementni tanlash
• Xususiyat (property) — nima o'zgartirish (color, font-size)
• Qiymat (value) — qanday o'zgartirish (red, 32px)
• Har bir deklaratsiya ; bilan tugaydi
• Oxirgi ; ixtiyoriy, lekin tavsiya etiladi

CSS CASCADE (KASKAD) TUSHUNCHASI

Nega "Cascading" deyiladi? Chunki bir elementga bir nechta qoidalar ta'sir qilishi mumkin va ular qandaydir tartibda qo'llaniladi. Prioritet tartibi:

1. !important (eng yuqori, ishlatish tavsiya etilmaydi)
2. Inline style
3. ID selektor (#id)
4. Class, atribut, pseudo-class
5. Element selektor (tag)
6. Universal (*)

Agar teng prioritet bo'lsa — keyin yozilgan qoida g'olib bo'ladi.

MISOL:
<p id="salom" class="matn">Salom</p>

CSS:
p { color: blue; }          /* specificity: 0,0,1 */
.matn { color: green; }     /* specificity: 0,1,0 — g'olib */
#salom { color: red; }      /* specificity: 1,0,0 — bu g'olib */

Natija: red (chunki ID eng kuchli)

CSS'NI O'RGANISH TARTIBI

1. Selektorlar (element, class, id)
2. Ranglar va shriftlar
3. Box model (padding, margin, border)
4. Layout (display, position)
5. Flexbox (zamonaviy)
6. Grid (zamonaviy)
7. Responsive (media queries)
8. Animatsiyalar

NEGA CSS MUHIM?

Zamonaviy vebda CSS juda kuchli. CSS'siz sayt xunuk va o'qib bo'lmaydigan bo'ladi. Foydalanuvchi 50ms ichida sayt haqida fikr shakllantiradi — bu fikr asosan CSS bilan yaratiladi.

CSS FAYLLARNI TASHKIL QILISH (katta loyihalarda):
• reset.css — brauzer default'larini tozalash
• variables.css — CSS o'zgaruvchilar
• layout.css — asosiy tuzilish
• components.css — komponentlar
• pages.css — sahifalar uchun
• main.css — barchasini import qiladi

Yoki: BEM, SMACSS, Atomic CSS, Tailwind CSS kabi metodologiyalar.`,
      tasks: [
        {
          id: 'css-1-t1',
          title: "3 xil usulda CSS qo'llang",
          description: "Bitta HTML sahifada inline, internal va external CSS'ni sinab ko'ring",
          reward: 20,
          instructions: [
            "3 ta paragraf yarating",
            "1-paragrafga inline style",
            "2-paragrafga head ichida style",
            "3-paragrafga alohida style.css fayldan",
            "Har biriga turli rang bering",
          ],
          hint: "Uchinchi paragraf uchun <link rel='stylesheet' href='style.css'> qo'shing.",
        },
        {
          id: 'css-1-t2',
          title: "Birinchi CSS qoidangizni yozing",
          description: "Sarlavha va paragrafga uslub bering",
          reward: 20,
          instructions: [
            "h1 uchun: rang, shrift o'lchami, tekislash",
            "p uchun: rang, qator balandligi",
            "body uchun: fon rangi, shrift oilasi",
            "Barchasini style.css faylga yozing",
          ],
          hint: "font-family: Arial, sans-serif; — shrift oilasini beradi.",
        },
        {
          id: 'css-1-t3',
          title: "Specificity bilan tajriba",
          description: "Bir xil elementga 3 xil usulda stil berib, qaysi biri g'olib bo'lishini tekshiring",
          reward: 25,
          instructions: [
            "Bitta <p> yarating: id='matn', class='xabar'",
            "CSS'da 3 xil qoida yozing: p, .xabar, #matn",
            "Har birida turli rang bering",
            "Natijani brauzerda tekshiring",
          ],
          hint: "ID selektori (#) class (.) dan kuchli. Class element (p) dan kuchli.",
        },
      ],
    },
    {
      id: 'css-2',
      title: 'Selektorlar — elementlarni tanlash san\'ati',
      description: "Barcha CSS selektor turlari: element, class, id, pseudo-class, pseudo-element",
      duration: 20,
      level: "Boshlang'ich",
      content: `Selektor — bu CSS'ning eng muhim qismi. To'g'ri selektor tanlamasangiz, kerakli elementga uslub bera olmaysiz.

ASOSIY SELEKTORLAR

1) ELEMENT SELEKTORI
p { color: red; }         /* barcha <p> */
h1, h2, h3 { color: blue; }  /* guruhlash */

2) CLASS SELEKTORI (eng ko'p ishlatiladi)
.tugma { padding: 10px; }     /* class="tugma" bo'lgan barcha elementlar */

Bir nechta class:
.tugma.katta { ... }  /* ikkala class bo'lgan elementlar */

3) ID SELEKTORI (kam ishlatiladi, unique)
#bosh-sarlavha { ... }  /* id="bosh-sarlavha" */

Bir sahifada ID unique bo'lishi shart!

4) UNIVERSAL SELEKTOR
* { margin: 0; padding: 0; }  /* barcha elementlar */

Ko'pincha CSS reset uchun ishlatiladi.

5) ATRIBUT SELEKTORLARI
a[href] { ... }                    /* href atributi bor */
a[href="https://google.com"] { ... }  /* aniq qiymat */
a[href^="https://"] { ... }        /* shu bilan boshlanadi */
a[href$=".pdf"] { ... }            /* shu bilan tugaydi */
a[href*="example"] { ... }         /* ichida bor */

KOMBINATOR SELEKTORLARI

1) AVLOD (descendant) — bo'sh joy bilan
div p { color: red; }   /* div ichidagi barcha p (istalgan darajada) */

2) BOLA (child) — >
div > p { color: red; }  /* div'ning bevosita farzandi bo'lgan p */

3) KEYINGI QO'SHNI (adjacent sibling) — +
h1 + p { color: red; }   /* h1'dan keyin darhol kelgan p */

4) UMUMIY QO'SHNI (general sibling) — ~
h1 ~ p { color: red; }   /* h1'dan keyin kelgan barcha p (bir xil ota) */

MISOL:
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>

li:first-child { color: green; }   /* Item 1 */
li:last-child { color: red; }      /* Item 3 */

PSEUDO-CLASS (holat selektorlari)

:hover — kursor ustida
a:hover { color: purple; }

:focus — fokus bo'lganda (input)
input:focus { border-color: blue; }

:active — bosilganda
button:active { transform: scale(0.98); }

:visited — tashrif buyurilgan havola
:link — hali ko'rilmagan havola

STRUKTURA PSEUDO-CLASS'LAR:
:first-child — birinchi farzand
:last-child — oxirgi farzand
:nth-child(2) — 2-farzand
:nth-child(odd) — toq (1, 3, 5...)
:nth-child(even) — juft (2, 4, 6...)
:nth-child(3n) — har 3-element
:not(.boshqa) — bu class bo'lmaganlar

:disabled, :enabled — forma elementlari
:checked — belgilangan checkbox/radio

PSEUDO-ELEMENT

::before — element oldiga kontent qo'shadi
::after — element keyiniga qo'shadi
::first-line — birinchi qator
::first-letter — birinchi harf
::placeholder — input placeholder

Misol:
.link::before { content: "→ "; }
.link::after { content: " ←"; }

Shart: content xususiyati MAJBURIY (bo'sh bo'lsa ham content: "").

Eslatma: bitta : (pseudo-class) va ikkita :: (pseudo-element) — bu farq muhim.

AMALIY MASLAHAT

1) ID selektoridan qoching — specificlikni oshiradi
2) Class'lar uchun BEM metodologiyasi: .card__title--active
3) Selektorlarni imkon qadar qisqa tuting
4) Hech qachon !important ishlatmang
5) Pseudo-class'lar bilan interaktiv UX yarating`,
      tasks: [
        {
          id: 'css-2-t1',
          title: "Barcha asosiy selektorlarni sinang",
          description: "HTML yarating va har xil selektorlar bilan uslub bering",
          reward: 25,
          instructions: [
            "3 ta p, 2 ta class, 1 ta id bo'lgan element",
            "Element selektori bilan bitta rang",
            "Class selektori bilan boshqa rang",
            "ID selektori bilan uchinchi rang",
            "Natijani tekshiring",
          ],
          hint: "Specificity: id > class > element. Natijada ID rangi g'olib bo'lishi kerak.",
        },
        {
          id: 'css-2-t2',
          title: "Hover va focus effektlari",
          description: "Tugma va inputga interaktiv holatlar qo'shing",
          reward: 25,
          instructions: [
            "button:hover ga rang o'zgarishi",
            "button:active ga scale(0.95)",
            "input:focus ga border va glow",
            "transition: all 0.3s ease qo'shing",
          ],
          hint: "transition xususiyati animatsiyani silliq qiladi.",
        },
        {
          id: 'css-2-t3',
          title: "nth-child bilan jadvalni bezang",
          description: "Jadval qatorlarini navbatma-navbat rang bilan bezang",
          reward: 30,
          instructions: [
            "5 qatorli jadval yarating",
            "tbody tr:nth-child(even) uchun fon rangi",
            "tbody tr:hover uchun boshqa rang",
            "thead uchun alohida stil",
          ],
          hint: "even — juft qatorlar, odd — toq. Zebra effekti deyiladi.",
        },
        {
          id: 'css-2-t4',
          title: "Pseudo-element bilan dekoratsiya",
          description: "before va after bilan chiroyli effektlar yarating",
          reward: 35,
          instructions: [
            "h2::before ga belgi qo'shing (masalan, '★')",
            "a::after ga '→' qo'shing",
            "p::first-letter kattalashtiring",
            "input::placeholder rangini o'zgartiring",
          ],
          hint: "content: '★ '; — content xususiyati bo'lmasa pseudo-element ko'rinmaydi.",
        },
      ],
    },
    {
      id: 'css-3',
      title: 'Ranglar, shriftlar va matn uslublari',
      description: "CSS ranglar, tipografiya, matn tekislash va dekoratsiya",
      duration: 18,
      level: "Boshlang'ich",
      content: `RANGLAR

CSS'da rang berishning bir necha usuli bor:

1) NOMLANGAN RANGLAR (140+ nom):
color: red; color: blue; color: rebeccapurple;

2) HEX (eng ko'p ishlatiladi):
color: #6366f1;
color: #f00;   /* qisqartirilgan #ff0000 */

3) RGB / RGBA:
color: rgb(99, 102, 241);
color: rgba(99, 102, 241, 0.5);  /* 50% shaffof */

4) HSL / HSLA (rang nazorat qilish oson):
color: hsl(239, 84%, 67%);
color: hsla(239, 84%, 67%, 0.5);

H — Hue (rang, 0-360)
S — Saturation (to'yinganlik, 0-100%)
L — Lightness (yorug'lik, 0-100%)

5) CSS O'ZGARUVCHILAR:
:root {
  --primary: #6366f1;
  --text: #f1f5f9;
}
body { color: var(--text); }
.tugma { background: var(--primary); }

6) ZAMONAVIY: color-mix(), oklch(), lab()
Hozircha browser qo'llab-quvvatlashi cheklangan.

FON RANGLARI:
background-color: #0a0e1a;
background-image: url("rasm.jpg");
background: linear-gradient(135deg, #6366f1, #06b6d4);
background: radial-gradient(circle, #6366f1, transparent);

SHRIFTLAR (FONTS)

font-family: 'Inter', Arial, sans-serif;
font-size: 16px;       /* px, em, rem, vw, % */
font-weight: 700;      /* 100-900 yoki normal/bold */
font-style: italic;    /* italic, normal */
line-height: 1.6;      /* satrlar orasi */
letter-spacing: 0.05em;
text-transform: uppercase;   /* katta harflar */

font-size birliklari:
• px — piksel (absolyut)
• em — ota element shriftiga nisbatan
• rem — root (html) shriftiga nisbatan (TAVSIYA)
• % — ota elementga nisbatan
• vw/vh — viewport kengligi/balandligi
• ch — belgi kengligi (monospace uchun)

rem tavsiya etiladi, chunki foydalanuvchi shrift sozlamalariga moslashadi.

GOOGLE FONTS ULASH:
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

Yoki @import CSS ichida (sekinroq, lekin ishlaydi).

MATN USLUBLARI

text-align: left | center | right | justify;
text-decoration: none | underline | line-through;
text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
text-overflow: ellipsis;  /* ... bilan qisqartirish */

OVERFLOW BILAN MATN QISQARTIRISH:
.matn {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

Ko'p qatorli matnni qisqartirish (line-clamp):
.matn {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

text-shadow misollari:
text-shadow: 0 2px 8px rgba(99, 102, 241, 0.6);   /* glow */
text-shadow: 2px 2px 0px #000;                   /* qattiq soya */

GRADIENT MATN:
.gradient-text {
  background: linear-gradient(135deg, #6366f1, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

WEB FONTLAR UCHUN MASLAHATLAR:
1) 2-3 shriftdan oshmang
2) font-display: swap (yuklanishni tezlashtiradi)
3) Mahalliy (o'z hostingingizdagi) shriftlar tezroq
4) Variable fonts (bitta fayl, ko'p og'irlik)

SHRIFT OL'CHAM TIZIMI (tavsiya):
:root {
  --fs-xs: 0.75rem;    /* 12px */
  --fs-sm: 0.875rem;   /* 14px */
  --fs-base: 1rem;     /* 16px */
  --fs-lg: 1.125rem;   /* 18px */
  --fs-xl: 1.25rem;    /* 20px */
  --fs-2xl: 1.5rem;    /* 24px */
  --fs-3xl: 2rem;      /* 32px */
}

Shu tarzda barcha shriftlarni bir joydan boshqarish mumkin.`,
      tasks: [
        {
          id: 'css-3-t1',
          title: "Barcha rang formatlarini sinang",
          description: "Bir elementga 6 xil usulda rang bering",
          reward: 20,
          instructions: [
            "Nomlangan rang (red, blue)",
            "HEX format (#6366f1)",
            "RGB format (rgb(99, 102, 241))",
            "RGBA format (shaffoflik bilan)",
            "HSL format",
            "CSS o'zgaruvchi orqali",
          ],
          hint: "Barcha 6 ta usulni bitta elementga qo'llasangiz, oxirgisi (CSS var) g'olib bo'ladi.",
        },
        {
          id: 'css-3-t2',
          title: "Gradient matn yarating",
          description: "Matnga chiroyli gradient rang bering",
          reward: 30,
          instructions: [
            "h1 yarating",
            "linear-gradient bilan background bering",
            "background-clip: text qo'shing",
            "-webkit-text-fill-color: transparent",
            "Natijani brauzerda tekshiring",
          ],
          hint: "Eng muhim 3 xususiyat: background, -webkit-background-clip: text, -webkit-text-fill-color: transparent.",
        },
        {
          id: 'css-3-t3',
          title: "Google Fonts bilan shrift o'rnating",
          description: "Sahifaga maxsus shrift qo'shing",
          reward: 25,
          instructions: [
            "Google Fonts'dan 2 ta shrift tanlang",
            "<link> bilan HTML'ga qo'shing",
            "body uchun bitta, sarlavhalar uchun ikkinchisi",
            "font-family zanjirida fallback yozing",
          ],
          hint: "font-family: 'Inter', Arial, sans-serif; — agar Inter yuklanmasa Arial ishlatiladi.",
        },
        {
          id: 'css-3-t4',
          title: "Matn qisqartirish (ellipsis)",
          description: "Uzun matnni ... bilan qisqartirishni o'rganing",
          reward: 30,
          instructions: [
            "Kichik kartochka yarating (width: 200px)",
            "Uzun matn joylashtiring",
            "Bir qatorli qisqartirish (white-space + overflow)",
            "Ko'p qatorli qisqartirish (line-clamp)",
          ],
          hint: "white-space: nowrap; overflow: hidden; text-overflow: ellipsis; — uchlik birga ishlaydi.",
        },
      ],
    },
    {
      id: 'css-4',
      title: 'Box model va o\'lchamlar',
      description: "CSS box model: content, padding, border, margin va box-sizing",
      duration: 20,
      level: "Boshlang'ich",
      content: `CSS'DA HAR BIR ELEMENT — BU TO'RTBURCHAK QUTI (BOX). Box model — bu shu qutining tuzilishini tushuntiruvchi tushuncha.

BOX MODEL TUZILISHI (ichdan tashqariga):

┌─────────────────────────────┐
│         MARGIN              │
│  ┌─────────────────────┐    │
│  │      BORDER         │    │
│  │  ┌───────────────┐  │    │
│  │  │  PADDING      │  │    │
│  │  │  ┌─────────┐  │  │    │
│  │  │  │ CONTENT │  │  │    │
│  │  │  └─────────┘  │  │    │
│  │  └───────────────┘  │    │
│  └─────────────────────┘    │
└─────────────────────────────┘

1) CONTENT — asosiy tarkib (matn, rasm)
2) PADDING — content va border orasidagi bo'sh joy (ICHKI)
3) BORDER — chegara chizig'i
4) MARGIN — elementdan tashqaridagi bo'sh joy (TASHQI)

XUSUSIYATLAR:

.box {
  width: 300px;
  height: 200px;

  padding: 20px;                /* barcha tomondan */
  padding: 10px 20px;           /* vertikal, gorizontal */
  padding: 10px 20px 30px 40px; /* yuqori, o'ng, past, chap */
  padding-top: 20px;
  padding-right: 20px;

  border: 2px solid #6366f1;
  border-top: 2px solid red;
  border-radius: 12px;

  margin: 20px;
  margin: 0 auto;               /* markazga joylash (width kerak) */
  margin-top: 40px;
}

BOX-SIZING — ENG MUHIM XUSUSIYAT

Standart holatda (box-sizing: content-box):
width: 300px — bu FAQAT content. Padding va border qo'shiladi.

Misol:
.box {
  width: 300px;
  padding: 20px;
  border: 2px solid;
}
// Haqiqiy kenglik = 300 + 20*2 + 2*2 = 344px

Bu chalkashlik keltiradi! Yechim:
* {
  box-sizing: border-box;
}

Endi:
// Haqiqiy kenglik = 300px (padding va border ichida)

Barcha zamonaviy loyihalarda box-sizing: border-box qo'llanadi.

BORDER USLUBLARI:
border-style: solid | dashed | dotted | double | none
border: 1px solid #ccc;
border-radius: 50%;   /* doira */
border-radius: 12px;   /* yumaloq burchak */

Bitta tomonga border:
border-top: 2px solid blue;
border-left: 4px solid #6366f1;

BORDER BILAN TRIANGLE (uchburchak):
.triangle {
  width: 0;
  height: 0;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
  border-bottom: 20px solid #6366f1;
}

MARGIN COLLAPSE

Agar 2 ta vertikal margin to'qnashsa, kattasi g'olib bo'ladi:

<p style="margin-bottom: 30px;">A</p>
<p style="margin-top: 20px;">B</p>
// Orasida 50px emas, 30px bo'ladi!

Bu faqat vertikal margin'lar uchun (gorizontal uchun yo'q).

YECHIM: margin o'rniga padding yoki flex/grid gap ishlatish.

DISPLAY XUSUSIYATI

display: block;      /* yangi qatordan, to'liq kenglik */
display: inline;     /* matn ichida, o'lcham qabul qilmaydi */
display: inline-block; /* inline + o'lcham oladi */
display: none;       /* umuman yashirish (joy egallamaydi) */
display: flex;       /* flexbox */
display: grid;       /* grid */

visibility: hidden;  /* ko'rinmaydi, LEKIN joy egallaydi */
opacity: 0;          /* ko'rinmaydi, joy egallaydi va hali ham kliked */

WIDTH/HEIGHT BIRLIKLARI:

width: 300px;        /* absolyut */
width: 50%;          /* ota elementga nisbatan */
width: 50vw;         /* viewport kengligiga nisbatan */
width: min-content;  /* eng kichik kontent kengligi */
width: max-content;  /* eng katta kontent kengligi */
width: fit-content;  /* shu ikki orasidagi */
width: clamp(300px, 50%, 800px); /* min, ideal, max */

min-width, max-width — chegaralar
min-height, max-height

100vh muammosi mobil brauzerlarda (URL bar yashirinadi) — dvh (dynamic viewport height) ishlatilsin.

OVERFLOW:

overflow: visible;   /* standart */
overflow: hidden;    /* kesib tashlash */
overflow: scroll;    /* doim scrollbar */
overflow: auto;      /* kerak bo'lsagina */
overflow-x, overflow-y;
overflow: hidden auto; /* x: hidden, y: auto */`,
      tasks: [
        {
          id: 'css-4-t1',
          title: "Box model'ni vizualizatsiya qiling",
          description: "Bir elementga padding, border, margin berib o'lchamlarni tekshiring",
          reward: 25,
          instructions: [
            "div yarating: width: 200px, height: 100px",
            "padding: 20px, border: 3px solid red, margin: 30px",
            "Brauzer DevTools'da box'ni ko'ring",
            "box-sizing: border-box bilan farqni ko'ring",
          ],
          hint: "Chrome'da F12 → 'Elements' → element ustiga hover qilsangiz rangli box ko'rinadi.",
        },
        {
          id: 'css-4-t2',
          title: "border-radius bilan shakllar yarating",
          description: "Turli border-radius qiymatlari bilan turli shakllar yasang",
          reward: 25,
          instructions: [
            "to'rtburchak (border-radius: 12px)",
            "doira (50%)",
            "oval (50% / 30%)",
            "yumshoq tugma (999px)",
            "custom (10px 40px 10px 40px)",
          ],
          hint: "border-radius: 999px — to'liq yumaloq tugma effekti.",
        },
        {
          id: 'css-4-t3',
          title: "markazlashtirishning 3 usuli",
          description: "Elementni ekran markaziga joylashtirishning 3 xil usulini sinang",
          reward: 30,
          instructions: [
            "1) margin: 0 auto; (block element uchun)",
            "2) display: flex; justify-content: center; align-items: center;",
            "3) position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);",
            "Har biri alohida test sahifa",
          ],
          hint: "margin: 0 auto ishlashi uchun element width'ga ega bo'lishi kerak.",
        },
        {
          id: 'css-4-t4',
          title: "CSS uchburchak yasang",
          description: "Border'lar bilan turli yo'nalishdagi uchburchaklar yarating",
          reward: 35,
          instructions: [
            "Yuqoriga qaragan uchburchak",
            "Pastga qaragan uchburchak",
            "Chapga va o'ngga",
            "Chat bubble (gapirish pufagi) yasang",
          ],
          hint: "width: 0; height: 0; border: 20px solid transparent; border-top-color: #6366f1;",
        },
      ],
    },
    {
      id: 'css-5',
      title: 'Flexbox — moslashuvchan joylashuv',
      description: "Flexbox barcha xususiyatlari: container, item, justify, align, gap, wrap",
      duration: 24,
      level: "O'rta",
      content: `FLEXBOX — bu bir o'lchamli (bir qator yoki ustun) layout tizimi. 2012-yilda kiritilgan va bugungi kunda eng ko'p ishlatiladigan layout usuli.

NIMA UCHUN FLEXBOX?

Oldingi usullar (float, inline-block) noqulay edi. Flexbox esa:
• Elementlarni markazlashtirish oson
• Bo'sh joyni avtomatik taqsimlaydi
• Responsive qilish oson
• DOM tartibini vizual o'zgartirish mumkin

ASOSIY TUZILISH

<div class="container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>

.container {
  display: flex;
}

.item — flex item (farzand)
.container — flex container (ota)

ASOSIY XUSUSIYATLAR (CONTAINER UCHUN)

1) flex-direction — yo'nalish:
flex-direction: row;             /* standart — chapdan o'ngga */
flex-direction: row-reverse;     /* teskari */
flex-direction: column;          /* yuqoridan pastga */
flex-direction: column-reverse;

2) justify-content — ASOSIY o'q bo'ylab hizalash:
justify-content: flex-start;     /* chapga (yoki tepaga) */
justify-content: flex-end;       /* o'ngga */
justify-content: center;         /* markaz */
justify-content: space-between;  /* chetga, orasida bo'sh joy */
justify-content: space-around;   /* har elementning atrofida bir xil */
justify-content: space-evenly;   /* hammasi mutlaqo teng */

3) align-items — KO'NDALANG o'q bo'ylab:
align-items: stretch;            /* standart — to'liq balandlik */
align-items: flex-start;         /* yuqoriga */
align-items: flex-end;           /* pastga */
align-items: center;             /* vertikal markaz */
align-items: baseline;           /* matn chizig'i bo'yicha */

4) flex-wrap — qatorni qaytarish:
flex-wrap: nowrap;               /* standart — bir qatorda */
flex-wrap: wrap;                 /* sig'masa keyingi qatorga */
flex-wrap: wrap-reverse;

5) gap — elementlar orasidagi bo'sh joy:
gap: 16px;
gap: 16px 24px;                  /* vertical horizontal */
row-gap: 16px;
column-gap: 24px;

6) align-content — ko'p qatorlar uchun:
align-content: space-between;
align-content: center;
// Faqat flex-wrap: wrap bilan ishlaydi

ITEM XUSUSIYATLARI (FARZAND UCHUN)

1) flex-grow — qanchalik o'sishga tayyor:
flex-grow: 0;   /* standart — o'smaydi */
flex-grow: 1;   /* bo'sh joyga teng taqsimlash */
flex-grow: 2;   /* 2x ko'proq joy */

2) flex-shrink — qanchalik qisqarishga tayyor:
flex-shrink: 1;  /* standart */
flex-shrink: 0;  /* qisqarmaydi (muhim element uchun) */

3) flex-basis — boshlang'ich o'lcham:
flex-basis: 200px;
flex-basis: auto;  /* width yoki content'dan */

QISQARTIRILGAN: flex: grow shrink basis;
flex: 1;             /* = flex: 1 1 0 */
flex: 0 0 200px;     /* qat'iy 200px */
flex: 1 1 auto;      /* o'sadi va qisqaradi */

4) align-self — bitta element uchun align-items:
align-self: center;  /* faqat shu item vertikal markaz */
align-self: flex-end;

5) order — tartibni o'zgartirish (kam ishlatiladi):
order: 1;   /* standart 0 */
order: -1;  /* birinchi */

AMALIY MISOLLAR

1) MUKAMMAL MARKAZLASHTIRISH:
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

2) NAVIGATSIYA:
<nav>
  <div class="logo">Logo</div>
  <ul class="menu">
    <li>Asosiy</li>
    <li>Haqida</li>
    <li>Aloqa</li>
  </ul>
  <button>Kirish</button>
</nav>

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.menu {
  display: flex;
  gap: 20px;
}

3) KARTOCHKALAR TO'RI (responsive):
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.card {
  flex: 1 1 300px;  /* min 300px, o'sadi */
  max-width: 400px;
}

4) FOOTER PASTGA YOPISHISH:
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main { flex: 1; }

RESPONSIVE FLEXBOX:

.cards { flex-direction: row; }
@media (max-width: 768px) {
  .cards { flex-direction: column; }
}

YOKI (wrap bilan avtomatik):
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.card {
  flex: 1 1 280px;
}

ONGLI TANLOV: FLEXBOX vs GRID

FLEXBOX — bir o'lchamli (bir qator YOKI ustun) uchun
GRID — ikki o'lchamli (qator VA ustun) uchun

Flexbox: menyu, navbar, oddiy ro'yxatlar
Grid: dashboard, galereya, murakkab sahifa tuzilishi

Ko'pincha ikkalasi birgalikda ishlatiladi.`,
      tasks: [
        {
          id: 'css-5-t1',
          title: "Mukammal markazlashtirish",
          description: "Bitta elementni flexbox bilan vertikal va gorizontal markazga joylashtiring",
          reward: 25,
          instructions: [
            "Container: display: flex",
            "justify-content: center",
            "align-items: center",
            "min-height: 100vh",
            "Bitta karta elementini markazga joylashtiring",
          ],
          hint: "Bu — eng mashhur flexbox retsept. Yodda saqlang: display: flex + justify + align.",
        },
        {
          id: 'css-5-t2',
          title: "Navigatsiya paneli",
          description: "Logo, menyu va tugma bilan navbar yarating",
          reward: 30,
          instructions: [
            "Logo chapda, menyu o'rtada, tugma o'ngda",
            "justify-content: space-between",
            "align-items: center",
            "Menyu ichida gap: 20px",
            "Hover effekt qo'shing",
          ],
          hint: "Navbar = display: flex + justify-content: space-between + align-items: center.",
        },
        {
          id: 'css-5-t3',
          title: "Responsive kartochkalar to'ri",
          description: "flex-wrap bilan moslashuvchan kartochkalar yarating",
          reward: 35,
          instructions: [
            "8 ta kartochka yarating",
            "flex-wrap: wrap + gap",
            "Har bir kartochka: flex: 1 1 280px",
            "Ekran kichrayganda avtomatik 1 ustunga o'tishini tekshiring",
          ],
          hint: "flex: 1 1 280px — minimal 280px, o'sadi va qisqaradi degani.",
        },
        {
          id: 'css-5-t4',
          title: "Footer pastga yopishish (sticky footer)",
          description: "Sahifa qisqa bo'lsa ham footer ekranning pastida tursin",
          reward: 30,
          instructions: [
            "body: display: flex, flex-direction: column, min-height: 100vh",
            "header, main, footer yarating",
            "main: flex: 1",
            "Natijani tekshiring",
          ],
          hint: "flex: 1 = flex-grow: 1, flex-shrink: 1, flex-basis: 0. Main bo'sh joyni egallaydi.",
        },
      ],
    },
    {
      id: 'css-6',
      title: 'CSS Grid — ikki o\'lchamli layout',
      description: "Grid: ustunlar, qatorlar, template, auto-fit, minmax va murakkab layoutlar",
      duration: 25,
      level: "O'rta",
      content: `CSS GRID — bu ikki o'lchamli (qator VA ustun) layout tizimi. 2017-yilda barcha brauzerlar tomonidan qo'llab-quvvatlandi va endi murakkab layoutlar uchun standart hisoblanadi.

FLEXBOX vs GRID:
• Flexbox — bir yo'nalishda (bir qator yoki bir ustun)
• Grid — ikki yo'nalishda (qator va ustun birga)

ASOSIY TUZILISH

<div class="grid">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;   /* 3 ta teng ustun */
  gap: 16px;
}

BIRLIKLAR:
• fr — fraction (bo'sh joyning ulushi)
• px, %, rem — absolyut/nisbiy
• auto — avtomatik
• min-content, max-content — kontentga qarab

grid-template-columns:

1) 3 ta teng ustun:
grid-template-columns: 1fr 1fr 1fr;

2) Turli kengliklar:
grid-template-columns: 200px 1fr 2fr;

3) repeat() bilan:
grid-template-columns: repeat(3, 1fr);
grid-template-columns: repeat(4, 200px);

4) auto-fit + minmax — RESPONSIVE:
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));

Bu — eng kuchli responsive usul! Ekran qanchalik katta bo'lsa, shuncha ko'p ustun sig'adi. Har biri kamida 280px.

auto-fit vs auto-fill:
• auto-fit — bo'sh ustunlarni yopadi
• auto-fill — bo'sh ustunlarni saqlaydi (bo'sh joysiz)

Agar barcha card'lar bir qatorda tursin desangiz — auto-fill
Birlashtirib to'ldirish uchun — auto-fit (TAVSIYA)

5) nomlangan qatorlar (kam ishlatiladi):
grid-template-columns: [full-start] 1fr [main-start] 3fr [main-end] 1fr [full-end];

grid-template-rows:

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 100px 200px auto;
}

AUTO ROWS/COLUMNS:
grid-auto-rows: minmax(100px, auto);
grid-auto-columns: 1fr;
grid-auto-flow: row | column | dense;

GAP:
gap: 16px;                    /* barcha */
gap: 16px 24px;               /* row column */
row-gap: 16px;
column-gap: 24px;

ITEM JOYLASHTIRISH

.grid-item {
  grid-column: 1 / 3;         /* 1-ustundan 3-ustungacha (3 kirmaydi) */
  grid-column: 1 / span 2;    /* 1-ustundan boshlab 2 ta */
  grid-row: 1 / 2;

  /* yoki nomlar bilan (grid-template-areas bo'lsa) */
}

GRID TEMPLATE AREAS — ENG OSON USUL

.grid {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: 80px 1fr 60px;
  grid-template-areas:
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  min-height: 100vh;
  gap: 12px;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.aside   { grid-area: aside; }
.footer  { grid-area: footer; }

Bu — vizual va tushunarli usul. Har bir qator va ustunning joyi "ASCII chizma" sifatida ko'rinadi.

AUTO-FIT BILAN KARTOCHKALAR:

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

Bu 3 ta qator CSS bilan responsive galereya yaratadi — media query kerak emas!

ITEM ALIGNMENT (bitta item ichida):

.grid-item {
  display: flex;
  justify-content: center;
  align-items: center;
}
// Yoki:
.grid-item {
  place-self: center;   /* shorthand */
}

GRID CONTAINER HIZALASH:

.grid {
  justify-items: center;   /* har bir item o'z ustunida */
  align-items: center;     /* har bir item o'z qatorida */
  justify-content: center; /* ustunlar butun container bo'ylab */
  align-content: center;   /* qatorlar butun container bo'ylab */
  place-items: center;     /* ikkalasi ham */
}

ZAMONAVIY LAYOUT RETSEPTLARI

1) DASHBOARD (sidebar + main):
.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}

2) GALEREYA:
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

3) MAGAZIN (product cards):
.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

4) HOLY GRAIL LAYOUT (klassik):
"header header header"
"nav    main   aside"
"footer footer footer"

MEDIA QUERY BILAN RESPONSIVE:

.grid {
  grid-template-columns: 1fr;
}
@media (min-width: 768px) {
  .grid { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 1200px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}

YOKI auto-fit (yaxshiroq):
.grid {
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

XULOSA:
• Flexbox — oddiy hizalash va bir yo'nalish uchun
• Grid — murakkab ikki o'lchamli layout uchun
• Ikkalasi birgalikda ishlaydi
• auto-fit + minmax — responsive uchun eng yaxshi usul
• grid-template-areas — tushunarli va tez yozish uchun`,
      tasks: [
        {
          id: 'css-6-t1',
          title: "Birinchi grid layout",
          description: "3x3 grid yarating va uni to'ldiring",
          reward: 25,
          instructions: [
            "display: grid",
            "grid-template-columns: repeat(3, 1fr)",
            "gap: 16px",
            "9 ta item qo'shing (raqamlar bilan)",
            "Har bir itemga fon va padding",
          ],
          hint: "repeat(3, 1fr) = '1fr 1fr 1fr'. Uchta teng ustun yaratadi.",
        },
        {
          id: 'css-6-t2',
          title: "Holy grail layout",
          description: "Klassik veb sahifa tuzilishini grid bilan yarating",
          reward: 35,
          instructions: [
            "grid-template-areas ishlatilsin",
            "header (yuqori), sidebar (chap), main, aside (o'ng), footer",
            "Har bir bo'limga rang va matn",
            "min-height: 100vh",
          ],
          hint: "'header header header' / 'sidebar main aside' / 'footer footer footer' — 3 qatorli tuzilish.",
        },
        {
          id: 'css-6-t3',
          title: "Avtomatik responsive galereya",
          description: "Media query'siz responsive galereya yarating",
          reward: 35,
          instructions: [
            "grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))",
            "12 ta rasm/karta qo'shing",
            "Brauzer oynasini kichraytirib sinang",
            "Kartochkalar avtomatik 1, 2, 3, 4 ustunga o'tishini ko'ring",
          ],
          hint: "Bu 1 qator CSS butun responsive galereyani yaratadi.",
        },
        {
          id: 'css-6-t4',
          title: "Murakkab dashboard layout",
          description: "Admin panel uslubidagi dashboard tuzilishini yarating",
          reward: 45,
          instructions: [
            "Chap sidebar (260px), yuqori header, main, o'ng aside",
            "grid-template-columns: 260px 1fr 240px",
            "grid-template-rows: 60px 1fr",
            "grid-template-areas bilan",
            "Har bir qism to'g'ri joylashtirilsin",
          ],
          hint: "'sidebar header header' / 'sidebar main aside' — 2 qatorli tuzilish.",
        },
      ],
    },
  ],

  js: [
    {
      id: 'js-1',
      title: 'JavaScript nima va birinchi qadamlar',
      description: "JS tarixi, brauzerda ishlashi, console.log va birinchi dastur",
      duration: 15,
      level: "Boshlang'ich",
      content: `JAVASCRIPT — bu veb sahifalarga "jon" beradigan dasturlash tili. 1995-yilda Brendan Eich tomonidan 10 kunda yaratilgan (aynan shunday!). Bugungi kunda dunyodagi eng mashhur dasturlash tili.

NEGA JAVASCRIPT MUHIM?

1) Brauzerdagi yagona dasturlash tili
2) Frontend: React, Vue, Angular — hammasi JS
3) Backend: Node.js
4) Mobil ilovalar: React Native
5) Desktop: Electron (VS Code, Figma, Slack)
6) Server-side rendering: Next.js, Nuxt

BIR JOYLASHTIRISH — HAMMA JOYDA!

JS NIMA QILA OLADI?

• Sahifadagi elementlarni o'zgartirish
• Foydalanuvchi harakatlariga javob berish
• Server bilan ma'lumot almashish (fetch, AJAX)
• Animatsiyalar va vizual effektlar
• Forma tekshirish (validatsiya)
• Ma'lumot saqlash (localStorage)

JS'NI HTML'GA ULASH

1) INLINE (kam ishlatiladi):
<button onclick="alert('Salom!')">Bosing</button>

2) SCRIPT TEGI:
<script>
  console.log('Salom, dunyo!');
</script>

3) ALOHIDA FAYL — TAVSIYA ETILADI:
<script src="app.js"></script>

Eslatma: script tegi body oxirida yoki head ichida defer atributi bilan:

<head>
  <script src="app.js" defer></script>
</head>

defer — HTML parse bo'lgach ishga tushadi (elementlar topiladi).
async — yuklanishi bilan (tartib kafolatlanmaydi).

CONSOLE.LOG — BIRINCHI DO'STINGIZ

console.log('Salom, dunyo!');           // oddiy chiqarish
console.log(42);                        // raqam
console.log(true);                      // mantiqiy
console.log([1, 2, 3]);                 // massiv
console.log({ ism: 'Aziz', yosh: 20 }); // obyekt

console.warn('Ogohlantirish!');         // sariq
console.error('Xato!');                 // qizil
console.table([{ a: 1 }, { a: 2 }]);   // jadval
console.time('vaqt'); ... console.timeEnd('vaqt'); // vaqt o'lchash

Brauzerda: F12 → Console tab

KOMMENTARIYLAR

// Bu bir qatorli kommentariy
/* Bu ko'p qatorli
   kommentariy */

IZOHLAR — bu sizning eslatmalaringiz. Iloji boricha kodni o'zini o'qiy oladigan qiling, kerak bo'lsagina izoh yozing.

"USE STRICT"

'use strict';
// Yuqorida yozilsa, JS xatolarni qattiqroq tekshiradi
// Masalan, deklaratsiyasiz o'zgaruvchi yaratib bo'lmaydi

Zamonaviy loyihalarda doim 'use strict' yoqilgan (modullar avtomatik).

XATOLARNI O'QISH

Konsolda xato ko'rsangiz, u quyidagicha ko'rinadi:

Uncaught ReferenceError: x is not defined
  at app.js:15
  at HTMLButtonElement.onclick

Bu degani: 15-qatorda "x" degan noma'lum narsa ishlatilgan.

XATO TURLARI:
• ReferenceError — deklaratsiyasiz o'zgaruvchi
• TypeError — noto'g'ri turdagi qiymat bilan amal
• SyntaxError — sintaksis xato (parse bo'lmaydi)
• RangeError — chegaradan chiqish

BIRINCHI DASTUR

<!DOCTYPE html>
<html>
<head>
  <title>JS test</title>
</head>
<body>
  <button id="tugma">Bos!</button>

  <script>
    const tugma = document.getElementById('tugma');
    tugma.addEventListener('click', () => {
      alert('Salom, dunyo!');
      console.log('Tugma bosildi');
    });
  </script>
</body>
</html>

Bu — "Hello, World!" ning veb versiyasi. Tugma bosilganda alert va console.log ishga tushadi.

ZAMONAVIY JS (ES6+)

JavaScript 2015-yildan boshlab katta yangilanishlar oldi (ES6 yoki ES2015). Undan keyin har yili yangilanadi. Bu juda muhim — eski "JavaScript" va yangi "JavaScript" deyarli bir xil atama, lekin imkoniyatlari butunlay boshqa.

ES6+ IMKONIYATLARI:
• let, const (var o'rniga)
• Arrow functions
• Template literals (backtick)
• Destructuring
• Spread/rest operator
• Classes
• Modules (import/export)
• Promises, async/await
• Default parametrlar
• Map, Set

Bu imkoniyatlarni bosqichma-bosqich o'rganamiz.`,
      tasks: [
        {
          id: 'js-1-t1',
          title: "Birinchi JS kodini ishga tushiring",
          description: "HTML faylga script qo'shing va console.log bilan salomlashish",
          reward: 15,
          instructions: [
            "index.html yarating",
            "Script tegida console.log('Salom!') yozing",
            "Brauzerda F12 → Console tab ochib natijani ko'ring",
            "console.warn va console.error ham sinab ko'ring",
          ],
          hint: "F12 → Console — JavaScript natijalarini ko'rish joyi.",
        },
        {
          id: 'js-1-t2',
          title: "Alohida .js fayl ulang",
          description: "app.js yarating va HTML'ga defer bilan ulang",
          reward: 20,
          instructions: [
            "app.js fayl yarating",
            "Ichiga console.log yozing",
            "HTML'ga <script src='app.js' defer></script> qo'shing",
            "Sahifani oching va console'da natijani ko'ring",
          ],
          hint: "defer atributi HTML tayyor bo'lgach ishga tushishini kafolatlaydi.",
        },
        {
          id: 'js-1-t3',
          title: "Barcha console usullarini sinang",
          description: "console'ning turli usullarini ishlatib ko'ring",
          reward: 25,
          instructions: [
            "console.log, warn, error",
            "console.table (massiv bilan)",
            "console.time/timeEnd",
            "Har bir natijani brauzerda ko'ring",
          ],
          hint: "console.table([{ ism: 'Aziz' }, { ism: 'Malika' }]) — jadval ko'rinishida chiqaradi.",
        },
      ],
    },
    {
      id: 'js-2',
      title: "O'zgaruvchilar va ma'lumot turlari",
      description: "let, const, var; raqamlar, matnlar, mantiqiy, null, undefined",
      duration: 20,
      level: "Boshlang'ich",
      content: `O'ZGARUVCHI — bu ma'lumotni saqlash uchun nomlangan "konteyner". JS'da 3 xil usul bor: let, const, var.

let va const — ES6 (2015) bilan kiritilgan, zamonaviy usul
var — eski usul, deyarli ishlatilmaydi

let — o'zgaradigan qiymat:
let yosh = 20;
yosh = 21;   // ✅ o'zgartirish mumkin

const — o'zgarmas qiymat:
const PI = 3.14;
PI = 3.15;   // ❌ TypeError: Assignment to constant variable

const nomini o'zgartirish mumkin emas, LEKIN obyekt/array ichidagi qiymatlarni o'zgartirish mumkin:

const ism = 'Aziz';
ism = 'Malika';   // ❌

const user = { ism: 'Aziz' };
user.ism = 'Malika';   // ✅ (obyekt ichi o'zgaradi)
user = {};             // ❌ (obyekt almashtirilmaydi)

QOIDALAR:
1) let — keyin o'zgaradigan qiymatlar uchun
2) const — o'zgarmas qiymatlar uchun (default tanlov!)
3) var — ISHLATMANG (funksiya scope'i muammo)
4) Nomlar: camelCase (birinchiHarKichik)
5) Nomlar mazmunli bo'lsin (x, y emas — yosh, ism)

VAR MUAMMOSI:
if (true) {
  var x = 1;
}
console.log(x);  // 1 — var funksiyadan chiqadi (blok scope yo'q)

let/const blok scope'ga ega:
if (true) {
  let x = 1;
}
console.log(x);  // ❌ ReferenceError

MA'LUMOT TURLARI (PRIMITIVLAR)

1) NUMBER — raqamlar (son):
let yosh = 25;
let narx = 99.99;
let temp = -5;
let million = 1000000;
let million2 = 1_000_000;  // vizual ajratish (shu qiymat)

MAXSAFEINT = 9007199254740991 — shundan katta raqamlar uchun BigInt:
let katta = 9007199254740993n;  // oxirida n

2) STRING — matn:
let ism = 'Aziz';
let familiya = "Karimov";
let salom = \`Salom, \${ism}!\`;  // template literal (backtick)

Template literal afzalligi: o'zgaruvchi to'g'ridan-to'g'ri joylashadi va ko'p qatorli matn yozish mumkin.

let matn = \`
  Salom,
  dunyo!
\`;

3) BOOLEAN — mantiqiy (true / false):
let faol = true;
let tugatildi = false;

4) NULL — "bo'sh qiymat" (ataylab):
let ism = null;  // hozircha ma'lumot yo'q

5) UNDEFINED — "aniqlanmagan" (avtomatik):
let ism;
console.log(ism);  // undefined

6) SYMBOL — unikal identifikator (kam ishlatiladi):
const id = Symbol('id');

7) BIGINT — juda katta raqamlar:
const katta = 123456789012345678901234567890n;

TUR TEKSHIRISH

typeof 42          // "number"
typeof 'Salom'     // "string"
typeof true        // "boolean"
typeof undefined   // "undefined"
typeof null        // "object"  ⚠️ mashhur bug
typeof {}          // "object"
typeof []          // "object"  ⚠️ (Array.isArray kerak)
typeof function(){} // "function"
typeof 42n         // "bigint"
typeof Symbol()    // "symbol"

Array tekshirish:
Array.isArray([1, 2, 3]);  // true

TUR O'ZGARTIRISH

Number('42')        // 42
Number('abc')       // NaN (Not a Number)
parseInt('42px')    // 42
parseFloat('3.14')  // 3.14
String(42)          // '42'
Boolean(0)          // false
Boolean('salom')    // true
Boolean('')         // false
Boolean(null)       // false
Boolean(undefined)  // false
Boolean([])         // true
Boolean({})         // true

+ '42'              // 42 (bir amalli plus bilan)
'42' - 0            // 42

JS'DA FALSY QIYMATLAR (false kabi ko'riladigan):
• false
• 0
• -0
• 0n (BigInt)
• '' (bo'sh string)
• null
• undefined
• NaN

QOLGAN HAMMASI TRUTHY hisoblanadi: [], {}, '0', 'false', -1 va hokazo.

NaN (Not-a-Number) — maxsus qiymat:
Number.isNaN(NaN);   // true
NaN === NaN;         // false (qiziq!)

MATNLAR BILAN ISHLASH

let ism = 'Aziz';
ism.length;                // 4
ism.toUpperCase();         // 'AZIZ'
ism.toLowerCase();         // 'aziz'
ism.charAt(0);             // 'A'
ism[0];                    // 'A' (qavs ham ishlaydi)
ism.includes('zi');        // true
ism.startsWith('A');       // true
ism.endsWith('z');         // true
ism.indexOf('z');          // 1
ism.slice(0, 2);           // 'Az'
ism.substring(0, 2);       // 'Az' (deyarli bir xil)
ism.replace('A', 'O');     // 'Oziz'
ism.replaceAll('i', 'I');  // hamma 'i' ni o'zgartiradi
ism.split('');             // ['A', 'z', 'i', 'z']
'  salom  '.trim();        // 'salom'
'ha'.repeat(3);            // 'hahaha'
'5'.padStart(3, '0');      // '005'

TEMPLATE LITERAL (backtick):

const ism = 'Aziz';
const yosh = 20;

const salom = \`Salom, \${ism}! Siz \${yosh} yoshdasiz.\`;
const hisob = \`2 + 2 = \${2 + 2}\`;  // '2 + 2 = 4'

foydali — matnni ko'p qatorli qilish:
const hujjat = \`
  Birinchi qator
  Ikkinchi qator
\`;`,
      tasks: [
        {
          id: 'js-2-t1',
          title: "let, const bilan o'zgaruvchilar",
          description: "Turli ma'lumot turlarini saqlash uchun o'zgaruvchilar yarating",
          reward: 20,
          instructions: [
            "const bilan: ism, yosh, faol (turli turlar)",
            "let bilan: ball (keyin o'zgartirib ko'ring)",
            "const obyekt: user = { ism: 'Aziz', yosh: 20 }",
            "user.yosh = 21 ni sinab ko'ring",
          ],
          hint: "const obyektning ichi o'zgaradi, lekin butun obyekt almashtirilmaydi.",
        },
        {
          id: 'js-2-t2',
          title: "Template literal bilan matn yasang",
          description: "Backtick bilan o'zgaruvchilarni matnga joylashtiring",
          reward: 20,
          instructions: [
            "Ism va yosh o'zgaruvchilarini yarating",
            "Template literal bilan xabar tuzing",
            "Ko'p qatorli matn ham yozing",
            "console.log bilan chiqaring",
          ],
          hint: "const xabar = `Salom, ${ism}! Siz ${yosh} yoshdasiz.`; — ${} ichiga ifoda yoziladi.",
        },
        {
          id: 'js-2-t3',
          title: "Barcha turlarni typeof bilan tekshiring",
          description: "typeof operatorining natijalarini sinab ko'ring",
          reward: 25,
          instructions: [
            "42, 'salom', true, undefined, null",
            "{} va [] uchun alohida tekshiring",
            "function(){} uchun",
            "Array.isArray bilan massivni ajrating",
          ],
          hint: "typeof null === 'object' — bu JS'ning mashhur bug'i, tarixdan qolgan.",
        },
        {
          id: 'js-2-t4',
          title: "Falsy qiymatlar test",
          description: "qaysi qiymatlar false kabi ko'rilishini tekshiring",
          reward: 30,
          instructions: [
            "Boolean() bilan 8 ta falsy qiymatni sinang",
            "0, '', null, undefined, NaN — hammasi false",
            "Bo'sh massiv va obyektni sinang",
            "Natijalarni izohlang",
          ],
          hint: "Boolean([]) va Boolean({}) — ikkalasi ham true. Falsy emas.",
        },
      ],
    },
    {
      id: 'js-3',
      title: "Operatorlar va shartli ifodalar",
      description: "Arifmetik, mantiqiy, taqqoslash operatorlari va if/else/switch",
      duration: 20,
      level: "Boshlang'ich",
      content: `OPERATORLAR — bu qiymatlar ustida amal bajarish uchun belgilar.

ARIFMETIK OPERATORLAR

5 + 3     // 8
5 - 3     // 2
5 * 3     // 15
5 / 3     // 1.666...
5 % 3     // 2 (qoldiq)
5 ** 2    // 25 (daraja)

let x = 10;
x += 5;    // x = x + 5  → 15
x -= 3;    // 12
x *= 2;    // 24
x /= 4;    // 6
x %= 4;    // 2
x **= 3;   // 8

x++;   // x = x + 1 (postfix: eski qiymat qaytadi, keyin oshadi)
++x;   // (prefix: avval oshadi)
x--;   // kamaytirish

TAQQOSLASH OPERATORLARI

5 == '5'    // true  (tur avtomatik konvert qilinadi — ISHLATMANG)
5 === '5'   // false (qat'iy taqqoslash — TAVSIYA!)
5 != '5'    // false
5 !== '5'   // true

const teng = 5 === 5;   // true
const katta = 10 > 5;   // true
const kichik = 3 < 5;   // true
10 >= 10;               // true
'abc' === 'abc';        // true
'abc' < 'abd';          // true (leksikografik)

QOIDA: HAR DOIM === va !== ishlatilsin. == va != deyarli hech qachon ishlatilmaydi (implicit conversion xavfli).

5 == '5'       // true  (yomon)
null == undefined  // true (yomon)
NaN == NaN     // false (har doim)
NaN === NaN    // false (har doim)

NaN tekshirish uchun: Number.isNaN(qiymat)

MANTIQIY OPERATORLAR

&& (AND) — ikkalasi true bo'lsa true:
true && true    // true
true && false   // false
false && true   // false

|| (OR) — bittasi true bo'lsa true:
false || true   // true
false || false  // false

! (NOT) — inkor:
!true     // false
!false    // true
!0        // true
!''       // true
!'salom'  // false

SHORT-CIRCUIT BAHOLASH:
&& va || "qisqa yo'l" bilan baholanadi.

// && — birinchi falsy'da to'xtaydi
const ism = 'Aziz';
ism && console.log('Salom, ' + ism);  // ishga tushadi

// || — birinchi truthy'da to'xtaydi
const foydalanuvchi = null;
const ism = foydalanuvchi || 'Mehmon';  // 'Mehmon'

// ?? — nullish coalescing (null/undefined bo'lsagina)
const qiymat = 0 ?? 42;        // 0 (0 truthy emas, lekin null emas)
const qiymat2 = null ?? 42;    // 42

?? va || farqi: || 0 ni ham falsy deb hisoblaydi, ?? faqat null/undefined.

TERNARY OPERATOR — qisqa if

const yosh = 20;
const holat = yosh >= 18 ? 'Kattalar' : 'Bolalar';
// shart ? trueBo'lsa : falseBo'lsa

const xabar = yosh >= 18
  ? 'Saytga kirdingiz'
  : 'Kirish mumkin emas';

Bu if/else'ning qisqa shakli. Ko'p ifodalarda juda foydali.

IF / ELSE IF / ELSE

const ball = 85;

if (ball >= 90) {
  console.log('A');
} else if (ball >= 80) {
  console.log('B');
} else if (ball >= 70) {
  console.log('C');
} else if (ball >= 60) {
  console.log('D');
} else {
  console.log('F');
}

QOIDA: har bir if/else bloki { } bilan o'ralishi tavsiya etiladi (bir qatorli bo'lsa ham).

SWITCH STATEMENT

const kun = 'Dushanba';

switch (kun) {
  case 'Dushanba':
  case 'Seshanba':
  case 'Chorshanba':
  case 'Payshanba':
  case 'Juma':
    console.log('Ish kuni');
    break;
  case 'Shanba':
  case 'Yakshanba':
    console.log('Dam olish');
    break;
  default:
    console.log('Noma\'lum kun');
}

break unutilmasligi kerak! Aks holda keyingi case'lar ham ishga tushadi (fall-through).

Qachon switch ishlatish kerak:
• Bitta o'zgaruvchini bir nechta aniq qiymatlar bilan taqqoslaganda
• Ko'p case bo'lsa (if/else'da chalkash bo'ladi)

Qachon if/else yaxshiroq:
• Murakkab shartlar (>, <, &&, ||)
• Faqat 2 ta holat bo'lsa

TRUTHY/FALSY BILAN SHARTLAR

const ism = '';

if (ism) {
  console.log('Ism bor');
} else {
  console.log('Ism yo\'q');   // bu chiqadi
}

// Qisqa tekshirish
ism && console.log('Ism:', ism);  // ism falsy bo'lsa chiqmaydi

LOGIKA BILAN MURAKKAB SHARTLAR

const yosh = 25;
const ismlar = 'Aziz';
const faol = true;

if (yosh >= 18 && faol && ismlar.length > 0) {
  console.log('Kirish mumkin');
}

De Morgan qonuni:
!(A && B) === !A || !B
!(A || B) === !A && !B

Bu shartlarni tushunishni osonlashtiradi.`,
      tasks: [
        {
          id: 'js-3-t1',
          title: "Kalkulyator mantiqini yozing",
          description: "If/else bilan oddiy kalkulyator yarating",
          reward: 20,
          instructions: [
            "Ikki raqam va amal (+, -, *, /)",
            "if/else yoki switch bilan har bir amalni bajarish",
            "Nolga bo'lish holatini tekshirish",
            "Natijani console.log qiling",
          ],
          hint: "switch(amal) { case '+': ... break; case '-': ... break; }",
        },
        {
          id: 'js-3-t2',
          title: "Baho tekshiruvchi",
          description: "Baholarni tekshirib, darajasini chiqaring",
          reward: 25,
          instructions: [
            "ball o'zgaruvchisi (0-100)",
            "90+ → A, 80+ → B, 70+ → C, 60+ → D, past → F",
            "if/else if bilan yozing",
            "Har xil ball bilan sinab ko'ring",
          ],
          hint: "Katta chegaradan boshlab tekshirish kerak (90, keyin 80, keyin 70).",
        },
        {
          id: 'js-3-t3',
          title: "Ternary bilan qisqartiring",
          description: "If/else'ni ternary operator bilan qisqartiring",
          reward: 25,
          instructions: [
            "const holat = yosh >= 18 ? 'Kattalar' : 'Bolalar'",
            "Bir nechta turli misol",
            "Ichma-ich ternary ham sinab ko'ring",
          ],
          hint: "const daraja = ball >= 90 ? 'A' : ball >= 80 ? 'B' : ball >= 70 ? 'C' : 'F';",
        },
        {
          id: 'js-3-t4',
          title: "=== vs == farqini sinang",
          description: "Turli misollar bilan ikkala operatorni taqqoslang",
          reward: 30,
          instructions: [
            "5 == '5' vs 5 === '5'",
            "null == undefined vs null === undefined",
            "0 == false vs 0 === false",
            "'' == false vs '' === false",
            "Har birining natijasini izohlang",
          ],
          hint: "=== qat'iy — tur ham teng bo'lishi kerak. == — avtomatik konversiya qiladi (xavfli).",
        },
      ],
    },
    {
      id: 'js-4',
      title: "Sikllar — takrorlanuvchi amallar",
      description: "for, while, do-while, for-of, for-in; break va continue",
      duration: 18,
      level: "Boshlang'ich",
      content: `SIKL — bu bir amalni bir necha marta bajarish uchun ishlatiladi. JS'da 5 xil sikl bor.

FOR — eng ko'p ishlatiladigan

for (let i = 0; i < 5; i++) {
  console.log(i);   // 0, 1, 2, 3, 4
}

Tuzilishi:
for (boshlang'ich; shart; qadam) { body }

• boshlang'ich — birinchi bajariladi (bir marta)
• shart — har bir iteratsiyadan oldin tekshiriladi
• qadam — har bir iteratsiyadan keyin bajariladi
• body — shart true bo'lsa bajariladi

MISOL: 1 dan 10 gacha yig'indi

let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log(sum);  // 55

MISOL: massiv elementlarini aylanish

const ismlar = ['Aziz', 'Malika', 'Sardor'];
for (let i = 0; i < ismlar.length; i++) {
  console.log(ismlar[i]);
}

FOR-OF — massiv va string uchun zamonaviy usul

for (const ism of ismlar) {
  console.log(ism);
}

for (const harf of 'Salom') {
  console.log(harf);  // S, a, l, o, m
}

FOR-OF — index kerak bo'lsa:
for (const [i, ism] of ismlar.entries()) {
  console.log(i, ism);
}

FOR-IN — obyekt uchun (kalitlar)

const user = { ism: 'Aziz', yosh: 20, shahar: 'Toshkent' };

for (const kalit in user) {
  console.log(kalit, user[kalit]);
}
// 'ism' 'Aziz'
// 'yosh' 20
// 'shahar' 'Toshkent'

DIQQAT: for-in massivlar uchun ISHLATMANG (index string bo'ladi, tartib kafolatlanmaydi). Massiv uchun for-of yoki for ishlatilsin.

WHILE — shart true bo'lguncha

let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}

Qachon ishlatiladi: iteratsiya soni oldindan ma'lum bo'lmasa.

DIQQAT: i++ unutilsa — cheksiz sikl (brauzer osilib qoladi)!

DO-WHILE — kamida bir marta bajariladi

let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);

Farqi: shart body'dan keyin tekshiriladi → body kamida bir marta ishlaydi.

Misol: menyu (foydalanuvchi to'xtatmaguncha):
let tanlov;
do {
  tanlov = prompt('Tanlang (0 = chiqish):');
} while (tanlov !== '0');

BREAK va CONTINUE

break — siklni butunlay to'xtatadi:
for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i);  // 0, 1, 2, 3, 4
}

continue — shu iteratsiyani o'tkazib yuboradi:
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue;  // juft sonlarni o'tkazib yuborish
  console.log(i);  // 1, 3, 5, 7, 9
}

TASHQI SIKLDAN CHIQISH (label):

tashqi: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) break tashqi;
    console.log(i, j);
  }
}

Bu kam ishlatiladi (kod o'qilishi qiyinlashadi).

ARRAY METODLARI — SIKL O'RNIGA (zamonaviy)

for sikli o'rniga array metodlari ko'pincha yaxshiroq:

const raqamlar = [1, 2, 3, 4, 5];

// forEach — har bir element uchun
raqamlar.forEach((r, i) => {
  console.log(i, r);
});

// map — har bir elementni o'zgartirib, yangi massiv
const kvadratlar = raqamlar.map(r => r * r);
// [1, 4, 9, 16, 25]

// filter — shartga mos elementlarni saqlash
const juftlar = raqamlar.filter(r => r % 2 === 0);
// [2, 4]

// reduce — bitta qiymatga yig'ish
const summa = raqamlar.reduce((acc, r) => acc + r, 0);
// 15

// find — birinchi mos elementni topish
const topildi = raqamlar.find(r => r > 3);  // 4

// some / every — shartni tekshirish
const bittasiKatta = raqamlar.some(r => r > 4);   // true
const hammasiKichik = raqamlar.every(r => r < 10); // true

Bular keyingi darsda batafsil.

NESTED LOOP (ichma-ich sikl)

Kartoshka (ko'paytirish jadvali):
for (let i = 1; i <= 10; i++) {
  let qator = '';
  for (let j = 1; j <= 10; j++) {
    qator += \`\${i * j}\t\`;
  }
  console.log(qator);
}

Sikl ichida sikl — murakkabroq operatsiyalar uchun (matritsa, jadval, kombinatsiyalar).

PERFORMANCE MASLAHATLAR

1) for-of va array metodlari zamonaviy va tezroq
2) while'da cheksiz sikl xavfi katta
3) Katta massivlarda for (let i = 0...) bir oz tezroq
4) Sikl ichida DOM manipulyatsiyasi SEKIN — kamaytiring

Misol: DOM'ni yangilash uchun fragment yaratish:
const fragment = document.createDocumentFragment();
for (const item of items) {
  const el = document.createElement('li');
  el.textContent = item;
  fragment.appendChild(el);
}
list.appendChild(fragment);  // bir marta DOM'ga qo'shiladi`,
      tasks: [
        {
          id: 'js-4-t1',
          title: "1 dan 100 gacha yig'indi",
          description: "For sikli bilan 1 dan 100 gacha raqamlar yig'indisini hisoblang",
          reward: 20,
          instructions: [
            "for bilan 1 dan 100 gacha aylaning",
            "sum o'zgaruvchisiga qo'shing",
            "Natijani chiqaring (5050 bo'lishi kerak)",
            "Shu narsani while bilan ham yozing",
          ],
          hint: "let sum = 0; for (let i = 1; i <= 100; i++) sum += i;",
        },
        {
          id: 'js-4-t2',
          title: "Massivni turlicha aylaning",
          description: "Bitta massivni for, for-of, forEach bilan aylantirib chiqing",
          reward: 25,
          instructions: [
            "Ismlar massivi yarating (5 ta)",
            "for (let i = 0; ...) bilan",
            "for-of bilan",
            "forEach bilan",
            "Uchta usul natijasi bir xil bo'lishi kerak",
          ],
          hint: "forEach(callback) — callback'ga (element, index, array) keladi.",
        },
        {
          id: 'js-4-t3',
          title: "Break va continue bilan filtrlash",
          description: "Sikl ichida break va continue ishlatishni o'rganing",
          reward: 25,
          instructions: [
            "1 dan 20 gacha sonlar",
            "Faqat toq sonlarni chiqaring (continue)",
            "10 dan katta bo'lsa to'xtating (break)",
            "Natijani tekshiring",
          ],
          hint: "if (i % 2 === 0) continue; if (i > 10) break;",
        },
        {
          id: 'js-4-t4',
          title: "Ko'paytirish jadvali",
          description: "Ichma-ich sikl bilan 1-10 ko'paytirish jadvalini chiqaring",
          reward: 30,
          instructions: [
            "Tashqi sikl 1 dan 10 gacha",
            "Ichki sikl 1 dan 10 gacha",
            "Har bir qatorda 10 ta ko'paytma",
            "Tab bilan ajratilsin (\\t)",
          ],
          hint: "Birinchi sikl qator, ikkinchi sikl ustun. Tab bilan chiroyli ustunlar.",
        },
      ],
    },
    {
      id: 'js-5',
      title: "Funksiyalar — qayta ishlatiladigan kod",
      description: "Funksiya e'loni, parametrlar, qaytarish qiymati, arrow funksiyalar",
      duration: 20,
      level: "O'rta",
      content: `FUNKSIYA — bu ma'lum bir vazifani bajaradigan kod bloki. Uni bir marta yozib, ko'p marta chaqirish mumkin.

NEGA FUNKSIYALAR?

1) Qayta ishlatish — bir marta yozib, ko'p joyda ishlatish
2) Modullik — kodni bo'laklarga ajratish
3) O'qilishi oson — mantiq tushunarli
4) Test qilish oson
5) Xatolarni topish oson

FUNKSIYA E'LON QILISH

1) FUNCTION DECLARATION (klassik):
function salomlash(ism) {
  return \`Salom, \${ism}!\`;
}
console.log(salomlash('Aziz'));  // Salom, Aziz!

2) FUNCTION EXPRESSION:
const salomlash = function(ism) {
  return \`Salom, \${ism}!\`;
};

3) ARROW FUNCTION (ES6, eng ko'p ishlatiladi):
const salomlash = (ism) => {
  return \`Salom, \${ism}!\`;
};

// Qisqa shakl — bitta ifoda bo'lsa:
const salomlash = (ism) => \`Salom, \${ism}!\`;

// Yana qisqaroq — bitta parametr (qavssiz mumkin):
const salomlash = ism => \`Salom, \${ism}!\`;

// Parametrsiz:
const salom = () => 'Salom, dunyo!';

// Ko'p parametr:
const qosh = (a, b) => a + b;

Arrow function xususiyatlari:
• Qisqa yozuv
• "this" yo'q (ota kontekstdan oladi — keyinroq muhim)
• arguments obyekti yo'q
• new bilan ishlatib bo'lmaydi

PARAMETRLAR

function qosh(a, b) {
  return a + b;
}
qosh(2, 3);   // 5

DEFAULT PARAMETRLAR:
function salomlash(ism = 'Mehmon') {
  return \`Salom, \${ism}!\`;
}
salomlash();         // 'Salom, Mehmon!'
salomlash('Aziz');   // 'Salom, Aziz!'

REST PARAMETRLAR (...):
function yigindi(...raqamlar) {
  return raqamlar.reduce((a, b) => a + b, 0);
}
yigindi(1, 2, 3, 4, 5);  // 15

raqamlar — haqiqiy massiv (arguments'dan farqli).

SPREAD bilan chaqirish:
const arr = [1, 2, 3];
console.log(Math.max(...arr));  // 3

RETURN — QIYMAT QAYTARISH

function qosh(a, b) {
  return a + b;
}

const natija = qosh(2, 3);  // 5

MUHIM: return funksiyani TO'XTATADI. Shu sababli undan keyingi kod ishlamaydi.

function tekshir(yosh) {
  if (yosh < 18) {
    return 'Kirish mumkin emas';
  }
  // bu yerga faqat yosh >= 18 bo'lsa keladi
  return 'Xush kelibsiz!';
}

Return yozilmasa — funksiya undefined qaytaradi.

function salom() {
  console.log('Salom');  // return yo'q
}
const natija = salom();  // undefined
console.log(natija);     // undefined

SCOPING — FUNKSIYALAR VA O'ZGARUVCHILAR

Global scope (funksiyadan tashqarida e'lon qilingan):
const global = 'Hamma joyda ko\'rinadi';

Local scope (funksiyada e'lon qilingan):
function salom() {
  const mahalliy = 'Faqat shu funksiyada ko\'rinadi';
  console.log(global);      // ishlaydi
  console.log(mahalliy);    // ishlaydi
}
console.log(mahalliy);      // ReferenceError

Closure — funksiya ichidagi funksiya:
function tashqi() {
  const x = 10;
  function ichki() {
    console.log(x);  // 10 — tashqi o'zgaruvchiga kirish bor
  }
  ichki();
}
tashqi();

Closure qaytarish bilan yanada kuchli:
function counter() {
  let sanash = 0;
  return function() {
    sanash++;
    return sanash;
  };
}

const inc = counter();
console.log(inc());  // 1
console.log(inc());  // 2
console.log(inc());  // 3

Bu — closure'ning kuchi. Har chaqiruv yangi "private" state yaratadi.

FUNKSIYALARNI PARAMETR SIFATIDA BERISH (CALLBACK)

function salomlash(ism, callback) {
  console.log('Salom, ' + ism);
  callback();
}

salomlash('Aziz', () => {
  console.log('Bu keyin ishga tushadi');
});

Callback'lar async ishlarda juda muhim (keyinroq).

HOISTING — e'lon qilishdan oldin chaqirish

Function declaration hoist qilinadi:
console.log(qosh(2, 3));  // 5 — ishlaydi!

function qosh(a, b) {
  return a + b;
}

Function expression hoist qilinmaydi:
console.log(qosh(2, 3));  // ReferenceError

const qosh = function(a, b) {
  return a + b;
};

Bu yana bir sabab — function declaration yaxshiroq (yoki arrow function, agar hoisting kerak bo'lmasa).

FUNKSIYA NOMI — mazmunli bo'lsin

Yomon:  function f(x) { ... }
Yaxshi: function calculateTotalPrice(items) { ... }

Qisqa va aniq nom. "calculate" — hisoblash, "get" — olish, "is" — tekshirish, "set" — o'rnatish.

PURE FUNKSIYA (muhim tushuncha)

Pure funksiya — bir xil kirish uchun doim bir xil chiqish beradi va tashqi holatga bog'liq emas:

// pure
function qosh(a, b) {
  return a + b;
}

// not pure (tashqi holatga o'zgartirish kiritadi)
let summa = 0;
function qoshNotPure(a) {
  summa += a;
  return summa;
}

Pure funksiyalar test qilish oson, bug'lar kam bo'ladi. React'da bu tushuncha juda muhim.

ZAMONAVIY JS (ES6+) — DEFAULT + REST + SPREAD

function salomlash(ism = 'Aziz', ...qolgan) {
  console.log(\`Salom, \${ism}! Qolgan: \${qolgan.join(', ')}\`);
}

salomlash();                    // Salom, Aziz! Qolgan:
salomlash('Malika', 'a', 'b');  // Salom, Malika! Qolgan: a, b

Bu — default va rest'ning birgalikda ishlashi.`,
      tasks: [
        {
          id: 'js-5-t1',
          title: "3 xil usulda funksiya yozing",
          description: "Bitta funksiyani declaration, expression, arrow usullarida yozing",
          reward: 20,
          instructions: [
            "function qosh(a, b) — declaration",
            "const qosh = function(a, b) — expression",
            "const qosh = (a, b) => — arrow",
            "Uchala funksiyani chaqirib tekshiring",
          ],
          hint: "Natija bir xil bo'lishi kerak: 2 + 3 = 5.",
        },
        {
          id: 'js-5-t2',
          title: "Default parametrlar bilan funksiya",
          description: "Default qiymatli funksiya yozing",
          reward: 25,
          instructions: [
            "salomlash(ism = 'Mehmon')",
            "Parametrsiz chaqirganda 'Mehmon'",
            "Argument bilan chaqirganda o'z qiymati",
            "Bir nechta default parametr",
          ],
          hint: "function salomlash(ism = 'Mehmon', til = 'uz') { ... }",
        },
        {
          id: 'js-5-t3',
          title: "Kalkulyator funksiyalar to'plami",
          description: "Har bir amal uchun alohida funksiya yozing",
          reward: 30,
          instructions: [
            "qosh, ayir, kopaytir, bol (arrow bilan)",
            "Ular asosan 2 parametrli",
            "Natijani qaytarsin (return)",
            "Birorta testCase bilan tekshiring",
          ],
          hint: "const qosh = (a, b) => a + b; — bir qatorli arrow function.",
        },
        {
          id: 'js-5-t4',
          title: "Closure bilan counter",
          description: "Har chaqiruvda sanashni oshiradigan funksiya yarating",
          reward: 35,
          instructions: [
            "counter() funksiyasi",
            "Ichida let sanash = 0",
            "Qaytaradigan inner function",
            "Har chaqiruvda sanash++ bo'lsin",
            "const inc = counter(); inc() → 1, inc() → 2",
          ],
          hint: "function counter() { let n = 0; return () => ++n; }",
        },
      ],
    },
    {
      id: 'js-6',
      title: "Massivlar va massiv metodlari",
      description: "Array yaratish, index, length, push/pop, va barcha zamonaviy metodlar",
      duration: 25,
      level: "O'rta",
      content: `MASSIV (ARRAY) — bu bir nechta qiymatlarni tartiblangan holda saqlash uchun maxsus obyekt. Har bir element index (0 dan boshlab) bilan keladi.

MASSIV YARATISH

const bo'sh = [];
const raqamlar = [1, 2, 3, 4, 5];
const aralash = [1, 'salom', true, null, [1, 2]];
const ismlar = ['Aziz', 'Malika', 'Sardor'];

// Array konstruktori (kam ishlatiladi)
const arr1 = new Array(5);        // [empty × 5]
const arr2 = new Array(1, 2, 3);  // [1, 2, 3]

// Array.from
const arr3 = Array.from('salom');  // ['s', 'a', 'l', 'o', 'm']
const arr4 = Array.from({ length: 5 }, (_, i) => i);  // [0, 1, 2, 3, 4]

// Array.of
const arr5 = Array.of(1, 2, 3);  // [1, 2, 3]

MASSIV ELEMENTLARIGA KIRISH

const ismlar = ['Aziz', 'Malika', 'Sardor'];

ismlar[0];              // 'Aziz'
ismlar[1];              // 'Malika'
ismlar[ismlar.length - 1];  // 'Sardor' (oxirgi)
ismlar[10];             // undefined

ismlar[0] = 'Ali';       // o'zgartirish
ismlar[5] = 'Yangi';     // bo'shliqni o'tkazib yuborish (undefined bo'ladi)

const ismlar = ['Aziz', 'Malika'];  // const massiv
ismlar.push('Sardor');   // ✅ ishlaydi (massiv o'zgartiriladi)
ismlar = [];             // ❌ ReferenceError (yangi massiv tayinlanmaydi)

MASSIV UZUNLIGI

ismlar.length;         // 3
ismlar.length = 2;     // kesish (['Aziz', 'Malika'])
ismlar.length = 5;     // bo'sh joy qo'shish

ASOSIY METODLAR — MUTATSIYA (massivni o'zgartiradi)

push — oxiriga qo'shish:
ismlar.push('Yangi');        // ['Aziz', 'Malika', 'Yangi']
ismlar.push('A', 'B');       // bir nechta

pop — oxiridan olib tashlash:
const oxirgi = ismlar.pop(); // 'Yangi'
// ismlar endi: ['Aziz', 'Malika']

unshift — boshiga qo'shish:
ismlar.unshift('Birinchi');  // ['Birinchi', 'Aziz', 'Malika']

shift — boshidan olib tashlash:
const birinchi = ismlar.shift();  // 'Birinchi'

splice — istalgan joydan o'chirish/qo'shish:
const raqamlar = [1, 2, 3, 4, 5];
raqamlar.splice(1, 2);         // 2-elementdan 2 ta o'chirish → [1, 4, 5]
raqamlar.splice(1, 0, 99);     // 1 ga 99 qo'shish → [1, 99, 4, 5]
raqamlar.splice(1, 1, 8, 9);   // 1-elementni 8, 9 bilan almashtirish

sort — saralash (default: leksikografik):
const sonlar = [10, 2, 30, 4];
sonlar.sort();                 // [10, 2, 30, 4] — noto'g'ri (string kabi)
sonlar.sort((a, b) => a - b);  // [2, 4, 10, 30] — to'g'ri

reverse — teskari:
[1, 2, 3].reverse();  // [3, 2, 1]

fill — to'ldirish:
[0, 0, 0, 0].fill(5);         // [5, 5, 5, 5]
[0, 0, 0, 0].fill(5, 1, 3);   // [0, 5, 5, 0]

copyWithin — ichida nusxa ko'chirish:
[1, 2, 3, 4, 5].copyWithin(0, 3);  // [4, 5, 3, 4, 5]

METODLAR — YANGI MASSIV QAYTARADI (mutatsiya qilmaydi)

slice — bo'lak olish:
const raqamlar = [1, 2, 3, 4, 5];
raqamlar.slice(1, 3);       // [2, 3]
raqamlar.slice(-2);         // [4, 5] (oxirgi 2 ta)
raqamlar.slice();           // nusxa

concat — birlashtirish:
[1, 2].concat([3, 4]);      // [1, 2, 3, 4]
[1, 2].concat(3, [4, 5]);   // [1, 2, 3, 4, 5]

SPREAD BILAN BIRLASHTIRISH (zamonaviy):
const a = [1, 2];
const b = [3, 4];
const c = [...a, ...b];     // [1, 2, 3, 4]
const d = [...a, 99];       // [1, 2, 99]

join — string'ga aylantirish:
['Aziz', 'Malika', 'Sardor'].join(', ');   // 'Aziz, Malika, Sardor'
['a', 'b', 'c'].join('');                   // 'abc'

indexOf, lastIndexOf, includes:
[1, 2, 3].indexOf(2);         // 1
[1, 2, 3].lastIndexOf(2);     // 1
[1, 2, 3].includes(2);        // true
[1, 2, 3].includes(99);       // false

find, findIndex, findLast:
const users = [{ id: 1, ism: 'Aziz' }, { id: 2, ism: 'Malika' }];
users.find(u => u.id === 2);       // { id: 2, ism: 'Malika' }
users.findIndex(u => u.id === 2);  // 1
users.find(u => u.id === 99);      // undefined

some, every:
const sonlar = [1, 2, 3, 4, 5];
sonlar.some(n => n > 4);      // true (bittasi)
sonlar.every(n => n > 0);     // true (hammasi)
sonlar.every(n => n > 2);     // false

MASSIV TRANSFORMATSIYA METODLARI (CRUD amallari)

MAP — har bir elementni o'zgartirib yangi massiv:
const raqamlar = [1, 2, 3, 4];
const kvadrat = raqamlar.map(n => n * n);      // [1, 4, 9, 16]
const ismlar2 = ['aziz', 'malika'];
const katta = ismlar2.map(i => i.toUpperCase());  // ['AZIZ', 'MALIKA']

Asl massiv o'zgarmaydi!

FILTER — shartga mos elementlarni saqlash:
const raqamlar = [1, 2, 3, 4, 5, 6];
const juftlar = raqamlar.filter(n => n % 2 === 0);  // [2, 4, 6]
const katta3 = raqamlar.filter(n => n > 3);         // [4, 5, 6]

REDUCE — bitta qiymatga yig'ish:
const raqamlar = [1, 2, 3, 4, 5];
const summa = raqamlar.reduce((acc, n) => acc + n, 0);  // 15
const kopaytma = raqamlar.reduce((acc, n) => acc * n, 1); // 120

Murakkab misol — guruhlash:
const users = [
  { ism: 'Aziz', guruh: 'A' },
  { ism: 'Malika', guruh: 'B' },
  { ism: 'Sardor', guruh: 'A' },
];
const guruhlangan = users.reduce((acc, u) => {
  if (!acc[u.guruh]) acc[u.guruh] = [];
  acc[u.guruh].push(u);
  return acc;
}, {});
// { A: [{...}, {...}], B: [{...}] }

FOREACH — har bir element uchun (return yo'q):
['a', 'b', 'c'].forEach((harf, i) => {
  console.log(i, harf);
});

FLAT, FLATMAP:
[1, [2, 3], [4, [5]]].flat();         // [1, 2, 3, 4, [5]]
[1, [2, 3], [4, [5]]].flat(Infinity); // [1, 2, 3, 4, 5]
[1, 2, 3].flatMap(n => [n, n * 2]);    // [1, 2, 2, 4, 3, 6]

METODLAR ZANJIRI (method chaining)

Zamonaviy JS'da metodlar bir-biriga ulanadi:

const raqamlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const natija = raqamlar
  .filter(n => n % 2 === 0)    // juftlar [2, 4, 6, 8, 10]
  .map(n => n * n)             // kvadratlar [4, 16, 36, 64, 100]
  .reduce((acc, n) => acc + n, 0);  // summa 220

console.log(natija);  // 220

Bu — funksional dasturlash uslubi. Kod qisqa, o'qilishi oson, bug kamroq.

MASLAHATLAR

1) for o'rniga map/filter/reduce ishlatilsin (ko'pincha)
2) Metod zanjiri (chaining) — kuchli usul
3) Massiv nusxasi: [...arr] yoki arr.slice()
4) const massivni to'liq o'zgartirib bo'lmaydi (let kerak)
5) Katta massivlarda map/filter yangi massiv yaratadi — xotiraga e'tibor

DESTRUCTURING (massiv uchun):

const [a, b, c] = [1, 2, 3];
console.log(a, b, c);   // 1 2 3

const [birinchi, , uchinchi] = [10, 20, 30];
// birinchi = 10, uchinchi = 30

Swap (almashtirish):
let x = 1, y = 2;
[x, y] = [y, x];
// x = 2, y = 1`,
      tasks: [
        {
          id: 'js-6-t1',
          title: "Massiv asosiy metodlari",
          description: "push, pop, shift, unshift, splice bilan sinab ko'ring",
          reward: 20,
          instructions: [
            "Bo'sh massiv yarating",
            "push bilan 3 ta element qo'shing",
            "pop bilan oxirgini oling",
            "unshift bilan boshiga qo'shing",
            "splice bilan o'rtadan o'chiring",
          ],
          hint: "Har bir metod massivni qanday o'zgartirishini console.log bilan kuzatib boring.",
        },
        {
          id: 'js-6-t2',
          title: "map va filter bilan transformatsiya",
          description: "Raqamlar massivini map/filter bilan o'zgartiring",
          reward: 25,
          instructions: [
            "1-10 gacha massiv yarating",
            "map bilan kvadratlar",
            "filter bilan faqat juftlar",
            "Ikkalasini birga: juftlarning kvadratlari",
          ],
          hint: "const natija = raqamlar.filter(n => n % 2 === 0).map(n => n * n);",
        },
        {
          id: 'js-6-t3',
          title: "reduce bilan summa va o'rtacha",
          description: "reduce yordamida bir nechta hisob-kitob qiling",
          reward: 30,
          instructions: [
            "Raqamlar massivi yarating",
            "reduce bilan yig'indi",
            "reduce bilan ko'paytma",
            "reduce bilan o'rtacha qiymat",
          ],
          hint: "O'rtacha: sum / length. reduce'ning 2-argumenti boshlang'ich qiymat.",
        },
        {
          id: 'js-6-t4',
          title: "Method chaining bilan murakkab operatsiya",
          description: "Bir nechta metodni zanjir qilib ulang",
          reward: 35,
          instructions: [
            "12 ta talaba obyekti (ism, ball)",
            "Ball 60+ ni filter qiling",
            "map bilan faqat ismlarni oling",
            "sort bilan alifbo tartibida",
            "join bilan bitta string qiling",
          ],
          hint: "talabalar.filter(t => t.ball >= 60).map(t => t.ism).sort().join(', ')",
        },
      ],
    },
    {
      id: 'js-7',
      title: "Obyektlar va DOM bilan ishlash",
      description: "Obyektlar, ularning metodlari, va DOM elementlari bilan ishlash asoslari",
      duration: 25,
      level: "O'rta",
      content: `OBYEKT — bu kalit-qiymat (key-value) juftliklarini saqlash uchun ma'lumot tuzilmasi.

OBYEKT YARATISH

const user = {
  ism: 'Aziz',
  familiya: 'Karimov',
  yosh: 20,
  faol: true,
  manzil: {
    shahar: 'Toshkent',
    tuman: 'Chilonzor',
  },
  tillar: ['o\'zbek', 'rus', 'ingliz'],
  salomlash: function() {
    return \`Salom, men \${this.ism}\`;
  },
};

// Qisqa metod sintaksisi (ES6):
const user2 = {
  ism: 'Aziz',
  salomlash() {
    return \`Salom, men \${this.ism}\`;
  },
};

XUSUSIYATLARGA KIRISH

user.ism;               // 'Aziz'
user['ism'];            // 'Aziz' (bracket notation)
user.manzil.shahar;     // 'Toshkent'
user.tillar[0];         // 'o'zbek'
user.salomlash();       // 'Salom, men Aziz'

Dinamik kalit:
const kalit = 'ism';
user[kalit];            // 'Aziz'

XUSUSIYAT QO'SHISH/O'ZGARTIRISH

user.email = 'aziz@mail.uz';
user.yosh = 21;
user['manzil'].tuman = 'Yunusobod';

XUSUSIYAT O'CHIRISH

delete user.faol;

XUSUSIYAT BORLIGINI TEKSHIRISH

'ism' in user;               // true
'email' in user;             // true
'yosh' in user;              // true
'mavjud_emas' in user;       // false

user.hasOwnProperty('ism');  // true
Object.hasOwn(user, 'ism');  // true (ES2022, tavsiya)

user.ism !== undefined;      // true (lekin qiymat undefined bo'lsa yolg'on)

OBYEKT METODLARI

Object.keys(user);      // ['ism', 'familiya', 'yosh', ...]
Object.values(user);    // ['Aziz', 'Karimov', 20, ...]
Object.entries(user);   // [['ism', 'Aziz'], ['familiya', 'Karimov'], ...]

// Aylanish:
for (const [kalit, qiymat] of Object.entries(user)) {
  console.log(kalit, qiymat);
}

Object.assign(target, source1, source2);  // birlashtirish
const nusxa = Object.assign({}, user);    // sayoz nusxa

SPREAD BILAN NUSXA (zamonaviy):
const nusxa = { ...user };                 // sayoz nusxa
const yangilangan = { ...user, yosh: 25 }; // nusxa + o'zgartirish

Object.freeze(user);    // muzlatish (o'zgartirib bo'lmaydi)
Object.isFrozen(user);  // true

MURAKKAB NUSXA (deep clone):
const chuqur = structuredClone(user);   // zamonaviy
// yoki: JSON.parse(JSON.stringify(user))  — funksiyalarni yo'qotadi

DESTRUCTURING (obyekt uchun)

const { ism, familiya, yosh } = user;
// ism = 'Aziz', familiya = 'Karimov', yosh = 20

// Yangi nom bilan:
const { ism: userName } = user;  // userName = 'Aziz'

// Default qiymat:
const { ism, email = 'yo\'q' } = user;

// Ichma-ich:
const { manzil: { shahar } } = user;
// shahar = 'Toshkent'

// Funksiya parametrlarida:
function salomlash({ ism, familiya }) {
  return \`Salom, \${ism} \${familiya}!\`;
}
salomlash(user);  // 'Salom, Aziz Karimov!'

DOM (DOCUMENT OBJECT MODEL) — HTML'ga JS orqali kirish

DOM — bu HTML hujjatining JS obyekti ko'rinishi. Brauzer HTML'ni parse qilib, daraxt strukturasini yaratadi.

ELEMENTLARNI TANLASH:

// 1) ID bilan — BIRINCHI element
document.getElementById('myId');

// 2) Class bilan — BARCHA elementlar
document.getElementsByClassName('myClass');   // HTMLCollection

// 3) Tag nomi bilan
document.getElementsByTagName('div');          // HTMLCollection

// 4) ZAMONAVIY — CSS selektori (TAVSIYA):
document.querySelector('.myClass');            // birinchi topilgan
document.querySelectorAll('.myClass');         // NodeList (barchasi)

const tugma = document.querySelector('#tugma');
const barchaKartalar = document.querySelectorAll('.karta');

// Ichidan qidirish:
const kontent = document.querySelector('#kontent');
const tugmalar = kontent.querySelectorAll('button');

ELEMENT XUSUSIYATLARINI O'QISH/O'ZGARTIRISH:

element.textContent = 'Yangi matn';    // faqat matn (xavfsiz)
element.innerHTML = '<b>Yangi</b>';    // HTML bilan (XSS xavfi!)
element.innerText = 'Yangi matn';      // ko'rinadigan matn (ekran uchun)

element.value;                         // input qiymati
element.src;                           // rasm manzili
element.href;                          // havola manzili
element.id;                            // ID
element.className;                     // class (string)

CLASS'LAR BILAN ISHLASH:
element.classList.add('active');       // qo'shish
element.classList.remove('active');    // o'chirish
element.classList.toggle('active');    // almashtirish
element.classList.contains('active');  // tekshirish
element.classList.replace('a', 'b');   // almashtirish

STYLE (inline stil):
element.style.color = '#6366f1';
element.style.fontSize = '20px';      // camelCase (font-size)
element.style.backgroundColor = 'red';
element.style.display = 'none';

Bu — inline stil qo'shish. Odatda CSS klass bilan yaxshiroq:
element.classList.add('yashirin');

ELEMENT YARATISH VA QO'SHISH:

const yangiDiv = document.createElement('div');
yangiDiv.textContent = 'Yangi element';
yangiDiv.className = 'card';

const ota = document.querySelector('#kontent');
ota.appendChild(yangiDiv);

// Joylashtirish usullari:
ota.appendChild(el);           // oxiriga
ota.prepend(el);               // boshiga
ota.insertBefore(el, ref);     // ref'dan oldin

// O'chirish:
el.remove();                   // zamonaviy (oddiy)
ota.removeChild(el);           // klassik

// Almashtirish:
ota.replaceChild(yangi, eski);

HODISALAR (EVENTS)

const tugma = document.querySelector('#tugma');

tugma.addEventListener('click', () => {
  console.log('Tugma bosildi!');
});

// Funksiyani ham berish mumkin:
function bosildi() {
  console.log('Bosildi');
}
tugma.addEventListener('click', bosildi);
tugma.removeEventListener('click', bosildi);  // o'chirish

ASOSIY HODISALAR:
• click — bosish
• dblclick — ikki marta bosish
• mouseover, mouseout — sichqoncha
• keydown, keyup — klaviatura
• input — forma maydoniga yozish
• change — qiymat o'zgarganda
• submit — forma yuborilishi
• focus, blur — fokus
• scroll — scroll
• load — yuklanish

HODISA OBYEKTI:

tugma.addEventListener('click', (event) => {
  console.log(event.target);      // bosilgan element
  console.log(event.type);        // 'click'
  console.log(event.clientX);     // sichqoncha X koordinati
  console.log(event.clientY);     // sichqoncha Y koordinati
});

Formada:
form.addEventListener('submit', (e) => {
  e.preventDefault();    // sahifa qayta yuklanmasin
  // forma bilan ishlash
});

KLAVIATURA:
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    console.log('Enter bosildi');
  }
  if (e.key === 'Escape') {
    console.log('Escape');
  }
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault();
    console.log('Ctrl+S');
  }
});

AMALIY MISOL — TODO APP (asosiy)

<!DOCTYPE html>
<html>
<body>
  <input id="input" placeholder="Yangi vazifa">
  <button id="qosh">Qo'shish</button>
  <ul id="royxat"></ul>

  <script>
    const input = document.getElementById('input');
    const tugma = document.getElementById('qosh');
    const royxat = document.getElementById('royxat');

    tugma.addEventListener('click', () => {
      const matn = input.value.trim();
      if (!matn) return;

      const li = document.createElement('li');
      li.textContent = matn;
      royxat.appendChild(li);

      input.value = '';
      input.focus();
    });
  </script>
</body>
</html>

Bu — eng oddiy TODO. Lekin real loyihalarda React/Vue ishlatiladi (DOM'ni qo'lda boshqarish og'ir bo'lib qoladi).

XULOSA

• Obyektlar — ma'lumotlarni tartibli saqlash
• DOM — HTML'ga JS orqali kirish
• querySelector — eng yaxshi tanlov
• classList — class bilan ishlash
• addEventListener — hodisalarni boshqarish
• React'da bu ishlar avtomatik (keyingi bo'lim)`,
      tasks: [
        {
          id: 'js-7-t1',
          title: "Obyekt yarating va xususiyatlar bilan ishlang",
          description: "Foydalanuvchi obyektini yarating va o'zgartiring",
          reward: 20,
          instructions: [
            "ism, familiya, yosh, shahar xususiyatlari",
            "manzil (ichma-ich obyekt)",
            "tillar (massiv)",
            "Yangi xususiyat qo'shing, eski o'chiring",
            "Object.keys, values, entries ni sinang",
          ],
          hint: "user.email = 'aziz@mail.uz'; user.yosh = 21; delete user.shahar;",
        },
        {
          id: 'js-7-t2',
          title: "Destructuring bilan ishlang",
          description: "Obyekt va massiv destructuring'ni sinab ko'ring",
          reward: 25,
          instructions: [
            "Obyektdan ism, yosh ni oling",
            "Yangi nom bilan: ism: userName",
            "Default qiymat: email = 'yo\\'q'",
            "Massivdan: [birinchi, ikkinchi]",
          ],
          hint: "const { ism, yosh, email = 'yo\\'q' } = user;",
        },
        {
          id: 'js-7-t3',
          title: "DOM bilan ishlash",
          description: "HTML elementlarni JS bilan o'zgartiring",
          reward: 30,
          instructions: [
            "querySelector bilan h1 tanlang",
            "textContent orqali matnini o'zgartiring",
            "Yangi div yarating va qo'shing",
            "Tugma bosilganda matn o'zgartirilsin",
          ],
          hint: "const h1 = document.querySelector('h1'); h1.textContent = 'Yangi sarlavha';",
        },
        {
          id: 'js-7-t4',
          title: "TODO App yasang",
          description: "To'liq ishlaydigan oddiy TODO dasturi tuzing",
          reward: 45,
          instructions: [
            "Input, tugma, ro'yxat (ul)",
            "Tugma bosilganda yangi li qo'shilsin",
            "Bo'sh matn qo'shilmasin",
            "Har bir li'ga o'chirish tugmasi",
            "O'chirish tugmasi bosilsa li o'chirilsin",
          ],
          hint: "Yangi li yarating: const li = document.createElement('li'); li.textContent = matn;",
        },
      ],
    },
  ],

  react: [
    {
      id: 'react-1',
      title: 'React nima va JSX asoslari',
      description: "React tarixi, komponent yondashuvi va JSX sintaksisi",
      duration: 18,
      level: "Boshlang'ich",
      content: `REACT — bu Facebook (Meta) tomonidan 2013-yilda yaratilgan JavaScript kutubxonasi. U foydalanuvchi interfeyslarini (UI) yaratish uchun ishlatiladi.

NEGA REACT?

1) KOMPONENTLAR — UI'ni kichik bo'laklarga ajratish
2) DECLARATIVE — "qanday qilish" emas, "nima ko'rsatish" kerakligini yozasiz
3) VIRTUAL DOM — tez yangilanish
4) BIR YO'NALISHLI MA'LUMOT OQIMI — state → UI
5) KATTA EKOTIZIM — kutubxonalar, hamjamiyat

ENG MASHHUR FRONTEND KUTUBXONASI

React bugungi kunda dunyodagi eng ko'p ishlatiladigan frontend texnologiya:
• Netflix, Airbnb, Instagram, WhatsApp Web, Discord
• O'zbekistondagi aksar startaplar
• Ish bozorida eng ko'p talab qilinadigan skill

REACT vs VANILLA JS

Vanilla JS (oddiy JS) bilan:
const tugma = document.querySelector('#tugma');
const matn = document.querySelector('#matn');
tugma.addEventListener('click', () => {
  matn.textContent = 'Bosildi!';
  matn.classList.add('active');
});

React bilan:
function App() {
  const [bosildi, setBosildi] = useState(false);
  return (
    <>
      <button onClick={() => setBosildi(true)}>Bos</button>
      <p className={bosildi ? 'active' : ''}>
        {bosildi ? 'Bosildi!' : 'Hali bosilmadi'}
      </p>
    </>
  );
}

React'da siz DOM'ni qo'lda o'zgartirmaysiz. Siz STATE'ni o'zgartirasiz, React UI'ni yangilaydi.

JSX NIMA?

JSX — bu JavaScript ichida HTML yozish imkonini beruvchi sintaktik kengaytma. U React'ning ajralmas qismi.

const element = <h1>Salom, dunyo!</h1>;

Brauzer JSX'ni tushunmaydi. Build tool (Vite, Webpack) uni oddiy JS'ga aylantiradi:

const element = React.createElement('h1', null, 'Salom, dunyo!');

Ammo siz JSX yozasiz — o'qilishi oson va tanish.

JSX QOIDALARI

1) Bitta ota element:
❌ return <h1>A</h1><p>B</p>;
✅ return <><h1>A</h1><p>B</p></>;   // Fragment
✅ return <div><h1>A</h1><p>B</p></div>;

Fragment (<>) — qo'shimcha div yaratmaydi.

2) className (class emas!):
❌ <div class="box">
✅ <div className="box">

Sabab: class — JS'da band so'z.

3) for → htmlFor:
❌ <label for="ism">
✅ <label htmlFor="ism">

4) O'z-o'zini yopuvchi teglar:
❌ <img src="a.jpg">
✅ <img src="a.jpg" />
✅ <input type="text" />
✅ <br />

5) Inline stil — obyekt:
❌ <div style="color: red;">
✅ <div style={{ color: 'red' }}>

Ikki qavs: birinchisi — JS ifodasi, ikkinchisi — obyekt.
Xususiyat nomlari camelCase: font-size → fontSize, background-color → backgroundColor.

6) JS ifodalari {} ichida:
const ism = 'Aziz';
return <h1>Salom, {ism}!</h1>;

{2 + 2}         // 4
{ism.toUpperCase()}  // 'AZIZ'
{condition && <p>Ko'rinadi</p>}
{condition ? <A /> : <B />}

7) Kommentariylar:
{/* Bu JSX kommentariy */}

JSX'DA XAVFSIZLIK

React avtomatik ravishda HTML'ni escape qiladi:

const ism = '<script>alert("hack")</script>';
return <p>{ism}</p>;   // Xavfsiz — matn sifatida ko'rinadi

Lekin dangerouslySetInnerHTML xavfli:
<div dangerouslySetInnerHTML={{ __html: ism }} />   // XSS mumkin!

Buni faqat ishonchli manba bilan ishlatish kerak.

BIRINCHI KOMPONENT

// src/App.jsx
function App() {
  const ism = 'Aziz';
  return (
    <div className="app">
      <h1>Salom, {ism}!</h1>
      <p>Bu mening birinchi React ilovam.</p>
    </div>
  );
}

export default App;

// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

LOYXANI YARATISH (Vite bilan):

npm create vite@latest mening-ilova -- --template react
cd mening-ilova
npm install
npm run dev

Vite — zamonaviy va tez build tool. Create React App eskirgan (deprecated).

KUTUBXONA vs FREYMVORK

React — kutubxona (faqat UI)
Next.js, Remix — React asosidagi freymvorklar (routing, SSR va h.k.)

React o'zi routing, HTTP so'rovlar, state management bermaydi. Bular uchun alohida kutubxonalar:
• react-router-dom — routing
• axios / fetch — HTTP
• zustand / redux — state management
• react-query — data fetching

REACT'NI O'RGANISH YO'LI

1. JSX va komponentlar ✅ (bu dars)
2. Props (keyingi dars)
3. State (useState)
4. useEffect (yon effektlar)
5. Ro'yxatlar va hodisalar
6. Formalar
7. Context
8. Router
9. Custom hooks
10. Performance optimization

Bu tartibda borish eng oson.`,
      tasks: [
        {
          id: 'react-1-t1',
          title: "Birinchi React loyihangizni yarating",
          description: "Vite bilan React loyihasini boshlab, birinchi komponentni yozing",
          reward: 25,
          instructions: [
            "npm create vite@latest . -- --template react",
            "npm install",
            "npm run dev",
            "App.jsx'da 'Salom, dunyo!' chiqaring",
          ],
          hint: "Terminal: 'npm create vite@latest . -- --template react' (nuqta — joriy papka).",
        },
        {
          id: 'react-1-t2',
          title: "JSX qoidalarini sinang",
          description: "Barcha JSX qoidalarini ishlatib ko'ring",
          reward: 25,
          instructions: [
            "Fragment (<>) ishlatish",
            "className bilan stil berish",
            "{ism} kabi ifodalar",
            "Inline stil ({{ color: 'red' }})",
            "Ternary operator JSX ichida",
          ],
          hint: "const ism = 'Aziz'; return <div className='box'>{ism ? <p>Salom</p> : null}</div>;",
        },
        {
          id: 'react-1-t3',
          title: "JSX'da shartli ko'rsatish",
          description: "&& va ternary bilan shartli render qiling",
          reward: 30,
          instructions: [
            "Boolean o'zgaruvchi yarating",
            "If true → bitta element",
            "If false → boshqa element",
            "Ternary bilan",
            "Yana && operator bilan sinang",
          ],
          hint: "{show && <p>Ko'rinadi</p>} — show false bo'lsa, hech narsa chiqmaydi.",
        },
      ],
    },
    {
      id: 'react-2',
      title: "Komponentlar va Props",
      description: "Komponent yaratish, qayta ishlatish, props orqali ma'lumot uzatish",
      duration: 20,
      level: "Boshlang'ich",
      content: `KOMPONENT — bu React'ning asosiy qurilish bloki. Har bir komponent mustaqil UI qismi bo'lib, uni qayta ishlatish mumkin.

KOMPONENTLAR TURLARI

1) FUNCTION COMPONENT (zamonaviy — 99% hollarda):
function Tugma() {
  return <button>Bosing</button>;
}

2) CLASS COMPONENT (eski — endi ishlatilmaydi):
class Tugma extends React.Component {
  render() {
    return <button>Bosing</button>;
  }
}

Class komponentlari o'rganish shart emas. Zamonaviy React faqat function komponentlar uchun. Hooks (useState, useEffect) faqat function komponentlarda ishlaydi.

NOM QOIDALARI

Komponent nomi KATTA HARF bilan boshlanadi:
✅ function Tugma() { ... }
❌ function tugma() { ... }

JSX kichik harfli nomni HTML tegi deb biladi:
<Tugma />   ← komponent (katta harf)
<div>       ← DOM tegi (kichik harf)

Fayl nomi ham katta harf bilan (odatda):
Tugma.jsx
UserCard.jsx
Navbar.jsx

PROPS — KOMPONENTLARGA MA'LUMOT UZATISH

Props — bu ota komponentdan bola komponentga uzatiladigan ma'lumotlar.

function Salomlash({ ism }) {
  return <h1>Salom, {ism}!</h1>;
}

function App() {
  return (
    <>
      <Salomlash ism="Aziz" />
      <Salomlash ism="Malika" />
      <Salomlash ism="Sardor" />
    </>
  );
}

Bir komponent — bir necha marta ishlatiladi, har biriga turli props.

PROPS'GA TURLI QIYMATLAR

<Komponenta matn="Salom" />                    {/* string */}
<Komponenta son={42} />                        {/* number */}
<Komponenta mantiqiy={true} />                 {/* boolean */}
<Komponenta massiv={[1, 2, 3]} />              {/* array */}
<Komponenta obyekt={{ ism: 'Aziz' }} />        {/* object — ikki qavs */}
<Komponenta funksiya={() => alert('Hi')} />    {/* function */}
<Komponenta element={<span>JSX</span>} />      {/* JSX element */}

CHILDREN PROP

Bola elementlar children prop sifatida keladi:

function Card({ children, title }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

function App() {
  return (
    <Card title="Birinchi karta">
      <p>Bu card ichidagi tarkib</p>
      <button>Bosing</button>
    </Card>
  );
}

Bu — kompozitsiya usuli. Ko'p UI kutubxonalar shunday ishlaydi.

DESTRUCTURING BILAN PROPS

// Yomon (ko'p yozish):
function UserCard(props) {
  return <h2>{props.ism}</h2>;
}

// Yaxshi (destructuring):
function UserCard({ ism, familiya, yosh = 0 }) {
  return <h2>{ism} {familiya}, {yosh} yosh</h2>;
}

Default qiymat ham qo'shish mumkin.

DEFAULT PROPS

function UserCard({ ism, yosh = 18, faol = true }) {
  return (
    <div>
      <p>{ism}</p>
      <p>Yosh: {yosh}</p>
      <p>Holat: {faol ? 'Faol' : 'Nofaol'}</p>
    </div>
  );
}

Agar prop berilmasa, default qiymat ishlatiladi.

PROPS QAYTARILADIGAN NARSA — O'QISH UCHUN

Props — READ-ONLY (o'qish uchun). Bolada o'zgartirib bo'lmaydi.

function Bola({ son }) {
  son = 5;  // ❌ XATO — props o'zgartirilmaydi
  return <p>{son}</p>;
}

Agar o'zgartirish kerak bo'lsa:
1) Ota komponent state'ni boshqaradi
2) Callback funksiya props sifatida uzatiladi
3) Bola callback'ni chaqiradi

Bu — "lifting state up" naqshi. Keyinroq batafsil.

PROPS BILAN AMALIY MISOLLAR

1) USER CARD:
function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={user.avatar} alt={user.ism} />
      <h3>{user.ism} {user.familiya}</h3>
      <p>{user.email}</p>
      <span>{user.faol ? '🟢 Faol' : '⚫ Nofaol'}</span>
    </div>
  );
}

// Ishlatish:
const user = { ism: 'Aziz', familiya: 'Karimov', email: 'a@mail.uz', faol: true, avatar: 'a.jpg' };
<UserCard user={user} />

2) TUGMA — VARIANT BILAN:
function Tugma({ children, variant = 'primary', size = 'md', onClick }) {
  const classNames = \`btn btn-\${variant} btn-\${size}\`;
  return (
    <button className={classNames} onClick={onClick}>
      {children}
    </button>
  );
}

<Tugma variant="danger" size="lg" onClick={handleDelete}>
  O'chirish
</Tugma>

3) RO'YXAT — PROPS BILAN:
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.ism}</li>
      ))}
    </ul>
  );
}

KATAKLAR (KEY PROP) — MUHIM!

Ro'yxatda har bir elementga key prop kerak:

{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}

Key — React'ga elementni qayta chizish uchun kerak. Nega muhim:
• Performance (o'zgarganlarni aniqlash)
• Bug'lar oldini olish (form inputlari)

Key sifatida:
✅ item.id (unique, barqaror) — TAVSIYA
❌ Math.random() — har safar yangi
❌ Array index — elementlar tartibi o'zgarsa muammo

KOMPONENTLARNI PAPKALARGA TASHKIL QILISH

src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   └── Button.css
│   ├── Card/
│   │   ├── Card.jsx
│   │   └── Card.css
│   └── Navbar/
│       └── Navbar.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
└── App.jsx

YOKI:
src/
├── components/
│   ├── Button.jsx
│   ├── Card.jsx
│   └── ...
└── ...

Loyiha hajmiga qarab. Kichik loyihada ikkinchi usul qulay.

KOMPONENTLARNI AJRATISH QOIDALARI

1) Bitta komponent — bitta vazifa
2) 200-300 qatordan oshsa — bo'lish kerak
3) Bir xil UI bir necha joyda — alohida komponent
4) Ism mazmunli (UserCard, Navbar, ProductList)
5) Props soni 5-7 dan oshsa — ehtimol bo'lish kerak

XULOSA

• Komponent — React'ning asosiy birligi
• Function komponentlar ishlatiladi
• Props — ma'lumot uzatish usuli
• Props — READ-ONLY
• children — maxsus prop
• Key — ro'yxatlarda majburiy
• Komponentlarni kichik va aniq tuting`,
      tasks: [
        {
          id: 'react-2-t1',
          title: "Birinchi komponentingizni yarating",
          description: "Props bilan ishlaydigan komponent yozing",
          reward: 20,
          instructions: [
            "Salomlash nomli komponent yarating",
            "{ ism } props qabul qilsin",
            "h1 da 'Salom, {ism}!' qaytarsin",
            "App'da 3 xil ism bilan ishlatilsin",
          ],
          hint: "function Salomlash({ ism }) { return <h1>Salom, {ism}!</h1>; }",
        },
        {
          id: 'react-2-t2',
          title: "UserCard komponenti",
          description: "Foydalanuvchi kartasini yarating",
          reward: 30,
          instructions: [
            "user prop (obyekt) qabul qilsin",
            "Avatar, ism, familiya, email ko'rsatilsin",
            "Faol holati (active) uchun badge",
            "3 xil user bilan ishlating",
          ],
          hint: "function UserCard({ user }) { return <div>...</div>; }",
        },
        {
          id: 'react-2-t3',
          title: "Bolalar (children) bilan Card",
          description: "children prop ishlatadigan Card komponenti yarating",
          reward: 30,
          instructions: [
            "Card komponenti yarating",
            "title prop + children",
            "Turli kontent bilan 3 ta Card",
            "Ichida h2, p, button bo'lsin",
          ],
          hint: "function Card({ title, children }) { return <div><h3>{title}</h3>{children}</div>; }",
        },
        {
          id: 'react-2-t4',
          title: "Ro'yxat komponenti",
          description: "Ro'yxatni props orqali ko'rsating",
          reward: 35,
          instructions: [
            "UserList komponenti",
            "users prop (massiv)",
            "map bilan render qiling",
            "Har biriga key prop",
            "Kamida 5 ta user",
          ],
          hint: "{users.map(u => <li key={u.id}>{u.ism}</li>)}",
        },
      ],
    },
    {
      id: 'react-3',
      title: "State va useState hook",
      description: "Komponent holati, useState hook, state'ni yangilash va re-render",
      duration: 22,
      level: "O'rta",
      content: `STATE — bu komponentning "xotirasi". Vaqt o'tishi bilan o'zgaradigan ma'lumotlar state'da saqlanadi.

PROPS vs STATE:
• Props — tashqaridan keladi, o'zgarmaydi (ota boshqaradi)
• State — komponent ichida, komponent o'zi boshqaradi

React qachon UI'ni yangilaydi?
State o'zgarganda (yoki props o'zgarganda) — komponent qayta renderlanadi (re-render).

USE STATE HOOK

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Hisob: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

Tahlil:
• useState(0) — boshlang'ich qiymat 0
• [count, setCount] — destructuring: qiymat va uni o'zgartiruvchi funksiya
• count — hozirgi qiymat
• setCount — yangilash funksiyasi

MUHIM: count'ni to'g'ridan-to'g'ri o'zgartirib bo'lmaydi!

❌ count = count + 1;       // re-render bo'lmaydi
✅ setCount(count + 1);      // to'g'ri

STATE'NI YANGILASH QOIDALARI

1) To'g'ridan-to'g'ri qiymat:
setCount(5);                 // 5
setCount(count + 1);         // hozirgi + 1
setCount('salom');           // boshqa tur ham mumkin

2) Funksional yangilash (tavsiya):
setCount(prev => prev + 1);
setCount(prev => prev * 2);

NEGA funksional? Agar bir necha marta chaqirilsa:
setCount(count + 1);
setCount(count + 1);
// Natija: +2 emas, +1! Chunki ikkala chaqiruv eski count'ni ko'radi.

// To'g'ri:
setCount(prev => prev + 1);
setCount(prev => prev + 1);
// Natija: +2 ✅

Asinxron kodda ham funksional kerak:
setTimeout(() => {
  setCount(prev => prev + 1);  // ✅
  // setCount(count + 1) — eski count ishlatiladi
}, 1000);

3) Obyekt state:
const [user, setUser] = useState({ ism: 'Aziz', yosh: 20 });

❌ setUser({ yosh: 21 });   // ism yo'qoladi! (butunlay almashtiriladi)
✅ setUser({ ...user, yosh: 21 });   // spread bilan

4) Massiv state:
const [items, setItems] = useState(['a', 'b', 'c']);

// Qo'shish (mutatsiya emas!):
❌ items.push('d');               // re-render bo'lmaydi
✅ setItems([...items, 'd']);     // yangi massiv

// O'chirish:
✅ setItems(items.filter(i => i !== 'b'));

// O'zgartirish:
✅ setItems(items.map(i => i === 'b' ? 'B' : i));

NEGA MUTATSIYA ISHLAMAYDI? React state'ni reference bo'yicha taqqoslaydi (shallow). Agar reference o'zgarmasa — re-render bo'lmaydi. Shuning uchun har doim YANGI massiv/obyekt yarating.

BIR NECHA STATE

// Yaxshi:
const [ism, setIsm] = useState('');
const [yosh, setYosh] = useState(0);
const [faol, setFaol] = useState(true);

// Yoki bitta obyekt (bog'liq bo'lsa):
const [form, setForm] = useState({ ism: '', yosh: 0, faol: true });

// Yangilash:
setForm(prev => ({ ...prev, ism: 'Aziz' }));

Bog'liq bo'lmagan state'larni alohida saqlash osonroq. Bog'liq bo'lsa — bitta obyekt.

LAZY INITIALIZATION

Agar boshlang'ich qiymat hisoblash kerak bo'lsa:

// Yomon:
const [data, setData] = useState(expensiveCalculation());

// Yaxshi:
const [data, setData] = useState(() => expensiveCalculation());

Funksiya faqat BIR MARTA chaqiriladi (birinchi render'da).

HOLATLAR BILAN ISHLASH

1) BOOLEAN TOGGLE:
const [open, setOpen] = useState(false);
<button onClick={() => setOpen(v => !v)}>Toggle</button>

2) INPUT VALUE:
const [ism, setIsm] = useState('');
<input value={ism} onChange={e => setIsm(e.target.value)} />

Bu — "controlled input". Input qiymati state'da saqlanadi.

3) LOADING STATE:
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [data, setData] = useState(null);

async function fetchData() {
  setLoading(true);
  setError(null);
  try {
    const res = await fetch('/api/data');
    setData(await res.json());
  } catch (e) {
    setError(e.message);
  } finally {
    setLoading(false);
  }
}

4) MASSIV STATE — qo'shish/o'chirish:
const [todos, setTodos] = useState([]);

// Qo'shish:
setTodos(prev => [...prev, { id: Date.now(), matn: 'Yangi', bajarildi: false }]);

// O'chirish:
setTodos(prev => prev.filter(t => t.id !== id));

// Almashtirish:
setTodos(prev => prev.map(t =>
  t.id === id ? { ...t, bajarildi: !t.bajarildi } : t
));

FORMALAR — CONTROLLED COMPONENT

function LoginForm() {
  const [email, setEmail] = useState('');
  const [parol, setParol] = useState('');

  function submit(e) {
    e.preventDefault();
    console.log({ email, parol });
  }

  return (
    <form onSubmit={submit}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={parol}
        onChange={e => setParol(e.target.value)}
        placeholder="Parol"
      />
      <button type="submit">Kirish</button>
    </form>
  );
}

Har bir input value + onChange bilan bog'langan.

UNCONTROLLED INPUT (kam ishlatiladi):
const inputRef = useRef();
<input ref={inputRef} />
// O'qish: inputRef.current.value

Controlled afzal — state'ni ko'rish oson.

STATE "LIFTING UP" — KO'TARISH

Agar 2 komponent bir state'ni ko'rsa — state yuqoriga ko'tariladi:

// Ota:
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <CounterDisplay count={count} />
      <CounterButton onIncrease={() => setCount(c => c + 1)} />
    </>
  );
}

function CounterDisplay({ count }) {
  return <p>Hisob: {count}</p>;
}

function CounterButton({ onIncrease }) {
  return <button onClick={onIncrease}>+1</button>;
}

State ota komponentda, bolalarga props bilan uzatiladi. Bu — React'ning asosiy naqshi.

SET STATE ASINXRON

setCount(count + 1);
console.log(count);   // ESKI qiymat! State darhol yangilanmaydi

State yangilanishi keyingi render'da aks etadi. Agar darhol kerak bo'lsa:

const newCount = count + 1;
setCount(newCount);
console.log(newCount);   // Yangi qiymat

YOKI useState qiymatini keyingi render'da o'qing.

XATOLAR

1) State'ni to'g'ridan-to'g'ri o'zgartirish:
❌ user.ism = 'Malika'; setUser(user);
✅ setUser({ ...user, ism: 'Malika' });

2) Obyektni qisman yangilash:
❌ setUser({ yosh: 21 });   // boshqa maydonlar yo'qoladi
✅ setUser(prev => ({ ...prev, yosh: 21 }));

3) Funksional yangilash unutilsa:
❌ setCount(count + 1) bir necha marta
✅ setCount(prev => prev + 1)

4) useState'ni if ichida chaqirish — TAQIQLANADI:
❌ if (shart) { const [a, setA] = useState(0); }
✅ Har doim komponent boshida

XULOSA

• useState — asosiy hook
• State — komponent ichidagi ma'lumot
• Yangilash faqat setter bilan
• Obyekt/massiv — yangi reference yarating
• Funksional yangilash: setCount(prev => ...)
• State'ni yuqoriga ko'tarish (lifting)
• Formalar — controlled inputs`,
      tasks: [
        {
          id: 'react-3-t1',
          title: "Counter komponenti",
          description: "useState bilan hisoblagich yarating",
          reward: 25,
          instructions: [
            "count state (0 dan boshlanadi)",
            "+1, -1, +5, Reset tugmalari",
            "Hisob ekranda ko'rsatilsin",
            "Funksional yangilash ishlatilsin",
          ],
          hint: "setCount(prev => prev + 1) — funksional yangilash.",
        },
        {
          id: 'react-3-t2',
          title: "Toggle (ko'rsatish/yashirish)",
          description: "Boolean state bilan elementni ko'rsating/yashiring",
          reward: 25,
          instructions: [
            "open state (false boshlanadi)",
            "Tugma bosilsa state almashtirilsin",
            "open true bo'lsa matn ko'rinsin",
            "Ternary va && ikkalasini sinab ko'ring",
          ],
          hint: "{open && <p>Yashirin matn</p>} — false bo'lsa, hech narsa chiqmaydi.",
        },
        {
          id: 'react-3-t3',
          title: "Controlled input",
          description: "useState bilan nazorat qilinadigan input yarating",
          reward: 30,
          instructions: [
            "ism state",
            "<input value={ism} onChange={...} />",
            "Yozilayotgan matn boshqa joyda ko'rinsin",
            "Clear tugmasi bilan tozalash",
          ],
          hint: "onChange={e => setIsm(e.target.value)} — har o'zgarishda state yangilanadi.",
        },
        {
          id: 'react-3-t4',
          title: "TODO List (state bilan)",
          description: "To'liq ishlaydigan TODO list yarating",
          reward: 45,
          instructions: [
            "todos state (bo'sh massiv)",
            "todos.map bilan render qiling",
            "Yangi todo qo'shish (spread)",
            "Todo o'chirish (filter)",
            "Bajarildi belgilash (map + spread)",
            "Har bir item'da key prop",
          ],
          hint: "setTodos(prev => [...prev, yangiTodo]) — spread bilan yangi massiv.",
        },
      ],
    },
    {
      id: 'react-4',
      title: "useEffect — yon effektlar",
      description: "useEffect hook, dependency array, cleanup, ma'lumot yuklash",
      duration: 22,
      level: "O'rta",
      content: `USE EFFECT — bu React'dagi ikkinchi eng muhim hook. U "yon effektlar" uchun ishlatiladi.

YON EFFEKT (side effect) nima?
Komponent renderiga bevosita aloqasi bo'lmagan amallar:
• Ma'lumot yuklash (fetch)
• DOM manipulation (React'dan tashqari)
• Timer boshlash (setTimeout, setInterval)
• Event listener qo'shish
• localStorage bilan ishlash
• Analitika yuborish

ASOSIY SINTAKSIS

import { useEffect } from 'react';

useEffect(() => {
  // yon effekt kodi
}, [dependency_array]);

useEffect HAR RENDERDAN keyin ishga tushadi (agar dependency bo'lmasa).

UCH XIL ISHLATISH

1) BIR MARTA (mount) — bo'sh dependency []:
useEffect(() => {
  console.log('Komponent yuklandi');
}, []);
// Faqat birinchi render'da ishga tushadi

2) HAR RENDERDA — dependency yo'q:
useEffect(() => {
  console.log('Har renderda');
});
// Dependency berilmasa — har renderdan keyin ishlaydi (kam ishlatiladi)

3) DEPENDENCY O'ZGARGANDA:
useEffect(() => {
  console.log('count o\'zgardi:', count);
}, [count]);
// Faqat count o'zgarganda ishga tushadi

XULOSA QOIDASI:
• [] — bir marta (mount)
• [dep1, dep2] — dep o'zgarganda
• dependency yo'q — har renderda
• Bo'sh dependency [] — odatda ma'lumot yuklash uchun

CLEANUP — TOZALASH

useEffect ichida return funksiya bo'lsa — u tozalash uchun ishlatiladi:

useEffect(() => {
  const timer = setInterval(() => {
    console.log('Har sekund');
  }, 1000);

  return () => {
    clearInterval(timer);   // komponent o'chirilganda tozalanadi
  };
}, []);

Cleanup QACHON chaqiriladi:
1) Komponent DOM'dan olib tashlanganda (unmount)
2) Keyingi effect ishga tushishidan oldin (dependencies o'zgarganda)

Cleanup nima uchun kerak?
• Timer'lar to'xtatiladi (memory leak)
• Event listener'lar olib tashlanadi
• WebSocket yopiladi
• So'rovlar bekor qilinadi (AbortController)

EventListener cleanup:
useEffect(() => {
  function handleResize() {
    console.log(window.innerWidth);
  }
  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);

Bu juda muhim — listener'ni tozalamasangiz, komponent unmount bo'lsa ham eski listener qolib ketadi (bug).

MA'LUMOT YUKLASH (FETCH)

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Xato');
        const data = await res.json();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;   // cleanup — state yangilanishini oldini oladi
    };
  }, []);

  if (loading) return <p>Yuklanmoqda...</p>;
  if (error) return <p>Xato: {error}</p>;

  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}

NEGA cancelled flag? Agar komponent unmount bo'lsa va fetch hali davom etsa — setState ogohlantirish beradi. cancelled flag buni oldini oladi.

ZAMONAVIY: AbortController
useEffect(() => {
  const controller = new AbortController();
  fetch('/api/data', { signal: controller.signal })
    .then(r => r.json())
    .then(setData)
    .catch(e => {
      if (e.name !== 'AbortError') setError(e.message);
    });

  return () => controller.abort();
}, []);

AbortController — so'rovni to'g'ri bekor qilish usuli.

DEPENDENCY BILAN MUHIM MASALALAR

1) INFINITE LOOP xatosi:
// ❌ XATO — cheksiz sikl
useEffect(() => {
  setCount(count + 1);
}, [count]);   // count o'zgarsa → setCount → count o'zgarsa → ...

2) Obyekt dependency:
// ❌ Har renderda yangi obyekt yaratiladi
useEffect(() => {
  // ...
}, [{ ism: 'Aziz' }]);   // Har safar yangi reference → cheksiz

// ✅ Obyektni tashqarida yoki useMemo bilan
const user = useMemo(() => ({ ism: 'Aziz' }), []);
useEffect(() => {
  // ...
}, [user]);

3) Funksiya dependency:
// ❌ Funksiya har renderda yangi
function fetchData() { ... }
useEffect(() => {
  fetchData();
}, [fetchData]);   // cheksiz

// ✅ Funksiyani ichkarida
useEffect(() => {
  function fetchData() { ... }
  fetchData();
}, []);

// YOKI useCallback bilan:
const fetchData = useCallback(() => { ... }, []);
useEffect(() => {
  fetchData();
}, [fetchData]);

useEffect TARTIBI

Bir nechta useEffect — tartibda ishga tushadi:

useEffect(() => { console.log('1'); }, []);
useEffect(() => { console.log('2'); }, []);
useEffect(() => { console.log('3'); }, []);
// Natija: 1, 2, 3

Lekin bu odatda muhim emas.

REAL MISOLLAR

1) DOCUMENT TITLE:
useEffect(() => {
  document.title = \`Hisob: \${count}\`;
}, [count]);

2) LOCALSTORAGE:
useEffect(() => {
  localStorage.setItem('user', JSON.stringify(user));
}, [user]);

// Yoki o'qish:
useEffect(() => {
  const stored = localStorage.getItem('user');
  if (stored) setUser(JSON.parse(stored));
}, []);

3) FORM VALIDATION — debounce:
useEffect(() => {
  const timer = setTimeout(() => {
    // email tekshirish
    validateEmail(email);
  }, 500);

  return () => clearTimeout(timer);
}, [email]);

Har email o'zgarishida 500ms kutadi. Foydalanuvchi yozishda to'xtasa — tekshiradi.

4) WEBSOCKET:
useEffect(() => {
  const ws = new WebSocket('wss://api.example.com');
  ws.onmessage = (e) => setMessages(prev => [...prev, e.data]);

  return () => ws.close();
}, []);

5) EVENT LISTENER:
useEffect(() => {
  const handler = (e) => {
    if (e.key === 'Escape') setOpen(false);
  };
  document.addEventListener('keydown', handler);
  return () => document.removeEventListener('keydown', handler);
}, []);

XULOSA

• useEffect — yon effektlar uchun
• [] — bir marta
• [dep] — dep o'zgarganda
• No dep — har renderda
• Cleanup — return funksiya
• Cancelled flag — fetch'da muhim
• Dependency'ga diqqat — cheksiz loop xavfi
• Ko'p hollarda fetch — bir marta ([])`,
      tasks: [
        {
          id: 'react-4-t1',
          title: "Document title yangilash",
          description: "useEffect bilan hujjat sarlavhasini o'zgartiring",
          reward: 20,
          instructions: [
            "count state yarating",
            "useEffect bilan document.title o'rnating",
            "Dependency: [count]",
            "Tugma bosilganda title o'zgarsin",
          ],
          hint: "useEffect(() => { document.title = `Hisob: ${count}`; }, [count]);",
        },
        {
          id: 'react-4-t2',
          title: "setInterval + cleanup",
          description: "Sekundomer yarating va cleanup'ni sinang",
          reward: 30,
          instructions: [
            "sekund state (0 boshlang'ich)",
            "useEffect'da setInterval bilan har sekund oshirish",
            "return funksiyada clearInterval",
            "Toggle tugmasi bilan komponentni mount/unmount qiling",
          ],
          hint: "return () => clearInterval(timer) — komponent o'chirilganda timer to'xtatiladi.",
        },
        {
          id: 'react-4-t3',
          title: "Ma'lumot yuklash (fetch)",
          description: "useEffect bilan API'dan ma'lumot olib kelib ko'rsating",
          reward: 40,
          instructions: [
            "https://jsonplaceholder.typicode.com/users dan foydalanuvchilarni oling",
            "useEffect ichida fetch",
            "loading state ko'rsating",
            "error state boshqaring",
            "Foydalanuvchilar ro'yxatini chiqaring",
          ],
          hint: "Birinchi render: loading=true → fetch → loading=false + users set.",
        },
        {
          id: 'react-4-t4',
          title: "Event listener + cleanup",
          description: "Klaviatura event'ini tinglang va cleanup qiling",
          reward: 35,
          instructions: [
            "useEffect'da keydown listener qo'shing",
            "Escape bosilsa state o'zgarsin",
            "Cleanup'da removeEventListener",
            "Boshqa tugmalarni ham sinang (Enter, Space)",
          ],
          hint: "document.addEventListener('keydown', handler) — cleanup'da removeEventListener.",
        },
      ],
    },
    {
      id: 'react-5',
      title: "Ro'yxatlar, hodisalar va shartli render",
      description: "map bilan render, onClick, onChange, shartli ko'rsatish, filtr va saralash",
      duration: 20,
      level: "O'rta",
      content: `RO'YXATLARNI RENDER QILISH

const ismlar = ['Aziz', 'Malika', 'Sardor'];

{ismlar.map((ism, index) => (
  <li key={index}>{ism}</li>
))}

KEY PROP — MUHIM QOIDA

Key nima uchun kerak?
React render qilganda har bir elementni kuzatadi. Key bo'lmasa — array index ishlatiladi, lekin bu xato.

MUHIM: key = unique, barqaror identifikator

✅ YAXSHI:
{users.map(user => (
  <div key={user.id}>{user.ism}</div>
))}

❌ YOMON:
{users.map((user, index) => (
  <div key={index}>{user.ism}</div>
))}

Nega index yomon:
Agar ro'yxat tartibi o'zgarsa (sort/filter), React noto'g'ri elementlarni yangilaydi. Masalan, input qiymatlari aralashadi.

XATO KEY — INDEX ISHLATISH MUMKIN:
• Ro'yxat hech qachon o'zgarmasa (statik)
• Elementlarni faqat qo'shsak (o'chirmasak)

Boshqa hollarda — id yoki unique kalit ishlatish shart.

SHARTLI RENDER — 5 XIL USUL

1) IF/ELSE (return ichida):
if (loading) return <p>Yuklanmoqda...</p>;
if (error) return <p>Xato!</p>;
return <p>Tayyor!</p>;

2) TERNARY (qisqa):
return (
  <div>
    {isLoggedIn ? <Dashboard /> : <LoginForm />}
  </div>
);

3) && OPERATOR (mavjud yoki yo'q):
return (
  <div>
    {isAdmin && <AdminPanel />}
  </div>
);

DIQQAT: && bilan raqam ishlatmang!
{count && <p>{count}</p>}   // count=0 bo'lsa, "0" ko'rinadi (false emas!)

TO'G'RI:
{count > 0 && <p>{count}</p>}
// YOKI
{count ? <p>{count}</p> : null}

4) VARIABLE BILAN (ko'p shart):
let kontent;
if (loading) {
  kontent = <p>Yuklanmoqda...</p>;
} else if (error) {
  kontent = <p>Xato: {error}</p>;
} else {
  kontent = <DataList data={data} />;
}
return <div>{kontent}</div>;

5) IIFE (kam ishlatiladi):
{(() => {
  if (loading) return <p>Yuklanmoqda</p>;
  return <p>Data</p>;
})()}

TAVSIYA: 1-3 usullar eng ko'p ishlatiladi. Ko'p shart bo'lsa — 4-usul.

HODISALAR (EVENTS)

<button onClick={handleClick}>Bosing</button>

// Arrow function bilan:
<button onClick={() => alert('Salom')}>Bosing</button>

// Parametr bilan:
<button onClick={() => handleDelete(user.id)}>O'chirish</button>

MUHIM: handleClick'ni chaqirmaslik!
❌ <button onClick={handleClick()}>  // darhol ishga tushadi
✅ <button onClick={handleClick}>    // bosilganda ishga tushadi
✅ <button onClick={() => handleClick()}>  // xuddi shu

HODISALAR RO'YXATI:
• onClick — bosish
• onDoubleClick — ikki marta
• onChange — input o'zgarishi
• onSubmit — forma yuborilishi
• onFocus, onBlur — fokus
• onMouseEnter, onMouseLeave — sichqoncha
• onKeyDown, onKeyUp, onKeyPress — klaviatura
• onScroll — scroll

HODISA OBYEKTI:

function handleChange(e) {
  console.log(e.target.value);   // input qiymati
  console.log(e.target.name);    // input nomi
}

<input name="ism" onChange={handleChange} />

FORMADA:

function Form() {
  const [ism, setIsm] = useState('');

  function handleSubmit(e) {
    e.preventDefault();   // sahifa qayta yuklanmasin!
    console.log('Yuborildi:', ism);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={ism}
        onChange={e => setIsm(e.target.value)}
        placeholder="Ismingiz"
      />
      <button type="submit">Yuborish</button>
    </form>
  );
}

e.preventDefault() — eng ko'p unutiladigan narsa. Usiz sahifa qayta yuklanadi va state yo'qoladi.

FORMALAR — CONTROLLED COMPONENTS

function LoginForm() {
  const [email, setEmail] = useState('');
  const [parol, setParol] = useState('');

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      console.log({ email, parol });
    }}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={parol}
        onChange={e => setParol(e.target.value)}
      />
      <button type="submit">Kirish</button>
    </form>
  );
}

Barcha input'lar VALUE va ONCHANGE bilan bog'langan.

MURAKKAB FORMALAR

function Form() {
  const [form, setForm] = useState({
    ism: '',
    email: '',
    yosh: 0,
    faol: true,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  return (
    <form>
      <input
        name="ism"
        value={form.ism}
        onChange={handleChange}
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="yosh"
        type="number"
        value={form.yosh}
        onChange={handleChange}
      />
      <input
        name="faol"
        type="checkbox"
        checked={form.faol}
        onChange={handleChange}
      />
    </form>
  );
}

[name]: qiymati — dinamik kalit. Bu bir handler bilan bir nechta input boshqarish imkonini beradi.

FILTR VA SARALASH (amaliy misol)

function SearchList({ items }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('asc');

  const filtered = items
    .filter(i => i.ism.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'asc') return a.ism.localeCompare(b.ism);
      return b.ism.localeCompare(a.ism);
    });

  return (
    <>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Qidirish..."
      />
      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="asc">A → Z</option>
        <option value="desc">Z → A</option>
      </select>

      <ul>
        {filtered.length === 0 ? (
          <p>Hech narsa topilmadi</p>
        ) : (
          filtered.map(item => (
            <li key={item.id}>{item.ism}</li>
          ))
        )}
      </ul>
    </>
  );
}

AMALIY — TO'LIQ TODO APP

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [matn, setMatn] = useState('');

  function addTodo(e) {
    e.preventDefault();
    if (!matn.trim()) return;
    setTodos(prev => [...prev, {
      id: Date.now(),
      matn: matn.trim(),
      bajarildi: false,
    }]);
    setMatn('');
  }

  function toggle(id) {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, bajarildi: !t.bajarildi } : t
    ));
  }

  function remove(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div>
      <form onSubmit={addTodo}>
        <input
          value={matn}
          onChange={e => setMatn(e.target.value)}
          placeholder="Yangi vazifa"
        />
        <button type="submit">Qo'shish</button>
      </form>

      {todos.length === 0 && <p>Vazifalar yo'q</p>}

      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <input
              type="checkbox"
              checked={t.bajarildi}
              onChange={() => toggle(t.id)}
            />
            <span style={{
              textDecoration: t.bajarildi ? 'line-through' : 'none'
            }}>
              {t.matn}
            </span>
            <button onClick={() => remove(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

XULOSA

• map bilan ro'yxat, key doim unique
• Shartli render: ternary, &&, if/else
• onClick, onChange — eng ko'p ishlatiladigan
• Formalar: value + onChange (controlled)
• e.preventDefault() formada MAJBURIY
• [name]: value — dinamik kalit
• Filtr + saralash — state orqali`,
      tasks: [
        {
          id: 'react-5-t1',
          title: "Ro'yxat bilan ishlash",
          description: "Props sifatida kelgan massivni render qiling",
          reward: 25,
          instructions: [
            "UserList komponenti",
            "users prop (massiv, obyektlar)",
            "map bilan render",
            "key={user.id}",
            "Bo'sh bo'lsa — xabar",
          ],
          hint: "{users.map(u => <li key={u.id}>{u.ism}</li>)}",
        },
        {
          id: 'react-5-t2',
          title: "Shartli render",
          description: "Loading, error, data holatlarni ko'rsating",
          reward: 30,
          instructions: [
            "loading, error, data state",
            "loading → 'Yuklanmoqda...'",
            "error → xato xabari",
            "data → ro'yxat",
            "Ternary va && ikkalasini ishlatish",
          ],
          hint: "{loading ? <p>Yuklanmoqda</p> : data ? <List/> : null}",
        },
        {
          id: 'react-5-t3',
          title: "Qidiruv (filter)",
          description: "State bilan real-time qidiruv qiling",
          reward: 35,
          instructions: [
            "input state: query",
            "items massivdan filter",
            "Yozayotganda ro'yxat filtrlanadi",
            "Bo'sh natija uchun xabar",
          ],
          hint: "items.filter(i => i.ism.toLowerCase().includes(query.toLowerCase()))",
        },
        {
          id: 'react-5-t4',
          title: "To'liq TODO App",
          description: "useState + filter + map bilan to'liq TODO",
          reward: 45,
          instructions: [
            "Qo'shish (forma + preventDefault)",
            "O'chirish (filter)",
            "Bajarildi belgilash (map + toggle)",
            "Filtr: hamma / bajarilgan / bajarilmagan",
            "Key har elementda",
          ],
          hint: "Filtr tugmalari: 'all', 'active', 'done' — uch holat state'i.",
        },
      ],
    },
    {
      id: 'react-6',
      title: "Komponentlar orasida muloqot va Context",
      description: "Lifting state, callback props, Context API, custom hooks",
      duration: 25,
      level: "Yuqori",
      content: `REACT'DA MA'LUMOT OQIMI

React'da ma'lumot BIR YO'NALISHDA oqadi: yuqoridan pastga (ota → bola) props orqali.

Ammo ikkita muammo bor:
1) Bola ota state'ni o'zgartirmoqchi
2) Ko'p qatlamli komponentlar orqali o'tkazish (prop drilling)

LIFTING STATE UP — YECHIM 1

Muammo: ikkita opa-singil komponent bir state'ni ko'rishi kerak.

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Display count={count} />
      <Controls
        count={count}
        onIncrease={() => setCount(c => c + 1)}
        onDecrease={() => setCount(c => c - 1)}
      />
    </>
  );
}

function Display({ count }) {
  return <h2>Hisob: {count}</h2>;
}

function Controls({ onIncrease, onDecrease }) {
  return (
    <div>
      <button onClick={onIncrease}>+</button>
      <button onClick={onDecrease}>-</button>
    </div>
  );
}

State yuqorida (App'da), bolalar props bilan oladi. Callback funksiyalar ham props orqali uzatiladi.

CALLBACK PROPS — BOLA OTA STATE'NI O'ZGARTIRADI

function Child({ onSave }) {
  return (
    <button onClick={() => onSave('yangi qiymat')}>
      Saqlash
    </button>
  );
}

function Parent() {
  const [qiymat, setQiymat] = useState('');

  return (
    <>
      <p>Qiymat: {qiymat}</p>
      <Child onSave={(v) => setQiymat(v)} />
    </>
  );
}

Bu — React'ning asosiy naqshi:
1) State — otada
2) Qiymat — props bilan pastga
3) O'zgartirish — callback props bilan yuqoriga

PROP DRILLING MUAMMOSI

Agar 5 qatlamli komponent bo'lsa:
App → Layout → Page → Section → Button

State App'da, lekin Button'ga kerak:

<App>
  <Layout user={user}>
    <Page user={user}>
      <Section user={user}>
        <Button user={user} />
      </Section>
    </Page>
  </Layout>
</App>

Har bir oraliq komponent user'ni o'tkazadi — hatto ishlatmasa ham. Bu — prop drilling.

YECHIM: CONTEXT API

Context — bu komponent daraxtida "havo" kabi tarqalgan ma'lumot. Prop drilling'siz istalgan komponentga kirish mumkin.

1) CONTEXT YARATISH:

import { createContext, useContext } from 'react';

const UserContext = createContext(null);

2) PROVIDER — O'RASH:

function App() {
  const [user, setUser] = useState({ ism: 'Aziz' });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Layout />
    </UserContext.Provider>
  );
}

3) ISHLATISH — ISTALGAN JOYDA:

function Button() {
  const { user, setUser } = useContext(UserContext);
  return <button>{user.ism}</button>;
}

Endi user'ni har bir prop orqali o'tkazish shart emas!

TO'LIQ MISOl — THEME CONTEXT

// ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');

  function toggleTheme() {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('ThemeProvider ichida ishlatilsin');
  return context;
}

// App.jsx
function App() {
  return (
    <ThemeProvider>
      <Header />
      <Main />
      <Footer />
    </ThemeProvider>
  );
}

// Header.jsx
function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header>
      <button onClick={toggleTheme}>
        {theme === 'dark' ? '🌙' : '☀️'}
      </button>
    </header>
  );
}

// Main.jsx
function Main() {
  const { theme } = useTheme();
  return (
    <main style={{
      background: theme === 'dark' ? '#0a0e1a' : '#ffffff',
      color: theme === 'dark' ? '#f1f5f9' : '#0a0e1a',
    }}>
      Kontent
    </main>
  );
}

Barcha komponentlar theme'ga kirish oladi — prop drilling yo'q!

CUSTOM HOOK — CONTEXT'NI QULAY QILISH

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('ThemeProvider ichida ishlatilsin');
  return context;
}

// Ishlatish:
const { theme, toggleTheme } = useTheme();

Bu — custom hook. useContext'ni o'rab turadi, xatoni tekshiradi.

CUSTOM HOOKS — UMUMIY TUSHUNCHA

Custom hook — bu use bilan boshlanadigan funksiya. U boshqa hook'larni chaqira oladi.

// useLocalStorage.js
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Ishlatish:
const [theme, setTheme] = useLocalStorage('theme', 'dark');

Custom hook'lar kodni takrorlashdan saqlaydi va logikani ajratadi.

CONTEXT + CUSTOM HOOK = ENG ZAMONAVIY NAQSh

// AuthContext.jsx
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(credentials) {
    // ... login logikasi
    setUser({ ism: 'Aziz', role: 'student' });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthProvider ichida ishlatilsin');
  return context;
}

// Ishlatish:
function Navbar() {
  const { user, logout } = useAuth();
  if (!user) return <LoginButton />;
  return (
    <>
      <span>{user.ism}</span>
      <button onClick={logout}>Chiqish</button>
    </>
  );
}

Bu — deyarli barcha React loyihalarda ishlatiladigan naqsh. State management kutubxonalari (Redux, Zustand) ham shunga o'xshash.

CONTEXT QACHON ISHLATILMAYDI

Context — HAMMA narsa uchun emas. Yomon foydalanish:
1) Kam marta kerak bo'lsa (props yaxshiroq)
2) Faqat 1-2 qatlamli komponentlar (prop drilling muammo emas)
3) State tez o'zgarsa (ko'p re-render)

YAXSHI FOYDALANISH:
1) Theme (light/dark)
2) Auth (user, login, logout)
3) Language (til)
4) Cart (savatcha)
5) Global settings

ZUSTAND/REDUX BILAN TAQQOSLASH:
• Context — kichik/o'rta loyihalar uchun
• Zustand — soddaroq, tezroq
• Redux — katta loyihalar, murakkab logika

Barcha holatlarda Context asosiy tushuncha.

XULOSA

• Lifting state — state yuqoriga
• Callback props — bola → ota
• Context — prop drilling yechimi
• Custom hook — context'ni qulay ishlatish
• Context — theme, auth, til uchun
• Har bir narsa uchun Context kerak emas
• Custom hook'lar — kodni tozalaydi`,
      tasks: [
        {
          id: 'react-6-t1',
          title: "Lifting state — counter",
          description: "State'ni ota komponentga ko'taring",
          reward: 25,
          instructions: [
            "App'da count state",
            "Display komponentiga count uzatilsin",
            "Controls komponentiga onIncrease, onDecrease",
            "Display va Controls alohida komponentlar",
          ],
          hint: "Barcha state App'da. Bolalar props oladi, callbacks bilan o'zgartiradi.",
        },
        {
          id: 'react-6-t2',
          title: "Theme Context yarating",
          description: "ThemeProvider + useTheme yarating",
          reward: 35,
          instructions: [
            "ThemeContext yarating (createContext)",
            "ThemeProvider state bilan",
            "useTheme custom hook",
            "Header'da toggleTheme tugmasi",
            "Main'da theme rangi",
          ],
          hint: "const ThemeContext = createContext(null); — Provider value bilan.",
        },
        {
          id: 'react-6-t3',
          title: "useLocalStorage custom hook",
          description: "localStorage bilan ishlaydigan hook yarating",
          reward: 40,
          instructions: [
            "useLocalStorage(key, initial) hook",
            "useState + useEffect bilan",
            "Qiymat va setter qaytarsin",
            "Ishlatish: theme saqlash",
            "Sahifani yangilaganda qiymat saqlanib qolsin",
          ],
          hint: "useState(() => JSON.parse(localStorage.getItem(key)) || initial) — lazy init.",
        },
        {
          id: 'react-6-t4',
          title: "Auth Context + Protected Route",
          description: "Login/logout bilan to'liq auth konteksti",
          reward: 45,
          instructions: [
            "AuthContext: user, login, logout",
            "useAuth custom hook",
            "Login tugmasi (user bo'lmasa)",
            "Protected content (user bo'lsa)",
            "Logout tugmasi",
          ],
          hint: "user === null → login form. user bor → dashboard.",
        },
      ],
    },
  ],

  git: [
    {
      id: 'git-1',
      title: 'Git nima va versiya nazorati asoslari',
      description: "Git tarixi, versiya nazorati nima, nega kerak va birinchi sozlash",
      duration: 12,
      level: "Boshlang'ich",
      content: `GIT — bu versiya nazorati tizimi (Version Control System). 2005-yilda Linus Torvalds (Linux yaratuvchisi) tomonidan yaratilgan.

VERSIYA NAZORATI NIMA?

Tasavvur qiling: siz katta loyiha ustida ishlayapsiz. Fayllarni tahrirlaysiz, yangi narsalar qo'shasiz, xatolar qilasiz. Bir kun oldingi holatga qaytish kerak bo'lsa nima qilasiz?

Versiya nazorati tizimi — bu fayllarning barcha o'zgarishlarini vaqt bo'yicha kuzatib boradi. Har bir o'zgarish "commit" sifatida saqlanadi.

MUAMMOLAR (Git'siz):

1) "final_v2_yangi.pptx", "final_TUGRI_v3.pptx"
2) Kompyuter buzilsa — hamma narsa yo'qoladi
3) Jamoaviy ishlash — kim nimani o'zgartirdi?
4) Xato qildingizmi — eski holatga qaytish qiyin
5) Bir faylni ikki kishi tahrirlasa — chalkashlik

GIT YECHIMI:

1) HAR BIR O'ZGARISH YOZILADI — kim, qachon, nima
2) ISTALGAN VAQTGA QAYTISH — eski holatni ko'rish
3) JAMOADA ISHLASH — branch'lar bilan
4) GITHUB BILAN — bulutda saqlash, jamoa bilan ishlash

GIT'NING 3 ASOSIY HUDUDI

1) WORKING DIRECTORY — siz ishlayotgan papka
2) STAGING AREA — commit'ga tayyorlanayotgan fayllar
3) REPOSITORY (.git) — commit'lar tarixi

OQIM:
Faylni o'zgartirdingiz (working)
    ↓ git add
Staging'ga qo'yildi
    ↓ git commit
Repository'ga saqlandi
    ↓ git push
GitHub'ga yuborildi

GIT O'RNATISH

Windows: https://git-scm.com/download/win
macOS: brew install git
Linux: sudo apt install git

Terminal tekshirish:
git --version
// git version 2.x.x

BIRINCHI SOZLASH (MAJBURIY!)

Har bir commit'da muallif nomi va email saqlanadi.

git config --global user.name "Aziz Karimov"
git config --global user.email "aziz@mail.uz"

Global — barcha loyihalar uchun. Bitta loyiha uchun:
git config user.name "Aziz"

TEKSHIRISH:
git config --list
git config --global user.name

ASOSIY KOMANDALAR (eng ko'p ishlatiladi)

git init              — yangi repo boshlash
git status            — holatni ko'rish (eng ko'p ishlatiladi!)
git add <fayl>        — staging'ga qo'shish
git add .             — hamma o'zgarishlarni qo'shish
git commit -m "xabar" — commit qilish
git log               — commit'lar tarixi
git push              — GitHub'ga yuborish
git pull              — GitHub'dan olish
git clone <url>       — repo nusxalash
git branch            — branch'lar ro'yxati
git checkout <nom>    — branch o'zgartirish

GIT NEGA MUHIM?

1) HAR BIR DASTURCHI ISHLATADI — asosiy ko'nikma
2) ISH BOZORIDA TALAB — portfolio va GitHub
3) JAMOA UCHUN — har kuni ishlatiladi
4) XAVFSIZLIK — "bekor qilish" tugmasi
5) O'RGANISH — boshqalar kodini ko'rish

ENG YAXSHI AMALIYOT

1) Har bir mantiqiy o'zgarishdan keyin commit qiling
2) Commit xabari mazmunli bo'lsin ("tuzatdim" emas, "login xatosi tuzatildi")
3) Katta o'zgarishlarni kichik commit'larga bo'ling
4) Haftada bir marta GitHub'ga push qiling
5) README.md yozing

GIT vs GITHUB

GIT — bu dastur (kompyuteringizda)
GITHUB — bu platforma (bulutda, onlayn)

GitHub — Git repozitoriylarini saqlash uchun veb-platforma. Bepul. Jamoa bilan ishlash uchun. GitLab, Bitbucket — alternativalar.

TEKSHIRISH UCHUN

Terminalda:
mkdir mening-loyiham
cd mening-loyiham
git init
git status
// On branch main — endi Git kuzatmoqda!

Keyingi darsda — birinchi commit.`,
      tasks: [
        {
          id: 'git-1-t1',
          title: "Git o'rnatish va sozlash",
          description: "Git o'rnatib, ism va emailni sozlang",
          reward: 15,
          instructions: [
            "git --version bilan tekshiring",
            "user.name sozlang",
            "user.email sozlang",
            "git config --list bilan tekshiring",
          ],
          hint: "git config --global user.name 'Sizning Ismingiz'",
        },
        {
          id: 'git-1-t2',
          title: "Birinchi repozitoriyni yarating",
          description: "Yangi papka yaratib, git init qiling",
          reward: 20,
          instructions: [
            "Yangi papka yarating (mkdir)",
            "Papkaga kiring (cd)",
            "git init",
            "git status bilan holatni ko'ring",
          ],
          hint: "git init → 'Initialized empty Git repository' xabari chiqadi.",
        },
        {
          id: 'git-1-t3',
          title: "Git vs GitHub farqi",
          description: "Git va GitHub farqini tushuntiring",
          reward: 20,
          instructions: [
            "Git — dastur, GitHub — platforma",
            "Ikki farqni yozing",
            "Nega ikkalasi kerakligini tushuntiring",
            "O'z so'zlaringiz bilan 3-4 gap",
          ],
          hint: "Git = kompyuterdagi vosita, GitHub = bulutdagi xizmat.",
        },
      ],
    },
    {
      id: 'git-2',
      title: 'Birinchi commit va o\'zgarishlar tarixi',
      description: "Fayl qo'shish, add, commit, status, log va diff bilan ishlash",
      duration: 15,
      level: "Boshlang'ich",
      content: `COMMIT — bu Git'dagi asosiy tushuncha. Commit — bu fayllarning ma'lum holatining "surati" (snapshot). Har bir commit'ga xabar yoziladi.

COMMIT YARATISH 3 QADAM

1) Faylni yarating/o'zgartiring (working directory)
2) git add bilan staging'ga qo'ying
3) git commit bilan saqlang

MISOL:

mkdir loyiha
cd loyiha
git init

# Fayl yarating:
echo "# Mening loyiham" > README.md

# Holatni ko'ring:
git status
// Untracked files: README.md

# Staging'ga qo'shing:
git add README.md

# Yana tekshiring:
git status
// Changes to be committed: new file: README.md

# Commit qiling:
git commit -m "Birinchi commit: README qo'shildi"

# Tarixni ko'ring:
git log

GIT STATUS — ENG MUHIM KOMANDA

git status har doim holatni ko'rsatadi:
• Untracked files — hali kuzatilmayotgan fayllar
• Changes to be committed — staging'da (commit'ga tayyor)
• Changes not staged — o'zgargan lekin staging'da emas

O'zgarishlardan keyin DOIM git status ishlatish odat qiling.

GIT ADD — STAGING

git add fayl.txt            — bitta fayl
git add fayl1.txt fayl2.txt — bir nechta
git add .                    — barcha o'zgarishlar (joriy papkadan)
git add *.js                — barcha .js fayllar
git add src/                — butun papka
git add -p                  — interaktiv (bo'lak-bo'lak)

NIMA UCHUN staging (add) kerak?

1) Tanlab commit qilish — barcha o'zgarishlar birga emas
2) "Yarim tayyor" fayllarni chiqarib tashlash
3) Mantiqiy bo'laklarga ajratish

Misol: siz 3 ta faylni o'zgartirdingiz. Lekin faqat bittasi tayyor. Faqat shuni commit qilishingiz mumkin.

GIT COMMIT

git commit -m "Xabar"

YAXSHI COMMIT XABARI QOIDALARI:

✅ Yaxshi:
• "Login formasiga validatsiya qo'shildi"
• "Xato: NaN muammosi tuzatildi"
• "README.md qo'shildi"
• "Cart komponenti refactor qilindi"

❌ Yomon:
• "tuzatish"
• "update"
• "asdf"
• "yangi versiya"
• "commit"

STANDART FORMAT (tavsiya):

<tur>: <tavsif>

feat: yangi xususiyat
fix: xatoni tuzatish
docs: hujjat o'zgartirish
style: formatlash (kod mantiqiy o'zgarish yo'q)
refactor: kodni qayta tashkil qilish
test: testlar
chore: kichik o'zgarishlar

Misollar:
git commit -m "feat: search funksiyasi qo'shildi"
git commit -m "fix: modal yopilmayotgan xato tuzatildi"
git commit -m "docs: README yangilandi"

GIT LOG — TARIX

git log                        — barcha commit'lar
git log --oneline              — qisqa format (bir qatorda)
git log --graph --oneline --all — branch grafigi
git log -5                     — oxirgi 5 ta
git log --author="Aziz"        — muallif bo'yicha
git log --since="2 days ago"   — vaqt bo'yicha
git log --oneline --stat       — statistika bilan

git log --oneline natijasi:
a1b2c3d (HEAD -> main) feat: search qo'shildi
4e5f6g7 fix: navbar responsive
8h9i0j1 docs: README
...

GIT SHOW — COMMIT TAFSILOTI

git show a1b2c3d      — commit tafsilotlari
git show HEAD         — oxirgi commit
git show HEAD~1       — bir oldingi commit

GIT DIFF — O'ZGARISHLAR

git diff                    — working vs staging
git diff --staged           — staging vs oxirgi commit
git diff HEAD               — working vs oxirgi commit
git diff fayl.txt           — bitta fayl

Rangli ko'rinish:
+ qo'shilgan qatorlar
- o'chirilgan qatorlar

GIT AMEND — OXIRGI COMMIT'NI TO'G'IRLASH

Agar xabar xato bo'lsa yoki faylni unutgan bo'lsangiz:

git commit --amend -m "Yangi xabar"

Yoki yangi fayl qo'shish kerak:
git add unutilgan-fayl.txt
git commit --amend --no-edit

Faqat OXIRGI commit uchun. Allaqachon push qilingan bo'lsa — ehtiyot bo'ling!

GIT RESET — BEKOR QILISH

git reset HEAD fayl.txt    — staging'dan chiqarish
git reset --soft HEAD~1    — oxirgi commit'ni bekor qilish (o'zgarishlar saqlanadi)
git reset --mixed HEAD~1   — staging ham tozalanadi (standart)
git reset --hard HEAD~1    — BARCHA o'zgarishlar yo'qoladi (xavfli!)

MUHIM: --hard ishlatishdan oldin 2 marta o'ylang!

git revert HEAD            — teskari commit yaratadi (xavfsizroq)

GITIGNORE — HAMMANI COMMIT QILMANG

.gitignore fayli — qaysi fayllarni Git ko'rmasligi kerak:

# dependencies
node_modules/
vendor/

# build
dist/
build/

# environment
.env
.env.local

# logs
*.log
npm-debug.log*

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# vaqtinchalik
*.tmp
*.bak

Yozilgandan keyin bu fayllar git status'da ko'rinmaydi.

AMALIY MISOl — BIRINCHI LOYIHA

mkdir test-loyiha
cd test-loyiha
git init

echo "# Test loyiha" > README.md
git add README.md
git commit -m "Initial commit"

echo "body { margin: 0; }" > style.css
git status     — style.css yangi
git add style.css
git commit -m "CSS fayli qo'shildi"

# .gitignore
echo "node_modules/" > .gitignore
git add .gitignore
git commit -m "gitignore qo'shildi"

git log --oneline
// 3 ta commit ko'rinadi

XULOSA

• git status — eng ko'p ishlatiladigan
• git add → git commit — asosiy oqim
• Commit xabari — mazmunli, standard format
• git log — tarix
• git diff — o'zgarishlarni ko'rish
• .gitignore — keraksiz fayllarni istisno qilish
• git reset — ehtiyotkorlik bilan
• Har bir mantiqiy o'zgarish — alohida commit`,
      tasks: [
        {
          id: 'git-2-t1',
          title: "Birinchi commit qiling",
          description: "Yangi fayl yaratib, commit qiling",
          reward: 20,
          instructions: [
            "README.md yarating",
            "git add README.md",
            "git commit -m 'Birinchi commit'",
            "git log bilan tekshiring",
          ],
          hint: "Ketma-ketlik: yaratish → add → commit → log.",
        },
        {
          id: 'git-2-t2',
          title: "3 ta commit qiling",
          description: "Ketma-ket o'zgarishlar va commit'lar qiling",
          reward: 25,
          instructions: [
            "README.md yarating va commit",
            "index.html qo'shing va commit",
            "style.css qo'shing va commit",
            "git log --oneline bilan ko'ring",
          ],
          hint: "Har bir commit alohida mantiqiy o'zgarish bo'lsin.",
        },
        {
          id: 'git-2-t3',
          title: ".gitignore yarating",
          description: "node_modules va boshqa keraksiz fayllarni istisno qiling",
          reward: 25,
          instructions: [
            ".gitignore fayl yarating",
            "node_modules/, dist/, .env qo'shing",
            "Commit qiling",
            "node_modules yarating va git status'da ko'rinmasligini tekshiring",
          ],
          hint: ".gitignore ichida har bir qator alohida naqsh.",
        },
        {
          id: 'git-2-t4',
          title: "Commit xabarlarini to'g'ri yozish",
          description: "Standard format bilan 5 ta commit yozing",
          reward: 30,
          instructions: [
            "feat: yangi xususiyat",
            "fix: xato tuzatildi",
            "docs: hujjat",
            "style: format",
            "refactor: qayta tashkil qilish",
          ],
          hint: "Konventsiya: <tur>: <tavsif>. Ingliz tilida yozish tavsiya etiladi.",
        },
      ],
    },
    {
      id: 'git-3',
      title: 'Branch va merge — jamoaviy ishlash',
      description: "Branch yaratish, almashtirish, birlashtirish va conflict yechish",
      duration: 18,
      level: "O'rta",
      content: `BRANCH (tarmoq) — bu Git'ning eng kuchli xususiyati. Branch — bu asosiy loyihadan mustaqil "nusxa" bo'lib, unda ishlash mumkin.

NIMA UCHUN BRANCH?

Tasavvur qiling:
• Asosiy kod (main) — ishlayapti, e'londa
• Siz yangi xususiyat qo'shmoqchisiz
• Lekin yarim yo'lda xato qilsangiz — asosiy kod buziladi

Yechim: YANGI BRANCH!

main (asosiy)         →  ishlayapti, himoyalangan
feature-login         →  yangi xususiyat ustida ishlash
bugfix-header         →  xatoni tuzatish

Har bir branch mustaqil. Xato qilsangiz — branch'ni o'chirib tashlaysiz.

BRANCH BILAN ISHLASH

# Mavjud branch'lar ro'yxati
git branch

# Yangi branch yaratish
git branch feature-login

# Yangi branch yaratish va o'tish (bir qadamda)
git checkout -b feature-login
# yoki zamonaviyroq:
git switch -c feature-login

# Branch o'zgartirish
git checkout feature-login
# yoki:
git switch feature-login

# Asosiy branch'ga qaytish
git checkout main
git switch main

# Branch o'chirish (local)
git branch -d feature-login      # xavfsiz (merge bo'lgan bo'lsa)
git branch -D feature-login      # majburiy (o'chirish)

# Barcha branch'lar (remote bilan)
git branch -a

BRANCH OQIMI

1) main branch — barqaror holat
2) Yangi branch yaratish (feature-login)
3) Ustida ishlash — commit'lar
4) Tayyor bo'lsa — main'ga merge
5) Branch'ni o'chirish

MISOL:

git switch -c feature-login
# (yangi branch'da ishlash)
echo "login" > login.js
git add login.js
git commit -m "feat: login formasi"

echo "validatsiya" >> login.js
git add login.js
git commit -m "feat: validatsiya qo'shildi"

# Asosiy branch'ga qaytish
git switch main

# Merge qilish
git merge feature-login

# Branch'ni o'chirish
git branch -d feature-login

MERGE — BIRLASHTIRISH

git merge feature-login

Bu feature-login branch'ini joriy branch'ga birlashtiradi.

2 XIL MERGE:

1) FAST-FORWARD (oddiy):
Agar main branch'da o'zgarish bo'lmasa va faqat feature-login'da bo'lsa:
main → feature-login (oddiy oldinga siljish)

2) THREE-WAY MERGE (murakkab):
Agar ikkala branch'da o'zgarish bo'lsa:
Git yangi merge commit yaratadi.

MERGE CONFLICT — XATOLARNI YECHISH

Conflict QACHON bo'ladi?
Ikkala branch bir xil qatorni o'zgartirsa.

Misol:
main'da:
color: red;

feature'da:
color: blue;

Merge qilganda:
<<<<<<< HEAD
color: red;
=======
color: blue;
>>>>>>> feature-login

Bu degani: qaysi birini saqlashni siz hal qilishingiz kerak.

YECHISH QADAMLARI:

1) Conflict bo'lgan fayllarni toping:
git status
// both modified: style.css

2) Faylni ochib, marker'larni o'chiring:
color: blue;   // yoki red — o'zingiz tanlang
(yoki ikkalasini qoldiring)

3) Saqlab, qo'shing:
git add style.css

4) Commit qiling:
git commit -m "Merge: conflict yechildi"

ZAMONAVIY EDITORLAR:
VS Code conflict'larni ko'rsatadi (Accept Current / Incoming / Both).

MERGE vs REBASE

MERGE:
git merge feature-login
• Ikkala branch tarixi saqlanadi
• Merge commit yaratiladi
• Xavfsizroq

REBASE:
git rebase main  (feature branch'da)
• Tarix chiziqli bo'ladi
• Commit'lar "qayta yoziladi"
• Toza tarix

REBASE qachon:
• Feature branch'ni main'ga moslashtirish
• Push qilmagan commit'lar uchun
• Shaxsiy branch'da

MERGE qachon:
• Umumiy branch'lar (main, develop)
• Push qilingan commit'lar
• Jamoaviy ishda

TEZ-TEZ ISHLATILADIGAN BUYRUQLAR

git log --oneline --graph --all   — branch grafigi
git diff main..feature-login      — branch'lar orasidagi farq
git cherry-pick <commit>          — boshqa branch'dan commit olish

AMALIY MISOl — JAMOADA ISHLASH OQIMI

# 1) Asosiy branch
git switch main
git pull

# 2) Yangi feature branch
git switch -c feature-search

# 3) Ishlash
# (kod yozish)
git add .
git commit -m "feat: search komponenti"
git add .
git commit -m "feat: search filtri"

# 4) Push qilish (keyingi dars)
git push -u origin feature-search

# 5) Pull Request (GitHub'da)
# 6) Review → Merge
# 7) Local branch'ni o'chirish
git switch main
git pull
git branch -d feature-search

CONFLICT OLDINI OLISH MASLAHATLARI:

1) Kichik commit'lar qiling (conflict kamroq)
2) Tez-tez main'dan pull qiling (o'zgarishlar kam)
3) Uzoq yashovchi branch'lardan qoching (haftadan ko'p emas)
4) Bir faylga ikki kishi bir vaqtda tahrir qilmasin
5) Commit'dan oldin git pull main qiling

XULOSA

• Branch — parallel ishlash usuli
• git switch -c <nom> — yangi branch
• git merge — birlashtirish
• Conflict — ikkala branch bir xil joyni o'zgartirsa
• Rebase — chiziqli tarix uchun
• Feature branch — har bir xususiyat uchun
• main — doim ishlaydigan holat
• Kichik, tez-tez commit qiling`,
      tasks: [
        {
          id: 'git-3-t1',
          title: "Birinchi branchingizni yarating",
          description: "Yangi branch yaratib, ustida ishlang",
          reward: 20,
          instructions: [
            "feature-test branch yarating",
            "O'tib, yangi fayl yarating",
            "Commit qiling",
            "main'ga qaytib, farqni ko'ring",
          ],
          hint: "git switch -c feature-test — yaratish va o'tish.",
        },
        {
          id: 'git-3-t2',
          title: "Merge qiling",
          description: "Branch'ni main'ga birlashtiring",
          reward: 30,
          instructions: [
            "feature branch'da 2 ta commit qiling",
            "main'ga o'ting",
            "git merge feature-name",
            "git log --graph --oneline --all bilan ko'ring",
          ],
          hint: "git merge feature-name — joriy branch'ga birlashtiradi.",
        },
        {
          id: 'git-3-t3',
          title: "Merge conflict yarating va yeching",
          description: "Bir xil qatorni o'zgartirib, conflict yarating va hal qiling",
          reward: 40,
          instructions: [
            "main'da style.css'da rang: red",
            "feature'da xuddi shu joyga rang: blue",
            "Merge qiling (conflict bo'ladi)",
            "Marker'larni o'chiring, bitta rang tanlang",
            "Commit qiling",
          ],
          hint: "Conflict: <<<<<<< HEAD ... ======= ... >>>>>>> branch. Keraksizni o'chiring.",
        },
        {
          id: 'git-3-t4',
          title: "Feature branch oqimi",
          description: "To'liq feature branch workflow'ni sinang",
          reward: 35,
          instructions: [
            "main'dan feature-login branch",
            "3 ta commit qiling",
            "main'ga merge",
            "Branch'ni o'chiring",
            "git log --oneline --graph bilan tekshiring",
          ],
          hint: "Bu — haqiqiy jamoaviy ishlash uslubi.",
        },
      ],
    },
    {
      id: 'git-4',
      title: 'GitHub bilan ishlash — remote, push, pull',
      description: "Remote, push, pull, clone va GitHub'da loyihani saqlash",
      duration: 15,
      level: "O'rta",
      content: `GITHUB — bu dunyodagi eng katta kod saqlash platformasi. 2008-yilda yaratilgan, 2018-yilda Microsoft sotib olgan. 100 milliondan ortiq dasturchi ishlatadi.

GITHUB NIMA BERADI?

1) BULUT SAQLASH — kompyuter buzilsa ham kod bor
2) PORTFOLIO — ish beruvchilar kodni ko'radi
3) JAMOA ISHLASH — pull request, review, comment
4) OMMAVIY KOD — boshqalar kodini o'rganing
5) CI/CD — avtomatik test va deploy
6) GITHUB PAGES — bepul hosting

REMOTE (UZOQDAGI REPO)

Local repo (kompyuteringizda) va remote repo (GitHub'da) — bu ikki xil narsa.

git remote -v                      — remote'lar ro'yxati
git remote add origin <URL>        — remote qo'shish
git remote remove origin           — o'chirish

"origin" — bu standart nom (remote'ning taxallusi)

BIRINCHI MARTA GITHUB'GA YUBORISH

1) GitHub'da yangi repo yarating:
   - github.com → "New" → nom, tavsif
   - Public yoki Private
   - README yaratish yoki yo'q
   - "Create repository"

2) Local repo bilan bog'lash:

git init
git add .
git commit -m "Initial commit"

# Remote qo'shish (URL'ni GitHub'dan oling)
git remote add origin https://github.com/USERNAME/REPO.git

# Yuborish
git branch -M main                 # branch nomini main qilish
git push -u origin main

-u (--set-upstream) — keyingi push'lar uchun "origin main" eslab qoladi.

Keyingi push'lar:
git push                           # yetarli!

GIT CLONE — BOSHQALAR REPOSINI OLISH

git clone https://github.com/USERNAME/REPO.git
cd REPO

Bu — barcha fayllar, tarix va branch'lar bilan nusxa oladi.

Belgilangan papkaga:
git clone <URL> mening-papkam

GIT PUSH — YUBORISH

git push                           — joriy branch'ni yuborish
git push origin main               — aniq branch
git push -u origin feature-login   — yangi branch + upstream
git push --all origin              — barcha branch'lar
git push --tags                    — teglar

Rad etilsa (rejected): remote'da yangi commit'lar bor → avval pull qiling.

GIT PULL — OLISH VA BIRLASHTIRISH

git pull                           — fetch + merge
git pull origin main               — aniq branch
git pull --rebase                  — fetch + rebase
git fetch                          — faqat yuklab olish (merge yo'q)

PULL = FETCH + MERGE. Remote'dagi o'zgarishlarni olib, lokal branch'ga birlashtiradi.

OQIM:

# Ertalab ishga keldingiz
git switch main
git pull                           # eng so'nggi kodni olish

# Kun davomida ishlash
# ... kod yozish
git add .
git commit -m "feat: ..."

# Kun oxiri
git push                           # GitHub'ga yuborish

PULL REQUEST (PR)

PR — bu GitHub'dagi "iltimos, mening o'zgarishlarimni asosiy branch'ga qo'shing" degani.

PR JARAYONI:

1) Feature branch yarating (local)
2) Ustida ishlang, commit qiling
3) Push qiling:
   git push -u origin feature-name
4) GitHub'da "Compare & pull request" tugmasi chiqadi
5) PR yarating:
   - Sarlavha: "feat: login formasi"
   - Tavsif: nima qildingiz
   - Reviewer tanlang
6) Jamoa ko'radi, kommentlar yozadi
7) Tayyor bo'lsa → "Merge pull request"
8) Local'da:
   git switch main
   git pull
   git branch -d feature-name

CODE REVIEW NIMA?

Jamoadagi boshqa dasturchi sizning kodingizni ko'radi:
• Xatolar bormi
• Yaxshiroq yozish mumkinmi
• Kod uslubi (style)
• Testlar bormi

Bu — sifatni oshiradi. Har bir PR review qilinadi (odatda).

FORK — BOSHQA REPO'NI NUSXALASH

Fork — boshqa odamning reposini o'z hisobingizga nusxalash. Open source'ga hissa qo'shish uchun.

Jarayon:
1) GitHub'da "Fork" tugmasi
2) Sizning akkauntda nusxa yaratiladi
3) git clone (sizning fork)
4) O'zgartirish, commit, push (fork'ga)
5) Pull Request (asl repo'ga)

Open source'ga hissa qo'shishning standart yo'li.

ASOSIY GITHUB TUSHUNCHALARI

Repository (Repo) — loyiha
Branch — tarmoq
Commit — o'zgarish
Pull Request (PR) — birlashtirish so'rovi
Issue — xato/xususiyat so'rovi
Fork — nusxalash
Star — yoqtirish (bookmark)
Watch — kuzatish (bildirishnoma)
README.md — loyiha tavsifi
LICENSE — litsenziya (MIT, Apache, GPL)
.gitignore — keraksiz fayllar

YAXSHI README.md YOZISH

# Loyiha nomi

Qisqa tavsif.

## O'rnatish

\`\`\`bash
npm install
npm run dev
\`\`\`

## Xususiyatlar

- Xususiyat 1
- Xususiyat 2

## Texnologiyalar

- React
- Tailwind CSS
- Vite

## Muallif

[Aziz Karimov](https://github.com/aziz)

## Litsenziya

MIT

XAVFSIZLIK MASLAHATLARI

1) Token'lar va parollar .env'da, hech qachon commit qilmang
2) Shaxsiy ma'lumotlarni commit qilmang
3) .gitignore to'g'ri sozlansin
4) Public repo'da API key bo'lmasin
5) Private repo — tijoriy kod uchun

AGAR XATO QILIB PUSH QILSANGIZ:

Agar maxfiy ma'lumot push qilingan bo'lsa:
1) Token'ni DARHOL bekor qiling (revoke)
2) Yangi token yarating
3) Tarixdan o'chirish (BFG yoki git filter-branch)
4) Repo'ni private qiling (vaqtincha)

LEKIN eng yaxshisi — OLDINI OLISH!

XULOSA

• git remote add origin <URL> — bog'lash
• git push -u origin main — birinchi yuborish
• git pull — yangilanishlarni olish
• git clone — boshqa repo olish
• PR — jamoaviy ishlash usuli
• Fork — boshqa repo nusxasi
• README.md — loyiha tavsifi
• Maxfiy ma'lumot hech qachon commit qilinmasin`,
      tasks: [
        {
          id: 'git-4-t1',
          title: "GitHub'da repo yarating",
          description: "Birinchi repongizni yarating va push qiling",
          reward: 25,
          instructions: [
            "github.com'da yangi repo yarating",
            "Local repo bilan bog'lang (git remote add)",
            "git push -u origin main",
            "GitHub'da kodni ko'ring",
          ],
          hint: "URL'ni GitHub'dan oling — 'git remote add origin https://github.com/...'",
        },
        {
          id: 'git-4-t2',
          title: "Boshqa repo'ni clone qiling",
          description: "Public repo'ni clone qilib, tahrirlab, push qiling (fork orqali)",
          reward: 30,
          instructions: [
            "Biror public repo'ni toping",
            "Fork qiling",
            "git clone (sizning fork)",
            "Kichik o'zgarish qiling",
            "Commit + push",
          ],
          hint: "Fork = o'z hisobingizga nusxa. Clone = kompyuterga yuklash.",
        },
        {
          id: 'git-4-t3',
          title: "README.md yozing",
          description: "Loyihangiz uchun professional README yozing",
          reward: 30,
          instructions: [
            "Sarlavha va tavsif",
            "O'rnatish qadamlari",
            "Xususiyatlar ro'yxati",
            "Texnologiyalar",
            "Muallif va litsenziya",
          ],
          hint: "Markdown sintaksisi: # sarlavha, ## pastki, ``` code blok.",
        },
        {
          id: 'git-4-t4',
          title: "PR jarayonini sinang",
          description: "Feature branch va PR yarating",
          reward: 40,
          instructions: [
            "Feature branch yarating",
            "O'zgarish qiling, commit, push",
            "GitHub'da PR yarating",
            "Tavsif yozing",
            "O'zingiz review qiling",
            "Merge qiling",
          ],
          hint: "PR = 'Compare & pull request' tugmasi. Merge tugmasi bilan yakunlash.",
        },
      ],
    },
    {
      id: 'git-5',
      title: "Zamonaviy Git workflow va maslahatlar",
      description: "Git Flow, Conventional Commits, rebase, cherry-pick va boshqa ilg'or texnikalar",
      duration: 20,
      level: "Yuqori",
      content: `GIT WORKFLOW — bu jamoada Git bilan ishlash qoidalari va tartibi. Turli jamoalar turli workflow ishlatadi.

GIT FLOW — KLASSIK

5 XIL BRANCH:

1) main (yoki master) — production, barqaror
2) develop — asosiy ishlab chiqish
3) feature/* — yangi xususiyatlar
4) release/* — reliz tayyorlash
5) hotfix/* — production xatolar

OQIM:
main ← release ← develop ← feature
         ↑
      hotfix

Feature: develop'dan → develop'ga
Release: develop'dan → main'ga (va develop'ga qaytish)
Hotfix: main'dan → main'ga (va develop'ga)

Afzalligi: tartibli, aniq
Kamchiligi: murakkab (kichik loyihalarga ortiqcha)

GITHUB FLOW — SODDAROQ

3 XIL BRANCH:
1) main — production
2) feature/* — yangi xususiyatlar

OQIM:
1) main'dan feature branch
2) Ishlash, commit
3) Push + PR
4) Review + Merge
5) Branch o'chirish

Afzalligi: sodda, tez
Kamchiligi: release jarayoni alohida

TRUNK-BASED — ENG ZAMONAVIY

1 branch: main
Qisqa muddatli feature branch'lar (1-2 kun)
Katta kompaniyalar: Google, Meta, Facebook shunday ishlaydi.

CONVENTIONAL COMMITS — XABAR FORMATI

<type>(<scope>): <description>

<optional body>

<optional footer>

TURLARI:
feat — yangi xususiyat
fix — xato tuzatish
docs — hujjat
style — formatlash (mantiqiy o'zgarish yo'q)
refactor — kodni qayta tashkil qilish
perf — performance
test — testlar
chore — build, config va h.k.
ci — CI/CD o'zgarishlar

MISOLLAR:

feat(auth): add login form
fix(button): correct color on hover
docs(readme): add installation section
refactor(api): extract axios instance
chore: update dependencies

Nega muhim?
• Avtomatik changelog yaratish
• Semantic versioning (major.minor.patch)
• Kod tarixini o'qish oson
• CI/CD trigger qilish

SEMANTIC VERSIONING (SemVer)

Format: MAJOR.MINOR.PATCH (masalan 1.2.3)

MAJOR — buzuvchi o'zgarishlar (breaking changes)
MINOR — yangi xususiyat (backward compatible)
PATCH — xato tuzatish

1.0.0 → 1.1.0 (yangi xususiyat) → 1.1.1 (patch) → 2.0.0 (major)

feat → minor
fix → patch
BREAKING CHANGE (footer) → major

REBASE — CHIZIQLI TARIX

git rebase main

Feature branch'ni main ustiga "qayta joylashtiradi". Tarix chiziqli bo'ladi.

MERGE (yomon):
    main: A-B-C-------M
              \\     /
    feature:   D-E-F

REBASE (toza):
    main: A-B-C-D-E-F

REBASE QACHON:
• Push qilmagan commit'lar
• Feature branch'ni main'ga moslash
• Toza tarix kerak

MERGE QACHON:
• Push qilingan commit'lar
• Umumiy branch'lar
• Jamoaviy ishda

XAVFSIZLIK: Rebase = commit'larni qayta yozish. Push qilingan tarixni rebase qilmang!

INTERACTIVE REBASE

git rebase -i HEAD~3

Oxirgi 3 ta commit'ni tahrirlash:
• pick — saqlash
• reword — xabarni o'zgartirish
• edit — commit'ni to'xtatib tahrirlash
• squash — oldingi commit bilan birlashtirish
• drop — o'chirish

Foydali:
• Commit xabarlarini tartibga solish
• Kichik commit'larni birlashtirish
• Noto'g'ri commit'ni o'chirish

CHERRY-PICK — BITTA COMMIT'NI OLISH

git cherry-pick <commit-hash>

Boshqa branch'dan bitta commit'ni joriy branch'ga ko'chirish.

Misol: hotfix branch'da tuzatish qildingiz. Uni release branch'ga ham kerak.

git cherry-pick abc123

STASH — VAQTINCHA SAQLASH

Kodni commit qilmasdan "saqlab qo'yish":

git stash                          — saqlash
git stash push -m "xabar"          — nom bilan
git stash list                     — ro'yxat
git stash pop                      — oxirgini olish (+ o'chirish)
git stash apply                    — olish (saqlab qolish)
git stash drop                     — o'chirish
git stash clear                    — hammasini o'chirish

Qachon: bir branch'da ishlayapsiz, lekin boshqa branch'ga tez o'tish kerak.

git stash
git switch boshqa-branch
# (ishlash)
git switch asosiy-branch
git stash pop

TAG — VERSIYA BELGILASH

git tag v1.0.0
git tag -a v1.0.0 -m "Birinchi reliz"
git tag                            — ro'yxat
git push origin v1.0.0             — yuborish
git push origin --tags             — barcha

ANNOTATED TAG (tavsiya):
git tag -a v1.0.0 -m "Birinchi rasmiy reliz"

RELEASE yaratish uchun GitHub'da.

ALIAS — QISQARTMALAR

.gitconfig faylida yoki:
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.lg "log --oneline --graph --all"

Endi:
git st  — git status
git lg  — chiroyli log

FOYDALI MASLAHATLAR

1) HAR KUN:
   - Ertalab: git pull
   - Kun oxiri: git push
2) KICHIK COMMIT:
   - 1 mantiqiy o'zgarish = 1 commit
   - 50-100 qatorlar — ideal
3) MAZMUNLI XABAR:
   - "tuzatish" emas, "login xatosi tuzatildi"
4) TEZ-TEZ PULL:
   - Conflict kamroq
5) .gitignore TO'G'RI:
   - node_modules, .env, dist
6) README YAXSHI:
   - Portfolio uchun muhim
7) FEATURE BRANCH:
   - Har bir xususiyat uchun
8) COMMIT'DAN OLDIN:
   - git status, git diff tekshiring

XATOLARNI TUZATISH CHEATSHEET

# Xato commit xabari
git commit --amend -m "To'g'ri xabar"

# Faylni commit'dan olib tashlash
git reset HEAD~1 -- fayl.txt

# Staging'dan chiqarish
git reset HEAD fayl.txt

# O'zgarishni bekor qilish (working)
git checkout -- fayl.txt
git restore fayl.txt

# Oxirgi commit'ni bekor qilish (o'zgarishlar saqlanadi)
git reset --soft HEAD~1

# Oxirgi commit'ni yo'qotish (xavfli)
git reset --hard HEAD~1

# Boshqa branch'ga o'tmasdan o'zgartirishni saqlash
git stash

# Commit'ni topish
git log --all --grep="search"

# Muallif bo'yicha
git log --author="Aziz"

# Faylni kim o'zgartirgan
git blame fayl.txt

# Fayl tarixi
git log -p fayl.txt

XULOSA

• Workflow — jamoada ishlash qoidasi
• Git Flow — klassik, katta loyihalarga
• GitHub Flow — sodda, zamonaviy
• Conventional Commits — xabar standarti
• Rebase — chiziqli tarix uchun
• Stash — vaqtinchalik saqlash
• Tag — versiya belgilash
• Alias — qisqartmalar
• Har kuni pull/push
• Kichik, mazmunli commit`,
      tasks: [
        {
          id: 'git-5-t1',
          title: "Conventional Commits bilan yozing",
          description: "Standard formatda 5 ta commit yozing",
          reward: 25,
          instructions: [
            "feat(auth): ...",
            "fix(ui): ...",
            "docs: ...",
            "refactor: ...",
            "chore: ...",
          ],
          hint: "<tur>(<qism>): <tavsif>. Qism ixtiyoriy.",
        },
        {
          id: 'git-5-t2',
          title: "git stash bilan tajriba",
          description: "Stash qilib, keyin oling",
          reward: 25,
          instructions: [
            "Bir branch'da o'zgarish qiling",
            "git stash",
            "git status — toza ekanini tekshiring",
            "git stash list",
            "git stash pop",
          ],
          hint: "Stash — commit qilmagan o'zgarishlarni saqlash.",
        },
        {
          id: 'git-5-t3',
          title: "Tag yarating",
          description: "Annotated tag bilan versiya belgilang",
          reward: 25,
          instructions: [
            "git tag -a v1.0.0 -m 'Birinchi reliz'",
            "git tag bilan tekshiring",
            "git push origin v1.0.0",
            "GitHub'da ko'ring",
          ],
          hint: "-a — annotated (xabar bilan), yaxshiroq.",
        },
        {
          id: 'git-5-t4',
          title: "To'liq workflow simulyatsiya",
          description: "Real loyihada feature branch + PR jarayonini boshdan-oxir",
          reward: 45,
          instructions: [
            "main'dan feature branch yarating",
            "3 ta mazmunli commit (Conventional format)",
            "Push qiling",
            "PR yarating (GitHub)",
            "Merge qiling",
            "Local main'ni yangilang (git pull)",
            "Branch'ni o'chiring",
          ],
          hint: "Bu — haqiqiy jamoaviy ish oqimi. Har bir qadamni sinang.",
        },
      ],
    },
  ],

  backend: [
    {
      id: 'backend-1',
      title: 'Node.js nima va birinchi server',
      description: "Node.js asoslari, event loop, modullar va birinchi HTTP server",
      duration: 18,
      level: "Boshlang'ich",
      content: `NODE.JS — bu JavaScript'ni brauzerdan tashqarida ishlatish imkonini beruvchi runtime muhit. 2009-yilda Ryan Dahl tomonidan yaratilgan.

NIMA UCHUN NODE.JS MUHIM?

An'anaviy ravishda:
• Frontend: JavaScript (brauzerda)
• Backend: PHP, Python, Java, Ruby

Node.js bilan:
• Frontend: JavaScript ✅
• Backend: JavaScript ✅
• BIR TIL — HAMMA JOYDA!

Afzalliklari:
1) Bir til — frontend va backend JavaScript
2) Tez — V8 engine (Chrome'niki)
3) Non-blocking I/O — bir vaqtda ko'p so'rov
4) npm — dunyodagi eng katta paketlar bazasi
5) Real-time ilovalar (chat, gaming)
6) Mikroservislar

NODE.JS NIMA EMAS?

❌ Brauzer emas (document, window yo'q)
❌ Freymvork emas (Express, Nest.js — freymvorklar)
❌ Yangi til emas (JavaScript)

NODE.JS NIMA?

✅ JavaScript runtime
✅ Server-side dasturlash
✅ CLI vositalar (npm, webpack)
✅ Build tool'lar (Vite, Webpack)
✅ Desktop ilovalar (Electron)

O'RNATISH

https://nodejs.org → LTS versiya (barqaror) yuklab olish

Tekshirish:
node --version    // v20.x.x
npm --version     // 10.x.x

Node.js bilan birga npm ham o'rnatiladi.

BIRINCHI DASTUR

hello.js:
console.log('Salom, Node.js!');

Terminal:
node hello.js
// Salom, Node.js!

Brauzerdagi console.log:
• F12 → Console tab

Node'dagi console.log:
• Terminal (terminal oynasi)

BIR XIL JS — TURLI MUHIT:
• Brauzer: window, document, alert, localStorage
• Node: process, __dirname, __filename, fs, path, os

NODE'DA MAVJUD GLOBAL OBYEKTLAR:
global           — brauzerdagi window o'rniga
process          — joriy jarayon haqida
__dirname        — joriy papka yo'li
__filename       — joriy fayl yo'li
Buffer           — binary ma'lumotlar
setTimeout, setInterval — brauzerda ham bor

process.env — environment o'zgaruvchilari (muhim!):
console.log(process.env.NODE_ENV);   // 'development' yoki 'production'
console.log(process.env.PORT);       // 3000 va h.k.

MODUL TIZIMI

Node.js'da kod modullarga bo'linadi. 2 xil tizim:

1) COMMONJS (eski, standart):
// fayl.js
function salomlash() {
  return 'Salom';
}
module.exports = { salomlash };

// boshqa-fayl.js
const { salomlash } = require('./fayl.js');
console.log(salomlash());

2) ES MODULES (zamonaviy):
// fayl.mjs yoki package.json'da "type": "module"
export function salomlash() {
  return 'Salom';
}

// boshqa-fayl.mjs
import { salomlash } from './fayl.js';
console.log(salomlash());

ZAMONAVIY LOYIHALARDA ES MODULES ishlatiladi.
package.json'da: "type": "module" qo'yilsa, barcha .js fayllar ESM.

BIRINCHI HTTP SERVER

server.js:
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Salom, dunyo!');
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(\`Server http://localhost:\${PORT} da ishlayapti\`);
});

Ishga tushirish:
node server.js

Brauzerda: http://localhost:3000

Bu — eng oddiy HTTP server. Node'ning http moduli bilan yozilgan.

MUHIM TUSHUNCHALAR

EVENT LOOP — Node'ning "yuragi":
• Bitta thread — bitta asosiy oqim
• Non-blocking I/O — I/O amallar kutmaydi
• 1000+ so'rov bir vaqtda

Masalan:
setTimeout(() => console.log('2'), 0);
console.log('1');
console.log('3');

Natija: 1, 3, 2 (setTimeout keyingi event loop'da)

Buning sababi: Event loop.
1) Sinxron kod bajariladi (1, 3)
2) Callback'lar keyin (2)

ASINXRON Dasturlash:

// XATO: bloklaydigan (sekin)
const data = fs.readFileSync('katta-fayl.txt');

// TO'G'RI: asinxron (tez)
fs.readFile('katta-fayl.txt', (err, data) => {
  if (err) console.error(err);
  else console.log(data.toString());
});

// ZAMONAVIY: async/await
async function oq() {
  try {
    const data = await fs.promises.readFile('katta-fayl.txt', 'utf8');
    console.log(data);
  } catch (e) {
    console.error(e);
  }
}

Node.js'da asinxronlik juda muhim — bu uning kuchi.

CLI ARGUMENTLAR:

node app.js --port 3000 --name "Aziz"

process.argv:
[
  '/path/to/node',     // 0 — node path
  '/path/to/app.js',   // 1 — script path
  '--port',            // 2
  '3000',              // 3
  '--name',            // 4
  'Aziz'               // 5
]

Amalda — commander yoki yargs paketlari ishlatiladi.

NODE.JS MODULLARI (built-in)

const fs = require('fs');           // fayllar
const path = require('path');       // yo'llar
const http = require('http');       // HTTP server
const os = require('os');           // OS ma'lumotlari
const crypto = require('crypto');   // kriptografiya
const url = require('url');         // URL parse
const events = require('events');   // EventEmitter

Misol:
const path = require('path');
const fullPath = path.join(__dirname, 'files', 'data.json');
console.log(fullPath);

NODE.JS QAYERDA ISHLATILADI?

1) Web backend (Express, Nest, Fastify)
2) REST API va GraphQL
3) Real-time (Socket.io, WebSockets)
4) Mikroservislar
5) CLI vositalar (npm, eslint, prettier)
6) Build tools (webpack, vite)
7) BFF (Backend For Frontend) qatlami
8) Serverless (AWS Lambda, Vercel Functions)

KEYINGI DARSLAR:

• Express.js — freymvork (Node uchun №1)
• REST API
• MongoDB/PostgreSQL
• Authentication (JWT)
• Deployment

XULOSA

• Node.js — JS runtime
• V8 engine — tez
• Non-blocking I/O — ko'p so'rov
• npm — paketlar
• http moduli — server yaratish
• Event loop — asinxronlik
• CommonJS vs ESM
• process.env — config uchun
• CLI, backend, tools — hamma joyda`,
      tasks: [
        {
          id: 'backend-1-t1',
          title: "Node.js o'rnatib, birinchi dastur",
          description: "Node.js o'rnating va birinchi JS dasturini ishga tushiring",
          reward: 15,
          instructions: [
            "node --version bilan tekshiring",
            "hello.js fayl yarating",
            "console.log('Salom, Node!')",
            "node hello.js ishga tushiring",
          ],
          hint: "Node.js o'rnatilmagan bo'lsa — nodejs.org dan yuklab oling.",
        },
        {
          id: 'backend-1-t2',
          title: "Birinchi HTTP server",
          description: "http moduli bilan server yarating",
          reward: 30,
          instructions: [
            "http modulini require qiling",
            "createServer bilan server yarating",
            "Port 3000 da listen qiling",
            "Brauzerda localhost:3000 ochib tekshiring",
          ],
          hint: "const http = require('http'); — CommonJS yoki import bilan.",
        },
        {
          id: 'backend-1-t3',
          title: "Turli javoblar qaytaring",
          description: "URL'ga qarab turli javob beradigan server",
          reward: 35,
          instructions: [
            "req.url ni tekshiring",
            "'/': 'Bosh sahifa'",
            "'/haqida': 'Biz haqimizda'",
            "Boshqa: 404 Not Found",
            "Content-Type to'g'ri bo'lsin",
          ],
          hint: "if (req.url === '/') { res.end('Bosh'); } — route'lar.",
        },
      ],
    },
    {
      id: 'backend-2',
      title: 'npm, package.json va kutubxonalar',
      description: "npm buyruqlari, package.json tuzilishi, kutubxona o'rnatish",
      duration: 15,
      level: "Boshlang'ich",
      content: `NPM (Node Package Manager) — bu Node.js uchun paket menejeri. Dunyodagi eng katta paketlar bazasi (2 milliondan ortiq paket).

NPM NIMA QILADI?

1) KUTUBXONALAR O'RNATISH — tayyor kod
2) VERSIYALARNI BOSHQARISH — semver
3) SCRIPTS — avtomatlashtirish
4) PUBLISH — o'z paketlaringizni chiqarish
5) DEPENDENCIES — bog'liqliklarni boshqarish

ASOSIY BUYRUQLAR

# Loyihani boshlash (package.json yaratadi)
npm init
npm init -y          # savollarsiz (tez)

# Paket o'rnatish
npm install express
npm install react react-dom

# Dev dependency (faqat rivojlanish uchun)
npm install --save-dev nodemon
npm install -D eslint

# Global (butun tizimga)
npm install -g create-vite

# O'chirish
npm uninstall express

# Yangilash
npm update
npm install express@latest

# Ro'yxat
npm list
npm list --depth=0

# Kerakli paketlarni o'rnatish (package.json dan)
npm install

# Tozalash
npm prune

PACKAGE.JSON — LOYIHANING "PASPORTI"

{
  "name": "mening-loyiham",
  "version": "1.0.0",
  "description": "Loyiha tavsifi",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "vite build"
  },
  "dependencies": {
    "express": "^4.18.2",
    "dotenv": "^16.3.1",
    "mongoose": "^7.5.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "eslint": "^8.48.0"
  },
  "keywords": ["node", "api"],
  "author": "Aziz Karimov",
  "license": "MIT"
}

MAYDONLAR:

name — loyiha nomi (kichik harflar, chiziqcha)
version — 1.0.0 (SemVer)
description — tavsif
main — kirish fayli
type — "module" (ESM) yoki "commonjs" (CJS)
scripts — buyruqlar (npm run orqali)
dependencies — ishlab chiqarishda kerak
devDependencies — faqat rivojlanish uchun
license — MIT, Apache, GPL

NPM SCRIPTS

"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js",
  "build": "vite build",
  "test": "jest",
  "lint": "eslint ."
}

Ishlatish:
npm start              # "start" uchun maxsus (npm run kerak emas)
npm run dev
npm run build
npm test               # "test" uchun maxsus

NEGA SCRIPTS?
• Qisqa buyruqlar
• Jamoaga bir xil
• Murakkab buyruqlar (bir nechta bo'lsa)
• CI/CD uchun

SEMANTIC VERSIONING (SemVer)

Format: MAJOR.MINOR.PATCH (masalan 1.2.3)

1.2.3
│ │ │
│ │ └── PATCH — xato tuzatish (1.2.4)
│ └──── MINOR — yangi xususiyat (1.3.0)
└────── MAJOR — buzuvchi o'zgarish (2.0.0)

PACKAGE.JSON'DA:

"express": "^4.18.2"

Belgilar:
^4.18.2  — 4.x.x (minor va patch yangilanishlar)
~4.18.2  — 4.18.x (faqat patch)
4.18.2   — aniq versiya
*        — har qanday versiya
>=4.0.0  — 4 va yuqori

TAVSIYA: ^ ishlatish (default)

PACKAGE-LOCK.JSON

npm install qilganda yaratiladi:
• Barcha paketlarning aniq versiyalari
• Barcha sub-dependencies
• Integritet (hash)
• Git'ga commit qilinadi!

Nega?
• Bir xil muhit — jamoada bir xil versiyalar
• Barqarorlik — versiya yangilanishi xatolarga olib kelmaydi
• Xavfsizlik — hash tekshiriladi

package-lock.json'ni HECH QACHON qo'lda tahrirlamang!

NODE_MODULES

npm install qilganda:
• node_modules/ papka yaratiladi
• Barcha paketlar saqlanadi
• Katta (ko'p MB)

Qoidalar:
1) .gitignore'da bo'lsin (commit QILINMAYDI!)
2) Yana npm install bilan tiklanadi
3) Tez-tez o'chirmang (o'rnatish sekin)

TANILGAN KUTUBXONALAR

BACKEND:
• express — HTTP server (eng mashhur)
• fastify — tezroq alternativ
• nestjs — to'liq freymvork (TypeScript)
• koa — minimalist
• hapi — enterprise

DATABASE:
• mongoose — MongoDB
• pg — PostgreSQL
• mysql2 — MySQL
• sequelize — ORM (ko'p DB)
• prisma — zamonaviy ORM

AUTH:
• jsonwebtoken — JWT
• bcryptjs — parol hashing
• passport — ko'p strategiya

UTIL:
• dotenv — .env
• nodemon — dev auto-restart
• cors — CORS
• helmet — xavfsizlik
• morgan — logging
• axios — HTTP client

FRONTEND:
• react, vue, svelte
• vite, webpack
• tailwindcss

TEST:
• jest, vitest
• supertest — API test

.DOTENV — MAXFIY MA'LUMOTLAR

.env fayli:
PORT=3000
DATABASE_URL=mongodb://localhost/mydb
JWT_SECRET=super-secret-key
API_KEY=sk-123456

Ishlatish:
require('dotenv').config();
const PORT = process.env.PORT;
const SECRET = process.env.JWT_SECRET;

MUHIM: .env fayli .gitignore'da bo'lishi SHART!

.env.example (git'ga commit qilinadi, namuna uchun):
PORT=3000
DATABASE_URL=your_url_here
JWT_SECRET=your_secret_here

NODEMON — AVTOMATIK QAYTA ISHGA TUSHIRISH

npm install -D nodemon

package.json:
"scripts": {
  "dev": "nodemon index.js"
}

Endi har faylni saqlaganda server avtomatik qayta ishga tushadi. Rivojlanishda juda qulay.

npm run dev — ishga tushirish.

XULOSA

• npm — paket menejeri
• package.json — loyiha pasporti
• package-lock.json — aniq versiyalar
• node_modules — paketlar (gitignore!)
• npm install — o'rnatish
• npm run <script> — buyruqlar
• .env — maxfiy ma'lumotlar
• nodemon — dev uchun
• SemVer — versiya format`,
      tasks: [
        {
          id: 'backend-2-t1',
          title: "package.json yarating",
          description: "Yangi loyiha uchun package.json yarating",
          reward: 20,
          instructions: [
            "Yangi papka yarating",
            "npm init -y",
            "package.json tahrirlang (nom, description)",
            "type: module qo'shing",
          ],
          hint: "npm init -y — barcha maydonlarni default bilan yaratadi.",
        },
        {
          id: 'backend-2-t2',
          title: "Paket o'rnating",
          description: "express va nodemon o'rnating",
          reward: 25,
          instructions: [
            "npm install express",
            "npm install -D nodemon",
            "package.json'da ko'ring",
            "node_modules/ yaratilganini ko'ring",
          ],
          hint: "express — dependencies, nodemon — devDependencies.",
        },
        {
          id: 'backend-2-t3',
          title: "npm scripts qo'shing",
          description: "package.json'ga start va dev scripts qo'shing",
          reward: 25,
          instructions: [
            "\"start\": \"node index.js\"",
            "\"dev\": \"nodemon index.js\"",
            "npm run dev bilan ishga tushiring",
            "npm start bilan ishga tushiring",
          ],
          hint: "scripts ichida buyruqlar. npm run orqali chaqiriladi.",
        },
        {
          id: 'backend-2-t4',
          title: ".env bilan ishlash",
          description: "dotenv bilan environment o'zgaruvchilarni boshqaring",
          reward: 30,
          instructions: [
            "npm install dotenv",
            ".env fayl yarating (PORT=3000)",
            "require('dotenv').config()",
            "process.env.PORT ishlatilsin",
            ".gitignore'ga .env qo'shing",
          ],
          hint: ".env hech qachon commit qilinmasin! .env.example yarating.",
        },
      ],
    },
    {
      id: 'backend-3',
      title: 'Express.js — Node.js freymvorki',
      description: "Express o'rnatish, routing, middleware, request/response",
      duration: 22,
      level: "O'rta",
      content: `EXPRESS.JS — bu Node.js uchun eng mashhur va eng ko'p ishlatiladigan veb freymvork. U minimal, oson va kuchli.

NEGA EXPRESS?

Node'ning http moduli bilan:
const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/api/users' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ users: [] }));
  } else if (req.url === '/api/users' && req.method === 'POST') {
    // POST logikasi
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

Express bilan:
const express = require('express');
const app = express();

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.post('/api/users', (req, res) => {
  // POST logikasi
});

Express — kamroq kod, tushunarli. Routing, middleware, JSON parsing — hammasi tayyor.

ASOSIY SERVER

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(\`Server: http://localhost:\${PORT}\`);
});

ROUTING — URL'NI BOSHQARISH

app.get('/', (req, res) => {
  res.send('Bosh sahifa');
});

app.get('/users', (req, res) => {
  res.json([{ id: 1, ism: 'Aziz' }]);
});

app.get('/users/:id', (req, res) => {
  const id = req.params.id;  // URL'dan
  res.json({ id, ism: 'Aziz' });
});

app.post('/users', (req, res) => {
  // Yangi user yaratish
  res.status(201).json({ xabar: 'Yaratildi' });
});

app.put('/users/:id', (req, res) => {
  // To'liq yangilash
  res.json({ xabar: 'Yangilandi' });
});

app.patch('/users/:id', (req, res) => {
  // Qisman yangilash
  res.json({ xabar: 'Qisman yangilandi' });
});

app.delete('/users/:id', (req, res) => {
  res.json({ xabar: 'O\'chirildi' });
});

HTTP METODLAR:
• GET — ma'lumot olish
• POST — yaratish
• PUT — to'liq yangilash
• PATCH — qisman yangilash
• DELETE — o'chirish

REQUEST OBYEKTI

app.post('/users', (req, res) => {
  req.params      — URL parametrlari ({ id })
  req.query       — query string (?sort=name)
  req.body        — POST ma'lumotlari (JSON)
  req.headers     — HTTP headers
  req.method      — GET, POST va h.k.
  req.url         — URL yo'li
  req.ip          — IP manzil
});

Misol:
app.get('/search', (req, res) => {
  // /search?q=react&page=2
  const { q, page = 1 } = req.query;
  res.json({ q, page });
});

BODY PARSING (JSON)

app.use(express.json());

app.post('/users', (req, res) => {
  const { ism, email } = req.body;
  res.json({ ism, email });
});

express.json() — POST'dagi JSON'ni req.body'ga qo'yadi. Buni birinchi qo'shish kerak.

RESPONSE METODLARI

res.send('Matn')                       — string yuborish
res.json({ ism: 'Aziz' })              — JSON yuborish
res.status(201).json({ xabar: 'OK' })  — status + JSON
res.sendFile('index.html')             — fayl yuborish
res.redirect('/login')                 — yo'naltirish
res.sendStatus(404)                    — status code
res.setHeader('X-Powered-By', 'X')     — header

MUHIM: bitta so'rovga BIR MARTA javob yuboriladi. 2 marta — xato.

MIDDLEWARE — ENG KUCHLI TUSHUNCHA

Middleware — bu funksiya: (req, res, next) => { }

Har bir so'rov o'tadi:
Request → Middleware 1 → Middleware 2 → Route Handler → Response

Misol:
function logger(req, res, next) {
  console.log(\`\${req.method} \${req.url} — \${new Date().toISOString()}\`);
  next();  // keyingi middleware'ga o'tish
}

app.use(logger);

NEGA MIDDLEWARE?

1) LOGGING — har bir so'rovni log qilish
2) AUTH — foydalanuvchi tekshirish
3) VALIDATION — ma'lumot tekshirish
4) CORS — boshqa domendan so'rov
5) RATE LIMIT — so'rovlar soni cheklash
6) ERROR HANDLING — xatolarni ushlash
7) STATIC FILES — CSS, JS, rasm

AUTH MIDDLEWARE MISOL:

function authMiddleware(req, res, next) {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ xato: 'Token yo\'q' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ xato: 'Token noto\'g\'ri' });
  }
}

// Faqat himoyalangan route'lar uchun:
app.get('/profile', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

ERROR HANDLING MIDDLEWARE:

// 4 parametrli — maxsus error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    xato: err.message || 'Server xatosi',
  });
});

Buni barcha route'lardan KEYIN qo'yish kerak.

NEXT FUNKSIYASI:

function middleware1(req, res, next) {
  console.log('1');
  next();  // keyingi middleware'ga
}

function middleware2(req, res, next) {
  console.log('2');
  next();
}

app.get('/test', middleware1, middleware2, (req, res) => {
  res.json({ ok: true });
});

next() chaqirilsa — keyingi middleware.
next() chaqirilmasa — so'rov to'xtaydi (javob berish kerak).
next(err) — xato uzatish.

AMALIY MISOL — TO'LIQ CRUD API

const express = require('express');
const app = express();

app.use(express.json());

let users = [
  { id: 1, ism: 'Aziz', email: 'aziz@mail.uz' },
  { id: 2, ism: 'Malika', email: 'malika@mail.uz' },
];

// Barcha users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Bitta user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }
  res.json(user);
});

// Yaratish
app.post('/api/users', (req, res) => {
  const { ism, email } = req.body;

  if (!ism || !email) {
    return res.status(400).json({ xato: 'ism va email kerak' });
  }

  const yangi = {
    id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
    ism,
    email,
  };

  users.push(yangi);
  res.status(201).json(yangi);
});

// Yangilash
app.put('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  user.ism = req.body.ism ?? user.ism;
  user.email = req.body.email ?? user.email;

  res.json(user);
});

// O'chirish
app.delete('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === Number(req.params.id));
  if (idx === -1) {
    return res.status(404).json({ xato: 'Topilmadi' });
  }

  users.splice(idx, 1);
  res.json({ xabar: 'O\'chirildi' });
});

app.listen(3000, () => {
  console.log('Server: http://localhost:3000');
});

Bu — to'liq REST API. Har bir endpoint HTTP metodiga mos.

PROJECT STRUCTURE

loyiha/
├── node_modules/
├── src/
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── productRoutes.js
│   ├── controllers/
│   │   ├── userController.js
│   │   └── productController.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   └── logger.js
│   ├── models/
│   │   └── User.js
│   ├── utils/
│   │   └── helpers.js
│   └── app.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── server.js

src/app.js:
const express = require('express');
const app = express();

app.use(express.json());
app.use(require('./middlewares/logger'));

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

app.use(require('./middlewares/errorHandler'));

module.exports = app;

server.js:
const app = require('./src/app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(\`Server: http://localhost:\${PORT}\`);
});

Modul — kichik, aniq. O'qilishi oson. Kengaytirish oson.

FOYDALI PAKETLAR

• cors — CORS ruxsat
• helmet — xavfsizlik headers
• morgan — HTTP logging
• dotenv — .env
• express-rate-limit — rate limiting
• compression — gzip
• multer — fayl yuklash

XULOSA

• Express — eng mashhur Node freymvork
• Routing: app.get, post, put, patch, delete
• req.params, req.query, req.body
• res.json, res.status, res.send
• Middleware: (req, res, next)
• express.json() — JSON body
• Error middleware — 4 parametrli
• Modulli structure — professional
• JWT auth middleware — himoya`,
      tasks: [
        {
          id: 'backend-3-t1',
          title: "Birinchi Express server",
          description: "Express bilan server yarating",
          reward: 25,
          instructions: [
            "npm install express",
            "app = express()",
            "app.get('/') — 'Salom, Express'",
            "app.listen(3000)",
            "Brauzerda ochib tekshiring",
          ],
          hint: "const express = require('express'); const app = express();",
        },
        {
          id: 'backend-3-t2',
          title: "REST API yarating (CRUD)",
          description: "To'liq CRUD API — users uchun",
          reward: 45,
          instructions: [
            "GET /api/users — barcha",
            "GET /api/users/:id — bitta",
            "POST /api/users — yaratish",
            "PUT /api/users/:id — yangilash",
            "DELETE /api/users/:id — o'chirish",
          ],
          hint: "express.json() bilan POST'da req.body ishlaydi.",
        },
        {
          id: 'backend-3-t3',
          title: "Logger middleware",
          description: "Har bir so'rovni log qiladigan middleware yozing",
          reward: 30,
          instructions: [
            "function logger(req, res, next)",
            "console.log(method, url, vaqt)",
            "next() chaqiring",
            "app.use(logger) bilan qo'shing",
            "Har bir so'rovda terminal'da ko'ring",
          ],
          hint: "middleware = (req, res, next) => { ...; next(); }",
        },
        {
          id: 'backend-3-t4',
          title: "Auth middleware",
          description: "Token tekshiruvchi middleware yarating",
          reward: 40,
          instructions: [
            "Authorization header tekshirilsin",
            "Token yo'q bo'lsa 401 qaytaring",
            "Token bo'lsa next()",
            "Himoyalangan route: /api/profile",
            "Bu route'ga himoya middleware qo'ying",
          ],
          hint: "app.get('/api/profile', authMiddleware, handler) — per-route middleware.",
        },
      ],
    },
    {
      id: 'backend-4',
      title: 'REST API va JSON bilan ishlash',
      description: "REST tamoyillari, HTTP statuslar, JSON API, CORS, validation",
      duration: 20,
      level: "O'rta",
      content: `REST (Representational State Transfer) — bu API yaratish uslubi (arxitektura qoidasi). 2000-yilda Roy Fielding taklif qilgan.

REST TAMOYILLARI

1) CLIENT-SERVER — mustaqil ajralish
2) STATELESS — har bir so'rov mustaqil (server eslamaydi)
3) CACHEABLE — javob keshlanishi mumkin
4) UNIFORM INTERFACE — bir xil interfeys
5) LAYERED SYSTEM — qatlamli arxitektura

REST — bu qat'iy standart emas, balki YO'NALTIRUVCHI QOIDA. Ko'p API'lar REST'ga yaqin, lekin to'liq emas.

ASOSIY QOIDALAR:

1) RESOURCE-BASED URLs
URL — resurs nomi (fe'l emas, ot):
✅ GET /api/users          — foydalanuvchilar ro'yxati
✅ GET /api/users/123       — bitta foydalanuvchi
✅ POST /api/users          — yangi yaratish
✅ PUT /api/users/123       — to'liq yangilash
✅ PATCH /api/users/123     — qisman
✅ DELETE /api/users/123    — o'chirish

❌ GET /api/getUsers        — fe'l noto'g'ri
❌ POST /api/createUser
❌ GET /api/users/delete/123

2) HTTP METODLAR MA'NOSI:

GET — o'qish (ma'lumot o'zgartirmaydi)
POST — yaratish
PUT — to'liq yangilash (resurs to'liq almashtiriladi)
PATCH — qisman yangilash
DELETE — o'chirish

3) HTTP STATUS KODLAR

2xx — Muvaffaqiyat:
200 OK — standart
201 Created — yaratildi (POST)
204 No Content — javob yo'q (DELETE)
202 Accepted — qabul qilindi (asinxron)

3xx — Qayta yo'naltirish:
301 Moved Permanently
302 Found
304 Not Modified

4xx — Client xatolari:
400 Bad Request — noto'g'ri so'rov
401 Unauthorized — autentifikatsiya kerak
403 Forbidden — ruxsat yo'q
404 Not Found — topilmadi
409 Conflict — ziddiyat (masalan, email band)
422 Unprocessable Entity — noto'g'ri ma'lumot
429 Too Many Requests — juda ko'p

5xx — Server xatolari:
500 Internal Server Error
502 Bad Gateway
503 Service Unavailable

BARCHA STATUSLAR UCHUN KONSTANTALAR:

const HTTP = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  SERVER_ERROR: 500,
};

res.status(HTTP.CREATED).json(user);

4) JSON FORMAT — standart javob

{
  "success": true,
  "data": {
    "id": 1,
    "ism": "Aziz",
    "email": "aziz@mail.uz"
  }
}

XATO JAVOBI:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Ism majburiy",
    "field": "ism"
  }
}

Ko'p xatolar:
{
  "success": false,
  "errors": [
    { "field": "ism", "message": "Ism kerak" },
    { "field": "email", "message": "Email noto'g'ri" }
  ]
}

LIST + PAGINATION:

{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}

5) PAGINATION

GET /api/users?page=1&limit=10
GET /api/users?page=2&limit=20

Backend:
app.get('/api/users', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;

  const data = users.slice(start, start + limit);
  res.json({
    data,
    pagination: {
      page,
      limit,
      total: users.length,
      pages: Math.ceil(users.length / limit),
    },
  });
});

6) FILTR, SORT, SEARCH

GET /api/users?role=admin
GET /api/users?sort=name
GET /api/users?sort=-createdAt
GET /api/users?search=aziz

app.get('/api/users', (req, res) => {
  let result = [...users];

  if (req.query.role) {
    result = result.filter(u => u.role === req.query.role);
  }

  if (req.query.search) {
    const s = req.query.search.toLowerCase();
    result = result.filter(u => u.ism.toLowerCase().includes(s));
  }

  if (req.query.sort) {
    const field = req.query.sort.replace('-', '');
    const dir = req.query.sort.startsWith('-') ? -1 : 1;
    result.sort((a, b) => a[field] > b[field] ? dir : -dir);
  }

  res.json(result);
});

7) VALIDATION — MAJBURIY!

XATO YONDASHUV:
app.post('/api/users', (req, res) => {
  users.push(req.body);  // hech qanday tekshiruv yo'q!
  res.json(req.body);
});

XAVFLI! Foydalanuvchi istalgan narsa yuborishi mumkin.

TO'G'RI:
app.post('/api/users', (req, res) => {
  const { ism, email, yosh } = req.body;
  const errors = [];

  if (!ism || ism.length < 2) {
    errors.push({ field: 'ism', message: 'Ism kamida 2 belgi' });
  }

  if (!email || !/\\S+@\\S+\\.\\S+/.test(email)) {
    errors.push({ field: 'email', message: 'Email noto\\'g\\'ri' });
  }

  if (yosh && (yosh < 16 || yosh > 100)) {
    errors.push({ field: 'yosh', message: 'Yosh 16-100 orasida' });
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const yangi = { id: Date.now(), ism, email, yosh };
  users.push(yangi);

  res.status(201).json({ success: true, data: yangi });
});

YAXSHIROQ: Zod yoki Joi kutubxonalari

const { z } = require('zod');

const schema = z.object({
  ism: z.string().min(2),
  email: z.string().email(),
  yosh: z.number().min(16).max(100).optional(),
});

app.post('/api/users', (req, res) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.issues });
  }
  // result.data — tozalanган
});

8) CORS — MUHIM!

Brauzer xavfsizlik siyosati: bir domen boshqa domendan so'rov qilsa bloklaydi.

Frontend: http://localhost:5173
Backend: http://localhost:3000

Brauzer: 'CORS error'

Yechim — backend CORS header'lar qo'shadi:

const cors = require('cors');
app.use(cors());  // hamma domenga ruxsat

// Yoki aniq domenlar:
app.use(cors({
  origin: ['http://localhost:5173', 'https://mening-saytim.uz'],
  credentials: true,
}));

CORS qanday ishlaydi:
1) Brauzer — OPTIONS so'rov yuboradi (preflight)
2) Server — ruxsat beradi
3) Brauzer — asosiy so'rov

9) XAVFSIZLIK

HELMET — headers:
const helmet = require('helmet');
app.use(helmet());

RATE LIMIT:
const rateLimit = require('express-rate-limit');
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 daqiqa
  max: 100,                   // 100 ta so'rov
}));

MASLAHATLAR:
1) SQL Injection — prepared statements
2) XSS — HTML escape
3) CSRF — token
4) HECH QACHON foydalanuvchi ma'lumotini trust qilmang
5) Parollar bcrypt bilan hashlansin
6) JWT secret kuchli bo'lsin

10) API VERSIONING

GET /api/v1/users
GET /api/v2/users

Nega? Eski API'ni buzmaslik. Yangi versiyada o'zgartirish xavfsiz.

AMALIY MISOl — TO'LIQ API

const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

let users = [...];

app.get('/api/v1/users', (req, res) => {
  res.json({ success: true, data: users });
});

app.post('/api/v1/users', (req, res) => {
  const { ism, email } = req.body;

  const errors = [];
  if (!ism) errors.push({ field: 'ism', message: 'Kerak' });
  if (!email) errors.push({ field: 'email', message: 'Kerak' });

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  const yangi = { id: Date.now(), ism, email };
  users.push(yangi);

  res.status(201).json({ success: true, data: yangi });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, error: { message: 'Server xatosi' } });
});

app.listen(3000);

XULOSA

• REST — API uslubi
• Resource-based URLs
• HTTP metodlari to'g'ri ishlatilsin
• Status kodlar — to'g'ri
• JSON formati — konsistent
• Validation — MAJBURIY
• Pagination — foydali
• CORS — frontend uchun kerak
• Helmet, rate limit — xavfsizlik
• API versioning — /api/v1/`,
      tasks: [
        {
          id: 'backend-4-t1',
          title: "REST API — CRUD + status",
          description: "Status kodlar bilan to'liq REST API",
          reward: 25,
          instructions: [
            "GET — 200 (yoki 404)",
            "POST — 201",
            "PUT — 200",
            "DELETE — 204",
            "Validation xatolari — 400",
          ],
          hint: "res.status(201).json({...}); — status code qaytaring.",
        },
        {
          id: 'backend-4-t2',
          title: "Validation qo'shing",
          description: "POST'da ma'lumotni tekshiring",
          reward: 35,
          instructions: [
            "ism bo'sh bo'lmasin (min 2 belgi)",
            "email to'g'ri format bo'lsin",
            "Xatolar massivda qaytarilsin",
            "400 status bilan",
          ],
          hint: "const errors = []; if (!ism) errors.push(...); if (errors.length) return res.status(400)...",
        },
        {
          id: 'backend-4-t3',
          title: "CORS qo'shing",
          description: "Frontend'dan so'rov qilish imkonini bering",
          reward: 25,
          instructions: [
            "npm install cors",
            "app.use(cors())",
            "React ilovadan fetch qiling",
            "CORS error bo'lmasin",
          ],
          hint: "app.use(cors()) — hamma domenga ruxsat.",
        },
        {
          id: 'backend-4-t4',
          title: "Pagination va filtr",
          description: "?page=&limit=&search= bilan API",
          reward: 40,
          instructions: [
            "GET /api/users?page=1&limit=10",
            "Slice bilan pagination",
            "?search= bilan qidiruv",
            "?sort= bilan saralash",
            "Javobda pagination obyekti",
          ],
          hint: "const page = parseInt(req.query.page) || 1; const limit = parseInt(req.query.limit) || 10;",
        },
      ],
    },
    {
      id: 'backend-5',
      title: "Authentication, JWT va deployment",
      description: "JWT authentication, bcrypt, tokens va server deploy (Render, Railway)",
      duration: 25,
      level: "Yuqori",
      content: `AUTHENTICATION — bu foydalanuvchi kim ekanligini aniqlash. Authorization — nima qilishga ruxsati borligini tekshirish.

PAROLNI SAQLASH — XAVFSIZLIK

❌ XATO: parolni ochiq saqlash
user = { email: 'a@mail.uz', parol: '12345' }

Agar DB buzilsa — barcha parollar o'g'irlanadi!

✅ TO'G'RI: parolni hashlash
const bcrypt = require('bcryptjs');

const hash = await bcrypt.hash(parol, 10);
// $2a$10$N9qo8uLOickgx2ZMRZo...

Hashing — qaytarib bo'lmaydigan shifrlash (one-way). Parolni bilasiz, lekin hash'dan parolni topib bo'lmaydi.

LOGIN TEKSHIRISH:
const togri = await bcrypt.compare(kiritilganParol, saqlanganHash);
if (!togri) {
  return res.status(401).json({ xato: 'Parol noto\\'g\\'ri' });
}

NEGA BCRYPT?
• Sekin (brute force qiyin)
• Salt (har hash unikal)
• Standart, ishonchli

JWT — JSON WEB TOKEN

JWT — bu foydalanuvchi ma'lumotlarini xavfsiz uzatish usuli. 3 qismdan iborat:

HEADER.PAYLOAD.SIGNATURE
eyJhbGc... .eyJzdWI... .SflKxwRJ

• HEADER — algoritm (HS256)
• PAYLOAD — ma'lumotlar (userId, role, exp)
• SIGNATURE — imzo (maxfiy kalit bilan)

Login jarayoni:
1) Foydalanuvchi login/parol yuboradi
2) Server tekshiradi, JWT yaratadi
3) Client JWT'ni saqlaydi (localStorage/cookie)
4) Har so'rovda Authorization header'da yuboradi
5) Server JWT'ni tekshiradi

JWT YARATISH:

const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { userId: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

JWT TEKSHIRISH:

try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  // decoded = { userId, role, iat, exp }
} catch (e) {
  // Token noto'g'ri yoki muddati tugagan
}

JWT_SECRET — JUDA MAXFIY!

.env:
JWT_SECRET=super-uzun-va-tasodifiy-string-bu-yerda

Agar JWT_SECRET oshkor bo'lsa — istalgan foydalanuvchi o'zini admin qila oladi.

Auth middleware:
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ xato: 'Token kerak' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ xato: 'Token noto\'g\'ri' });
  }
}

// Ishlatish:
app.get('/api/profile', auth, (req, res) => {
  res.json({ user: req.user });
});

TO'LIQ AUTH SYSTEM

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

const users = [];

// REGISTER
app.post('/api/register', async (req, res) => {
  const { ism, email, parol } = req.body;

  if (!ism || !email || !parol) {
    return res.status(400).json({ xato: 'Barcha maydonlar kerak' });
  }

  const mavjud = users.find(u => u.email === email);
  if (mavjud) {
    return res.status(409).json({ xato: 'Email band' });
  }

  const hash = await bcrypt.hash(parol, 10);
  const user = {
    id: users.length + 1,
    ism,
    email,
    parol: hash,
    role: 'user',
  };

  users.push(user);

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.status(201).json({
    token,
    user: { id: user.id, ism: user.ism, email: user.email },
  });
});

// LOGIN
app.post('/api/login', async (req, res) => {
  const { email, parol } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ xato: 'Email yoki parol noto\\'g\\'ri' });
  }

  const togri = await bcrypt.compare(parol, user.parol);
  if (!togri) {
    return res.status(401).json({ xato: 'Email yoki parol noto\\'g\\'ri' });
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({
    token,
    user: { id: user.id, ism: user.ism, email: user.email, role: user.role },
  });
});

// PROTECTED
function auth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ xato: 'Token kerak' });
  }

  try {
    req.user = jwt.verify(auth.slice(7), process.env.JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ xato: 'Token noto\'g\'ri' });
  }
}

app.get('/api/profile', auth, (req, res) => {
  const user = users.find(u => u.id === req.user.userId);
  res.json({ ism: user.ism, email: user.email, role: user.role });
});

// Role-based access
function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ xato: 'Admin huquqi kerak' });
  }
  next();
}

app.delete('/api/users/:id', auth, adminOnly, (req, res) => {
  // Faqat adminlar uchun
  res.json({ ok: true });
});

app.listen(3000);

FRONTEND TOMON (React):

// Login
async function login(email, parol) {
  const res = await fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, parol }),
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem('token', data.token);
    return data.user;
  }
  throw new Error(data.xato);
}

// Protected so'rov
async function profile() {
  const token = localStorage.getItem('token');

  const res = await fetch('http://localhost:3000/api/profile', {
    headers: {
      'Authorization': \`Bearer \${token}\`,
    },
  });

  if (res.status === 401) {
    // Token muddati tugagan — login sahifasiga
    window.location.href = '/login';
    return;
  }

  return res.json();
}

TOKEN SAQLASH: localStorage vs HttpOnly cookie

localStorage:
✅ Simple
❌ XSS xavfi (JS o'qiy oladi)

HttpOnly cookie:
✅ XSS xavfsizroq
❌ CSRF'ga qarshi himoya kerak

ZAMONAVIY YONDASHUV:
• Access token — qisqa muddatli (15 daqiqa), memory'da
• Refresh token — uzoq (7 kun), HttpOnly cookie

DEPLOYMENT

LOYIHANI TAYYORLASH:

1) .env (production):
NODE_ENV=production
PORT=3000
JWT_SECRET=kuchli-random
DATABASE_URL=...
CORS_ORIGIN=https://mening-saytim.uz

2) package.json:
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}

3) .gitignore:
node_modules/
.env
*.log

4) Git:
git add .
git commit -m "Ready for deploy"
git push

HOSTING XIZMATLARI:

RENDER.COM (bepul):
1) GitHub bilan ulang
2) "New Web Service"
3) Repo tanlang
4) Build: npm install
5) Start: npm start
6) Environment variables qo'shing
7) Deploy!

RAILWAY.APP (bepul limit):
1) railway login
2) railway init
3) railway up

VERCEL / NETLIFY (frontend uchun):
• Frontend — Vercel
• Backend — Render
• Database — MongoDB Atlas / Neon (Postgres)
• Fayllar — Cloudinary / AWS S3

MUHIMMASALALAR

1) CORS — production domen:
app.use(cors({
  origin: 'https://mening-saytim.uz',
  credentials: true,
}));

2) PORT — process.env.PORT ishlatilsin:
const PORT = process.env.PORT || 3000;

3) LOGS — console.log olib tashlansin:
if (process.env.NODE_ENV === 'development') console.log(...);

4) DATABASE — production DB ishlatilsin:
DATABASE_URL=postgres://prod...

5) HTTPS — hosting avtomatik beradi

6) HEALTH CHECK:
app.get('/health', (req, res) => res.json({ status: 'ok' }));

XULOSA

• bcrypt — parol hashing
• JWT — autentifikatsiya
• Authorization header: Bearer token
• Auth middleware — himoya
• Role-based access — admin/user
• Frontend: fetch + token
• Deployment: Render, Railway, Vercel
• Environment o'zgaruvchilar
• Xavfsizlik — birinchi o'rinda
• Production config alohida`,
      tasks: [
        {
          id: 'backend-5-t1',
          title: "bcrypt bilan parolni hashlang",
          description: "Parolni hashlash va tekshirish",
          reward: 25,
          instructions: [
            "npm install bcryptjs",
            "Parolni bcrypt.hash bilan hashlash",
            "bcrypt.compare bilan tekshirish",
            "Natijalarni console.log qiling",
          ],
          hint: "const hash = await bcrypt.hash('1234', 10); — 10 = rounds.",
        },
        {
          id: 'backend-5-t2',
          title: "JWT yarating va tekshiring",
          description: "JWT token yarating va decode qiling",
          reward: 35,
          instructions: [
            "npm install jsonwebtoken",
            "jwt.sign bilan token yarating",
            "jwt.verify bilan tekshiring",
            "expiresIn: '7d' qo'shing",
          ],
          hint: "const token = jwt.sign({ userId: 1 }, 'secret', { expiresIn: '7d' });",
        },
        {
          id: 'backend-5-t3',
          title: "To'liq auth system",
          description: "Register, login, profile endpointlar",
          reward: 45,
          instructions: [
            "POST /api/register (bcrypt)",
            "POST /api/login (JWT)",
            "GET /api/profile (auth middleware)",
            "Token tekshirilsin",
            "Xatolar to'g'ri qaytarilsin",
          ],
          hint: "Register → hash → save. Login → verify → JWT. Profile → verify JWT.",
        },
        {
          id: 'backend-5-t4',
          title: "Render'ga deploy qiling",
          description: "Loyihangizni onlayn qiling",
          reward: 50,
          instructions: [
            "GitHub'ga push qiling",
            "Render.com'da yangi Web Service",
            "Build: npm install, Start: npm start",
            "Environment variables qo'shing",
            "Deploy tugmasini bosing",
            "URL'ni sinab ko'ring",
          ],
          hint: "render.com → New → Web Service → GitHub repo → Deploy.",
        },
      ],
    },
  ],
};

export const getLessonById = (categoryId, lessonId) => {
  const lessons = LESSONS_BY_CATEGORY[categoryId] || [];
  return lessons.find((l) => l.id === lessonId) || null;
};

export const getCategoryLessons = (categoryId) => {
  return LESSONS_BY_CATEGORY[categoryId] || [];
};

export const getTotalLessonsCount = () => {
  return Object.values(LESSONS_BY_CATEGORY).reduce((sum, list) => sum + list.length, 0);
};

export const getTotalTasksCount = () => {
  return Object.values(LESSONS_BY_CATEGORY).reduce((sum, list) => {
    return sum + list.reduce((s, l) => s + (l.tasks?.length || 0), 0);
  }, 0);
};

export const getTotalCoinsAvailable = () => {
  return Object.values(LESSONS_BY_CATEGORY).reduce((sum, list) => {
    return (
      sum +
      list.reduce((s, l) => {
        return s + (l.tasks || []).reduce((ts, t) => ts + (t.reward || 0), 0);
      }, 0)
    );
  }, 0);
};

export const getCategoryStats = (categoryId) => {
  const lessons = LESSONS_BY_CATEGORY[categoryId] || [];
  const totalTasks = lessons.reduce((s, l) => s + (l.tasks?.length || 0), 0);
  const totalCoins = lessons.reduce(
    (s, l) => s + (l.tasks || []).reduce((ts, t) => ts + (t.reward || 0), 0),
    0
  );
  const totalDuration = lessons.reduce((s, l) => s + (l.duration || 0), 0);

  return {
    lessonCount: lessons.length,
    totalTasks,
    totalCoins,
    totalDuration,
  };
};

export const getAllLessons = () => {
  const result = [];
  Object.entries(LESSONS_BY_CATEGORY).forEach(([categoryId, lessons]) => {
    lessons.forEach((lesson) => {
      result.push({ ...lesson, categoryId });
    });
  });
  return result;
};