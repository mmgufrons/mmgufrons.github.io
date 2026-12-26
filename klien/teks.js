/* Teks Inggris halaman calon klien. Teks Indonesia ada langsung di klien/index.html.
   Dimuat sebelum assets/js/i18n.js, yang menggabungkannya ke kamus utama. */
(function () {
  var EN = {
    'klien.judul': 'Which problem is holding your business back? | Maulana Gufron',
    'klien.lewati': 'Skip to the list of problems',
    'klien.chip': 'For Business Owners',
    'klien.h1': 'Which problem is holding your business back?',
    'klien.lead': 'Pick the one closest to yours. Inside: what I do about it, what came of it for another business, and a WhatsApp message ready to send.',
    'klien.kerja': 'What I do',
    'klien.hasil': 'What came of it',
    'klien.wa': 'Talk about this on WhatsApp',

    'klien.booking.q': 'My guests still book through someone else’s app.',
    'klien.booking.k': 'A booking site of your own: rooms or packages, prices, and a book button that goes straight to WhatsApp or a form. Comfortable to use on a phone.',
    'klien.booking.b': '3 sites live',
    'klien.booking.h': 'Swiss-Belcourt Bogor, TravelOne, and Roomora. Their guests see the rooms, the packages, and how to book on the business’s own site. Built at PT TSA.',
    'klien.booking.t': 'See Swiss-Belcourt Bogor',

    'klien.margin.q': 'Delivery app orders are busy, but the profit is thin.',
    'klien.margin.k': 'Recalculate the cost of every menu item, set a safe price before any discount, then build bundles and promos that still make money after the app’s cut.',
    'klien.margin.b': '4.8 stars on GoFood',
    'klien.margin.h': 'Stokmakan held that rating while it was operating in 2023, with promo prices calculated from the real cost of each item rather than guesswork.',
    'klien.margin.t': 'Read the Stokmakan story',

    'klien.stok.q': 'My cash is stuck in stock that does not sell.',
    'klien.stok.k': 'Read your sales data: what moves fast, who buys it, and what you should stop buying. You get one purchasing recommendation you can act on.',
    'klien.stok.b': 'Recommendation adopted by management',
    'klien.stok.h': 'At Toko Zoom, three months of sales data showed which laptops people wanted most. The recommendation shaped the next quarter’s stock purchase.',
    'klien.stok.t': 'Read the Toko Zoom story',

    'klien.manual.q': 'My team loses hours to recaps and data checks.',
    'klien.manual.k': 'A tool that follows how your team already works: lists, reminders, calculations, and messages that write themselves. It opens in the browser, nothing to install.',
    'klien.manual.b': '435 leads, cleaned and ready',
    'klien.manual.h': 'Cooperative records gathered and validated without paying for a database subscription. You can try the partner tracker from the same project right now.',
    'klien.manual.t': 'Try the partner tracker',

    'klien.cs.q': 'My admin keeps answering the same questions.',
    'klien.cs.k': 'Write the answers, the tone of voice, and the rules for handing a chat to a person, then test it all before your customers use it.',
    'klien.cs.b': 'Basic questions, no waiting',
    'klien.cs.h': 'The assistant at PT SMA answers basic transaction questions without an admin stepping in. Built with the IT team; the answers, rules, and testing were mine.',
    'klien.cs.t': 'See the case summary',

    'klien.ramai.q': 'Nobody knows my new place or event yet.',
    'klien.ramai.k': 'Find and approach local influencers, prepare the material for tenants and sponsors, then record what each partnership brought in.',
    'klien.ramai.b': 'About 1,500 visitors',
    'klien.ramai.h': 'And about Rp22 million in sponsorship at Festival Jajanan Kekinian, Bogor. The Spot Kuliner account grew from zero to 122 thousand followers (2024 archive). A team result.',
    'klien.ramai.t': 'Read the Spot Kuliner story',

    'klien.tampil.q': 'My business does not look convincing yet.',
    'klien.tampil.k': 'Logo, colours, menu, packaging, and content made as one family, so people recognise your business wherever they see it.',
    'klien.tampil.b': '“Far beyond my expectations.”',
    'klien.tampil.h': 'Diana, owner of Ratunya Kebab Burger, on a design process that was quick and followed what she asked for.',
    'klien.tampil.t': 'See Ratunya Kebab Burger',

    'klien.lain.q': 'Mine is not on this list.',
    'klien.lain.k': 'Tell me about it in a few sentences. If it is outside what I can do well, I will say so.',

    'klien.langkah': 'After you send the message',
    'klien.l1': 'Tell me the situation',
    'klien.l1k': 'A few sentences or a photo is enough. No need to prepare a document.',
    'klien.l2': 'You get a written proposal',
    'klien.l2k': 'What gets done, how long it takes, what it costs, and how many revisions are included.',
    'klien.l3': 'Work starts once you agree',
    'klien.l3k': 'You see progress along the way, not only at the end.',

    'klien.siapa': 'Who does the work',
    'klien.siapa.k': 'Maulana Gufron. Working on brand identity and promotion since 2018, then two years at PT Solusi Mitra Aplikasi, most recently as Marketing & Business Coordinator. Strategy, design, and websites are done by the same person, so nothing gets lost in between.',
    'klien.siapa.t': 'See the full portfolio',
    'klien.siapa.hr': 'Hiring? The full portfolio lists roles, scope, and evidence.',

    'klien.layanan': 'Services and starting prices',
    'klien.layanan.k': 'everything on the card is included',
    'klien.layanan.c': 'Need more, such as an admin panel, online payment, or packaging design? The cost is written in the proposal before any work starts.',
    'klien.mulai': 'from',
    'klien.jasa.wa': 'Ask about this service',

    'klien.kaki.hub': 'Portfolio Hub',
    'klien.kaki.growth': 'Growth Marketing & Case Studies',
    'klien.kaki.desain': 'Design & Web Gallery',
  };
  var E = window.PORTO_I18N_EXTRA = window.PORTO_I18N_EXTRA || {};
  E.en = Object.assign(E.en || {}, EN);
  // Teks Indonesia dibaca dari halamannya sendiri, jadi hanya ada satu salinan.
  E.id = E.id || {};
  document.querySelectorAll('[data-i18n^="klien."]').forEach(function (el) { E.id[el.getAttribute('data-i18n')] = el.innerHTML; });
  E.id['klien.judul'] = document.title;
})();
