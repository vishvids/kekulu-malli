// ==========================================
// KAKULU MALLI - CORE CLIENT APPLICATION
// PURE JS CLIENT IMPLEMENTATION
// ==========================================

// 1. ORIGINAL CORE PRODUCT DATA
const PRODUCTS = [
  {
    id: 'fresh-white-mushrooms',
    name: 'Fresh White Mushrooms',
    category: 'mushrooms',
    categoryLabel: 'Mushrooms',
    weightOptions: ['200g'],
    priceLKR: { '200g': 200 },
    description: 'Freshly harvested button mushrooms grown organically in climate-tuned tunnels.',
    longDescription: 'Our signature white button mushrooms are picked daily at dawn to guarantee optimal crisp texture and nutritional count. Grown entirely naturally on high-quality organic substrates inside climate-controlled structures in Sri Lanka, completely free from toxic chemical fertilizers. Premium choice for curries, stir-fries, and healthy salads.',
    benefits: [
      'Rich in Vitamin D and B-Complex formulas',
      'Packed with immune-boosting natural antioxidants',
      'Low calorie, high protein structure for optimum fitness',
      'Harvested fresh daily and dispatched directly'
    ],
    usage: 'Perfect replacement for meats in curries, stir-fries, garlic sauté, soups, rice, or pasta dishes.',
    imagePlaceholder: 'mushroom-fresh'
  },
  {
    id: 'dehydrated-mushrooms',
    name: 'Dehydrated Mushrooms',
    category: 'dehydrated',
    categoryLabel: 'Dehydrated',
    weightOptions: ['45g'],
    priceLKR: { '45g': 300 },
    description: 'Hygienically machine-dried premium mushrooms with rich concentrated flavors.',
    longDescription: 'Our organically grown white button mushrooms, gently stripped of humidity via precision dehydration machines to lock in deep earthy flavors. A valuable store-cupboard essential for any gourmet kitchen, storing beautifully for months without any artificial preservatives. Rehydrates within minutes in warm water.',
    benefits: [
      'Stores safely for up to 12 months with no chemicals added',
      'Intensified savory flavor with deep earthy notes',
      '95% vitamin and mineral active compounds preserved',
      'Swells back to natural size upon hydration'
    ],
    usage: 'Soak in lukewarm water for 15 minutes before adding to your favorite gravies, risottos, or soups.',
    imagePlaceholder: 'mushroom-dehydrated'
  },
  {
    id: 'dehydrated-jack',
    name: 'Dehydrated Jackfruit',
    category: 'dehydrated',
    categoryLabel: 'Dehydrated',
    weightOptions: ['100g'],
    priceLKR: { '100g': 400 },
    description: 'Natural, mature jackfruit pods (Kos) dried cleanly for traditional island curries.',
    longDescription: 'Jackfruit is Sri Lanka’s revered staple food. We handpick firm, mature golden jackfruit bulbs, wash away sap, slice evenly, and dehydrate. Enjoy a rich, filling traditional bowl without the tedious, sticky hands-on peeling and cleaning process.',
    benefits: [
      'Extremely high dietary fiber and prebiotics',
      'Low Glycemic Index (GI) carbohydrate profile',
      'Ready-to-cook, saves heavy kitchen prepping hours',
      'Zero artificial yellow colourants or bleaches'
    ],
    usage: 'Rehydrate in warm water for 25 minutes, then cook with roasted curry powder, coconut milk, and spices for an authentic Kos curry.',
    imagePlaceholder: 'jack-dehydrated'
  },
  {
    id: 'dehydrated-mango',
    name: 'Dehydrated Mango',
    category: 'dehydrated',
    categoryLabel: 'Dehydrated',
    weightOptions: ['100g'],
    priceLKR: { '100g': 300 },
    description: 'Delectable sweet local mango slices. No added sugar, colors, or chemical sulfites.',
    longDescription: 'Harvested from tree-ripened Sri Lankan mango orchards, carefully washed, hand-sliced, and dehydrated gently. Preserves the elegant natural golden color, chewy texture, and intensely sweet tropical fruit aromatics without any artificial sulfur treatment or sugary syrup coatings.',
    benefits: [
      '100% pure fruit - zero added refined sugar or cane syrup',
      'Abundant in digestive enzymes and Vitamin A & C',
      'Clean natural energy snack for kids and work commutes',
      'Securely sealed to lock in rich, chewy tropical flavors'
    ],
    usage: 'Great straight out of the package as a nutritious snack, or sliced over morning granola, oatmeal, or organic yogurt.',
    imagePlaceholder: 'mango-dehydrated'
  },
  {
    id: 'dehydrated-polos',
    name: 'Dehydrated Polos',
    category: 'dehydrated',
    categoryLabel: 'Dehydrated',
    weightOptions: ['70g'],
    priceLKR: { '70g': 350 },
    description: 'Gourmet baby jackfruit slices (Polos) prepared for compiling creamy Sri Lankan curries.',
    longDescription: 'Indulge in the true authentic taste of Polos Ambula (baby jackfruit curry) anytime! We select tender baby green jackfruits, peel away the thick spikes carefully, slice the succulent white flesh, and dry. Retains the dense fiber, texture, and natural juices perfectly.',
    benefits: [
      'Dense in organic fiber and vital trace minerals',
      'The ultimate meat substitute for vegan dishes',
      'Stores seamlessly without refrigeration',
      'No added food sulfites or bleach chemicals'
    ],
    usage: 'Soak in salted water for 25 minutes. Cook slow with roasted curry powder, goraka, garlic, ginger, and thick coconut cream.',
    imagePlaceholder: 'polos-dehydrated'
  },
  {
    id: 'dehydrated-del',
    name: 'Dehydrated Breadfruit',
    category: 'dehydrated',
    categoryLabel: 'Dehydrated',
    weightOptions: ['100g'],
    priceLKR: { '100g': 400 },
    description: 'Sri Lankan garden-fresh seasonal breadfruit (Del), cleaned and dried for creamy gravies.',
    longDescription: 'Breadfruit is a seasonal treasure enjoyed for its creamy, buttery, and block-starchy taste in Sri Lanka. Since nature limits its season to brief windows, Kakulu Malli brings you premium dehydrated Del. Hand-de-sapped, sliced, and dehydrated, so you can enjoy local Del curry all year round.',
    benefits: [
      'Enables gourmet breadfruit dining even in the off-season',
      'Thoroughly peeled and sliced for rapid zero-mess culinary steps',
      'Pristine source of potassium, dietary fiber, and healthy starches',
      'Sourced transparently from local village home-gardens'
    ],
    usage: 'Rehydrate in warm salted water for 20-30 minutes, then fry or cook with spices and rich coconut milk for a traditional Sri Lankan Del Curry.',
    imagePlaceholder: 'del-dehydrated'
  },
  {
    id: 'banana-chips',
    name: 'Crispy Banana Chips',
    category: 'snacks',
    categoryLabel: 'Snacks',
    weightOptions: ['60g'],
    priceLKR: { '60g': 250 },
    description: 'Crispy local Ambul banana chips kettle-fried in pure coconut oil with sea salt & pepper.',
    longDescription: 'Our banana chips are a Sri Lankan artisanal masterpiece. Sourced from sour-sweet Ambul banana crops, hand-sliced into thin circular wafers, and kettle-fried in 100% pure coconut oil. Seasoned with hand-harvested sea salt and crushed back-garden black pepper.',
    benefits: [
      'Fried exclusively in 100% pure local coconut oil',
      'Zero synthetic flavour enhancers or preservatives',
      'Scrumptious, crunchy, light sweet & peppery punch',
      'Direct-support channel for rural small-holder farmers'
    ],
    usage: 'Satisfy your afternoon cravings with a clean Ceylon tea pairing, or use as a crispy snack topping for meals.',
    imagePlaceholder: 'banana-chips'
  }
];

// 2. DICTIONARIES FOR MULTILINGUAL TRANSLATION (EN / SI)
const dictionaryEn = {
  pureNaturalTaste: 'Pure Natural Taste',
  guaranteedPremium: 'Guaranteed Premium Quality',
  heroBannerTextPart1: 'PURE',
  heroBannerTextPart2: 'NATURAL',
  heroBannerTextPart3: 'TASTE.',
  heroDescription: 'Elite climate-controlled Fresh White Mushrooms, machine-dehydrated local tropical crops, and crispy hand-seasoned snacks delivered straight from nature to your gourmet Sri Lankan kitchen.',
  exploreAllItems: 'Explore All Items',
  orderViaPickMe: 'Order via PickMe',
  pure100: '100% PURE',
  noAddedSugars: 'No Added Sugars or Preservatives',
  noAddedSugarsDesc: 'Processed using certified clean food dehydration machines to preserve natural sweet aromas and cellular structural vitamins.',
  
  valPropTagline: '01. Forest to Table',
  valPropTitle: "CRAFTING NATURE'S BEST",
  valPropDesc: 'At Kakulu Malli, we marry traditional Sri Lankan harvesting heritage with state-of-the-art hygiene standards.',
  valProp1Title: '100% Organic Substrates',
  valProp1Desc: 'Our mushrooms are bred on natural organic substrates and compost with zero artificial growth hormones or chemical pesticides.',
  valProp2Title: 'Machine Dehydration',
  valProp2Desc: 'Mangoes, breadfruit (del), and jack segments are carefully sliced and dehydrated in pure chambers utilizing gentle food dehydrator machinery for concentrated punchy flavor.',
  valProp3Title: 'Strict Hygiene Standards',
  valProp3Desc: 'Every package is thoroughly washed, sliced, and sealed under expert clean-room conditions, keeping out contaminants and guaranteeing pristine shelf life.',
  
  featuredTagline: '02. Selected Favorites',
  featuredTitle: 'CUSTOMER FAVORITES',
  seeFullCatalog: 'See Full Catalog',
  priceStartsFrom: 'Starts From',
  
  pickMeCarrierTagline: '03. Instant Sri Lankan Express',
  pickMeCarrierTitle: 'CRAVING FRESHNESS? ORDER ON PICKME FOOD!',
  pickMeCarrierDesc: 'No endless wait times. We have collaborated with PickMe Food Sri Lanka so our delicious organic culinary items go from packaging bins straight to your curry pan within minutes.',
  pickMeGuideBtn: 'PickMe Guide',
  
  reviewBadge: '5.0 REVIEW',
  reviewQuote: '"Kakulu Malli\'s Dehydrated Del (Breadfruit) is an absolute game-changer. My family loves breadfruit curry, but it is impossible to buy fresh and peel during the off-season. Rehydrating Kakulu Malli\'s Del took less than 20 minutes, and the flavor in our coconut gravy was absolutely creamy and pristine. Super easy to order on PickMe!"',
  reviewerName: 'Nisansala Jayasinghe',
  reviewerTitle: 'Home Culinary Expert • Colombo, Sri Lanka',
  
  prodHeaderTag: 'Premium Fresh and Dried Goods',
  prodHeaderTitle: 'Our Gourmet Catalog',
  prodHeaderDesc: 'Order 100% natural mushrooms cultivated organically, vacuum-sealed gourmet dehydrated fruits, traditional Del/Jack curries base, and Ambul banana snacks.',
  disclaimerTitle: 'PickMe Fresh Stock Disclaimer',
  disclaimerDesc: 'Kakulu Malli preserves strict seasonal freshness! If you find any item currently labeled as out-of-stock inside the PickMe Sri Lanka application, we might be dehydrating a fresh batch using our dehydration machines. Feel free to contact us via WhatsApp (+94 77 248 1902) for special advance orders or direct assistance!',
  
  carrierNo1: "Sri Lanka's No. 1 Carrier",
  stepByStepTitle: 'Order via PickMe Food',
  activeBannerNotes: 'Accepting Orders Now',
  instructionsTitle: 'How to Place Your Order',
  pickMeStep1Title: 'Open PickMe App',
  pickMeStep1Desc: 'Unlock your smartphone and launch the official PickMe application. Set your location marker to your delivery address in Sri Lanka (Colombo, Gampaha, Kandy, or surrounding suburbs).',
  pickMeStep2Title: "Navigate to 'Food'",
  pickMeStep2Desc: "Tap on the Food category tile on your application's homepage to access local culinary merchants and specialty markets.",
  pickMeStep3Title: 'Search for "Kakulu Malli"',
  pickMeStep3Desc: 'Type Kakulu Malli inside the search bar. Tap our merchant banner to launch our verified live-stock catalog.',
  pickMeStep4Title: 'Select Options & Checkout',
  pickMeStep4Desc: 'Select your package size of choice, add items directly to your PickMe carriage, and click Place Order for door-to-door dispatch!',
  
  merchantStatus: 'Live Merchant Status',
  merchantName: 'Kakulu Malli Sri Lanka',
  merchantTypeLabel: 'Merchant Type',
  merchantTypeVal: 'Gourmet Fresh & Dried Specialist',
  dispatchLabel: 'Dispatch Speed',
  dispatchVal: 'Instant Express (15–40 mins)',
  rangeLabel: 'Delivery Range',
  rangeVal: 'Colombo & Outskirts',
  hoursLabel: 'Order Hours',
  hoursVal: '8:00 AM – 8:00 PM Daily',
  skipPlanningNote: 'Skip the manual planning entirely! Our live stock, real-time prices, and fast dispatch routing are automatically synced directly inside the PickMe carrier app.',
  orderViaPickMeFood: 'ORDER NOW ON PICKME FOOD',
  needPhoneAssistance: 'Need phone assistance? Call +94 77 248 1902',
  instantColomboTag: 'INSTANT COLOMBO & GAMPAHA AREA DEPLOYMENTS',
  activeBannerRight: 'Available right now on PickMe Food Sri Lanka search portal.',
  
  contactTagline: 'Get in Touch with Kakulu Malli',
  contactTitle: "We'd Love to Hear From You",
  contactDesc: 'Have wholesale inquiries, bulk dehydrated fruit requests, or questions regarding our instant PickMe coverage? Drop us a line—we respond fast.',
  officeTitle: 'Operations Office',
  officeDesc: 'Our packaging and delivery consolidation desk manages rapid fresh dispatches across Colombo and immediate Gampaha outskirts.',
  hqLabel: 'Distribution HQ',
  hqAddress: 'No. 118, Kandy Road, Kadawatha, Sri Lanka.',
  hotlineLabel: 'Direct Delivery Hotline',
  hotlineNum: '+94 77 248 1902',
  emailLabel: 'Email Inquiries',
  emailVal: 'hello@kakulumalli.com',
  supportHoursLabel: 'Support Hours',
  supportHoursVal: 'Monday – Sunday: 8:00 AM – 8:00 PM',
  lookingToBuyTitle: 'Looking to Buy Right Now?',
  lookingToBuyDesc: 'Wholesale inquiries can take up to 24 hours. For retail cravings of Fresh Button Mushrooms or crunchy Banana Chips to satisfy your evening snack time, search for **Kakulu Malli** on the PickMe Food app immediately!',
  launchPortal: 'Launch PickMe Sri Lanka portal',
  
  instantAssistance: 'INSTANT ASSISTANCE',
  whatsAppMainTitle: 'CONTACT KAKULU MALLI VIA WHATSAPP',
  whatsAppDesc: 'We have moved our contact point entirely onto WhatsApp to guarantee rapid, human support for all retail, wholesale, and distributor inquiries. Skip the forms and talk to us directly!',
  customerSupportNum: 'Customer Support Number',
  chatOnWhatsApp: 'CHAT ON WHATSAPP',
  whyWhatsApp: 'Why use WhatsApp?',
  why1: 'Direct updates on seasonal stocks',
  why2: 'Instant wholesale bulk quotes',
  why3: 'Custom packaging options',
  why4: 'Express regional dispatch help',
  replyTime: 'Normally replies in under 15 minutes during support hours.',
  
  navHome: 'Home',
  navProducts: 'Products',
  navAbout: 'About Us',
  navContact: 'Contact Us',
  orderOnPickMe: 'Order on PickMe',
  orderOnPickMeFood: 'Order on PickMe Food',
  
  nutritionalFacts: 'Nutritional & Sourcing Facts',
  closeBtn: 'CLOSE',
  benefitsHeader: 'Benefits & Sourcing Details',
  usageHeader: 'How to use / Culinary tips',
  viewDetails: 'View Details & Benefits',
  packageSize: 'Package Size Options',
  stdPrice: 'Live Price',
  activePack: 'ACTIVE PACK',
  footerDesc: 'Empowering culinary traditions with pure, hygienic, non-additive food alternatives. Cultivating Colombo\'s choice mushrooms and slow-dried local garden fruits.',
  footerRights: 'All rights reserved.',
  footerConnectTitle: 'Connect',
  footerConnectDesc: 'Ask us any questions on WhatsApp or social handles.',
  footerBannerNote: 'Order via Kakulu Malli on PickMe Food Sri Lanka!',
  footerSubLeft: 'Designed with premium focus on health, sustainability, and high-fidelity aesthetics.',
  footerSubRight: 'Sri Lanka, Indian Ocean.',
  card1Title: 'Machine Dehydration',
  card1Desc: 'By drying gently inside mechanical food dehydrator equipment, we lock in original taste, nutrition, and vitamins safely.',
  step1Title: 'Ethical Sourcing',
  step1Desc: 'We buy small-holder homegrown crops directly on fair-trade lines.',
  step3Title: 'Hygienic Purity Dry',
  step3Desc: 'Protected inside hygienic dehydration machinery, shielding from dust, moisture, and any organic pests.',
};

const dictionarySi = {
  pureNaturalTaste: 'නැවුම් පිරිසිදු දේශීය රසය',
  guaranteedPremium: 'ප්‍රමුඛතම ගුණාත්මකභාවය සහතිකයි',
  heroBannerTextPart1: 'නැවුම්',
  heroBannerTextPart2: 'කාබනික',
  heroBannerTextPart3: 'අස්වැන්න.',
  heroDescription: 'පාලනය කල උෂ්ණත්වයක් යටතේ සෞඛ්‍යාරක්ෂිතව වගා කරන ලද නැවුම් සුදු බිම්මල්, නවීන යන්ත්‍රානුසාරයෙන් වියළන ලද දේශීය පලතුරු සහ එළවළු, සහ පිරිසිදු පොල්තෙලෙන් බැද රස පදම් කළ කෙටි ආහාර ඔබගේ සුවිශේෂී මුළුතැන්ගෙයට දැන් ඉතා පහසුවෙන්.',
  exploreAllItems: 'සියලු භාණ්ඩ බලන්න',
  orderViaPickMe: 'PickMe හරහා ඇනවුම් කරන්න',
  pure100: '100% ස්වභාවිකයි',
  noAddedSugars: 'සීනි හෝ කල්තබා ගැනීමේ රසායනික ද්‍රව්‍ය අඩංගු නොවේ',
  noAddedSugarsDesc: 'ශරීරයට හිතකර ස්වභාවික පෝෂ්‍ය පදාර්ථ සහ සැබෑ සුවඳ එලෙසම සුරක්ෂිත වන පරිදි විශේෂිත වියළන යන්ත්‍ර මගින් සකසා ඇත.',
  
  valPropTagline: '01. වගා බිමේ සිට කෑම පිඟානට',
  valPropTitle: 'ස්වභාවධර්මයේ විශිෂ්ටතම දායාදය',
  valPropDesc: 'කකුළු මල්ලි වෙතින් සාම්ප්‍රදායික කෘෂිකාර්මික උරුමය, උසස් තාක්ෂණය සහ සෞඛ්‍යාරක්ෂිත ප්‍රමිතීන් සමග සුසංයෝගීව ඔබ වෙත ගෙන එයි.',
  valProp1Title: '100% කාබනික මාධ්‍යය',
  valProp1Desc: 'නිෂ්පාදනය සඳහා කිසිදු කෘතිම උත්තේජක හෝ රසායනික පළිබෝධනාශක භාවිත නොකරන අතර, ස්වභාවික කාබනික උපස්තර මත සීමිතව වගා කෙරේ.',
  valProp2Title: 'යන්ත්‍රානුසාරයෙන් වියළීම',
  valProp2Desc: 'අඹ, රටදෙල්, කොස් සහ පොලොස් පිරිසිදුව කපා, දූවිලි හා කෘමීන්ගෙන් තොරව, නවීන විජලන උපකරණ මගින් සියුම් උෂ්ණත්ව පාලනයකින් යුතුව වියළනු ලැබේ.',
  valProp3Title: 'දැඩි සෞඛ්‍යාරක්ෂිත ප්‍රමිති',
  valProp3Desc: 'සෑම පැකට්ටුවක්ම විෂබීජහරණය කළ ඇසුරුම් කාමර තුළ සෞඛ්‍යාරක්ෂිතව සෝදා, කපා, සහ වැකියුම් කර කල් තබා ගත හැකි සේ සකසා ඇත.',
  
  featuredTagline: '02. වඩාත් කැමති නිෂ්පාදන',
  featuredTitle: 'ගැනුම්කරුවන්ගේ තේරීම',
  seeFullCatalog: 'සම්පූර්ණ ලැයිස්තුව බලන්න',
  priceStartsFrom: 'අවම මිල',
  
  pickMeCarrierTagline: '03. වේගවත් දේශීය බෙදාහැරීම',
  pickMeCarrierTitle: 'නැවුම් බව අවශ්‍යද? PickMe Food හරහා ඇණවුම් කරන්න!',
  pickMeCarrierDesc: 'දීර්ඝ කාලයක් බලා සිට දින ගණන් පරණ වූ ආහාර වෙනුවට, PickMe Food ශ්‍රී ලංකා සමග අප ඇති කරගත් විශේෂ සබඳතාවය මත, නැවුම් අස්වැන්න පැය කිහිපයකින් නිවසටම ගෙන්වා ගත හැක.',
  pickMeGuideBtn: 'PickMe ඇණවුම් මඟපෙන්වීම්',
  
  reviewBadge: '5.0 ඇගයීම',
  reviewQuote: '"කකුළු මල්ලි වියළන ලද රටදෙල් යනු සැබවින්ම පුදුමාකාර නිෂ්පාදනයක්. මගේ පවුලේ අය රටදෙල් ව්‍යංජනයට බොහෝ සේ ආදරය කළත්, වාරයෙන් බැහැර කාලවලදී නැවුම් රටදෙල් සෙවීම ඉතා අපහසුයි. කකුළු මල්ලිගේ වියළන ලද රටදෙල් විනාඩි 20ක් වැනි කෙටි කාලයකදී පොඟවා සාමාන්‍ය පරිදි පිසීමට හැකි වූ අතර, පොල් කිරි සමග එහි රසය ඉතා විශිෂ්ටයි. PickMe හරහා ඇණවුම් කිරීමද ඉතා පහසුයි!"',
  reviewerName: 'නිසංසලා ජයසිංහ',
  reviewerTitle: 'ගෘහණිය සහ සූපවේදිනි • කොළඹ, ශ්‍රී ලංකාව',
  
  prodHeaderTag: 'පෝෂ්‍යදායී නැවුම් සහ වියළන ලද ද්‍රව්‍ය',
  prodHeaderTitle: 'අපගේ සුවිශේෂී නිෂ්පාදන පෙළ',
  prodHeaderDesc: 'කාබනිකව වගා කළ නැවුම් සුදු බිම්මල්, රසායනික කල්තබා ගැනීමේ ද්‍රව්‍යවලින් තොර සෞඛ්‍යාරක්ෂිතව වියළන ලද පොලොස්, කොස්, රටදෙල්, අඹ පෙති සහ රසවත් කෙටි කෑම ඇණවුම් කරන්න.',
  disclaimerTitle: 'PickMe අස්වැන්න පිළිබඳ දැනුම්දීම',
  disclaimerDesc: 'කකුළු මල්ලි නිෂ්පාදනවල පවතින සැබෑ සෘතුමය නැවුම් බව සුරැකීම සඳහා, යම් හෙයකින් PickMe ඇප් එක තුළ තොග අවසන් වී ඇති බව පෙන්වුවහොත්, අප අලුත් නිෂ්පාදනයක් වියළමින් පවතිනවා විය හැක. ඔබගේ විශේෂිත ඇණවුම් හෝ විමසීම් සඳහා WhatsApp දුරකථන අංකයට (+94 77 248 1902) සෘජුවම සම්බන්ධ වන්න!',
  
  carrierNo1: 'ශ්‍රී ලංකාවේ ප්‍රථම Delivery සේවාව',
  stepByStepTitle: 'PickMe Food හරහා ඇණවුම් කරන්නේ කෙසේද?',
  activeBannerNotes: 'ඇණවුම් භාර ගනු ලැබේ',
  instructionsTitle: 'පියවරෙන් පියවර ඇණවුම් කරන අයුරු',
  pickMeStep1Title: 'PickMe ඇප් එක විවෘත කරන්න',
  pickMeStep1Desc: 'ඔබගේ දුරකථනයේ PickMe ඇප් එක විවෘත කර ඇණවුම ලබා දීමට අවශ්‍ය ඔබගේ ශ්‍රී ලංකාවේ නිවැරදි නිවාස ලිපිනය සකසන්න.',
  pickMeStep2Title: "'Food' තීරුව වෙත පිවිසෙන්න",
  pickMeStep2Desc: 'දේශීය අවන්හල් සහ සුවිශේෂී වෙළඳසැල් සොයා ගැනීම සඳහා යෙදුමෙහි ප්‍රධාන පිටුවේ ඇති Food අයිකනය ස්පර්ශ කරන්න.',
  pickMeStep3Title: '"Kakulu Malli" ලෙස සොයන්න',
  pickMeStep3Desc: 'සෙවුම් තීරුවෙහි "Kakulu Malli" ලෙස ලියා සෙවුම් කරන්න. ඉන්පසු අපගේ වෙළඳ නාමය තෝරා පවතින සජීවී බඩු තොග වෙත පිවිසෙන්න.',
  pickMeStep4Title: 'භාණ්ඩ ප්‍රමාණය තෝරා ඇණවුම් කරන්න',
  pickMeStep4Desc: 'ඔබට අවශ්‍ය බර ප්‍රමාණයන් තෝරා, කරත්තයට එක් කර, ඇණවුම තහවුරු කරන්න. සැනෙකින් ඔබගේ නිවසටම බෙදාහරිනු ලැබේ!',
  
  merchantStatus: 'සජීවී වෙළඳ තත්ත්වය',
  merchantName: 'කකුළු මල්ලි ශ්‍රී ලංකා',
  merchantTypeLabel: 'ව්‍යාපාර වර්ගය',
  merchantTypeVal: 'ප්‍රමුඛතම නැවුම් සහ වියළි ආහාර විශේෂඥ',
  dispatchLabel: 'බෙදාහැරීමේ වේගය',
  dispatchVal: 'ඉතා වේගවත් (විනාඩි 15–40)',
  rangeLabel: 'බෙදාහරින ප්‍රදේශ',
  rangeVal: 'කොළඹ සහ තදාසන්න නගර',
  hoursLabel: 'ක්‍රියාත්මක වේලාවන්',
  hoursVal: 'දිනපතා පෙ.ව 8:00 සිට ප.ව 8:00 දක්වා',
  skipPlanningNote: 'අනවශ්‍ය කරදර වළක්වා ගන්න! අප සතු සජීවී බඩු තොග සහ සැබෑ මිල ගණන් PickMe Food ඇප් එක තුළ සැමවිටම යාවත්කාලීන කර ඇත.',
  orderViaPickMeFood: 'PICKME FOOD හරහා ඇණවුම් කරන්න',
  needPhoneAssistance: 'දුරකථන සහාය අවශ්‍යද? අමතන්න: +94 77 248 1902',
  instantColomboTag: 'කොළඹ සහ තදාසන්න ප්‍රදේශවලට ක්ෂණිකව ක්‍රියාත්මකයි',
  activeBannerRight: 'PickMe Food ශ්‍රී ලංකා යෙදවුම හරහා පහසුවෙන් ඇණවුම් කල හැක.',
  
  contactTagline: 'කකුළු මල්ලි සමග සම්බන්ධ වන්න',
  contactTitle: 'ඔබෙන් ඇසීමට අපි කැමැත්තෙමු',
  contactDesc: 'තොග වෙළඳාම, සුවිශේෂී ඇසුරුම් හෝ අපගේ PickMe බෙදාහැරීම් පිළිබඳව ගැටළු තිබේද? අපට පණිවිඩයක් එවන්න, අපි වහාම ප්‍රතිචාර දක්වන්නෙමු.',
  officeTitle: 'පාලන කාර්යාලය',
  officeDesc: 'අපගේ ඇසුරුම් සහ බෙදාහැරීම් මෙහෙයුම් කේන්ද්‍රස්ථානය කොළඹ සහ ගම්පහ අවට ප්‍රදේශවලට ක්ෂණික සේවාවක් සැපයීමට කැපවී සිටී.',
  hqLabel: 'ප්‍රධාන බෙදාහැරීමේ මධ්‍යස්ථානය',
  hqAddress: 'නො. 118, මහනුවර පාර, කඩවත, ශ්‍රී ලංකාව.',
  hotlineLabel: 'ක්ෂණික ඇමතුම් අංකය',
  hotlineNum: '+94 77 248 1902',
  emailLabel: 'විද්‍යුත් තැපෑල',
  emailVal: 'hello@kakulumalli.com',
  supportHoursLabel: 'සේවා සැපයීමේ වේලාවන්',
  supportHoursVal: 'සඳුදා සිට ඉරිදා දක්වා: පෙ.ව 8:00 - ප.ව 8:00',
  lookingToBuyTitle: 'දැන්ම මිලදී ගැනීමට අවශ්‍යද?',
  lookingToBuyDesc: 'තොග ගණන් විමසීම් සඳහා උපරිම පැය 24ක් ගත විය හැක. ඔබගේ දෛනික කුළුබඩු හෝ කෙටි ආහාර අවශ්‍යතා සඳහා PickMe Food ඇප් එක තුල **Kakulu Malli** ලෙස සෙවුම් කර වහාම ඇණවුම් කරන්න!',
  launchPortal: 'PickMe වෙබ් අඩවියට පිවිසෙන්න',
  
  instantAssistance: 'ක්ෂණික සහාය සේවාව',
  whatsAppMainTitle: 'WHATSAPP හරහා කකුළු මල්ලි අමතන්න',
  whatsAppDesc: 'ඔබගේ සෑම තොග මිලදී ගැනීමක්, ඇසුරුම් විස්තර සහ ගැටළුවක් සඳහාම සෘජු මානව ප්‍රතිචාර සහතික කිරීම පිණිස අපගේ සබඳතාවයන් WhatsApp වෙත යොමු කර ඇත. ප්‍රමාදයකින් තොරව සෘජුව අපව අමතන්න!',
  customerSupportNum: 'පාරිභෝගික සහාය අංකය',
  chatOnWhatsApp: 'WHATSAPP හරහා සම්බන්ධ වන්න',
  whyWhatsApp: 'WhatsApp භාවිත කිරීමේ වාසි:',
  why1: 'නව අස්වැන්න පිළිබඳ තොරතුරු වහා ලබා ගැනීම',
  why2: 'විශේෂ තොග මිල ගණන් ලබා ගැනීම',
  why3: 'අවශ්‍ය පරිදි ඇසුරුම් සකසා ගැනීම',
  why4: 'ප්‍රාදේශීය බෙදාහැරීම් සහාය ලබා ගැනීම',
  replyTime: 'සේවා වේලාවන්හිදී සාමාන්‍යයෙන් විනාඩි 15කට අඩු කාලයකින් පිළිතුරු සපයනු ලැබේ.',
  
  navHome: 'ප්‍රධාන පිටුව',
  navProducts: 'නිෂ්පාදන',
  navAbout: 'අප ගැන',
  navContact: 'සම්බන්ධ වන්න',
  orderOnPickMe: 'PickMe හරහා ගෙන්වන්න',
  orderOnPickMeFood: 'PickMe Food වෙතින් ඇණවුම් කරන්න',
  
  nutritionalFacts: 'පෝෂණ හා අස්වැන්න තොරතුරු',
  closeBtn: 'වසා දමන්න',
  benefitsHeader: 'පෝෂණ ගුණය සහ සෞඛ්‍ය හිතකර බව',
  usageHeader: 'භාවිතය සහ සූපශාස්ත්‍ර උපදෙස්',
  viewDetails: 'වැඩි විස්තර සහ පෝෂණ ගුණය',
  packageSize: 'පැකට්ටුවේ බර',
  stdPrice: 'සජීවී මිල',
  activePack: 'සක්‍රීය පැකට්ටුව',
  footerDesc: 'සාම්ප්‍රදායික දේශීය ආහාර රටාවන් සුරකිමින්, කිසිදු කෘතිම රසකාරක හෝ රසායනික කල්තබා ගැනීමේ ද්‍රව්‍යවලින් තොර සෞඛ්‍ය සම්පන්න නිෂ්පාදන කොළඹ ජනතාව වෙත ගෙන ඒමට අපි කැපවී සිටිමු.',
  footerRights: 'සියලුම හිමිකම් ඇවිරිණි.',
  footerConnectTitle: 'සම්බන්ධ සබඳතා',
  footerConnectDesc: 'WhatsApp හෝ අපගේ සමාජ මාධ්‍ය ගිණුම් ඔස්සේ ඕනෑම විමසීමක් සිදු කරන්න.',
  footerBannerNote: 'PickMe Food ශ්‍රී ලංකා ඔස්සේ කකුළු මල්ලි ඇණවුම් කරන්න!',
  footerSubLeft: 'දේශීය ගොවීන් සවිබල ගන්වමින්, සෞඛ්‍ය සම්පන්න සහ පරිසර හිතකාමී ප්‍රමිතීන්ට මුල් තැන දෙමින් සකසන ලදී.',
  footerSubRight: 'ශ්‍රී ලංකාව, ඉන්දියන් සාගරය.',
  card1Title: 'යන්ත්‍රානුසාරයෙන් වියළීම',
  card1Desc: 'අඹ, රටදෙල්, කොස් සහ පොලොස් පිරිසිදුව කපා, දූවිලි හා කෘමීන්ගෙන් තොරව, නවීන විජලන උපකරණ මගින් සියුම් උෂ්ණත්ව පාලනයකින් යුතුව වියළනු ලැබේ.',
  step1Title: 'දේශීය ගෘහස්ත වගාවන්',
  step1Desc: 'අපි ගෘහස්ථ වගාවන්ගෙන් කෙලින්ම කොස් සහ රටදෙල් ලබාගෙන ගොවීන්ට සාධාරණ ආදායමක් ලබා දෙන්නෙමු.',
  step3Title: 'විජලන යන්ත්‍ර මඟින් වියළීම',
  step3Desc: 'දූවිලි, තෙතමනය සහ කෘමීන්ගෙන් තොරව, 100% ආරක්ෂිතව සෞඛ්‍යාරක්ෂිත විජලන උපකරණ කාමර තුළ වියළනු ලැබේ.',
};

const productTranslationsSi = {
  'fresh-white-mushrooms': {
    name: 'නැවුම් සුදු බිම්මල්',
    categoryLabel: 'බිම්මල්',
    description: 'පාලනය කල උෂ්ණත්වයක් යටතේ සෞඛ්‍යාරක්ෂිතව වගා කරන ලද නැවුම් සුදු බිම්මල්.',
    longDescription: 'අපගේ සුවිශේෂී නැවුම් සුදු බිම්මල් උපරිම නැවුම්බව සහ පෝෂණය රඳවා ගැනීම සහතික කිරීම සඳහා දිනපතා අලුයම නෙලා ගනු ලැබේ. ශ්‍රී ලංකාවේ අපගේ අති නවීන පහසුකම් යටතේ උසස් තත්ත්වයේ කාබනික උපස්තර මත සම්පූර්ණයෙන්ම ස්වභාවිකව වගා කරන අතර කෘතිම රසායනික ද්‍රව්‍ය භාවිතයෙන් තොරය. දේශීය ව්‍යංජන, බැදුම් සහ සලාදවල රසය තව තවත් ඔප්නැංවීම සඳහා සුදුසුම තේරීමකි.',
    benefits: [
      'විටමින් ඩී සහ බී-සංකීර්ණ (D & B-Complex) වලින් පොහොසත්ය',
      'ප්‍රතිශක්තිය වැඩි කරන ප්‍රතිඔක්සිකාරක අන්තර්ගත වේ',
      'ශරීරයේ යෝග්‍යතාවය පවත්වා ගැනීමට කදිම ඉහළ ප්‍රෝටීන් සහ අඩු කැලරි ප්‍රමාණයක් ඇත',
      'දිනපතා නෙලා ගන්නා අතර නැවුම්ව බෙදා හරිනු ලැබේ'
    ],
    usage: 'ලංකාවේ ක්‍රමයට සාදන බිම්මල් සුදු ව්‍යංජනයට, ඩෙවිල්ඩ් (Devilled) බිම්මල්වලට, සුදුලූනු බැදීමට, සුප් හෝ බත් සහ පැස්ටා සඳහා මස් වෙනුවට කදිම ආදේශකයකි.'
  },
  'dehydrated-mushrooms': {
    name: 'වියළන ලද බිම්මල්',
    categoryLabel: 'වියළි නිෂ්පාදන',
    description: 'උපරිම රසය සහ වටිනා පෝෂ්‍ය පදාර්ථ සුරක්ෂිත වන පරිදි නිසි උෂ්ණත්වයක වියළන ලද ඉහළම ප්‍රමිතියේ බිම්මල්.',
    longDescription: 'අපගේ නැවුම්ව නෙලාගත් සුදු බිම්මල්වල අඩංගු තෙතමනය පරිස්සමෙන් ඉවත් කිරීම මගින් ඒවායේ අද්විතීය රසය වඩාත් තීව්‍ර කර ඇත. මෙය ඕනෑම මුළුතැන්ගෙයකට වටිනා ද්‍රව්‍යයක් වන අතර කෘතිම කල් තබා ගන්නා ද්‍රව්‍ය නොමැතිව මාස ගණනාවක් ගබඩා කර තබා ගත හැක. භාවිතයට පෙර උණුසුම් ජලයේ මිනිත්තු කිහිපයක් බහා තැබීමෙන් නැවුම් බිම්මල් මෙන් යථා තත්ත්වයට පත් වේ.',
    benefits: [
      'කෘතිම කල් තබා ගැනීමේ ද්‍රව්‍ය නොමැතිව මාස 12ක් දක්වා සුරක්ෂිතව තබා ගත හැක',
      'ඉතා ප්‍රණීත සහ තද රසවත් බවක් ඇත',
      'ක්‍රියාකාරී විටමින් සහ ඛනිජ ලවණ 95%ක්ම සුරැකී පවතී',
      'උණුසුම් ජලයේ බහා තැබීමෙන් පසුව මුල් හැඩයටම පත් වේ'
    ],
    usage: 'පිසීමට පෙර විනාඩි 15ක් උණුසුම් ජලයේ පොඟවා සෝස්, සුප්, බත් හෝ වෙනත් ව්‍යංජන සඳහා එක් කරන්න.'
  },
  'dehydrated-mango': {
    name: 'වියළන ලද අඹ',
    categoryLabel: 'වියළි නිෂ්පාදන',
    description: 'ස්වභාවිකව ඉදවුණු රසවත් දේශීය අඹ පෙති. සීනි, වර්ණක හෝ සල්ෆර් කිසිවක් අඩංගු නොවේ.',
    longDescription: 'අපි හොඳින් ඉදුණු ශ්‍රී ලාංකීය අඹ (TomEJC සහ කාර්තකොලොම්බන් වැනි) තෝරා ගන්නා අතර, සෝදා පිරිසිදු කර, පෙති කපා වියළනු ලබයි. මෙයින් අඹවල ඇති ස්වභාවික රන්වන් පැහැය, මෘදු බව සහ මිහිරි රසය එලෙසම රඳවා ගනී. කිසිදු රසායනයක් නොමැති 100% ස්වභාවික රසවත් කෙටි ආහාරයකි.',
    benefits: [
      'එකතු කළ සීනි, සිරප් හෝ රසායනික කල්තබා ගැනීමේ ද්‍රව්‍ය කිසිවක් අඩංගු නොවේ',
      'ආහාර ජීර්ණයට හිතකර තන්තු සහ විටමින් A සහ C වලින් පොහොසත්ය',
      'ක්‍රියාශීලී දෛනික ජීවිතයට සහ ළමයින්ට කදිම ස්වභාවික ශක්ති ජනකයකි',
      'පහසුවෙන් ගෙන යා හැකි ආරක්ෂිත පැකට්ටුවක අසුරා ඇත'
    ],
    usage: 'පැකට්ටුව විවෘත කළ සැනින් සෘජුවම රසවිඳිය හැක. එසේත් නැතහොත් උදෑසන ආහාර සඳහා යෝගට් හෝ ඕට්ස් සමග මිශ්‍ර කර රස විඳිය හැක.'
  },
  'dehydrated-del': {
    name: 'වියළන ලද රටදෙල්',
    categoryLabel: 'වියළි නිෂ්පාදන',
    description: 'සාම්ප්‍රදායික ශ්‍රී ලාංකික රටදෙල්, පිරිසිදුව කපා වියළා සකසන ලදී. පිසූ විට ඉතා රසවත් හා මෘදු වේ.',
    longDescription: 'රටදෙල් (Del) යනු ශ්‍රී ලංකාවේ කාලීනව ලැබෙන, එහි ඇති පිෂ්ඨය සහිත රසවත් බව නිසා බොහෝ දෙනා ආදරය කරන ආහාරයකි. නැවුම් රටදෙල් ඉක්මනින් නරක් වන අතර වාරයකට පමණක් සීමා වන බැවින්, කකුළු මල්ලි වියළන ලද රටදෙල් මගින් ඔබට වසර පුරාම මෙය භුක්ති විඳීමට අවස්ථාව සලසා දෙයි. සෞඛ්‍යාරක්ෂිතව වියළා සකසා ඇති බැවින් පොල් කිරි සමග පිසූ විට ඉතා රසවත් හා මෘදු වේ.',
    benefits: [
      'වසර පුරාම ඕනෑම කාලයකදී රසවත් දේශීය රටදෙල් භුක්ති විඳීමේ හැකියාව',
      'පිරිසිදු කර, ලෙලි හැර, පෙති කපා සකසා ඇති බැවින් වෙහෙසකින් තොරව පිස ගත හැක',
      'කාබෝහයිඩ්‍රේට්, තන්තු සහ පොටෑසියම් වලින් පොහොසත්ය',
      'දේශීය ගම්බද ගෙවතුවලින් සොයා ගන්නා 100% ස්වභාවික නිෂ්පාදනයකි'
    ],
    usage: 'විනාඩි 20-30ක් ලුණු මිශ්‍ර උණුසුම් ජලයේ පොඟවා, පසුව බැදපු තුනපහ සහ උකු පොල් කිරි සමග සාම්ප්‍රදායික රටදෙල් ව්‍යංජනයක් ලෙස පිසගන්න.'
  },
  'dehydrated-jack': {
    name: 'වියළන ලද කොස්',
    categoryLabel: 'වියළි නිෂ්පාදන',
    description: 'නැවුම් පිරිසිදු කොස් සෞඛ්‍යාරක්ෂිතව වියළා සකසා ඇති බැවින් ගමේ රසය ඒ අයුරින්ම නගරයේ මුළුතැන්ගෙයට ගෙන එනු ලබයි.',
    longDescription: 'කොස් යනු ශ්‍රී ලංකාවේ ප්‍රධානතම සෞඛ්‍ය සම්පන්න ආහාරයකි. අපි හොඳින් පැසුණු රන්වන් පැහැති කොස් මදුළු තෝරාගෙන පිරිසිදු කර සිහින්ව කපා වියළා ගනිමු. ලෙලි හැරීමේ සහ කිරි සේදීමේ අපහසුවකින් තොරව ඉතා පහසුවෙන් පෝෂ්‍යදායී දේශීය ආහාර වේලක් පිළියෙල කර ගැනීමට කදිම නිෂ්පාදනයකි.',
    benefits: [
      'අඩු ග්ලයිසීමික් දර්ශකයක් සහිත ඉතා පෝෂ්‍යදායී ආහාරයකි',
      'කොස් කැපීමේ සහ කිරි සේදීමේ කරදරයකින් තොරව පහසුවෙන් ගබඩා කර තබා ගත හැක',
      'ආහාර ජීරණය සහ බඩවැල් සෞඛ්‍යය යහපත් කරන ඉහළ ප්‍රිබයෝටික් පෝෂණයක් ඇත',
      'කෘතිම ඉදවීම් පැකට් හෝ විරංජක ද්‍රව්‍යවලින් තොරය'
    ],
    usage: 'විනාඩි 25ක් උණුසුම් ජලයේ පොඟවා ගන්න. කොස් මැල්ලුම ලෙස හෝ රසවත් කොස් කළු පොල් ව්‍යංජනයක් ලෙස පිස ගන්න.'
  },
  'dehydrated-polos': {
    name: 'වියළන ලද පොලොස්',
    categoryLabel: 'වියළි නිෂ්පාදන',
    description: 'ගමේ පොලොස් ඇඹුලෙහි සැබෑ රසය ඕනෑම වෙලාවක පහසුවෙන් භුක්ති විඳීමට හැකි වන සේ සකසා ඇති පැළ පොලොස් පෙති.',
    longDescription: 'අපගේ වියළන ලද පොලොස් මගින් සාම්ප්‍රදායික ශ්‍රී ලාංකීය පොලොස් ව්‍යංජනයක සැබෑ රසය සහ ගුණාත්මක බව එලෙසම ලබා දේ. දේශීය කාබනික ගෙවතුවලින් සපයා ගන්නා ලා පොලොස්, පිරිසිදු කර, පෙති කපා සෞඛ්‍යාරක්ෂිතව වියළා සකසා ඇත. කිරි කැපීමේ හෝ ලෙලි හැරීමේ කරදරයකින් තොරව ඉතා පහසුවෙන් රසවත් පොලොස් ඇඹුලක් සාදා ගැනීමට මෙය කදිම තේරීමකි.',
    benefits: [
      'තන්තු සහ දේශීය පෝෂ්‍ය පදාර්ථ වලින් පොහොසත්ය',
      'මස් සඳහා කදිම නිර්මාංශ ආදේශකයකි',
      'පොලොස් කැපීමේ සහ කිරි සේදීමේ කරදරයකින් තොරව පහසුවෙන් ගබඩා කර තබා ගත හැක',
      'කෘතිම වර්ණක හෝ කල් තබා ගැනීමේ ද්‍රව්‍ය වලින් තොරය'
    ],
    usage: 'විනාඩි 25ක් ලුණු මිශ්‍ර උණුසුම් ජලයේ පොඟවා ගන්න. ඉන්පසු බැදපු තුනපහ, ගොරකා, සුදුලූනු සහ උකු පොල් කිරි සමග සාම්ප්‍රදායික ශ්‍රී ලාංකේය පොලොස් ඇඹුලක් ලෙස පිසගන්න.'
  },
  'banana-chips': {
    name: 'කෙසෙල් චිප්ස්',
    categoryLabel: 'කෙටි ආහාර',
    description: 'පිරිසිදු පොල්තෙලෙන් බැදගත්, ලුණු සහ ගම්මිරිස් රස මුසු කළ ඇඹුල් කෙසෙල් චිප්ස්.',
    longDescription: 'අපගේ කෙසෙල් චිප්ස් දේශීය රසයට අනුව සකසා ඇත. අපි නැවුම් ඇඹුල් කෙසෙල් සිහින් පෙති කපා 100% පිරිසිදු පොල්තෙලෙන් බදිනු ලබයි. මුහුදු ලුණු සහ දේශීය ගම්මිරිස් ස්වල්පයක් එක් කිරීමෙන් එහි ඇති ස්වභාවික කෙසෙල් රසය තව තවත් තීව්‍ර කර ඇති අතර සන්ධ්‍යාවේ තේ වේලාවට කදිම කෙටි ආහාරයකි.',
    benefits: [
      '100% පිරිසිදු පොල්තෙල් පමණක් භාවිතයෙන් සාදන බැවින් සෞඛ්‍යයට ඉතා හිතකරය',
      'ස්වභාවික මුහුදු ලුණු සහ කුඩු කළ ගම්මිරිස් පමණක් යොදා පදම් කර ඇත',
      'ඉතා හැපෙනසුළු, සැහැල්ලු මිහිරි සහ ලුණු රසැති පරිපූර්ණ රසයක් ඇත',
      'ශ්‍රී ලංකාවේ ග්‍රාමීය සුළු පරිමාණ ගොවීන්ගෙන් සෘජුව ලබා ගනී'
    ],
    usage: 'සන්ධ්‍යාවක රසවත් සෙලෝන් තේ කෝප්පයක් සමග හෝ ඔබේ ප්‍රියතම ආහාර වේලකට හැපෙනසුළු අතුරු කෑමක් ලෙස භුක්ති විඳින්න.'
  }
};

// 3. APPLICATION STATE
let currentLanguage = 'en';
let activeTab = 'home';
let categoryFilter = 'all';
let selectedWeights = {};
let activeInfoId = null;
let isMobileMenuOpen = false;

// Initialize weights
PRODUCTS.forEach((p) => {
  selectedWeights[p.id] = p.weightOptions[0];
});

// Load language from storage if present
if (typeof window !== 'undefined') {
  const savedLang = localStorage.getItem('kakulu_malli_lang');
  if (savedLang === 'en' || savedLang === 'si') {
    currentLanguage = savedLang;
  }
}

// 4. PRODUCT TRANSLATOR
function getTranslatedProduct(p, lang) {
  if (lang === 'si') {
    const si = productTranslationsSi[p.id];
    if (si) {
      return {
        ...p,
        name: si.name ?? p.name,
        categoryLabel: si.categoryLabel ?? p.categoryLabel,
        description: si.description ?? p.description,
        longDescription: si.longDescription ?? p.longDescription,
        benefits: si.benefits ?? p.benefits,
        usage: si.usage ?? p.usage
      };
    }
  }
  return p;
}

// 5. VECTOR PRODUCT GRAPICS SVG CODE INJECTORS
function getProductSVG(type, className = "w-full h-full") {
  switch (type) {
    case 'mushroom-fresh':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="freshMushroomGrad" cx="45%" cy="35%" r="60%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="60%" stop-color="#f4eedf" />
              <stop offset="100%" stop-color="#d3c7ad" />
            </radialGradient>
            <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(20, 50, 36, 0.25)" />
              <stop offset="100%" stop-color="rgba(20, 50, 36, 0)" />
            </radialGradient>
            <linearGradient id="groundGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#2c5c3e" />
              <stop offset="100%" stop-color="#143224" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#groundGrad)" />
          <circle cx="200" cy="240" r="130" fill="url(#shadowGrad)" />
          <path d="M 225,210 C 225,290 205,320 185,320 C 165,320 170,290 170,210 Z" fill="#eee0ca" />
          <path d="M 183,212 C 183,280 170,300 155,300 C 140,300 145,280 145,212 Z" fill="#e0d1b9" opacity="0.9" />
          <path d="M 120,210 C 120,105 280,105 280,210 C 250,225 150,225 120,210 Z" fill="url(#freshMushroomGrad)" />
          <path d="M 100,215 C 100,130 210,130 210,215 C 190,225 120,225 100,215 Z" fill="url(#freshMushroomGrad)" transform="scale(0.8) translate(50, 80)" />
          <circle cx="170" cy="140" r="4" fill="#a48d61" opacity="0.4" />
          <circle cx="230" cy="155" r="5" fill="#a48d61" opacity="0.3" />
          <circle cx="210" cy="130" r="6" fill="#a48d61" opacity="0.25" />
          <path d="M 130,120 L 133,126 L 140,127 L 134,131 L 136,138 L 130,134 L 124,138 L 126,131 L 120,127 L 127,126 Z" fill="#f2a93b" opacity="0.9" />
        </svg>
      `;

    case 'mushroom-dehydrated':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="dehySleeve" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ebd7b8" />
              <stop offset="100%" stop-color="#cca972" />
            </linearGradient>
            <linearGradient id="dryShrinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#8c643f" />
              <stop offset="50%" stop-color="#5c3f24" />
              <stop offset="100%" stop-color="#301e0d" />
            </linearGradient>
          </defs>
          <rect width="360" height="360" x="20" y="20" rx="24" fill="url(#dehySleeve)" opacity="0.15" />
          <rect width="320" height="320" x="40" y="40" rx="16" fill="none" stroke="#cca972" stroke-width="2" stroke-dasharray="8,6" />
          <circle cx="200" cy="200" r="140" fill="#fcf9f2" stroke="#ebd7b8" stroke-width="1" />
          <g transform="translate(140, 130) rotate(-15)">
            <path d="M 20,60 C 20,10 100,10 100,60 C 80,75 40,75 20,60 Z" fill="url(#dryShrinkGrad)" />
            <path d="M 30,55 A 12,12 0 0,1 40,50 A 12,12 0 0,1 50,55" stroke="#301e0d" stroke-width="3" fill="none" />
            <path d="M 60,55 A 12,12 0 0,1 70,50 A 12,12 0 0,1 80,55" stroke="#301e0d" stroke-width="3" fill="none" />
            <path d="M 45,58 L 45,85" stroke="#a48259" stroke-width="8" stroke-linecap="round" />
            <circle cx="50" cy="30" r="3" fill="#a48259" />
            <circle cx="70" cy="25" r="4" fill="#cca972" opacity="0.6" />
          </g>
          <g transform="translate(230, 230) rotate(45) scale(0.8)">
            <path d="M 20,60 C 20,10 100,10 100,60 C 80,75 40,75 20,60 Z" fill="url(#dryShrinkGrad)" />
            <path d="M 45,58 L 45,85" stroke="#a48259" stroke-width="8" stroke-linecap="round" />
          </g>
          <circle cx="280" cy="110" r="35" fill="none" stroke="#2c5c3e" stroke-width="3" />
          <text x="280" y="107" font-size="10" font-weight="bold" font-family="monospace" fill="#2c5c3e" text-anchor="middle">100%</text>
          <text x="280" y="119" font-size="8" font-weight="bold" font-family="monospace" fill="#2c5c3e" text-anchor="middle">PURE</text>
        </svg>
      `;

    case 'mango-dehydrated':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mangoBack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff3d1" />
              <stop offset="100%" stop-color="#ffd88a" />
            </linearGradient>
            <linearGradient id="mangoSplat1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff9a00" />
              <stop offset="70%" stop-color="#e06c00" />
              <stop offset="100%" stop-color="#b24b00" />
            </linearGradient>
            <linearGradient id="mangoGlase" x1="30%" y1="0%" x2="70%" y2="100%">
              <stop offset="0%" stop-color="#ffda66" />
              <stop offset="100%" stop-color="#fca000" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#mangoBack)" />
          <path d="M 90,165 Q 150,110 210,175 T 320,180 L 310,210 Q 220,185 170,230 T 80,200 Z" fill="url(#mangoSplat1)" />
          <path d="M 100,170 Q 150,125 195,180 T 300,190" stroke="#ffd88a" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6" />
          <path d="M 120,240 Q 190,210 240,285 L 270,270 Q 210,195 140,220 Z" fill="url(#mangoGlase)" opacity="0.9" />
          <path d="M 135,238 Q 190,215 235,270" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.5" />
          <circle cx="200" cy="200" r="145" fill="none" stroke="#f2a93b" stroke-width="1" stroke-dasharray="6,8" opacity="0.5" />
        </svg>
      `;

    case 'del-dehydrated':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="delBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#eef4ec" />
              <stop offset="100%" stop-color="#cadac5" />
            </linearGradient>
            <linearGradient id="delPlateGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#eedcb7" />
              <stop offset="100%" stop-color="#d2bc8d" />
            </linearGradient>
          </defs>
          <rect width="360" height="360" x="20" y="20" rx="180" fill="url(#delBgGrad)" />
          <g transform="translate(185, 185) scale(1.15)">
            <circle cx="0" cy="0" r="100" fill="url(#delPlateGrad)" stroke="#aa8c4c" stroke-width="4" />
            <circle cx="0" cy="0" r="92" fill="#faf5e7" />
            <path d="M -22,-10 C -40,-25 -20,-50 0,-40 C 20,-50 40,-25 22,-10 C 35,15 15,35 0,22 C -15,35 -35,15 -22,-10 Z" fill="#ddcca4" opacity="0.85" />
            <g stroke="#e2d6b3" stroke-width="2.5" stroke-dasharray="1,4">
              <line x1="0" y1="0" x2="0" y2="-90" />
              <line x1="0" y1="0" x2="0" y2="90" />
              <line x1="0" y1="0" x2="-90" y2="0" />
              <line x1="0" y1="0" x2="90" y2="0" />
              <line x1="0" y1="0" x2="-64" y2="-64" />
              <line x1="0" y1="0" x2="64" y2="64" />
              <line x1="0" y1="0" x2="64" y2="-64" />
              <line x1="0" y1="0" x2="-64" y2="64" />
            </g>
            <circle cx="0" cy="0" r="45" fill="none" stroke="#d2bc8d" stroke-width="1.5" stroke-dasharray="3,5" />
            <circle cx="-12" cy="-25" r="3.5" fill="#aa8c4c" />
            <circle cx="15" cy="-20" r="3" fill="#aa8c4c" />
            <circle cx="5" cy="12" r="4" fill="#8c6d32" />
          </g>
        </svg>
      `;

    case 'jack-dehydrated':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="jackFruitBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff8e3" />
              <stop offset="100%" stop-color="#ffe6a3" />
            </linearGradient>
            <linearGradient id="jackPetal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffbf00" />
              <stop offset="60%" stop-color="#e39500" />
              <stop offset="100%" stop-color="#b06b00" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#jackFruitBg)" />
          <g transform="translate(195,190) rotate(10) scale(1.1)">
            <path d="M -50,0 C -60,-60 -20,-90 0,-90 C 20,-90 60,-60 50,0 C 45,45 20,60 0,60 C -20,60 -45,45 -50,0 Z" fill="url(#jackPetal)" />
            <path d="M -10,-40 C -15,-20 -15,10 0,10 C 15,10 15,-20 10,-40 C 8,-50 -8,-50 -10,-40 Z" fill="#753d00" opacity="0.3" />
            <path d="M -6,-40 L 6,10" stroke="#f4dfb5" stroke-width="2" opacity="0.4" fill="none" />
          </g>
          <g transform="translate(120, 270) rotate(-45) scale(0.75)">
            <path d="M -50,0 C -60,-60 -20,-90 0,-90 C 20,-90 60,-60 50,0 C 45,45 20,60 0,60 C -20,60 -45,45 -50,0 Z" fill="url(#jackPetal)" />
          </g>
          <g transform="translate(280, 120) rotate(50) scale(0.65)">
            <path d="M -50,0 C -60,-60 -20,-90 0,-90 C 20,-90 60,-60 50,0 C 45,45 20,60 0,60 C -20,60 -45,45 -50,0 Z" fill="url(#jackPetal)" />
          </g>
        </svg>
      `;

    case 'banana-chips':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bananaBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fffbf0" />
              <stop offset="100%" stop-color="#f7e1b5" />
            </linearGradient>
            <linearGradient id="chipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fadb66" />
              <stop offset="60%" stop-color="#dfaf17" />
              <stop offset="100%" stop-color="#ab7b00" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#bananaBg)" />
          <g transform="translate(200, 180) rotate(15)">
            <path d="M -50,0 C -52,-45 -45,-52 0,-50 C 45,-52 52,-45 50,0 C 52,45 45,52 0,50 C -45,52 -52,45 -50,0 Z" fill="url(#chipGrad)" stroke="#c29104" stroke-width="2" />
            <circle cx="0" cy="0" r="15" fill="#ab7b00" opacity="0.15" />
            <circle cx="-5" cy="-5" r="2" fill="#523200" />
            <circle cx="5" cy="-2" r="1.5" fill="#523200" />
            <circle cx="-2" cy="6" r="2" fill="#523200" />
          </g>
          <g transform="translate(130, 240) rotate(-35) scale(0.85)">
            <path d="M -50,0 C -52,-45 -45,-52 0,-50 C 45,-52 52,-45 50,0 C 52,45 45,52 0,50 C -45,52 -52,45 -50,0 Z" fill="url(#chipGrad)" stroke="#c29104" stroke-width="1.5" />
          </g>
          <path d="M 60,320 Q 150,280 280,310 L 260,330 Q 150,300 70,335 Z" fill="#1e4620" opacity="0.2" />
        </svg>
      `;

    case 'polos-dehydrated':
      return `
        <svg viewBox="0 0 400 400" class="${className}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="polosBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f3f6f1" />
              <stop offset="100%" stop-color="#dbe5d8" />
            </linearGradient>
            <linearGradient id="polosWedge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#7a9a60" />
              <stop offset="60%" stop-color="#5c7a40" />
              <stop offset="100%" stop-color="#3d5128" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#polosBg)" />
          <g transform="translate(200, 200) scale(1.1)">
            <path d="M -70,30 C -80,-10 -50,-60 0,-70 C 50,-60 80,-10 70,30 C 45,15 15,10 0,10 C -15,10 -45,15 -70,30 Z" fill="url(#polosWedge)" />
            <circle cx="-20" cy="-30" r="4.5" fill="#fcfcfc" opacity="0.9" />
            <circle cx="-20" cy="-30" r="2.5" fill="#a48c6c" />
            <circle cx="20" cy="-30" r="4.5" fill="#fcfcfc" opacity="0.9" />
            <circle cx="20" cy="-30" r="2.5" fill="#a48c6c" />
          </g>
        </svg>
      `;

    default:
      return `<div class="bg-stone-100 flex items-center justify-center h-full text-[#1A3C34] font-black">KAKULU MALLI</div>`;
  }
}

// 6. RENDER DYNAMIC FEATURED PRODUCTS (HOME TAB)
function renderFeaturedProducts() {
  const container = document.getElementById('featured-grid');
  if (!container) return;

  const featuredIds = ['fresh-white-mushrooms', 'dehydrated-del', 'banana-chips'];
  const featured = PRODUCTS.filter((p) => featuredIds.includes(p.id));

  let html = '';
  featured.forEach((p) => {
    const translated = getTranslatedProduct(p, currentLanguage);
    const weight0 = translated.weightOptions[0];
    const price = translated.priceLKR[weight0];

    html += `
      <div class="bg-white rounded-none border border-[#1A3C34]/10 shadow-sm hover:shadow-md transition duration-300 group flex flex-col justify-between overflow-hidden cursor-pointer" onclick="goToProductItem('${translated.id}')">
        <div class="aspect-square bg-[#F9F7F2] border-b border-[#1A3C34]/10 flex items-center justify-center p-6 relative overflow-hidden shrink-0">
          ${getProductSVG(translated.imagePlaceholder, "w-4/5 h-4/5 transition-transform duration-300 group-hover:scale-105")}
          <span class="absolute top-4 left-4 bg-[#1A3C34] text-[#FAF9F6] text-[9px] font-bold tracking-widest uppercase px-3 py-1.5">
            ${translated.categoryLabel}
          </span>
        </div>
        <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
          <div class="space-y-2">
            <h3 class="font-display font-medium text-2xl text-[#1A3C34] font-black leading-tight group-hover:text-[#D4A373] transition-colors uppercase">
              ${translated.name}
            </h3>
            <p class="text-[#4A5D4E] text-xs leading-relaxed line-clamp-2">
              ${translated.description}
            </p>
          </div>
          <div class="flex justify-between items-center pt-2 border-t border-[#1A3C34]/10 font-sans">
            <span class="text-[10px] text-stone-450 uppercase tracking-wider font-semibold">
              ${currentLanguage === 'si' ? 'අවම මිල' : 'Starts From'}
            </span>
            <span class="text-lg font-black text-[#1A3C34] font-mono">
              LKR ${price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Global click proxy helper to drill down straight to Products page with details modal open
window.goToProductItem = (id) => {
  activeTab = 'products';
  activeInfoId = id;
  switchView();
  // Scroll down smoothly to products grid
  setTimeout(() => {
    const el = document.getElementById('product-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 100);
};

// 7. RENDER FULL PRODUCTS GRID (PRODUCTS TAB)
function renderProducts() {
  const container = document.getElementById('product-grid');
  if (!container) return;

  const filtered = categoryFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === categoryFilter);

  let html = '';
  filtered.forEach((p) => {
    const translated = getTranslatedProduct(p, currentLanguage);
    const activeWeight = selectedWeights[translated.id] || translated.weightOptions[0];
    const price = translated.priceLKR[activeWeight] || translated.priceLKR[translated.weightOptions[0]];
    const isInfoOpen = activeInfoId === translated.id;

    // Overlay details popup HTML if active info matches
    let infoOverlayHtml = '';
    if (isInfoOpen) {
      let benefitsLi = '';
      translated.benefits.forEach((benefit) => {
        benefitsLi += `
          <li class="text-xs text-[#4A5D4E] flex items-start gap-2">
            <span class="text-[#D4A373] mt-0.5">•</span>
            <span>${benefit}</span>
          </li>
        `;
      });

      infoOverlayHtml = `
        <div class="absolute inset-0 bg-[#FAF9F6] z-20 p-6 flex flex-col justify-between overflow-y-auto border border-[#1A3C34] animate-fadeIn">
          <div class="space-y-4">
            <div class="flex justify-between items-start">
              <span class="text-[9px] uppercase tracking-widest text-[#D4A373] font-bold font-mono">
                ${currentLanguage === 'si' ? 'පෝෂණ හා අස්වැන්න තොරතුරු' : 'Nutritional & Sourcing Facts'}
              </span>
              <button onclick="closeProductInfo(event)" class="text-[#1A3C34] hover:bg-[#1A3C34] hover:text-white text-[10px] font-black tracking-widest py-1 px-2.5 bg-stone-200/50 rounded-none cursor-pointer border border-[#1A3C34]/10">
                ${currentLanguage === 'si' ? 'වසා දමන්න' : 'CLOSE'}
              </button>
            </div>
            <h4 class="font-display font-black text-xl text-[#1A3C34] uppercase tracking-tight">${translated.name}</h4>
            <p class="text-xs text-[#4A5D4E] leading-relaxed">${translated.longDescription}</p>
            
            <div class="space-y-2">
              <p class="text-xs font-black uppercase text-[#1A3C34] tracking-wider">
                ${currentLanguage === 'si' ? 'පෝෂණ ගුණය සහ සෞඛ්‍ය හිතකර බව' : 'Benefits & Sourcing Details'}
              </p>
              <ul class="space-y-1.5">
                ${benefitsLi}
              </ul>
            </div>

            <div class="pt-2">
              <p class="text-xs font-black uppercase text-[#1A3C34] tracking-wider">
                ${currentLanguage === 'si' ? 'භාවිතය සහ සූපශාස්ත්‍ර උපදෙස්' : 'How to use / Culinary tips'}
              </p>
              <p class="text-xs text-stone-500 italic mt-1 leading-relaxed">${translated.usage}</p>
            </div>
          </div>
        </div>
      `;
    }

    // Weight option button buttons HTML
    let weightButtonsHtml = '';
    translated.weightOptions.forEach((wt) => {
      const isSelected = activeWeight === wt;
      weightButtonsHtml += `
        <button onclick="selectProductWeight(event, '${translated.id}', '${wt}')" class="flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-none transition border cursor-pointer ${
          isSelected
            ? 'bg-[#1A3C34] border-[#1A3C34] text-white'
            : 'bg-white border-stone-200 text-stone-600 hover:border-stone-450'
        }">
          ${wt}
        </button>
      `;
    });

    html += `
      <div class="bg-white rounded-none border border-[#1A3C34]/10 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between overflow-hidden group relative">
        ${infoOverlayHtml}
        
        <div>
          <!-- Image aspect -->
          <div class="aspect-square bg-[#F9F7F2] border-b border-[#1A3C34]/10 flex items-center justify-center p-6 relative overflow-hidden select-none">
            ${getProductSVG(translated.imagePlaceholder, "w-4/5 h-4/5 transition-transform duration-300 group-hover:scale-105")}
            
            <!-- category badge -->
            <span class="absolute top-4 left-4 bg-[#1A3C34] text-[#FAF9F6] text-[9px] font-bold tracking-widest uppercase px-3 py-1.5">
              ${translated.categoryLabel}
            </span>

            <!-- info button -->
            <button onclick="openProductInfo(event, '${translated.id}')" class="absolute top-4 right-4 bg-white hover:bg-[#1A3C34] text-[#1A3C34] hover:text-white p-2.5 rounded-none border border-[#1A3C34]/15 shadow-sm transition cursor-pointer flex items-center justify-center">
              <i data-lucide="info" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <!-- details area -->
          <div class="p-6 space-y-4">
            <div class="space-y-1">
              <h3 class="font-display font-black text-xl text-[#1A3C34] tracking-tight uppercase leading-tight">
                ${translated.name}
              </h3>
              <p class="text-[#4A5D4E] text-xs line-clamp-2 min-h-8">
                ${translated.description}
              </p>
            </div>

            <!-- weights options list -->
            <div class="space-y-2">
              <span class="text-[9px] font-mono tracking-widest text-[#D4A373] font-bold uppercase block">
                ${currentLanguage === 'si' ? 'පැකට්ටුවේ බර' : 'PACKAGE SIZE OPTIONS'}
              </span>
              <div class="flex gap-2">
                ${weightButtonsHtml}
              </div>
            </div>
          </div>
        </div>

        <!-- Price CTA combo -->
        <div class="p-6 pt-0 border-t border-[#1A3C34]/10 mt-4 space-y-4">
          <div class="pt-4 flex items-center justify-between">
            <div>
              <span class="text-[9px] text-[#4A5D4E] uppercase tracking-wider block font-bold">
                ${currentLanguage === 'si' ? 'සජීවී මිල' : 'Live Price'}
              </span>
              <span class="text-xl font-black text-[#1A3C34] font-mono">
                LKR ${price.toLocaleString()}
              </span>
            </div>
            <span class="text-[10px] bg-emerald-50 text-[#1A3C34] border border-[#1A3C34]/10 font-bold px-2 py-1 font-mono uppercase">
              ${activeWeight} ${currentLanguage === 'si' ? 'සක්‍රීය පැකට්ටුව' : 'ACTIVE PACK'}
            </span>
          </div>

          <a href="https://pickme.lk/services/food/#" target="_blank" rel="noopener noreferrer" class="w-full bg-[#FAF9F6] text-stone-900 border border-[#1A3C34]/20 hover:bg-[#F9D423] hover:text-stone-950 hover:border-[#F9D423] font-black text-xs uppercase tracking-widest py-3.5 px-4 rounded-none flex items-center justify-center gap-2 transition duration-200 text-center">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
            <span>${currentLanguage === 'si' ? 'PickMe වෙතින් ගෙන්වන්න' : 'ORDER ON PICKME FOOD'}</span>
          </a>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Reactivate Lucide icons for injected product items
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Proxied events for dynamic DOM triggers
window.openProductInfo = (event, id) => {
  event.stopPropagation();
  activeInfoId = id;
  renderProducts();
};

window.closeProductInfo = (event) => {
  event.stopPropagation();
  activeInfoId = null;
  renderProducts();
};

window.selectProductWeight = (event, id, weight) => {
  event.stopPropagation();
  selectedWeights[id] = weight;
  renderProducts();
};

// 8. STATIC TRANSLATIONS LOOP ENGINE
function translateStaticTexts() {
  const dict = currentLanguage === 'si' ? dictionarySi : dictionaryEn;

  // General tag translating via data-translate
  document.querySelectorAll('[data-translate]').forEach((el) => {
    const key = el.getAttribute('data-translate');
    if (key && dict[key]) {
      el.innerHTML = dict[key];
    } else if (key && dictionaryEn[key]) {
      el.innerHTML = dictionaryEn[key]; // fallback to english
    }
  });

  // Switch header texts for English or Sinhala with perfect manual adjustments
  const aboutTaglineEl = document.getElementById('about-tagline-si-en');
  const aboutTitleEl = document.getElementById('about-title-si-en');
  const aboutDescEl = document.getElementById('about-desc-si-en');
  
  const hHeritageTitle = document.getElementById('about-heritage-title-si-en');
  const hHeritageSubtitle = document.getElementById('about-heritage-subtitle-si-en');
  const hHeritageDesc = document.getElementById('about-heritage-desc-si-en');

  const step2Title = document.getElementById('about-step2-title');
  const step2Desc = document.getElementById('about-step2-desc');
  const step4Title = document.getElementById('about-step4-title');
  const step4Desc = document.getElementById('about-step4-desc');

  const achieve1T = document.getElementById('about-achievement1-title');
  const achieve1D = document.getElementById('about-achievement1-desc');
  const achieve2T = document.getElementById('about-achievement2-title');
  const achieve2D = document.getElementById('about-achievement2-desc');
  const achieve3T = document.getElementById('about-achievement3-title');
  const achieve3D = document.getElementById('about-achievement3-desc');

  const qualTagline = document.getElementById('about-quality-tagline');
  const qualTitle = document.getElementById('about-quality-title');

  const rootsTagline = document.getElementById('about-roots-tagline');
  const rootsTitle = document.getElementById('about-roots-title');
  const rootsDesc = document.getElementById('about-roots-desc');

  if (currentLanguage === 'si') {
    if (aboutTaglineEl) aboutTaglineEl.textContent = 'කකුළු මල්ලිගේ කතාව';
    if (aboutTitleEl) aboutTitleEl.textContent = 'කාබනික පස සහ සහෝදරත්වයේ බැඳීම';
    if (aboutDescEl) aboutDescEl.textContent = 'ශ්‍රී ලංකාවේ සහෝදර කෘෂිකාර්මික קණ්ඩායම සාම්ප්‍රදායික ආහාර සුරැකීමේ ක්‍රම නවීකරණය කළ අයුරු.';
    
    if (hHeritageTitle) hHeritageTitle.textContent = 'අපගේ උරුමය';
    if (hHeritageSubtitle) hHeritageSubtitle.textContent = 'ජීවනෝපාය සහ සාම්ප්‍රදායික රසයන් සුරැකීම';
    if (hHeritageDesc) hHeritageDesc.textContent = '"කකුළු මල්ලි" යනු පවුලේ සෙනෙහස පළ කරන දේශීය ආමන්ත්‍රණයකි. මෙම සරල එහෙත් අර්ථවත් නාමයට අනුකූලව ක්‍රියා කරමින්, අපි කොළඹ කේන්ද්‍ර කරගත් කෘෂිකාර්මික හා තාක්ෂණික වෘත්තිකයන් පිරිසක් එක්ව නවීන ආහාර ගැටලුවකට විසඳුමක් ගෙන ආවෙමු:';

    if (achieve1T) achieve1T.textContent = 'ප්‍රමුඛතම සෞඛ්‍ය ප්‍රමිතීන්';
    if (achieve1D) achieve1D.textContent = 'සෑම පැකට්ටුවක්ම පරිසර හිතකාමී ලෙස සහ දැඩි සෞඛ්‍යාරක්ෂිත ප්‍රමිතීන් යටතේ අසුරා ඇත.';
    if (achieve2T) achieve2T.textContent = 'ගොවීන් දිරිමත් කිරීම';
    if (achieve2D) achieve2D.textContent = 'අපි ගෘහස්ථ වගාවන්ගෙන් කෙලින්ම කොස් සහ රටදෙල් ලබාගෙන ගොවීන්ට සාධාරණ ආදායමක් ලබා දෙන්නෙමු.';
    if (achieve3T) achieve3T.textContent = 'PickMe හරහා ක්‍රියාත්මකයි';
    if (achieve3D) achieve3D.textContent = 'අස්වනු නෙලා පැය කිහිපයකින් නැවුම් බිම්මල් ඔබගේ නිවසට ලැබෙන පරිදි කාර්යක්ෂම බෙදාහැරීමක් සකසා ඇත.';

    if (qualTagline) qualTagline.textContent = 'අපගේ ගුණාත්මක ක්‍රියාවලිය';
    if (qualTitle) qualTitle.textContent = 'පෝෂණය හා සෞඛ්‍යාරක්ෂිත බව කෙරෙහි ප්‍රමුඛතාවය';

    if (step2Title) step2Title.textContent = 'පිරිසිදුව කැපීම';
    if (step2Desc) step2Desc.textContent = 'පිරිසිදු ජලයෙන් සෝදා, කොස් කිරි ඉවත් කර, ඒකාකාරී පෙතිවලට කපා ගැනීම.';
    if (step4Title) step4Title.textContent = 'ඔක්සිජන් උරාගන්නා සීල්';
    if (step4Desc) step4Desc.textContent = 'නැවුම් බව සුරැකීම සඳහා සෞඛ්‍යාරක්ෂිත ඇසුරුම්වල ඔක්සිජන් උරාගන්නා පැකට් සමග වහාම වැකියුම් කිරීම.';

    if (rootsTagline) rootsTagline.textContent = 'සාම්ප්‍රදායික හෙළ රන් අස්වැන්න';
    if (rootsTitle) rootsTitle.textContent = 'ශ්‍රී ලාංකේය නිවෙස් වෙනුවෙන්ම නිපදවූ කාබනික ආහාර';
    if (rootsDesc) rootsDesc.textContent = 'කකුළු මල්ලි නිෂ්පාදනවලට කිසිදු කෘතිම ඉදවීම් රසායනයක්, සල්ෆර් විරංජකයක් හෝ ලාභ කල්තබා ගැනීමේ ද්‍රව්‍ය එක් නොකෙරේ. විජලන යන්ත්‍රානුසාරයෙන් දේශීය ගෙවතු වගා බිම් සම්පූර්ණයෙන්ම ආරක්ෂිතව වියළා සකසා ඇත.';
  } else {
    if (aboutTaglineEl) aboutTaglineEl.textContent = 'The Story of Kakulu Malli';
    if (aboutTitleEl) aboutTitleEl.textContent = 'Connecting Hearts & Organic Soil';
    if (aboutDescEl) aboutDescEl.textContent = "How a Sri Lankan brothers' farm team modernized traditional preservation to keep chemical ripening & toxic preservatives far away from Colombo tables.";

    if (hHeritageTitle) hHeritageTitle.textContent = 'Our Heritage';
    if (hHeritageSubtitle) hHeritageSubtitle.textContent = 'Nurturing Livelihoods & Traditional Delicacies';
    if (hHeritageDesc) hHeritageDesc.textContent = '"Kakulu Malli" translates fondly in Sri Lanka as a warm family callout (younger brother). True to this playful yet grounded naming, we represent a close-knit group of agricultural enthusiasts and tech professionals based in Colombo who realized a modern food tragedy:';

    if (achieve1T) achieve1T.textContent = 'Premium Standards';
    if (achieve1D) achieve1D.textContent = 'Every pack represents climate-monitored hygiene, double-sealed for absolute shelf confidence.';
    if (achieve2T) achieve2T.textContent = 'Empowering Farmers';
    if (achieve2D) achieve2D.textContent = 'We source ripe jackfruit and seasonal breadfruits directly from home gardens, providing fair income channels.';
    if (achieve3T) achieve3T.textContent = 'PickMe Powered';
    if (achieve3D) achieve3D.textContent = 'Optimized logistics and dispatch tunnels so that you receive fresh button mushrooms within hours of picking!';

    if (qualTagline) qualTagline.textContent = 'Our Quality Loop';
    if (qualTitle) qualTitle.textContent = 'Primacy in Hygiene & Clean Nutrition';

    if (step2Title) step2Title.textContent = 'Peeled & Sliced';
    if (step2Desc) step2Desc.textContent = 'Cleaned thoroughly under spring water, carefully desapped, and sliced into perfect uniform segments.';
    if (step4Title) step4Title.textContent = 'Oxygen-Absorb Seal';
    if (step4Desc) step4Desc.textContent = 'Packed immediately into UV-blocking and food-safe pouches containing natural oxygen-scavenger seals.';

    if (rootsTagline) rootsTagline.textContent = 'Ceylon Traditional Treasures';
    if (rootsTitle) rootsTitle.textContent = 'Handcrafted Organics for Sri Lankan Homes';
    if (rootsDesc) rootsDesc.textContent = 'With Kakulu Malli, there are no artificial ripening hormones, sulfurous chemical bleaches, or cheap dynamic additives. Just pure crops prepared under climate tunnels and dehydrated properly to support local farms in Sri Lanka.';
  }

  // Active year in footer
  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = new Date().getFullYear().toString();
}

// 9. VIEW SWITCHER (ROUTER ENGINE)
function switchView() {
  document.querySelectorAll('.section-container').forEach((section) => {
    section.classList.add('hidden');
  });

  const targetSection = document.getElementById(`sec-${activeTab}`);
  if (targetSection) {
    targetSection.classList.remove('hidden');
  }

  // Active Navbar links highlighter updates
  // Desktop
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const tabAttr = el.getAttribute('data-nav');
    if (tabAttr === activeTab) {
      el.classList.add('text-[#1A3C34]');
      el.classList.remove('text-[#1A3C34]/40', 'hover:text-[#1A3C34]');
      const ind = el.querySelector('.active-indicator');
      if (ind) ind.classList.remove('hidden');
    } else {
      el.classList.remove('text-[#1A3C34]');
      el.classList.add('text-[#1A3C34]/40', 'hover:text-[#1A3C34]');
      const ind = el.querySelector('.active-indicator');
      if (ind) ind.classList.add('hidden');
    }
  });

  // Mobile drawer links highlighted
  document.querySelectorAll('.mobile-nav-link').forEach((el) => {
    const tabAttr = el.getAttribute('data-nav');
    if (tabAttr === activeTab) {
      el.classList.add('bg-[#1A3C34]', 'text-[#FAF9F6]');
      el.classList.remove('text-[#1A3C34]', 'hover:bg-[#1A3C34]/5');
    } else {
      el.classList.remove('bg-[#1A3C34]', 'text-[#FAF9F6]');
      el.classList.add('text-[#1A3C34]', 'hover:bg-[#1A3C34]/5');
    }
  });

  // Scroll to top of current viewport smoothly
  window.scrollTo({ top: 0, behavior: 'auto' });

  // Close mobile drawer on route update
  isMobileMenuOpen = false;
  handleMobileDrawerState();
}

// 10. CATEGORY FILTER HIGHLIGHTERS
function switchCategoryFilter(cat) {
  categoryFilter = cat;
  
  document.querySelectorAll('.cat-filter-btn').forEach((btn) => {
    const dataCat = btn.getAttribute('data-cat');
    if (dataCat === categoryFilter) {
      btn.className = 'cat-filter-btn px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none transition cursor-pointer border bg-[#1A3C34] text-[#FAF9F6] border-[#1A3C34] shadow-sm';
    } else {
      btn.className = 'cat-filter-btn px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none transition cursor-pointer border bg-white text-stone-600 hover:bg-stone-50 hover:text-stone-900 border-stone-200';
    }
  });

  renderProducts();
}

// 11. MOBILE DRAWER STATE TOGGLER
function handleMobileDrawerState() {
  const drawer = document.getElementById('mobile-drawer');
  const icon = document.getElementById('mobile-menu-icon');
  if (!drawer || !icon) return;

  if (isMobileMenuOpen) {
    drawer.classList.remove('hidden');
    icon.setAttribute('data-lucide', 'x');
  } else {
    drawer.classList.add('hidden');
    icon.setAttribute('data-lucide', 'menu');
  }

  // Reactivate Lucide for state change
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// 12. EVENT BINDING INITIALIZATIONS
function bindEvents() {
  // Desktop & Mobile Tab click triggers
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const tab = el.getAttribute('data-nav');
      if (tab) {
        activeTab = tab;
        switchView();
      }
    });
  });

  document.querySelectorAll('.mobile-nav-link').forEach((el) => {
    el.addEventListener('click', () => {
      const tab = el.getAttribute('data-nav');
      if (tab) {
        activeTab = tab;
        switchView();
      }
    });
  });

  // English & Sinhala triggers
  const btnEn = document.getElementById('lang-btn-en');
  const btnSi = document.getElementById('lang-btn-si');
  const mBtn = document.getElementById('mobile-lang-btn');
  const mText = document.getElementById('mobile-lang-text');

  function setAppLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('kakulu_malli_lang', lang);

    // Update active style classes
    if (btnEn && btnSi) {
      if (lang === 'en') {
        btnEn.className = 'px-2.5 py-1 text-[10px] uppercase font-black tracking-widest transition-all cursor-pointer bg-[#1A3C34] text-[#FAF9F6] shadow-sm';
        btnSi.className = 'px-2.5 py-1 text-[10px] uppercase font-black tracking-widest transition-all cursor-pointer text-[#1A3C34]/60 hover:text-[#1A3C34]';
        if (mText) mText.textContent = 'SI';
      } else {
        btnSi.className = 'px-2.5 py-1 text-[10px] uppercase font-black tracking-widest transition-all cursor-pointer bg-[#1A3C34] text-[#FAF9F6] shadow-sm';
        btnEn.className = 'px-2.5 py-1 text-[10px] uppercase font-black tracking-widest transition-all cursor-pointer text-[#1A3C34]/60 hover:text-[#1A3C34]';
        if (mText) mText.textContent = 'EN';
      }
    }

    translateStaticTexts();
    renderProducts();
    renderFeaturedProducts();
  }

  if (btnEn) btnEn.addEventListener('click', () => setAppLanguage('en'));
  if (btnSi) btnSi.addEventListener('click', () => setAppLanguage('si'));
  if (mBtn) {
    mBtn.addEventListener('click', () => {
      setAppLanguage(currentLanguage === 'en' ? 'si' : 'en');
    });
  }

  // Mobile drawer trigger
  const menuToggle = document.getElementById('mobile-menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      isMobileMenuOpen = !isMobileMenuOpen;
      handleMobileDrawerState();
    });
  }

  // Category filters inside products section
  document.querySelectorAll('.cat-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      if (cat) {
        switchCategoryFilter(cat);
      }
    });
  });

  // Home view Guide Button trigger to direct down to instructions
  const homeTrigger = document.getElementById('home-guide-trigger');
  if (homeTrigger) {
    homeTrigger.addEventListener('click', () => {
      activeTab = 'products';
      switchView();
      setTimeout(() => {
        const target = document.getElementById('pickme-instructions-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    });
  }
}

// 13. BOOTSTRAP INITIAL LOADING
const initApp = () => {
  // Bind dynamic event listeners
  bindEvents();
  
  // Refresh translations
  translateStaticTexts();

  // Load active translations & render products grids
  renderFeaturedProducts();
  renderProducts();

  // Establish active routing layout
  switchView();

  // Enable dynamic SVG vectors of lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
