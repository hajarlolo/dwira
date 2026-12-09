/* Extra keys, merged into each language. Load after en/fr/ar, before i18n.js */
(function () {
  var add = {
    en: {"nav.menu":"Menu","filter.kitchen":"Kitchens","filter.bathroom":"Bathrooms",
      "room.kitchen":"Kitchen","room.bathroom":"Bathroom",
      "style.moroccan":"Moroccan","style.japandi":"Japandi","style.luxury":"Luxury","style.minimalism":"Minimalism","style.scandinavian":"Scandinavian",
      "style.aria":"Choose a style","slider.altBefore":"Original empty room","slider.altAfter":"Virtually staged room","slider.input":"Compare original and staged room",
      "contact.cta":"Get a free sample","contact.wa":"Chat on WhatsApp","wa.msg":"Hello DWIIRA, I'd like a quote for virtual staging."},
    fr: {"nav.menu":"Menu","filter.kitchen":"Cuisines","filter.bathroom":"Salles de bain",
      "room.kitchen":"Cuisine","room.bathroom":"Salle de bain",
      "style.moroccan":"Marocain","style.japandi":"Japandi","style.luxury":"Luxe","style.minimalism":"Minimaliste","style.scandinavian":"Scandinave",
      "style.aria":"Choisir un style","slider.altBefore":"Pièce vide d'origine","slider.altAfter":"Pièce aménagée virtuellement","slider.input":"Comparer la pièce d'origine et la version aménagée",
      "contact.cta":"Recevoir un exemple gratuit","contact.wa":"Discuter sur WhatsApp","wa.msg":"Bonjour DWIIRA, je souhaite un devis pour du home staging virtuel."},
    ar: {"nav.menu":"القائمة","filter.kitchen":"المطابخ","filter.bathroom":"الحمامات",
      "room.kitchen":"مطبخ","room.bathroom":"حمّام",
      "style.moroccan":"مغربي","style.japandi":"جابندي","style.luxury":"فاخر","style.minimalism":"بسيط","style.scandinavian":"إسكندنافي",
      "style.aria":"اختيار الأسلوب","slider.altBefore":"الغرفة الأصلية الفارغة","slider.altAfter":"الغرفة المؤثثة افتراضيًا","slider.input":"قارنوا بين الغرفة الأصلية والمؤثثة",
      "contact.cta":"احصلوا على عينة مجانية","contact.wa":"تواصلوا عبر واتساب","wa.msg":"مرحبًا DWIIRA، أرغب في عرض سعر للتأثيث الافتراضي."}
  };
  window.I18N = window.I18N || {};
  Object.keys(add).forEach(function (l) {
    window.I18N[l] = window.I18N[l] || {};
    for (var k in add[l]) window.I18N[l][k] = add[l][k];
  });
})();
