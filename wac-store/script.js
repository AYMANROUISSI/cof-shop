const products = [
  { id: "home-shirt", category: "maillots", type: "shirt", color: "#b31e2d", price: 520, badge: "BEST-SELLER", fr: "Maillot domicile", ar: "قميص الفريق الأساسي", detailFr: "Rouge & blanc · Collection supporters", detailAr: "أحمر وأبيض · مجموعة المشجعين", colors: [["Rouge", "#a91625"], ["Blanc", "#eee9df"]], sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { id: "away-shirt", category: "maillots", type: "shirt", color: "#eee8de", price: 490, badge: "NOUVEAUTÉ", fr: "Maillot extérieur", ar: "قميص الفريق الاحتياطي", detailFr: "Clair avec détails rouges · Exemple Kappa", detailAr: "فاتح بتفاصيل حمراء · مثال Kappa", colors: [["Blanc", "#eee9df"], ["Rouge", "#a91625"]], sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { id: "jacket", category: "training", type: "jacket", color: "#a91625", price: 690, badge: "NOUVEAU DROP", fr: "Veste d’échauffement", ar: "سترة الإحماء", detailFr: "Coupe sportive · Doublure légère", detailAr: "قصة رياضية · بطانة خفيفة", colors: [["Rouge", "#a91625"], ["Noir", "#272323"]], sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "tracksuit", category: "training", type: "tracksuit", color: "#242121", price: 890, badge: "ENSEMBLE", fr: "Ensemble d’entraînement", ar: "بدلة التدريب", detailFr: "Veste zippée + pantalon · Rouge & noir", detailAr: "سترة بسحاب + سروال · أحمر وأسود", colors: [["Noir & rouge", "#a91625"], ["Rouge & blanc", "#c02b39"]], sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "scarf", category: "accessoires", type: "scarf", color: "#a91625", price: 140, badge: "TRIBUNES", fr: "Écharpe supporter", ar: "وشاح المشجعين", detailFr: "Maille douce · Rouge et blanc", detailAr: "نسيج ناعم · أحمر وأبيض", colors: [["Rouge & blanc", "#a91625"]], sizes: ["Taille unique"] },
  { id: "cap", category: "accessoires", type: "cap", color: "#a91625", price: 190, badge: "ESSENTIEL", fr: "Casquette Wydad", ar: "قبعة الوداد", detailFr: "Visière courbe · Réglable", detailAr: "حافة منحنية · قابلة للتعديل", colors: [["Rouge", "#a91625"], ["Blanc", "#eee9df"]], sizes: ["Taille unique"] },
  { id: "beanie", category: "accessoires", type: "beanie", color: "#eee8de", price: 160, badge: "HIVER", fr: "Bonnet à pompon", ar: "قبعة صوفية", detailFr: "Tricot côtelé · Écusson à confirmer", detailAr: "صوف مضلع · الشعار يحتاج تأكيد", colors: [["Blanc", "#eee9df"], ["Rouge", "#a91625"]], sizes: ["Taille unique"] },
  { id: "boots", category: "chaussures", type: "boots", color: "#a91625", price: 760, badge: "TERRAIN", fr: "Crampons de football", ar: "حذاء كرة القدم", detailFr: "Semelle terrain · Tailles 40–45", detailAr: "نعل للملعب · مقاسات 40–45", colors: [["Rouge", "#a91625"], ["Noir", "#272323"]], sizes: ["40", "41", "42", "43", "44", "45"] },
  { id: "bag", category: "accessoires", type: "bag", color: "#252222", price: 350, badge: "DÉPLACEMENT", fr: "Sac de sport", ar: "حقيبة رياضية", detailFr: "Compartiment chaussures · Grand format", detailAr: "حجرة للحذاء · حجم كبير", colors: [["Noir", "#272323"], ["Rouge", "#a91625"]], sizes: ["Taille unique"] },
  { id: "ball", category: "accessoires", type: "ball", color: "#eee8de", price: 220, badge: "POUR JOUER", fr: "Mini ballon supporter", ar: "كرة صغيرة للمشجعين", detailFr: "Rouge & blanc · Taille loisir", detailAr: "أحمر وأبيض · حجم ترفيهي", colors: [["Rouge & blanc", "#a91625"]], sizes: ["Taille unique"] }
];

const translations = {
  fr: {
    announcement: "L’ESPRIT WYDAD, À PORTER PARTOUT ✦ COLLECTION SUPPORTERS",
    "nav-collection": "Collection", "nav-story": "Notre esprit", "nav-contact": "Contact",
    cart: "Panier", "hero-eyebrow": "POUR LES ROUGES, DEPUIS CASA",
    "hero-title": "Le rouge et blanc,<br><em>une fierté à porter.</em>",
    "hero-description": "Maillots, vestes et accessoires pour vivre chaque match avec le Wydad — au stade comme dans la rue.",
    "shop-now": "DÉCOUVRIR LA COLLECTION", "hero-note": "ROUGE DEPUIS 1937",
    "perk-one": "Style supporters", "perk-two": "Livraison au Maroc", "perk-three": "Tailles du XS au XXL",
    "new-drop": "NOUVEAU DROP", "jacket-name": "Veste d’échauffement",
    "jacket-caption": "Rouge, blanche, prête pour le match.", "view-products": "VOIR LES ARTICLES ↗",
    "collection-eyebrow": "LE VESTIAIRE DES SUPPORTERS", "collection-title": "Porte tes couleurs.",
    "collection-description": "Des idées de maillots et d’équipements à personnaliser avec les références officielles du club.",
    "filter-all": "Tout voir", "filter-shirts": "Maillots", "filter-training": "Entraînement",
    "filter-accessories": "Accessoires", "filter-shoes": "Chaussures", "filter-note": "EXEMPLES DE PRODUITS",
    "catalog-note": "Maquettes de démonstration : visuels, prix, marques et disponibilités à confirmer avant publication.",
    "story-eyebrow": "UN CLUB, UNE VILLE, UNE FAMILLE", "story-title": "De Casa. Pour toujours.",
    "story-copy": "Le jour du match, dans les tribunes ou dans la rue : le rouge et blanc nous rassemble. Compose ton look supporter avec les pièces qui te ressemblent.",
    "story-cta": "TROUVER MON LOOK", "footer-note": "Prototype de boutique supporters — les produits présentés sont des exemples non officiels.",
    "dialog-eyebrow": "PERSONNALISE TON CHOIX", "size-label": "Taille", "color-label": "Coloris",
    "add-to-cart": "AJOUTER AU PANIER", "cart-eyebrow": "TA SÉLECTION", "cart-title": "Mon panier",
    "cart-total": "Total estimé", "cart-disclaimer": "Prototype de démonstration : aucune commande réelle n’est envoyée.",
    "continue-shopping": "CONTINUER MES ACHATS", "choose": "CHOISIR LES OPTIONS ↗", "remove": "Retirer",
    "empty-cart": "Ton panier est encore vide.", "one-size": "Taille unique", currency: "DH",
    "added": "Article ajouté au panier"
  },
  ar: {
    announcement: "روح الوداد معك في كل مكان ✦ مجموعة المشجعين",
    "nav-collection": "التشكيلة", "nav-story": "روح الوداد", "nav-contact": "تواصل معنا",
    cart: "السلة", "hero-eyebrow": "للحمر، من كازا",
    "hero-title": "الأحمر والأبيض،<br><em>فخر نرتديه.</em>",
    "hero-description": "قمصان وسترات وإكسسوارات لتعيش كل مباراة مع الوداد، في الملعب وخارجه.",
    "shop-now": "اكتشف التشكيلة", "hero-note": "حمر من 1937",
    "perk-one": "ستايل المشجعين", "perk-two": "التوصيل في المغرب", "perk-three": "مقاسات من XS إلى XXL",
    "new-drop": "إصدار جديد", "jacket-name": "سترة الإحماء",
    "jacket-caption": "حمراء وبيضاء، جاهزة للمباراة.", "view-products": "شاهد المنتجات ↗",
    "collection-eyebrow": "خزانة المشجعين", "collection-title": "ارتدِ ألوانك.",
    "collection-description": "أمثلة للقمصان والمستلزمات، ويمكن استبدالها بالمنتجات الرسمية المعتمدة للنادي.",
    "filter-all": "عرض الكل", "filter-shirts": "القمصان", "filter-training": "التدريب",
    "filter-accessories": "الإكسسوارات", "filter-shoes": "الأحذية", "filter-note": "أمثلة للمنتجات",
    "catalog-note": "نماذج تجريبية: يجب تأكيد الصور والأسعار والعلامات التجارية والتوفر قبل النشر.",
    "story-eyebrow": "نادي، مدينة، عائلة", "story-title": "من كازا. إلى الأبد.",
    "story-copy": "يوم المباراة، في المدرجات أو في الشارع: الأحمر والأبيض يجمعنا. كوّن إطلالة المشجع على ذوقك.",
    "story-cta": "اختر إطلالتك", "footer-note": "نموذج لمتجر المشجعين — المنتجات المعروضة أمثلة غير رسمية.",
    "dialog-eyebrow": "اختر التفاصيل", "size-label": "المقاس", "color-label": "اللون",
    "add-to-cart": "أضف إلى السلة", "cart-eyebrow": "اختياراتك", "cart-title": "سلة المشتريات",
    "cart-total": "المجموع التقديري", "cart-disclaimer": "نموذج تجريبي: لا يتم إرسال طلب حقيقي.",
    "continue-shopping": "تابع التسوق", "choose": "اختر الخيارات ↗", "remove": "حذف",
    "empty-cart": "السلة فارغة حالياً.", "one-size": "مقاس موحد", currency: "درهم",
    "added": "تمت الإضافة إلى السلة"
  }
};

const categoryLabels = {
  fr: { maillots: "Maillots", training: "Entraînement", accessoires: "Accessoires", chaussures: "Chaussures" },
  ar: { maillots: "قمصان", training: "ملابس التدريب", accessoires: "إكسسوارات", chaussures: "أحذية" }
};
let language = "fr";
let selectedProduct = null;
let cart = [];
const productGrid = document.querySelector("#product-grid");
const productDialog = document.querySelector("#product-dialog");
const cartDialog = document.querySelector("#cart-dialog");

function artwork(product) {
  const fill = product.color;
  const white = "#f5eee5";
  const shadow = '<ellipse cx="100" cy="185" rx="54" ry="8" fill="#312622" opacity=".12"/>';
  let shape = "";

  if (product.type === "shirt" || product.type === "jacket" || product.type === "tracksuit") {
    shape = `<path d="M62 43 79 31h42l17 12 25 15-15 35-17-9v68H69V84l-17 9-15-35z" fill="${fill}" stroke="#3a2925" stroke-opacity=".18" stroke-width="2"/>`;
    shape += `<path d="M79 31 100 44l21-13-9 24H88z" fill="${white}"/>`;
    shape += `<path d="M91 46h18v105H91z" fill="${white}" opacity=".94"/>`;
    shape += `<path d="M42 61 36 81l20 9 8-13zm116 0 6 20-20 9-8-13z" fill="${white}" opacity=".9"/>`;
    if (product.type === "jacket" || product.type === "tracksuit") {
      shape += `<path d="M96 45h8v105h-8z" fill="#282322"/><path d="M71 68h58" stroke="${white}" stroke-width="2" opacity=".7"/>`;
    }
    if (product.type === "tracksuit") {
      shape += `<path d="M75 150h23l-4 30H73zm28 0h23l3 30h-21z" fill="#272323"/><path d="M80 159h14m14 0h13" stroke="${white}" stroke-width="2"/>`;
    }
    shape += `<path d="M84 62h11m10 0h11" stroke="${white}" stroke-width="3" opacity=".65"/>`;
  } else if (product.type === "scarf") {
    shape = `<path d="M34 73q12-9 25 0t25 0 25 0 25 0 25 0v55q-12 9-25 0t-25 0-25 0-25 0-25 0z" fill="${fill}" stroke="#3a2925" stroke-opacity=".2" stroke-width="2"/>`;
    shape += `<path d="M45 75v52m22-54v56m22-56v56m22-56v56m22-56v56m22-56v52" stroke="${white}" stroke-width="6"/>`;
    shape += `<path d="m34 128-7 12m16-10-7 13m136-14 7 12m-16-10 7 13" stroke="${fill}" stroke-width="3"/>`;
  } else if (product.type === "cap") {
    shape = `<path d="M48 115q0-61 52-67 50 4 54 67z" fill="${fill}" stroke="#3a2925" stroke-opacity=".2" stroke-width="2"/>`;
    shape += `<path d="M49 111q28-16 54-6 28 10 54 4 8 9-3 17H53q-10-6-4-15" fill="${white}" stroke="#3a2925" stroke-opacity=".18" stroke-width="2"/>`;
    shape += `<path d="M100 51v55" stroke="${white}" stroke-width="3"/><path d="M59 102h82" stroke="${white}" stroke-width="2" opacity=".65"/>`;
  } else if (product.type === "beanie") {
    shape = `<path d="M51 130q-1-65 49-68 51 3 49 68z" fill="${fill}" stroke="#3a2925" stroke-opacity=".2" stroke-width="2"/>`;
    shape += `<path d="M49 119h102v19H49z" fill="#a91625"/>`;
    shape += `<path d="M66 79v38m20-44v46m28-46v46m20-40v38" stroke="#a91625" stroke-width="3" opacity=".65"/>`;
    shape += `<circle cx="100" cy="57" r="13" fill="#a91625"/>`;
  } else if (product.type === "boots") {
    shape = `<path d="M42 120q17-7 29-34l22 4q6 25 25 32l34 10q17 7 12 24H43q-13-12-1-36z" fill="${fill}" stroke="#382a26" stroke-opacity=".2" stroke-width="2"/>`;
    shape += `<path d="m71 102 21 9m-25 0 20 8m-24 0 18 7" stroke="${white}" stroke-width="3"/>`;
    shape += `<path d="M45 151h113" stroke="${white}" stroke-width="7"/>`;
    shape += `<path d="m57 159-4 12m30-12-2 12m32-12 2 12m29-12 5 12" stroke="#302522" stroke-width="3"/>`;
  } else if (product.type === "bag") {
    shape = `<path d="M59 65h82q12 0 12 13v73H47V78q0-13 12-13z" fill="${fill}" stroke="#342823" stroke-opacity=".2" stroke-width="2"/>`;
    shape += `<path d="M77 67q0-29 23-29t23 29" fill="none" stroke="${white}" stroke-width="7"/>`;
    shape += `<path d="M48 121h104v10H48z" fill="${white}" opacity=".88"/><path d="M92 80h17v24H92z" fill="${white}" opacity=".92"/>`;
  } else {
    shape = `<circle cx="100" cy="105" r="54" fill="${white}" stroke="#342823" stroke-opacity=".2" stroke-width="2"/>`;
    shape += `<path d="m100 76 20 14-8 22H88l-8-22zm-31 21-20 14 10 24 24-1 8-22zm62 0 20 14-10 24-24-1-8-22z" fill="${fill}"/>`;
    shape += `<path d="m100 51 0 25m-51 35 23 0m55 0h23m-68 48 7-24m42 24-7-24" stroke="${fill}" stroke-width="3"/>`;
  }

  return `<svg viewBox="0 0 200 200" role="img" aria-label="${product.fr}">${shadow}${shape}</svg>`;
}

function renderProducts(filter = "all") {
  productGrid.innerHTML = products
    .filter((product) => filter === "all" || product.category === filter)
    .map((product) => `
      <article class="product-card" data-product="${product.id}">
        <div class="product-art">${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}${artwork(product)}</div>
        <div class="product-topline"><div><h3>${product[language]}</h3><p>${product[`detail${language === "fr" ? "Fr" : "Ar"}`]}</p></div><strong class="product-price">${product.price} DH</strong></div>
        <div class="product-swatches" aria-label="${language === "fr" ? "Coloris" : "الألوان"}">${product.colors.map((color) => `<span class="swatch" title="${color[0]}" style="background:${color[1]}"></span>`).join("")}</div>
        <button class="product-action" type="button" data-open-product="${product.id}"><span>${translations[language].choose}</span><span aria-hidden="true">↗</span></button>
      </article>
    `).join("");
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", language === "ar");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = translations[language][element.dataset.i18n];
    if (text) element.innerHTML = text;
  });
  document.querySelector("#language-toggle").textContent = language === "fr" ? "العربية" : "Français";
  document.querySelector("#language-toggle").setAttribute("aria-label", language === "fr" ? "Passer à l’arabe" : "Passer au français");
  renderProducts(document.querySelector(".filter-button.active").dataset.filter);
  renderCart();
}

function openProduct(productId) {
  selectedProduct = products.find((product) => product.id === productId);
  if (!selectedProduct) return;
  document.querySelector("#dialog-title").textContent = selectedProduct[language];
  document.querySelector("#dialog-description").textContent = selectedProduct[`detail${language === "fr" ? "Fr" : "Ar"}`];
  document.querySelector("#option-size").innerHTML = selectedProduct.sizes.map((size) => `<option value="${size}">${size === "Taille unique" ? translations[language]["one-size"] : size}</option>`).join("");
  document.querySelector("#option-color").innerHTML = selectedProduct.colors.map((color) => `<option value="${color[0]}">${color[0]}</option>`).join("");
  productDialog.showModal();
}

function addToCart(product, size, color) {
  const existing = cart.find((line) => line.id === product.id && line.size === size && line.color === color);
  if (existing) existing.quantity += 1;
  else cart.push({ id: product.id, size, color, quantity: 1 });
  document.querySelector("#cart-count").textContent = cart.reduce((total, line) => total + line.quantity, 0);
  productDialog.close();
}

function renderCart() {
  const container = document.querySelector("#cart-items");
  if (!cart.length) {
    container.innerHTML = `<p class="cart-empty">${translations[language]["empty-cart"]}</p>`;
    document.querySelector("#cart-total").textContent = `0 ${translations[language].currency}`;
    return;
  }
  container.innerHTML = cart.map((line, index) => {
    const product = products.find((item) => item.id === line.id);
    return `<div class="cart-line"><div><strong>${product[language]} × ${line.quantity}</strong><p>${line.size} · ${line.color}</p></div><div><strong>${product.price * line.quantity} ${translations[language].currency}</strong><button type="button" data-remove="${index}">${translations[language].remove}</button></div></div>`;
  }).join("");
  const total = cart.reduce((sum, line) => sum + products.find((product) => product.id === line.id).price * line.quantity, 0);
  document.querySelector("#cart-total").textContent = `${total} ${translations[language].currency}`;
}

document.querySelector("#filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-button").forEach((filterButton) => filterButton.classList.toggle("active", filterButton === button));
  renderProducts(button.dataset.filter);
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-product]");
  if (button) openProduct(button.dataset.openProduct);
});

document.querySelector("#dialog-add").addEventListener("click", () => {
  if (!selectedProduct) return;
  addToCart(selectedProduct, document.querySelector("#option-size").value, document.querySelector("#option-color").value);
});

document.querySelector("#language-toggle").addEventListener("click", () => setLanguage(language === "fr" ? "ar" : "fr"));
document.querySelector("#open-cart").addEventListener("click", () => { renderCart(); cartDialog.showModal(); });
document.querySelector("#close-cart").addEventListener("click", () => cartDialog.close());
document.querySelector("#continue-shopping").addEventListener("click", () => cartDialog.close());
document.querySelector("#cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart.splice(Number(button.dataset.remove), 1);
  document.querySelector("#cart-count").textContent = cart.reduce((total, line) => total + line.quantity, 0);
  renderCart();
});
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
