const products = [
  {
    id: "yirgacheffe", name: "Yirgacheffe", nameAr: "يرغاتشيفي", category: "filter", origin: "Yirgacheffe, Ethiopia", originAr: "يرغاتشيفي، إثيوبيا",
    price250: 165, roast: "Light", process: "Washed", altitude: "1,900–2,200 m",
    notes: "Bergamot · white peach · jasmine", tag: "THE BRIGHT ONE",
    description: "A delicate, lifted cup with fragrant florals and a clean citrus finish.",
    roastAr: "خفيف", processAr: "مغسول", altitudeAr: "١٬٩٠٠–٢٬٢٠٠ م",
    notesAr: "برغموت · خوخ أبيض · ياسمين", tagAr: "نكهات زهرية",
    descriptionAr: "قهوة ناعمة ومنعشة، بروائح زهرية ولمسة حمضيات صافية.",
    packagingImage: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1000&q=88",
    image: "https://images.pexels.com/photos/4829069/pexels-photo-4829069.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Specialty coffee bags displayed on a café shelf", altAr: "أكياس قهوة مختصة معروضة على رف في مقهى"
  },
  {
    id: "colombia", name: "Huila El Diviso", nameAr: "هويلا إل ديفيسو", category: "espresso", origin: "Huila, Colombia", originAr: "هويلا، كولومبيا",
    price250: 145, roast: "Medium", process: "Washed", altitude: "1,700–1,950 m",
    notes: "Red apple · caramel · cocoa", tag: "ALL DAY",
    description: "A balanced, sweet espresso with a silky body and a familiar chocolate finish.",
    roastAr: "متوسط", processAr: "مغسول", altitudeAr: "١٬٧٠٠–١٬٩٥٠ م",
    notesAr: "تفاح أحمر · كراميل · كاكاو", tagAr: "لكل يوم",
    descriptionAr: "إسبريسو متوازن وحلو، بقوام ناعم ونهاية بطعم الشوكولاتة.",
    packagingImage: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=88",
    image: "https://images.pexels.com/photos/16615074/pexels-photo-16615074.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Rows of packaged coffee displayed in a neighborhood shop", altAr: "أكياس قهوة معروضة في متجر محلي"
  },
  {
    id: "brazil", name: "Cerrado Natural", nameAr: "سيرادو ناتشورال", category: "espresso", origin: "Cerrado Mineiro, Brazil", originAr: "سيرادو مينيرو، البرازيل",
    price250: 135, roast: "Medium-dark", process: "Natural", altitude: "1,000–1,200 m",
    notes: "Hazelnut · milk chocolate · fig", tag: "COMFORT CUP",
    description: "Round and comforting, with a gentle fruit sweetness and a lasting cocoa note.",
    roastAr: "متوسط إلى داكن", processAr: "تجفيف طبيعي", altitudeAr: "١٬٠٠٠–١٬٢٠٠ م",
    notesAr: "بندق · شوكولاتة بالحليب · تين", tagAr: "قهوة مريحة",
    descriptionAr: "قهوة متوازنة وغنية، بحلاوة فاكهية لطيفة ولمسة كاكاو تدوم.",
    packagingImage: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=88",
    image: "https://images.pexels.com/photos/14838259/pexels-photo-14838259.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "A small batch of coffee bags arranged for retail", altAr: "مجموعة أكياس قهوة مختصة جاهزة للعرض"
  },
  {
    id: "kenya", name: "Kirinyaga AA", nameAr: "كيرينياجا AA", category: "filter", origin: "Kirinyaga, Kenya", originAr: "كيرينياجا، كينيا",
    price250: 185, roast: "Light", process: "Washed", altitude: "1,700–1,900 m",
    notes: "Blackcurrant · blood orange · hibiscus", tag: "SMALL LOT",
    description: "Juicy and expressive, with bright fruit character and a crisp finish.",
    roastAr: "خفيف", processAr: "مغسول", altitudeAr: "١٬٧٠٠–١٬٩٠٠ م",
    notesAr: "كشمش أسود · برتقال أحمر · كركديه", tagAr: "دفعة محدودة",
    descriptionAr: "قهوة نابضة بالفواكه، بطعم مشرق ونهاية منعشة.",
    packagingImage: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=88",
    image: "https://images.pexels.com/photos/32432717/pexels-photo-32432717.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Coffee bags and cups displayed on café shelving", altAr: "أكياس قهوة وأكواب معروضة على رفوف مقهى"
  },
  {
    id: "house", name: "AYMAN House", nameAr: "خلطة أيمن", category: "espresso", origin: "Brazil · Colombia", originAr: "البرازيل · كولومبيا",
    price250: 125, roast: "Medium", process: "Natural · washed", altitude: "1,100–1,800 m",
    notes: "Toffee · almond · ripe pear", tag: "HOUSE BLEND",
    description: "Our everyday blend: sweet, easy to brew and lovely with or without milk.",
    roastAr: "متوسط", processAr: "طبيعي · مغسول", altitudeAr: "١٬١٠٠–١٬٨٠٠ م",
    notesAr: "توفي · لوز · إجاص ناضج", tagAr: "خلطة أيمن",
    descriptionAr: "خلطتنا اليومية: حلوة وسهلة التحضير، لذيذة مع الحليب أو بدونه.",
    packagingImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=88",
    image: "https://images.pexels.com/photos/37539930/pexels-photo-37539930.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "A monochrome assortment of coffee bags on a retail shelf", altAr: "مجموعة أكياس قهوة بألوان هادئة على رف متجر"
  },
  {
    id: "guatemala", name: "Antigua La Soledad", nameAr: "أنتيغوا لا سوليداد", category: "filter", origin: "Antigua, Guatemala", originAr: "أنتيغوا، غواتيمالا",
    price250: 155, roast: "Medium", process: "Washed", altitude: "1,500–1,700 m",
    notes: "Orange · cacao nib · panela", tag: "SLOW MORNING",
    description: "A sweet, steady filter coffee with soft citrus and a rounded cocoa finish.",
    roastAr: "متوسط", processAr: "مغسول", altitudeAr: "١٬٥٠٠–١٬٧٠٠ م",
    notesAr: "برتقال · حبيبات الكاكاو · بانِيلا", tagAr: "صباح هادئ",
    image: "https://images.pexels.com/photos/22679458/pexels-photo-22679458.jpeg?auto=compress&cs=tinysrgb&w=1000",
    descriptionAr: "قهوة مقطرة حلوة ومتوازنة، بلمسة حمضيات ونهاية غنية بالكاكاو.",
    packagingImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=88",
    alt: "Fresh coffee beans being packed into bags by hand", altAr: "تعبئة حبوب القهوة الطازجة يدوياً في الأكياس"
  }
];

const weights = [
  { id: "250g", label: "250 g", labelAr: "٢٥٠ غ", multiplier: 1 },
  { id: "500g", label: "500 g", labelAr: "٥٠٠ غ", multiplier: 1.85 },
  { id: "1kg", label: "1 kg", labelAr: "١ كغ", multiplier: 3.5 }
];
const translations = {
  en: {
    "brand-home": "AYMAN home", "open-menu": "Open menu", "close-menu": "Close menu",
    "main-navigation": "Main navigation", "nav-coffee": "Coffee", "nav-approach": "Our approach",
    "nav-journal": "The journal", "switch-language": "Switch to Arabic", "bag": "Bag",
    "open-bag": "Open shopping bag", "hero-alt": "Coffee being carefully prepared in a warm, sunlit roastery",
    "hero-eyebrow": "SPECIALTY COFFEE · CASABLANCA",
    "hero-title": "Take the<br>long way <em>to coffee.</em>",
    "hero-description": "Beautifully considered coffees, sourced with care and roasted fresh for the everyday ritual.",
    "hero-cta": "Explore the collection", "hero-index": "AYMAN / 001",
    "hero-caption": "SLOW ROASTED · ALWAYS FRESH", "intro-eyebrow": "A BETTER KIND OF EVERYDAY",
    "intro-title": "Good coffee asks<br>for <em>a little attention.</em>",
    "intro-copy": "We work with thoughtful producers, buy coffees at their best, and roast in small batches. Nothing complicated. Just more care in every cup.",
    "collection-eyebrow": "THE AYMAN COFFEE EDIT",
    "collection-title": "Find your <em>daily favourite.</em>",
    "collection-aside": "Freshly roasted in small batches.<br>Choose a coffee, then choose your bag.",
    "search-label": "Search coffees", "search-placeholder": "Search by coffee, origin or tasting note",
    "filter-label": "Filter by brew style", "filter-all": "All brew styles",
    "espresso": "Espresso", "filter": "Filter", "sort-label": "Sort coffees",
    "sort-featured": "Featured", "sort-low": "Price: low to high", "sort-high": "Price: high to low",
    "catalog-disclaimer": "Concept catalogue for demonstration. AYMAN cartons are branded visual concepts; prices, roast profiles and availability are illustrative. No coffee is being sold or shipped through this page.",
    "craft-alt": "A barista steaming milk on a professional espresso machine",
    "craft-caption": "CARE AT THE ESPRESSO BAR", "craft-eyebrow": "FROM ORIGIN TO YOUR CUP",
    "craft-title": "Let the coffee<br>tell you <em>where it's from.</em>",
    "craft-copy": "Every lot has its own character. We keep the roast honest, share the details that matter, and let the place, people and harvest speak for themselves.",
    "craft-cta": "Meet the coffees", "journal-alt": "Coffee poured from a French press into a clear glass cup",
    "journal-eyebrow": "A SMALL MOMENT, WELL MADE",
    "journal-title": "Make time<br>for the <em>first cup.</em>",
    "journal-copy": "Good coffee doesn't need a special occasion. It can be the occasion.",
    "journal-cta": "Choose your coffee", "footer-tagline": "Thoughtful coffee. Slower moments.",
    "footer-location": "AYMAN Coffee · Casablanca, Morocco", "bag-eyebrow": "YOUR SELECTION",
    "bag-title": "Your bag", "close-bag": "Close bag", "subtotal": "Subtotal",
    "delivery-note": "Free delivery to all Moroccan cities.",
    "checkout-cta": "Continue to checkout",
    "checkout-note": "Demonstration checkout only — no payment or order is transmitted.",
    "close-details": "Close product details", "close-checkout": "Close checkout",
    "demo-eyebrow": "DEMO CHECKOUT · NO PAYMENT TAKEN", "checkout-title": "A few details.",
    "checkout-intro": "This preview won't send an order or charge you. Fill in the form to see a sample order summary.",
    "name-label": "Full name", "phone-label": "Phone number", "address-label": "Delivery area / address",
    "checkout-demo-note": "No data leaves this browser. This is a demonstration only, not a connected store.",
    "review-order": "Review demo order", "summary": "Order summary", "roast": "Roast",
    "process": "Process", "tasting-notes": "Tasting notes", "choose-bag": "Choose your bag",
    "add-to-bag": "Add to bag", "reference-photo": "Illustrative AYMAN packaging concept. No products are for sale through this demonstration.",
    "explore": "Explore coffee", "details-sizes": "Details & sizes", "add": "Add to bag",
    "weight-250": "250 g", "page-title": "AYMAN — Specialty Coffee, Casablanca",
    "page-description": "Explore AYMAN's specialty coffee concept, with origin details, roast profiles, tasting notes and bag sizes.",
    "all-day": "ALL DAY", "filter-type": "Filter", "espresso-type": "Espresso",
    "light-roast": "Light roast", "medium-roast": "Medium roast", "medium-dark-roast": "Medium-dark roast",
    "result-one": "coffee", "result-many": "coffees", "no-results": "No coffees match that search. Try another origin or tasting note.",
    "empty-bag": "Your bag is waiting for a coffee.", "remove": "Remove", "quantity": "Quantity for",
    "added": "added to your bag", "name-error": "Please enter your name (at least 2 characters).",
    "phone-error": "Enter a valid phone number (8–15 digits, spaces or + allowed).",
    "address-error": "Please enter a delivery area or address (at least 5 characters).",
    "demo-feedback": "Demo preview complete. No order was sent, no payment was taken, and your bag has been kept.",
    "currency": "MAD"
  },
  ar: {
    "brand-home": "الصفحة الرئيسية لأيمان", "open-menu": "افتح القائمة", "close-menu": "أغلق القائمة",
    "main-navigation": "التنقل الرئيسي", "nav-coffee": "القهوة", "nav-approach": "نهجنا",
    "nav-journal": "يوميات القهوة", "switch-language": "التبديل إلى الإنجليزية", "bag": "السلة",
    "open-bag": "افتح سلة المشتريات", "hero-alt": "تحضير القهوة بعناية في محمصة مضاءة بنور الشمس",
    "hero-eyebrow": "قهوة مختصة · الدار البيضاء",
    "hero-title": "تمهّل قليلاً<br><em>واستمتع بقهوتك.</em>",
    "hero-description": "قهوة مختارة بعناية، محمصة طازجة لتكون طقساً جميلاً في يومك.",
    "hero-cta": "اكتشف التشكيلة", "hero-index": "أيمان / ٠٠١",
    "hero-caption": "تحميص هادئ · طزاجة تدوم", "intro-eyebrow": "تفاصيل صغيرة ليوم أجمل",
    "intro-title": "القهوة الجيدة تستحق<br><em>قليلاً من التمهّل.</em>",
    "intro-copy": "نتعاون مع منتجين يهتمون بالتفاصيل، ونختار القهوة في أفضل مواسمها، ثم نحمصها على دفعات صغيرة. ببساطة، عناية أكثر في كل فنجان.",
    "collection-eyebrow": "اختيارات أيمن من القهوة",
    "collection-title": "اعثر على <em>قهوتك اليومية.</em>",
    "collection-aside": "تحميص طازج على دفعات صغيرة.<br>اختر القهوة ثم حجم الكيس.",
    "search-label": "ابحث عن القهوة", "search-placeholder": "ابحث بالاسم أو المنشأ أو النكهات",
    "filter-label": "تصفية حسب طريقة التحضير", "filter-all": "كل طرق التحضير",
    "espresso": "إسبريسو", "filter": "قهوة مقطرة", "sort-label": "ترتيب أنواع القهوة",
    "sort-featured": "مختارة", "sort-low": "السعر: من الأقل إلى الأعلى", "sort-high": "السعر: من الأعلى إلى الأقل",
    "catalog-disclaimer": "تشكيلة تجريبية للتصميم. عبوات أيمن عُلِبت كسلاسل تصميمية؛ الأسعار ودرجات التحميص والتوفر افتراضية. لا تُباع القهوة ولا تُشحن عبر هذه الصفحة.",
    "craft-alt": "باريستا يبخر الحليب باستخدام آلة إسبريسو احترافية",
    "craft-caption": "عناية خلف آلة الإسبريسو", "craft-eyebrow": "من المنشأ إلى فنجانك",
    "craft-title": "كل قهوة تحكي<br><em>حكاية منشئها.</em>",
    "craft-copy": "لكل محصول شخصيته الخاصة. نترك التحميص متوازناً، ونشارك التفاصيل المهمة، ليتحدث المكان والمزارعون وموسم الحصاد عن أنفسهم.",
    "craft-cta": "تعرّف على أنواع القهوة", "journal-alt": "صب القهوة من أداة الضغط الفرنسية في كوب زجاجي",
    "journal-eyebrow": "لحظة صغيرة، بتفاصيل جميلة",
    "journal-title": "تمهّل قليلاً<br><em>مع أول فنجان.</em>",
    "journal-copy": "القهوة الجيدة لا تحتاج إلى مناسبة خاصة؛ فهي المناسبة.",
    "journal-cta": "اختر قهوتك", "footer-tagline": "قهوة بتأنٍّ. ولحظات أهدأ.",
    "footer-location": "قهوة أيمن · الدار البيضاء، المغرب", "bag-eyebrow": "اختياراتك",
    "bag-title": "سلة المشتريات", "close-bag": "أغلق السلة", "subtotal": "المجموع الفرعي",
    "delivery-note": "توصيل مجاني لجميع مدن المغرب.",
    "checkout-cta": "تابع إلى إتمام الطلب",
    "checkout-note": "إتمام تجريبي فقط — لا يتم إرسال طلب أو دفع.",
    "close-details": "أغلق تفاصيل المنتج", "close-checkout": "أغلق صفحة الطلب",
    "demo-eyebrow": "طلب تجريبي · لا يوجد دفع",
    "checkout-title": "بعض التفاصيل.", "checkout-intro": "هذا العرض لا يرسل طلباً ولا يخصم أي مبلغ. املأ البيانات لمعاينة ملخص الطلب.",
    "name-label": "الاسم الكامل", "phone-label": "رقم الهاتف", "address-label": "منطقة التوصيل / العنوان",
    "checkout-demo-note": "لا تغادر البيانات هذا المتصفح. هذا عرض تجريبي وليس متجراً متصلاً.",
    "review-order": "عاين الطلب التجريبي", "summary": "ملخص الطلب", "roast": "درجة التحميص",
    "process": "المعالجة", "tasting-notes": "نكهات القهوة", "choose-bag": "اختر حجم الكيس",
    "add-to-bag": "أضف إلى السلة", "reference-photo": "تصميم توضيحي لعبوات أيمن. لا توجد منتجات معروضة للبيع في هذه التجربة.",
    "explore": "اكتشف القهوة", "details-sizes": "التفاصيل والأحجام", "add": "أضف إلى السلة",
    "weight-250": "٢٥٠ غ", "page-title": "أيمان — قهوة مختصة، الدار البيضاء",
    "page-description": "اكتشف تشكيلة أيمن التجريبية من القهوة المختصة، مع تفاصيل المنشأ والتحميص والنكهات وأحجام الأكياس.",
    "all-day": "لكل يوم", "filter-type": "قهوة مقطرة", "espresso-type": "إسبريسو",
    "light-roast": "تحميص خفيف", "medium-roast": "تحميص متوسط", "medium-dark-roast": "تحميص متوسط إلى داكن",
    "result-one": "نوع قهوة", "result-many": "أنواع قهوة", "no-results": "لا توجد قهوة تطابق بحثك. جرّب منشأً أو نكهة أخرى.",
    "empty-bag": "سلتك بانتظار قهوتك.", "remove": "حذف", "quantity": "الكمية من",
    "added": "أُضيفت إلى السلة", "name-error": "يرجى إدخال الاسم (حرفان على الأقل).",
    "phone-error": "أدخل رقم هاتف صحيحاً (من ٨ إلى ١٥ رقماً).",
    "address-error": "يرجى إدخال منطقة التوصيل أو العنوان (٥ أحرف على الأقل).",
    "demo-feedback": "اكتملت معاينة الطلب. لم يُرسل أي طلب أو دفعة، واحتفظنا بمحتويات سلتك.",
    "currency": "د.م."
  }
};

let language = localStorage.getItem("serein-language") === "ar" ? "ar" : "en";
const t = key => translations[language][key];
const localized = (item, key) => item[language === "ar" ? `${key}Ar` : key];

const priceFor = (product, weight) => Math.round(product.price250 * weight.multiplier);
const formatPrice = amount => `${amount.toLocaleString(language === "ar" ? "ar-MA" : "en-MA")} ${t("currency")}`;
const productById = id => products.find(product => product.id === id);

function readCart() {
  const saved = JSON.parse(localStorage.getItem("serein-cart") || "[]");
  if (!Array.isArray(saved)) return [];
  return saved.reduce((valid, entry) => {
    const product = productById(entry.id);
    const weight = weights.find(option => option.id === entry.weight || option.label === entry.weight || option.labelAr === entry.weight)
      || (entry.weight ? null : weights[0]);
    const quantity = Number(entry.quantity);
    if (product && weight && Number.isInteger(quantity) && quantity > 0) {
      const current = valid.find(item => item.id === entry.id && item.weight === weight.id);
      if (current) current.quantity += quantity;
      else valid.push({ id: entry.id, weight: weight.id, quantity });
    }
    return valid;
  }, []);
}

let cart = readCart();
let activeProduct = null;
let toastTimer;
const productGrid = document.getElementById("products");
const cartDrawer = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const productModal = document.getElementById("modal");
const checkoutDialog = document.getElementById("checkout-dialog");

function cartonPackageMarkup(product, extraClass = "") {
  return `
    <span class="carton-package ${extraClass}" aria-label="AYMAN 001 coffee carton for ${localized(product, "name")}">
      <img class="carton-photo" src="${product.packagingImage}" alt="" loading="lazy">
      <span class="carton-top"></span>
      <span class="carton-side"></span>
      <span class="carton-label">
        <span class="carton-filling" aria-hidden="true">
          <i class="carton-bean carton-bean-1"></i>
          <i class="carton-bean carton-bean-2"></i>
          <i class="carton-bean carton-bean-3"></i>
          <i class="carton-bean carton-bean-4"></i>
          <i class="carton-bean carton-bean-5"></i>
        </span>
        <span class="carton-brand">AYMAN</span>
        <span class="carton-index">001</span>
        <span class="carton-product">${localized(product, "name")}</span>
        <span class="carton-origin">${localized(product, "origin")}</span>
        <span class="carton-weight">250 g</span>
      </span>
    </span>`;
}

function renderProducts() {
  const search = document.getElementById("search").value.trim().toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;
  const matching = products.filter(product => {
    const searchable = [
      product.name, product.nameAr, product.origin, product.originAr, product.roast, product.roastAr,
      product.notes, product.notesAr, product.description, product.descriptionAr
    ].join(" ").toLowerCase();
    return searchable.includes(search) && (category === "all" || product.category === category);
  });

  if (sort === "low") matching.sort((a, b) => a.price250 - b.price250);
  if (sort === "high") matching.sort((a, b) => b.price250 - a.price250);
  document.getElementById("results-count").textContent = `${matching.length} ${t(matching.length === 1 ? "result-one" : "result-many")}`;
  productGrid.innerHTML = matching.length ? matching.map(product => `
    <article class="product-card">
      <button class="product-image" type="button" data-quick-view="${product.id}" aria-label="${language === "ar" ? "عرض تفاصيل " + product.nameAr : "View " + product.name + " details"}">
        <span class="product-tag">${localized(product, "tag")}</span>
        ${cartonPackageMarkup(product, "")}
        <span class="image-action">${t("explore")} <span aria-hidden="true">↗</span></span>
      </button>
      <div class="product-info">
        <div class="product-title-line"><h3>${localized(product, "name")}</h3><span>${formatPrice(product.price250)}</span></div>
        <p class="product-origin">${localized(product, "origin")}</p>
        <p class="product-notes">${localized(product, "notes")}</p>
        <div class="product-specs"><span>${t(product.roast === "Light" ? "light-roast" : product.roast === "Medium-dark" ? "medium-dark-roast" : "medium-roast")}</span><span>${t(product.category === "filter" ? "filter-type" : "espresso-type")}</span><span>${t("weight-250")}</span></div>
        <div class="product-bottom">
          <button type="button" class="text-link" data-quick-view="${product.id}">${t("details-sizes")} <span aria-hidden="true">↗</span></button>
          <button type="button" class="add-button" data-add-product="${product.id}">${t("add")} <span aria-hidden="true">+</span></button>
        </div>
      </div>
    </article>
  `).join("") : `<p class="empty-results">${t("no-results")}</p>`;
}

function persistCart() {
  localStorage.setItem("serein-cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id, weightLabel = "250 g") {
  const product = productById(id);
  const weight = weights.find(option => option.id === weightLabel || option.label === weightLabel || option.labelAr === weightLabel);
  if (!product || !weight) return;
  const existing = cart.find(item => item.id === id && item.weight === weight.id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, weight: weight.id, quantity: 1 });
  persistCart();
  showToast(`${localized(product, "name")} · ${language === "ar" ? weight.labelAr : weight.label} ${t("added")}`);
  setCartOpen(true);
}

function changeQuantity(id, weight, amount) {
  const item = cart.find(entry => entry.id === id && entry.weight === weight);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry !== item);
  persistCart();
}

function removeFromCart(id, weight) {
  cart = cart.filter(item => !(item.id === id && item.weight === weight));
  persistCart();
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = productById(item.id);
    const weight = weights.find(option => option.id === item.weight);
    return sum + (product && weight ? priceFor(product, weight) * item.quantity : 0);
  }, 0);
  document.getElementById("cart-count").textContent = itemCount;
  document.getElementById("cart-heading-count").textContent = `(${itemCount})`;
  document.getElementById("cart-total").textContent = formatPrice(total);
  document.getElementById("checkout-button").disabled = itemCount === 0;
  document.getElementById("cart-items").innerHTML = cart.length ? cart.map(item => {
    const product = productById(item.id);
    const weight = weights.find(option => option.id === item.weight);
    const weightLabel = language === "ar" ? weight.labelAr : weight.label;
    return `
      <article class="cart-item">
        ${cartonPackageMarkup(product, "carton-mini")}
        <div class="cart-item-info">
          <h3>${localized(product, "name")}</h3><p>${localized(product, "origin")} · ${weightLabel}</p>
          <strong>${formatPrice(priceFor(product, weight) * item.quantity)}</strong>
          <div class="quantity-controls" aria-label="${t("quantity")} ${localized(product, "name")}">
            <button type="button" data-quantity="-1" data-id="${item.id}" data-weight="${item.weight}" aria-label="${language === "ar" ? "قلل الكمية" : "Decrease quantity"}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="1" data-id="${item.id}" data-weight="${item.weight}" aria-label="${language === "ar" ? "زد الكمية" : "Increase quantity"}">+</button>
            <button type="button" class="remove-button" data-remove="${item.id}" data-weight="${item.weight}">${t("remove")}</button>
          </div>
        </div>
      </article>`;
  }).join("") : `<p class="cart-empty">${t("empty-bag")}</p>`;
}

function setCartOpen(open) {
  cartDrawer.classList.toggle("active", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
  overlay.classList.toggle("active", open);
  document.body.classList.toggle("locked", open || productModal.classList.contains("active"));
  if (open) document.getElementById("close-cart").focus();
  else document.getElementById("open-cart").focus();
}

function openQuickView(id) {
  const product = productById(id);
  if (!product) return;
  activeProduct = product;
  document.getElementById("modal-product").innerHTML = `
    <div class="modal-product">
      <div class="modal-packaging">
        ${cartonPackageMarkup(product, "carton-modal")}
      </div>
      <div class="modal-product-copy">
        <p class="eyebrow">${localized(product, "tag")} · ${t(product.category === "filter" ? "filter-type" : "espresso-type")}</p>
        <h2 id="modal-title">${localized(product, "name")}</h2>
        <p class="modal-origin">${localized(product, "origin")} · ${language === "ar" ? product.altitudeAr : product.altitude}</p>
        <p>${localized(product, "description")}</p>
        <dl class="coffee-details">
          <div><dt>${t("roast")}</dt><dd>${language === "ar" ? product.roastAr : product.roast}</dd></div>
          <div><dt>${t("process")}</dt><dd>${language === "ar" ? product.processAr : product.process}</dd></div>
          <div><dt>${t("tasting-notes")}</dt><dd>${localized(product, "notes")}</dd></div>
        </dl>
        <label class="weight-label" for="product-weight">${t("choose-bag")}</label>
        <select id="product-weight">${weights.map(weight => `<option value="${weight.id}">${language === "ar" ? weight.labelAr : weight.label} · ${formatPrice(priceFor(product, weight))}</option>`).join("")}</select>
        <button class="main-button modal-add" id="modal-add" type="button"><span>${t("add-to-bag")}</span><span aria-hidden="true">↗</span></button>
        <p class="product-disclaimer">${t("reference-photo")}</p>
      </div>
    </div>`;
  productModal.classList.add("active");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  document.getElementById("modal-add").addEventListener("click", () => {
    const weight = document.getElementById("product-weight").value;
    closeQuickView();
    addToCart(product.id, weight);
  });
  document.querySelector(".modal-close").focus();
}

function closeQuickView() {
  productModal.classList.remove("active");
  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.toggle("locked", cartDrawer.classList.contains("active"));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("active");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("active"), 2400);
}

function openCheckout() {
  if (!cart.length) return;
  const total = cart.reduce((sum, item) => {
    const product = productById(item.id);
    const weight = weights.find(option => option.id === item.weight);
    return sum + priceFor(product, weight) * item.quantity;
  }, 0);
  document.getElementById("checkout-summary").innerHTML = `
    <h3>${t("summary")} <span>${formatPrice(total)}</span></h3>
    ${cart.map(item => {
      const product = productById(item.id);
      const weight = weights.find(option => option.id === item.weight);
      return `<p>${localized(product, "name")} · ${language === "ar" ? weight.labelAr : weight.label} × ${item.quantity}<strong>${formatPrice(priceFor(product, weight) * item.quantity)}</strong></p>`;
    }).join("")}`;
  document.getElementById("checkout-feedback").textContent = "";
  checkoutDialog.showModal();
  document.getElementById("customer-name").focus();
}

const fieldRules = [
  { id: "customer-name", errorId: "name-error", message: "name-error" },
  { id: "customer-phone", errorId: "phone-error", message: "phone-error" },
  { id: "customer-address", errorId: "address-error", message: "address-error" }
];

function validateCheckout() {
  let valid = true;
  fieldRules.forEach(rule => {
    const field = document.getElementById(rule.id);
    const error = document.getElementById(rule.errorId);
    let fieldValid = field.value.trim().length >= (rule.id === "customer-name" ? 2 : rule.id === "customer-address" ? 5 : 8);
    if (rule.id === "customer-phone") {
      const digits = field.value.replace(/\D/g, "");
      fieldValid = /^\+?[0-9][0-9 ()-]*[0-9]$/.test(field.value.trim()) && digits.length >= 8 && digits.length <= 15;
    }
    error.textContent = fieldValid ? "" : t(rule.message);
    field.setAttribute("aria-invalid", String(!fieldValid));
    if (!fieldValid) valid = false;
  });
  return valid;
}

document.getElementById("search").addEventListener("input", renderProducts);
document.getElementById("category").addEventListener("change", renderProducts);
document.getElementById("sort").addEventListener("change", renderProducts);

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-product]");
  const quickViewButton = event.target.closest("[data-quick-view]");
  if (addButton) addToCart(addButton.dataset.addProduct);
  else if (quickViewButton) openQuickView(quickViewButton.dataset.quickView);
});

document.getElementById("cart-items").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(quantityButton.dataset.id, quantityButton.dataset.weight, Number(quantityButton.dataset.quantity));
  if (removeButton) removeFromCart(removeButton.dataset.remove, removeButton.dataset.weight);
});

const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");
menuButton.addEventListener("click", () => {
  const expanded = mainNav.classList.toggle("active");
  menuButton.setAttribute("aria-expanded", String(expanded));
  menuButton.setAttribute("aria-label", t(expanded ? "close-menu" : "open-menu"));
  menuButton.textContent = expanded ? "×" : "☰";
});
mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", t("open-menu"));
    menuButton.textContent = "☰";
  }
});

document.getElementById("open-cart").addEventListener("click", () => setCartOpen(true));
document.getElementById("close-cart").addEventListener("click", () => setCartOpen(false));
overlay.addEventListener("click", () => setCartOpen(false));
document.getElementById("checkout-button").addEventListener("click", openCheckout);
document.getElementById("close-checkout").addEventListener("click", () => checkoutDialog.close());
document.querySelector(".modal-close").addEventListener("click", closeQuickView);
productModal.addEventListener("click", event => {
  if (event.target === productModal) closeQuickView();
});

document.getElementById("checkout-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!validateCheckout()) {
    document.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  document.getElementById("checkout-feedback").textContent = t("demo-feedback");
});
fieldRules.forEach(rule => {
  document.getElementById(rule.id).addEventListener("input", () => {
    document.getElementById(rule.errorId).textContent = "";
    document.getElementById(rule.id).removeAttribute("aria-invalid");
  });
});

menuButton.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    mainNav.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuButton.textContent = "☰";
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (mainNav.classList.contains("active")) {
    mainNav.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", t("open-menu"));
    menuButton.textContent = "☰";
  }
  closeQuickView();
  if (cartDrawer.classList.contains("active")) setCartOpen(false);
  if (checkoutDialog.open) checkoutDialog.close();
});
document.getElementById("year").textContent = new Date().getFullYear();

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", language === "ar");
  document.title = t("page-title");
  document.querySelector('meta[name="description"]').content = t("page-description");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    element.alt = t(element.dataset.i18nAlt);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  const languageButton = document.getElementById("language-toggle");
  languageButton.textContent = language === "ar" ? "English" : "العربية";
  languageButton.setAttribute("aria-label", t("switch-language"));
  menuButton.setAttribute("aria-label", t(mainNav.classList.contains("active") ? "close-menu" : "open-menu"));
  localStorage.setItem("serein-language", language);
  renderProducts();
  renderCart();
}

document.getElementById("language-toggle").addEventListener("click", () => {
  setLanguage(language === "en" ? "ar" : "en");
});

document.querySelectorAll(".hero-photo").forEach(image => {
  const markLoaded = () => image.classList.add("loaded");
  if (image.complete && image.naturalWidth > 0) markLoaded();
  else image.addEventListener("load", markLoaded, { once: true });
});

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 })
  : null;
document.querySelectorAll(".intro, .section-heading, .craft-photo, .craft-copy, .journal-copy, .product-card").forEach(element => {
  element.classList.add("reveal");
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("is-visible");
});

const heroPhoto = document.querySelector(".hero-photo");
let parallaxFrame = 0;
window.addEventListener("scroll", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || parallaxFrame) return;
  parallaxFrame = window.requestAnimationFrame(() => {
    const offset = Math.min(window.scrollY, window.innerHeight) * 0.12;
    heroPhoto.style.setProperty("--parallax-y", `${offset}px`);
    parallaxFrame = 0;
  });
}, { passive: true });

setLanguage(language);
