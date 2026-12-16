/* Contact dialog strings, merged into each language. Load after extra.js, before i18n.js */
(function () {
  var add = {
    en: {
      "mail.title": "Contact DWIIRA",
      "mail.lead": "Choose how you'd like to reach us.",
      "mail.copy": "Copy email address",
      "mail.copied": "Copied ✓",
      "mail.copyfail": "Couldn't copy automatically. Please select the address and copy it.",
      "mail.or": "Or write a message",
      "mail.to": "To",
      "mail.name": "Your name or phone (optional)",
      "mail.name.ph": "e.g. Sara, +212 6 00 00 00 00",
      "mail.subject": "Subject",
      "mail.message": "Message",
      "mail.app": "Open in my email app",
      "mail.gmail": "Open in Gmail",
      "mail.hint": "Your email app or Gmail will open with the message ready to send. You can still edit it before sending.",
      "mail.close": "Close",
      "mail.subject.default": "Virtual staging inquiry",
      "mail.body.default": "Hello DWIIRA Team,\n\nI am interested in your virtual staging services and would like to know more about your offers and pricing.\n\nBest regards,"
    },
    fr: {
      "mail.title": "Contacter DWIIRA",
      "mail.lead": "Choisissez comment vous souhaitez nous joindre.",
      "mail.copy": "Copier l'adresse e-mail",
      "mail.copied": "Copié ✓",
      "mail.copyfail": "Copie automatique impossible. Sélectionnez l'adresse et copiez-la.",
      "mail.or": "Ou écrivez-nous un message",
      "mail.to": "À",
      "mail.name": "Votre nom ou téléphone (facultatif)",
      "mail.name.ph": "ex. Sara, +212 6 00 00 00 00",
      "mail.subject": "Objet",
      "mail.message": "Message",
      "mail.app": "Ouvrir dans ma messagerie",
      "mail.gmail": "Ouvrir dans Gmail",
      "mail.hint": "Votre messagerie ou Gmail s'ouvrira avec le message prêt à envoyer. Vous pourrez encore le modifier avant l'envoi.",
      "mail.close": "Fermer",
      "mail.subject.default": "Demande d'information – home staging virtuel",
      "mail.body.default": "Bonjour l'équipe DWIIRA,\n\nJe suis intéressé(e) par vos services de home staging virtuel et je souhaiterais en savoir plus sur vos offres et vos tarifs.\n\nCordialement,"
    },
    ar: {
      "mail.title": "تواصلوا مع DWIIRA",
      "mail.lead": "اختاروا الطريقة التي تناسبكم للتواصل معنا.",
      "mail.copy": "نسخ البريد الإلكتروني",
      "mail.copied": "تم النسخ ✓",
      "mail.copyfail": "تعذّر النسخ تلقائيًا. حدّدوا العنوان وانسخوه يدويًا.",
      "mail.or": "أو اكتبوا لنا رسالة",
      "mail.to": "إلى",
      "mail.name": "اسمكم أو رقم هاتفكم (اختياري)",
      "mail.name.ph": "مثال: سارة، ‎+212 6 00 00 00 00",
      "mail.subject": "الموضوع",
      "mail.message": "الرسالة",
      "mail.app": "فتح في تطبيق البريد",
      "mail.gmail": "فتح في Gmail",
      "mail.hint": "سيُفتح تطبيق البريد أو Gmail والرسالة جاهزة للإرسال، ويمكنكم تعديلها قبل الإرسال.",
      "mail.close": "إغلاق",
      "mail.subject.default": "استفسار عن التأثيث الافتراضي",
      "mail.body.default": "مرحبًا فريق DWIIRA،\n\nأنا مهتم/ة بخدمات التأثيث الافتراضي وأرغب في معرفة المزيد عن عروضكم وأسعاركم.\n\nمع خالص التحية،"
    }
  };
  window.I18N = window.I18N || {};
  Object.keys(add).forEach(function (l) {
    window.I18N[l] = window.I18N[l] || {};
    for (var k in add[l]) window.I18N[l][k] = add[l][k];
  });
})();
