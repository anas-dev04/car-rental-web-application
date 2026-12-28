export type Language = "fr" | "en" | "ar";

const translations = {
  // ── Navigation ──────────────────────────────────────────────────────────────
  nav: {
    home:    { fr: "Accueil",       en: "Home",     ar: "الرئيسية" },
    cars:    { fr: "Voitures",      en: "Cars",     ar: "السيارات" },
    about:   { fr: "À propos",      en: "About Us", ar: "معلومات عنا" },
    contact: { fr: "Contact",       en: "Contact",  ar: "اتصل بنا" },
  },

  // ── Language names ───────────────────────────────────────────────────────────
  lang: {
    fr: { fr: "Français",  en: "Français",  ar: "Français" },
    en: { fr: "English",   en: "English",   ar: "English" },
    ar: { fr: "العربية",   en: "العربية",   ar: "العربية" },
  },

  // ── Hero section ─────────────────────────────────────────────────────────────
  hero: {
    title:    { fr: "Louez la voiture de vos rêves",                         en: "Rent the car of your dreams",                    ar: "استأجر سيارة أحلامك" },
    subtitle: { fr: "Des véhicules premium pour tous vos déplacements, disponibles 24h/24", en: "Premium vehicles for all your trips, available 24/7", ar: "مركبات فاخرة لجميع رحلاتك، متاحة على مدار الساعة" },
    cta:      { fr: "Réserver maintenant",                                   en: "Book now",                                        ar: "احجز الآن" },
  },

  // ── Reservation form ─────────────────────────────────────────────────────────
  resForm: {
    title:             { fr: "Réservez votre véhicule",          en: "Book your vehicle",              ar: "احجز سيارتك" },
    departureAgency:   { fr: "Agence de départ",                 en: "Pickup agency",                  ar: "وكالة الاستلام" },
    returnAgency:      { fr: "Agence de retour",                 en: "Return agency",                  ar: "وكالة الإرجاع" },
    pickupDate:        { fr: "Date de départ",                   en: "Pickup date",                    ar: "تاريخ الاستلام" },
    pickupTime:        { fr: "Heure de départ",                  en: "Pickup time",                    ar: "وقت الاستلام" },
    returnDate:        { fr: "Date de retour",                   en: "Return date",                    ar: "تاريخ الإرجاع" },
    returnTime:        { fr: "Heure de retour",                  en: "Return time",                    ar: "وقت الإرجاع" },
    selectPlaceholder: { fr: "Sélectionner",                     en: "Select",                         ar: "اختر" },
    selectTime:        { fr: "Sélectionner l'heure",             en: "Select time",                    ar: "اختر الوقت" },
    chooseAgencyFirst: { fr: "Choisir une agence d'abord",       en: "Choose an agency first",         ar: "اختر الوكالة أولاً" },
    agencyHours:       { fr: "Horaires",                         en: "Hours",                          ar: "ساعات العمل" },
    searchButton:      { fr: "Rechercher des véhicules",         en: "Search vehicles",                ar: "البحث عن سيارات" },
  },

  // ── Why choose us ────────────────────────────────────────────────────────────
  why: {
    title:    { fr: "Pourquoi choisir DriveNow ?",                            en: "Why choose DriveNow?",                           ar: "لماذا تختار DriveNow؟" },
    subtitle: { fr: "Des services de qualité pour une expérience de location exceptionnelle", en: "Quality services for an exceptional rental experience", ar: "خدمات عالية الجودة لتجربة تأجير استثنائية" },
    items: [
      {
        title:       { fr: "Sécurité garantie",                               en: "Guaranteed safety",                              ar: "أمان مضمون" },
        description: { fr: "Tous nos véhicules sont assurés et régulièrement entretenus pour votre sécurité.", en: "All our vehicles are insured and regularly maintained for your safety.", ar: "جميع سياراتنا مؤمّنة وتخضع للصيانة الدورية لضمان سلامتك." },
        details:     { fr: "Nous effectuons des contrôles techniques réguliers et nos véhicules sont couverts par une assurance tous risques. Votre sécurité est notre priorité absolue.", en: "We perform regular technical inspections and our vehicles are covered by comprehensive insurance. Your safety is our absolute priority.", ar: "نجري فحوصات تقنية منتظمة وتغطي سياراتنا وثائق تأمين شاملة. سلامتك هي أولويتنا القصوى." },
      },
      {
        title:       { fr: "Prix compétitifs",                                en: "Competitive prices",                             ar: "أسعار تنافسية" },
        description: { fr: "Tarifs transparents sans frais cachés. Le meilleur rapport qualité-prix du marché.", en: "Transparent pricing with no hidden fees. The best value for money on the market.", ar: "أسعار شفافة بدون رسوم خفية. أفضل قيمة مقابل المال في السوق." },
        details:     { fr: "Nos tarifs incluent l'assurance de base, le kilométrage illimité et l'assistance 24h/24. Aucun frais caché, aucune mauvaise surprise.", en: "Our rates include basic insurance, unlimited mileage and 24/7 assistance. No hidden fees, no bad surprises.", ar: "تشمل أسعارنا التأمين الأساسي وعدد كيلومترات غير محدود والمساعدة على مدار الساعة. لا رسوم خفية ولا مفاجآت." },
      },
      {
        title:       { fr: "Disponible 24/7",                                 en: "Available 24/7",                                 ar: "متاح 24/7" },
        description: { fr: "Service de location disponible 24 heures sur 24, 7 jours sur 7.", en: "Car rental service available 24 hours a day, 7 days a week.", ar: "خدمة التأجير متاحة 24 ساعة في اليوم، 7 أيام في الأسبوع." },
        details:     { fr: "Nos agences sont ouvertes en permanence et notre service client est joignable à tout moment pour répondre à vos besoins.", en: "Our agencies are permanently open and our customer service can be reached at any time to meet your needs.", ar: "وكالاتنا مفتوحة باستمرار وخدمة العملاء متاحة في أي وقت لتلبية احتياجاتك." },
      },
      {
        title:       { fr: "Support client",                                  en: "Customer support",                               ar: "دعم العملاء" },
        description: { fr: "Une équipe dédiée pour répondre à toutes vos questions.", en: "A dedicated team to answer all your questions.", ar: "فريق متخصص للإجابة على جميع أسئلتك." },
        details:     { fr: "Notre équipe multilingue est disponible par téléphone, email ou chat pour vous accompagner avant, pendant et après votre location.", en: "Our multilingual team is available by phone, email or chat to accompany you before, during and after your rental.", ar: "فريقنا متعدد اللغات متاح عبر الهاتف والبريد الإلكتروني أو الدردشة لمرافقتك قبل وأثناء وبعد تأجيرك." },
      },
    ],
  },

  // ── Popular cars slider ──────────────────────────────────────────────────────
  popularCars: {
    title:      { fr: "Voitures populaires",                                   en: "Popular cars",                                   ar: "السيارات الشائعة" },
    subtitle:   { fr: "Découvrez nos véhicules les plus demandés avec des tarifs compétitifs", en: "Discover our most requested vehicles at competitive prices", ar: "اكتشف أكثر سياراتنا طلباً بأسعار تنافسية" },
    priceDay:   { fr: "Prix par jour",                                         en: "Price per day",                                  ar: "السعر لليوم" },
    book:       { fr: "Réserver",                                              en: "Book",                                           ar: "احجز" },
    viewAll:    { fr: "Voir toutes les voitures",                              en: "View all cars",                                  ar: "عرض جميع السيارات" },
    perDay:     { fr: "/jour",                                                 en: "/day",                                           ar: "/يوم" },
  },

  // ── Cars page ────────────────────────────────────────────────────────────────
  carsPage: {
    title:    { fr: "Notre flotte de véhicules",                               en: "Our vehicle fleet",                              ar: "أسطول مركباتنا" },
    subtitle: { fr: "Choisissez parmi notre large gamme de véhicules premium", en: "Choose from our wide range of premium vehicles", ar: "اختر من مجموعتنا الواسعة من المركبات الفاخرة" },
  },

  // ── Car card ─────────────────────────────────────────────────────────────────
  carCard: {
    details: { fr: "Détails",               en: "Details",           ar: "التفاصيل" },
    rent:    { fr: "Louer",                 en: "Rent",              ar: "استأجر" },
    perDay:  { fr: "/jour",                 en: "/day",              ar: "/يوم" },
    seats:   { fr: "places",               en: "seats",             ar: "مقاعد" },
    year:    { fr: "Année",                en: "Year",              ar: "السنة" },
  },

  // ── Footer ──────────────────────────────────────────────────────────────────
  footer: {
    tagline:     { fr: "Votre partenaire de confiance pour la location de voitures. Des véhicules de qualité pour tous vos déplacements.", en: "Your trusted partner for car rental. Quality vehicles for all your trips.", ar: "شريكك الموثوق في تأجير السيارات. مركبات عالية الجودة لجميع تنقلاتك." },
    quickLinks:  { fr: "Liens Rapides",    en: "Quick Links",       ar: "روابط سريعة" },
    contact:     { fr: "Contact",          en: "Contact",           ar: "اتصل بنا" },
    followUs:    { fr: "Suivez-nous",      en: "Follow us",         ar: "تابعنا" },
    rights:      { fr: "Tous droits réservés.", en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
    home:        { fr: "Accueil",          en: "Home",              ar: "الرئيسية" },
    ourCars:     { fr: "Nos Voitures",     en: "Our Cars",          ar: "سياراتنا" },
    about:       { fr: "À propos",         en: "About Us",          ar: "معلومات عنا" },
    contactLink: { fr: "Contact",          en: "Contact",           ar: "اتصل بنا" },
  },

  // ── About page ───────────────────────────────────────────────────────────────
  about: {
    heroTitle:    { fr: "À propos de DriveNow",                                en: "About DriveNow",                                 ar: "عن DriveNow" },
    heroSubtitle: { fr: "Leader de la location de véhicules en France depuis 2010", en: "Leader in vehicle rental in France since 2010", ar: "رائد تأجير المركبات في فرنسا منذ عام 2010" },
    body1:        { fr: "DriveNow est votre partenaire de confiance pour tous vos besoins de mobilité. Avec plus de 15 ans d'expérience dans le secteur de la location automobile, nous offrons une large gamme de véhicules premium pour répondre à tous vos déplacements.", en: "DriveNow is your trusted partner for all your mobility needs. With more than 15 years of experience in the car rental industry, we offer a wide range of premium vehicles to meet all your travel needs.", ar: "DriveNow هو شريكك الموثوق لجميع احتياجات التنقل. مع أكثر من 15 عاماً من الخبرة في قطاع تأجير السيارات، نقدم مجموعة واسعة من المركبات الفاخرة لتلبية جميع احتياجاتك." },
    body2:        { fr: "Notre engagement est simple : vous fournir des véhicules de qualité, un service client exceptionnel et des tarifs transparents. Que ce soit pour un voyage d'affaires, des vacances en famille ou un weekend entre amis, nous avons la voiture qu'il vous faut.", en: "Our commitment is simple: to provide you with quality vehicles, exceptional customer service and transparent rates. Whether it's a business trip, a family holiday or a weekend with friends, we have the car you need.", ar: "التزامنا بسيط: تزويدك بمركبات عالية الجودة وخدمة عملاء استثنائية وأسعار شفافة. سواء أكانت رحلة عمل أم إجازة عائلية أم عطلة نهاية أسبوع، لدينا السيارة المناسبة لك." },
    imgAlt:       { fr: "À propos de DriveNow", en: "About DriveNow", ar: "عن DriveNow" },
    // Mission & Vision
    mvTitle:      { fr: "Mission & Vision",   en: "Mission & Vision",  ar: "المهمة والرؤية" },
    mvSubtitle:   { fr: "Les principes qui nous animent", en: "The principles that drive us", ar: "المبادئ التي تحركنا" },
    missionTitle: { fr: "Notre Mission",       en: "Our Mission",       ar: "مهمتنا" },
    missionDesc:  { fr: "Rendre la mobilité accessible à tous en proposant des solutions de location flexibles et adaptées à chaque besoin, tout en maintenant les plus hauts standards de qualité et de service.", en: "Making mobility accessible to all by offering flexible rental solutions adapted to each need, while maintaining the highest standards of quality and service.", ar: "جعل التنقل في متناول الجميع من خلال تقديم حلول تأجير مرنة تتناسب مع كل احتياج، مع الحفاظ على أعلى معايير الجودة والخدمة." },
    visionTitle:  { fr: "Notre Vision",        en: "Our Vision",        ar: "رؤيتنا" },
    visionDesc:   { fr: "Devenir le leader européen de la location automobile en innovant constamment et en plaçant l'expérience client au cœur de notre développement.", en: "Becoming the European leader in car rental by constantly innovating and placing the customer experience at the heart of our development.", ar: "أن نصبح الرائد الأوروبي في تأجير السيارات من خلال الابتكار المستمر ووضع تجربة العميل في صميم تطورنا." },
    valuesTitle:  { fr: "Nos Valeurs",         en: "Our Values",        ar: "قيمنا" },
    valuesDesc:   { fr: "Excellence, transparence, engagement et durabilité. Ces valeurs guident chacune de nos décisions et nous permettent de construire des relations de confiance avec nos clients.", en: "Excellence, transparency, commitment and sustainability. These values guide each of our decisions and allow us to build relationships of trust with our customers.", ar: "التميز والشفافية والالتزام والاستدامة. هذه القيم توجه كل قراراتنا وتمكننا من بناء علاقات ثقة مع عملائنا." },
    // How it works
    howTitle:     { fr: "Comment ça marche ?",              en: "How does it work?",              ar: "كيف يعمل؟" },
    howSubtitle:  { fr: "4 étapes simples pour louer votre véhicule", en: "4 simple steps to rent your vehicle", ar: "4 خطوات بسيطة لاستئجار مركبتك" },
    step1Title:   { fr: "Recherchez",     en: "Search",      ar: "ابحث" },
    step1Desc:    { fr: "Parcourez notre flotte et trouvez le véhicule parfait pour vos besoins", en: "Browse our fleet and find the perfect vehicle for your needs", ar: "تصفح أسطولنا وابحث عن السيارة المثالية لاحتياجاتك" },
    step2Title:   { fr: "Réservez",      en: "Book",         ar: "احجز" },
    step2Desc:    { fr: "Complétez votre réservation en ligne en quelques clics", en: "Complete your reservation online in a few clicks", ar: "أكمل حجزك عبر الإنترنت في بضع نقرات" },
    step3Title:   { fr: "Récupérez",     en: "Pick up",      ar: "استلم" },
    step3Desc:    { fr: "Venez chercher votre véhicule à l'agence de votre choix", en: "Come and pick up your vehicle from the agency of your choice", ar: "تعال لاستلام مركبتك من الوكالة التي تختارها" },
    step4Title:   { fr: "Conduisez",     en: "Drive",        ar: "انطلق" },
    step4Desc:    { fr: "Profitez de votre véhicule et roulez en toute tranquillité", en: "Enjoy your vehicle and drive with peace of mind", ar: "استمتع بمركبتك وانطلق بكل راحة" },
    // Locations
    locTitle:     { fr: "Nos agences",                    en: "Our agencies",                    ar: "وكالاتنا" },
    locSubtitle:  { fr: "Retrouvez-nous dans toute la France", en: "Find us across France",      ar: "اعثر علينا في جميع أنحاء فرنسا" },
    mapPlaceholder: { fr: "Carte interactive des agences", en: "Interactive agency map",         ar: "خريطة الوكالات التفاعلية" },
  },

  // ── Contact page ─────────────────────────────────────────────────────────────
  contact: {
    pageTitle:    { fr: "Contactez-nous",                                      en: "Contact us",                                     ar: "اتصل بنا" },
    pageSubtitle: { fr: "Notre équipe est à votre disposition pour répondre à toutes vos questions", en: "Our team is at your disposal to answer all your questions", ar: "فريقنا في خدمتك للإجابة على جميع أسئلتك" },
    formTitle:    { fr: "Envoyez-nous un message",                             en: "Send us a message",                              ar: "أرسل لنا رسالة" },
    name:         { fr: "Nom complet",         en: "Full name",                ar: "الاسم الكامل" },
    email:        { fr: "Email",               en: "Email",                    ar: "البريد الإلكتروني" },
    phone:        { fr: "Téléphone",           en: "Phone",                    ar: "الهاتف" },
    subject:      { fr: "Sujet",               en: "Subject",                  ar: "الموضوع" },
    message:      { fr: "Message",             en: "Message",                  ar: "الرسالة" },
    selectSubject:    { fr: "Sélectionner un sujet",       en: "Select a subject",          ar: "اختر موضوعاً" },
    subjectReservation: { fr: "Question sur une réservation", en: "Question about a reservation", ar: "سؤال حول حجز" },
    subjectVehicle:  { fr: "Information sur un véhicule",  en: "Vehicle information",       ar: "معلومات حول سيارة" },
    subjectBilling:  { fr: "Question de facturation",      en: "Billing question",          ar: "سؤال عن الفاتورة" },
    subjectOther:    { fr: "Autre",                        en: "Other",                     ar: "أخرى" },
    send:         { fr: "Envoyer le message",   en: "Send message",            ar: "إرسال الرسالة" },
    sent:         { fr: "Message envoyé !",     en: "Message sent!",           ar: "تم إرسال الرسالة!" },
    infoTitle:    { fr: "Informations de contact", en: "Contact information",  ar: "معلومات الاتصال" },
    phoneLabel:   { fr: "Téléphone",           en: "Phone",                    ar: "الهاتف" },
    phoneHours:   { fr: "Lun-Ven 8h-20h",      en: "Mon-Fri 8am-8pm",         ar: "الاثنين-الجمعة 8ص-8م" },
    emailLabel:   { fr: "Email",               en: "Email",                    ar: "البريد الإلكتروني" },
    emailResponse:{ fr: "Réponse sous 24h",    en: "Reply within 24h",         ar: "رد خلال 24 ساعة" },
    addressLabel: { fr: "Siège social",        en: "Head office",              ar: "المقر الرئيسي" },
    hoursLabel:   { fr: "Horaires",            en: "Opening hours",            ar: "ساعات العمل" },
    hoursWeekday: { fr: "Lundi - Vendredi: 8h-20h", en: "Monday - Friday: 8am-8pm", ar: "الاثنين - الجمعة: 8ص-8م" },
    hoursWeekend: { fr: "Samedi - Dimanche: 9h-18h", en: "Saturday - Sunday: 9am-6pm", ar: "السبت - الأحد: 9ص-6م" },
    immediateHelp:{ fr: "Besoin d'aide immédiate ?", en: "Need immediate help?", ar: "تحتاج إلى مساعدة فورية؟" },
    assistance247:{ fr: "Notre équipe d'assistance est disponible 24/7", en: "Our assistance team is available 24/7", ar: "فريق المساعدة متاح على مدار الساعة" },
    assistanceBtn:{ fr: "Assistance 24/7",     en: "24/7 Assistance",          ar: "مساعدة 24/7" },
  },

  // ── Reservation flow ─────────────────────────────────────────────────────────
  res: {
    pageTitle:    { fr: "Finaliser votre réservation",    en: "Complete your reservation",      ar: "أكمل حجزك" },
    pageSubtitle: { fr: "Complétez les étapes ci-dessous", en: "Complete the steps below",      ar: "أكمل الخطوات أدناه" },
    stepVehicle:  { fr: "Véhicule",                       en: "Vehicle",                        ar: "السيارة" },
    stepInfo:     { fr: "Informations",                   en: "Information",                    ar: "المعلومات" },
    stepConfirm:  { fr: "Confirmation",                   en: "Confirmation",                   ar: "التأكيد" },
    // Car selection
    selectTitle:  { fr: "Sélectionnez votre véhicule",   en: "Select your vehicle",            ar: "اختر سيارتك" },
    selectedCar:  { fr: "Voiture sélectionnée",           en: "Selected car",                   ar: "السيارة المختارة" },
    continueBtn:  { fr: "Continuer",                      en: "Continue",                       ar: "متابعة" },
    selectBtn:    { fr: "Sélectionner",                   en: "Select",                         ar: "اختر" },
    backBtn:      { fr: "Retour",                         en: "Back",                           ar: "رجوع" },
    // Client form
    clientTitle:  { fr: "Informations client",            en: "Customer information",           ar: "معلومات العميل" },
    fullName:     { fr: "Nom complet",                    en: "Full name",                      ar: "الاسم الكامل" },
    email:        { fr: "Email",                          en: "Email",                          ar: "البريد الإلكتروني" },
    phone:        { fr: "Numéro de téléphone",            en: "Phone number",                   ar: "رقم الهاتف" },
    idNumber:     { fr: "Numéro de pièce d'identité",     en: "ID / Passport number",           ar: "رقم الهوية / جواز السفر" },
    address:      { fr: "Adresse complète",               en: "Full address",                   ar: "العنوان الكامل" },
    phonePlaceholder:   { fr: "+33 6 12 34 56 78",        en: "+1 555 123 4567",                ar: "+212 6XX XXXXXX" },
    idPlaceholder:      { fr: "Numéro de CNI ou passeport", en: "National ID or passport number", ar: "رقم بطاقة الهوية أو جواز السفر" },
    addressPlaceholder: { fr: "Votre adresse complète",   en: "Your full address",              ar: "عنوانك الكامل" },
    // Price summary
    summaryTitle: { fr: "Récapitulatif",                  en: "Summary",                        ar: "الملخص" },
    noVehicle:    { fr: "Aucun véhicule sélectionné",     en: "No vehicle selected",            ar: "لم يتم اختيار أي مركبة" },
    datesLabel:   { fr: "Dates",                          en: "Dates",                          ar: "التواريخ" },
    departure:    { fr: "Départ",                         en: "Departure",                      ar: "المغادرة" },
    returnLabel:  { fr: "Retour",                         en: "Return",                         ar: "الإرجاع" },
    dailyPrice:   { fr: "Prix par jour",                  en: "Daily price",                    ar: "السعر اليومي" },
    daysLabel:    { fr: "Nombre de jours",                en: "Number of days",                 ar: "عدد الأيام" },
    insurance:    { fr: "Assurance",                      en: "Insurance",                      ar: "التأمين" },
    included:     { fr: "Incluse",                        en: "Included",                       ar: "مشمول" },
    total:        { fr: "Total",                          en: "Total",                          ar: "المجموع" },
    day:          { fr: "jour",                           en: "day",                            ar: "يوم" },
    days:         { fr: "jours",                          en: "days",                           ar: "أيام" },
    // Confirmation step
    confirmedTitle:  { fr: "Réservation confirmée !",     en: "Reservation confirmed!",         ar: "تم تأكيد الحجز!" },
    confirmedSub:    { fr: "Numéro de réservation :",     en: "Reservation number:",            ar: "رقم الحجز:" },
    noOnlinePayment: { fr: "Aucun paiement en ligne requis.", en: "No online payment required.", ar: "لا يلزم دفع إلكتروني." },
    payAtAgency:     { fr: "Le règlement s'effectue directement à l'agence lors de la récupération du véhicule. Imprimez votre bon de réservation et présentez-le à notre équipe.", en: "Payment is made directly at the agency when collecting the vehicle. Print your reservation slip and present it to our team.", ar: "يتم الدفع مباشرة في الوكالة عند استلام المركبة. اطبع قسيمة الحجز وقدّمها لفريقنا." },
    clientLabel:     { fr: "Client",                      en: "Customer",                       ar: "العميل" },
    vehicleLabel:    { fr: "Véhicule",                    en: "Vehicle",                        ar: "السيارة" },
    datesCard:       { fr: "Dates",                       en: "Dates",                          ar: "التواريخ" },
    agenciesCard:    { fr: "Agences",                     en: "Agencies",                       ar: "الوكالات" },
    totalAgency:     { fr: "Total à régler en agence",    en: "Total to pay at the agency",     ar: "المبلغ الإجمالي للدفع في الوكالة" },
    printBtn:        { fr: "Imprimer la réservation",     en: "Print reservation",              ar: "طباعة الحجز" },
    // Success screen
    successTitle:    { fr: "Réservation confirmée !",     en: "Reservation confirmed!",         ar: "تم تأكيد الحجز!" },
    successSubtitle: { fr: "Votre réservation a été enregistrée avec succès", en: "Your reservation has been successfully recorded", ar: "تم تسجيل حجزك بنجاح" },
    resNumberLabel:  { fr: "Numéro de réservation",       en: "Reservation number",             ar: "رقم الحجز" },
    periodLabel:     { fr: "Période",                     en: "Period",                         ar: "الفترة" },
    from:            { fr: "Du",                          en: "From",                           ar: "من" },
    to:              { fr: "au",                          en: "to",                             ar: "إلى" },
    emailSent:       { fr: "Un email de confirmation a été envoyé à", en: "A confirmation email has been sent to", ar: "تم إرسال بريد تأكيد إلى" },
    emailSentSuffix: { fr: "avec tous les détails de votre réservation.", en: "with all the details of your reservation.", ar: "مع جميع تفاصيل حجزك." },
    homeBtn:         { fr: "Retour à l'accueil",          en: "Back to home",                   ar: "العودة للرئيسية" },
    rentAgainBtn:    { fr: "Louer un autre véhicule",     en: "Rent another vehicle",           ar: "استئجار مركبة أخرى" },
    // Print notice
    printNotice:     { fr: "Le paiement sera effectué à l'agence lors de la récupération du véhicule. Veuillez présenter ce bon à notre équipe.", en: "Payment will be made at the agency when collecting the vehicle. Please present this voucher to our team.", ar: "سيتم الدفع في الوكالة عند استلام المركبة. يرجى تقديم هذه الوثيقة لفريقنا." },
    printWarning:    { fr: "Le paiement sera effectué à l'agence lors de la récupération du véhicule.", en: "Payment will be made at the agency when collecting the vehicle.", ar: "سيتم الدفع في الوكالة عند استلام المركبة." },
    // Print receipt fields
    receiptTitle:    { fr: "Bon de réservation",          en: "Reservation Voucher",            ar: "وثيقة الحجز" },
    issuedOn:        { fr: "Émis le",                     en: "Issued on",                      ar: "صدر في" },
    clientInfo:      { fr: "Informations client",         en: "Customer information",           ar: "معلومات العميل" },
    fullNameLabel:   { fr: "Nom complet",                 en: "Full name",                      ar: "الاسم الكامل" },
    emailLabel:      { fr: "Email",                       en: "Email",                          ar: "البريد الإلكتروني" },
    phoneLabel:      { fr: "Téléphone",                   en: "Phone",                          ar: "الهاتف" },
    vehicleSection:  { fr: "Véhicule sélectionné",        en: "Selected vehicle",               ar: "السيارة المختارة" },
    brandModel:      { fr: "Marque & Modèle",             en: "Brand & Model",                  ar: "الماركة والموديل" },
    yearLabel:       { fr: "Année",                       en: "Year",                           ar: "السنة" },
    rentalDetails:   { fr: "Détails de la location",      en: "Rental details",                 ar: "تفاصيل الإيجار" },
    pickupLocation:  { fr: "Lieu de départ",              en: "Pickup location",                ar: "موقع الاستلام" },
    returnLocation:  { fr: "Lieu de retour",              en: "Return location",                ar: "موقع الإرجاع" },
    pickupDateLabel: { fr: "Date de départ",              en: "Pickup date",                    ar: "تاريخ الاستلام" },
    returnDateLabel: { fr: "Date de retour",              en: "Return date",                    ar: "تاريخ الإرجاع" },
    financialSummary:{ fr: "Récapitulatif financier",     en: "Financial summary",              ar: "الملخص المالي" },
    dailyPriceLabel: { fr: "Prix journalier",             en: "Daily price",                    ar: "السعر اليومي" },
    daysCountLabel:  { fr: "Nombre de jours",             en: "Number of days",                 ar: "عدد الأيام" },
    insuranceLabel:  { fr: "Assurance",                   en: "Insurance",                      ar: "التأمين" },
    insuranceValue:  { fr: "Incluse",                     en: "Included",                       ar: "مشمول" },
    totalLabel:      { fr: "Total à régler en agence",    en: "Total to pay at the agency",     ar: "المبلغ الإجمالي" },
    atTime:          { fr: "à",                           en: "at",                             ar: "في الساعة" },
  },
} as const;

export type TranslationKey = keyof typeof translations;

export function t(lang: Language, section: string, key: string): string {
  const sec = (translations as any)[section];
  if (!sec) return `[${section}.${key}]`;
  const entry = sec[key];
  if (!entry) return `[${section}.${key}]`;
  return entry[lang] ?? entry["fr"] ?? `[${section}.${key}]`;
}

export function tArray<T extends { [k: string]: { fr: string; en: string; ar: string } }>(
  lang: Language,
  obj: T
): { [K in keyof T]: string } {
  const result: any = {};
  for (const k in obj) {
    result[k] = obj[k][lang] ?? obj[k]["fr"];
  }
  return result;
}

export default translations;
