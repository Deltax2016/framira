import type { L } from "./i18n";

export const WHATSAPP = "https://api.whatsapp.com/send?phone=96893838507";
export const INSTAGRAM = "https://www.instagram.com/framira._";
export const TIKTOK = "https://www.tiktok.com/@framira._?_r=1&_t=ZS-97QNojUMQTM";
export const YOUTUBE = "https://www.youtube.com/@fatimaali_framira";
export const EMAIL = "framira.org@gmail.com";

export const waLink = (msg: string) =>
  `${WHATSAPP}&text=${encodeURIComponent(msg)}`;

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

export const nav = {
  services: { ar: "خدماتنا", en: "Services" } as L,
  work: { ar: "قصص نجاح", en: "Success stories" } as L,
  testimonials: { ar: "آراء العملاء", en: "Testimonials" } as L,
  pricing: { ar: "الأسعار", en: "Pricing" } as L,
  course: { ar: "دورة المونتاج", en: "Editing course" } as L,
  /** the header is tight on phones */
  courseShort: { ar: "الدورة", en: "Course" } as L,
  home: { ar: "الرئيسية", en: "Home" } as L,
};

/* ------------------------------------------------------------------ */
/* Home — hero                                                         */
/* ------------------------------------------------------------------ */

export const hero = {
  badge: { ar: "استوديو مونتاج مستقل", en: "Independent editing studio" } as L,
  h1a: { ar: "مونتاج يوقّف", en: "Editing that stops" } as L,
  h1b: { ar: "التمرير.", en: "the scroll." } as L,
  sub: {
    ar: "نحوّل لقطاتك الخام إلى فيديوهات احترافية تنمو بها حساباتك — قصّ ذكي، إيقاع مدروس، وتسليم سريع بدون تعقيد.",
    en: "We turn your raw footage into professional videos that grow your channels — smart cuts, deliberate pacing, and fast delivery with zero hassle.",
  } as L,
  ctaOrder: { ar: "اطلب خدمتك عبر واتساب", en: "Order via WhatsApp" } as L,
  /** replaces the WhatsApp CTA on phones */
  ctaCourse: { ar: "اكتشف دورة المونتاج", en: "Explore the editing course" } as L,
  ctaWork: { ar: "شاهد قصص النجاح", en: "See success stories" } as L,
  note: { ar: "المسودة الأولى خلال 48 ساعة", en: "First draft within 48 hours" } as L,
  waMsg: {
    ar: "مرحبا فراميرا! أرغب بطلب خدمة مونتاج.",
    en: "Hi Framira! I'd like to order an editing service.",
  } as L,
};

export const trustedBy = {
  label: { ar: "موثوقون من", en: "Trusted by" } as L,
  names: [
    { ar: "ALBADI TRADER", en: "ALBADI TRADER" },
    { ar: "جولة بودكاست", en: "Joulah Podcast" },
    { ar: "MEDUP", en: "MEDUP" },
    { ar: "Remedial MX", en: "Remedial MX" },
    { ar: "Pure Cosmetics Health", en: "Pure Cosmetics Health" },
    { ar: "الصيدلانية زينب", en: "Pharmacist Zainab" },
  ] as L[],
};

export const stats: { value: number; suffix: string; label: L }[] = [
  { value: 50, suffix: "+", label: { ar: "عميل سعيد", en: "Happy clients" } },
  { value: 1000, suffix: "+", label: { ar: "فيديو تم إنتاجه", en: "Videos delivered" } },
  { value: 4, suffix: "+", label: { ar: "سنوات خبرة", en: "Years of craft" } },
  { value: 48, suffix: "h", label: { ar: "ساعة للمسودة الأولى", en: "To the first draft" } },
];

/* ------------------------------------------------------------------ */
/* Home — services                                                     */
/* ------------------------------------------------------------------ */

export const servicesSection = {
  kicker: { ar: "الخدمات", en: "Services" } as L,
  title: { ar: "ماذا نقدّم", en: "What we do" } as L,
  sub: {
    ar: "كل ما يحتاجه المحتوى ليظهر بأفضل صورة — من القصّة الأولى حتى النشر.",
    en: "Everything your content needs to look its best — from the first cut to publish.",
  } as L,
};

export type Service = { icon: string; title: L; desc: L };

export const services: Service[] = [
  {
    icon: "film",
    title: { ar: "مونتاج فيديوهات يوتيوب", en: "YouTube video editing" },
    desc: {
      ar: "قصّ وإيقاع وسرد بصري يحافظ على المشاهد حتى آخر ثانية.",
      en: "Cuts, pacing and visual storytelling that keep viewers to the last second.",
    },
  },
  {
    icon: "smartphone",
    title: { ar: "مونتاج الريلز والقصص", en: "Reels & shorts editing" },
    desc: {
      ar: "مقاطع عمودية سريعة الإيقاع مصمّمة للانتشار على كل المنصات.",
      en: "Fast-paced vertical clips built to travel on every platform.",
    },
  },
  {
    icon: "image",
    title: { ar: "تصميم الصور المصغرة", en: "Thumbnail design" },
    desc: {
      ar: "مصغرات تكسب النقرة الأولى وتعكس هوية قناتك.",
      en: "Thumbnails that win the first click and match your channel identity.",
    },
  },
  {
    icon: "sliders",
    title: { ar: "تحسين الألوان والصوت", en: "Color & audio polish" },
    desc: {
      ar: "صورة نظيفة وصوت واضح بمستوى احترافي.",
      en: "Clean image and clear sound at a professional standard.",
    },
  },
  {
    icon: "type",
    title: { ar: "نصوص وعناوين احترافية", en: "Captions & titles" },
    desc: {
      ar: "نصوص مقروءة وعناوين تشدّ الانتباه دون تشويش.",
      en: "Readable captions and titles that grab attention without clutter.",
    },
  },
  {
    icon: "sparkles",
    title: { ar: "مؤثرات وانتقالات", en: "Effects & transitions" },
    desc: {
      ar: "بلا مبالغة — حسب هوية المحتوى وأسلوب جمهورك.",
      en: "Never overdone — matched to your content identity and audience.",
    },
  },
];

export const whyUs: { icon: string; title: L; desc: L }[] = [
  {
    icon: "clock",
    title: { ar: "تسليم سريع", en: "Fast delivery" },
    desc: {
      ar: "المسودة الأولى خلال ~48 ساعة حسب حجم المشروع.",
      en: "First draft in ~48 hours depending on project size.",
    },
  },
  {
    icon: "message",
    title: { ar: "تواصل مباشر", en: "Direct line" },
    desc: {
      ar: "تتابع التعديلات معنا مباشرة طوال فترة العمل.",
      en: "Follow edits with us directly throughout the project.",
    },
  },
  {
    icon: "fingerprint",
    title: { ar: "أسلوب مخصّص", en: "Custom style" },
    desc: {
      ar: "كل فيديو يُصمَّم على أسلوبك وجمهورك ونوع محتواك.",
      en: "Every video is designed around your style, audience and niche.",
    },
  },
  {
    icon: "repeat",
    title: { ar: "تعديلات مرنة", en: "Flexible revisions" },
    desc: {
      ar: "نعدّل حتى نصل معك للنتيجة المناسبة.",
      en: "We iterate until we land on the right result together.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Home — success stories (stacked cards)                              */
/* ------------------------------------------------------------------ */

export const storiesSection = {
  kicker: { ar: "قصص نجاح", en: "Success stories" } as L,
  title: { ar: "نتائج حقيقية، لعملاء حقيقيين", en: "Real results for real clients" } as L,
  sub: {
    ar: "من إدارة قنوات كاملة إلى مقاطع حصدت الملايين — هكذا يبدو التعاون معنا.",
    en: "From full channel management to clips with millions of views — this is what working with us looks like.",
  } as L,
};

export type Story = {
  client: L;
  tag: L;
  desc: L;
  metrics: { value: string; label: L }[];
  videos: string[]; // media manifest keys
  avatar?: string;
};

export const stories: Story[] = [
  {
    client: { ar: "ALBADI TRADER", en: "ALBADI TRADER" },
    tag: { ar: "تعليم التداول · سلطنة عمان", en: "Trading education · Oman" },
    desc: {
      ar: "شركة مرخّصة لتعليم التداول: كتابة نصوص، إعداد محتوى، مونتاج ريلز إنستغرام وتصميم مصغرات يوتيوب — بجدول نشر منتظم.",
      en: "A licensed trading-education company: scripts, content prep, Instagram reels editing and YouTube thumbnails — on a steady publishing schedule.",
    },
    metrics: [
      { value: "124K", label: { ar: "متابع للحساب", en: "Account followers" } },
      { value: "4x", label: { ar: "منصات بمحتوى متزامن", en: "Platforms in sync" } },
    ],
    videos: ["albadi-2", "albadi-3"],
  },
  {
    client: { ar: "Remedial MX", en: "Remedial MX" },
    tag: { ar: "أخبار المشاهير · 35K متابع", en: "Celebrity news · 35K followers" },
    desc: {
      ar: "سلسلة فيديوهات بصيغة مميزة تجمع المونتاج وكتابة المحتوى — أخبار النجوم وتفاصيل اللقاءات بأسلوب يليق بالمنصة.",
      en: "A video series with a signature format combining editing and copywriting — celebrity news and interviews in the platform's own voice.",
    },
    metrics: [
      { value: "35K", label: { ar: "متابع للمنصة", en: "Platform followers" } },
      { value: "2in1", label: { ar: "مونتاج + كتابة محتوى", en: "Editing + copywriting" } },
    ],
    videos: ["remedial-1", "remedial-2"],
  },
  {
    client: { ar: "جولة بودكاست", en: "Joulah Podcast" },
    tag: { ar: "بودكاست · +250K متابع", en: "Podcast · 250K+ followers" },
    desc: {
      ar: "إدارة كاملة لقناة اليوتيوب: اختيار اللحظات المهمة من الحلقات، إنتاج ريلز مؤثرة، وتطوير الهوية البصرية وأساليب السرد للمقاطع.",
      en: "Full YouTube channel management: picking the key moments from episodes, producing high-impact reels, and evolving the visual identity and storytelling of every clip.",
    },
    metrics: [
      { value: "+80K", label: { ar: "مشترك خلال التعاون", en: "Subscribers gained" } },
      { value: "1M+", label: { ar: "مشاهدات للمقاطع القصيرة", en: "Views on short clips" } },
    ],
    videos: ["bader-1", "bader-2"],
  },
  {
    client: { ar: "Pure Cosmetics Health", en: "Pure Cosmetics Health" },
    tag: { ar: "العناية بالبشرة · براند بيور", en: "Skincare · the Pure brand" },
    desc: {
      ar: "قدّمنا لبراند بيور خدمة مونتاج فيديوهات الريلز لإنستغرام وتصميم الصور المصغّرة — تفاصيل وإبداع في كل فيديو.",
      en: "For the Pure brand we handled Instagram Reels editing and thumbnail design — detail and creativity in every single video.",
    },
    metrics: [
      { value: "Reels", label: { ar: "مونتاج ريلز إنستغرام", en: "Instagram Reels editing" } },
      { value: "5★", label: { ar: "تقييم العميلة", en: "Client rating" } },
    ],
    videos: ["pure-1", "pure-2"],
  },
  {
    client: { ar: "الصيدلانية زينب", en: "Pharmacist Zainab" },
    tag: { ar: "محتوى طبي · صيدلانية", en: "Medical content · pharmacist" },
    desc: {
      ar: "تصوّر وترسل، ونحن نتكفّل بالباقي: مونتاج مرتّب ومتناسق يحوّل اللقطات العادية إلى فيديو تفتخر بنشره.",
      en: "She films and sends, we take it from there: tidy, coherent edits that turn ordinary footage into a video she's proud to post.",
    },
    metrics: [
      { value: "Reels", label: { ar: "مونتاج ريلز طبية", en: "Medical reels editing" } },
      { value: "5★", label: { ar: "تقييم العميلة", en: "Client rating" } },
    ],
    videos: ["zainab-3", "zainab-4"],
  },
  {
    client: { ar: "MEDUP", en: "MEDUP" },
    tag: { ar: "محتوى طبي · +1M متابع", en: "Medical content · 1M+ followers" },
    desc: {
      ar: "مونتاج سريع بنصوص طبية دقيقة تتماشى مع محتوى متخصص — ضمن جدول زمني ضيق وتسليم مستمر دون تأخير.",
      en: "Fast-turnaround editing with precise medical captions for specialised content — on a tight, continuous delivery schedule.",
    },
    metrics: [
      { value: "1M+", label: { ar: "متابع للمنصة", en: "Platform followers" } },
      { value: "0", label: { ar: "مواعيد تسليم فائتة", en: "Missed deadlines" } },
    ],
    videos: [],
    avatar: "/images/avatar-medup.png",
  },
];

/* ------------------------------------------------------------------ */
/* Home — testimonials                                                 */
/* ------------------------------------------------------------------ */

export const testimonialsSection = {
  kicker: { ar: "آراء العملاء", en: "Testimonials" } as L,
  title: { ar: "ماذا يقول عملاؤنا", en: "What our clients say" } as L,
  sub: {
    ar: "يثق بنا صنّاع المحتوى وروّاد الأعمال في مونتاج فيديوهاتهم وتطوير حضورهم الرقمي.",
    en: "Creators and entrepreneurs trust us with their editing and their digital presence.",
  } as L,
};

export type Testimonial = {
  name: L;
  role: L;
  quote: L;
  avatar: string;
  video?: string; // media manifest key
};

export const testimonials: Testimonial[] = [
  {
    name: { ar: "بدر سيف", en: "Bader Seif" },
    role: { ar: "جولة بودكاست", en: "Joulah Podcast" },
    quote: {
      ar: "اختيارهم للحظات من الحلقات كان ذهبيًا — المقاطع القصيرة جابت ملايين المشاهدات، وقناة اليوتيوب كبرت 80 ألف مشترك خلال تعاوننا.",
      en: "Their eye for the right moments was gold — the short clips pulled millions of views, and the YouTube channel grew by 80K subscribers during our collaboration.",
    },
    avatar: "/images/avatar-bader.png",
    video: "bader-3",
  },
  {
    name: { ar: "محمد البادي", en: "Mohammed Al-Badi" },
    role: { ar: "ALBADI TRADER — المؤسس", en: "ALBADI TRADER — Founder" },
    quote: {
      ar: "تفهم إيقاع المحتوى المالي: نصوص دقيقة ومونتاج يوصل الفكرة بثوانٍ. صار محتوانا أسرع وأنظف وأكثر ثباتًا.",
      en: "She gets the rhythm of finance content: precise scripts and edits that land the idea in seconds. Our content became faster, cleaner and more consistent.",
    },
    avatar: "/images/avatar-albadi.png",
    video: "albadi-5",
  },
  {
    name: { ar: "الصيدلانية زينب", en: "Pharmacist Zainab" },
    role: { ar: "صانعة محتوى طبي", en: "Medical content creator" },
    quote: {
      ar: "كنت مصوّرة فيديو وتوقعت يطلع عادي، حتى فقدت الحماس أنشره. لكن بعد المونتاج انصدمت من النتيجة! الفيديو صار جميل ومتناسق بطريقة ما كنت متخيلها. فعلاً المونتاج صنع فرق كبير وشجعني أشاركه بكل ثقة.",
      en: "I filmed a video expecting it to look ordinary — I'd even lost the urge to post it. After the edit I was stunned: beautiful and coherent, nothing like I'd imagined. It gave me the confidence to share it.",
    },
    avatar: "/images/avatar-zainab.png",
    video: "zainab-1",
  },
  {
    name: { ar: "الصيدلانية حلا", en: "Pharmacist Hala" },
    role: { ar: "صاحبة براند Pure", en: "Owner of the Pure brand" },
    quote: {
      ar: "تجربتي كانت أكثر من رائعة! جودة المونتاج فاقت توقعاتي تمامًا. التفاصيل والإبداع في كل فيديو واضحين جدًا. التعامل احترافي وسلس. صرت أوصي بالعمل معك لكل أصدقائي وأقاربي لأن فعلاً تستحقين الثقة.",
      en: "More than wonderful! The editing quality far exceeded my expectations — the detail and creativity show in every video. Professional and smooth to work with. I recommend you to everyone I know.",
    },
    avatar: "/images/avatar-hala.png",
    video: "hala-1",
  },
  {
    name: { ar: "Remedial MX", en: "Remedial MX" },
    role: { ar: "منصة ترفيهية", en: "Entertainment platform" },
    quote: {
      ar: "صيغة مميزة لكل فيديو وفهم واضح لجمهورنا — المونتاج رفع جودة الصفحة بشكل ملحوظ.",
      en: "A signature format for every video and a clear read on our audience — the editing visibly raised the page's quality.",
    },
    avatar: "/images/avatar-remedial.png",
    video: "remedial-1",
  },
  {
    name: { ar: "MEDUP", en: "MEDUP" },
    role: { ar: "منصة محتوى طبي · +1M متابع", en: "Medical platform · 1M+ followers" },
    quote: {
      ar: "سرعة تسليم مع دقة في النصوص الطبية — توازن نادر. شريك يُعتمد عليه في جدول نشر يومي.",
      en: "Fast delivery with medically precise captions — a rare balance. A partner you can rely on for a daily publishing schedule.",
    },
    avatar: "/images/avatar-medup.png",
  },
];

/* ------------------------------------------------------------------ */
/* Home — services pricing                                             */
/* ------------------------------------------------------------------ */

export const pricingSection = {
  kicker: { ar: "الأسعار", en: "Pricing" } as L,
  title: { ar: "باقات واضحة، بلا مفاجآت", en: "Clear packages, no surprises" } as L,
  sub: {
    ar: "كل الخدمات تشمل: تعديلات مجانية، تصميم صور مصغرة، تواصل مباشر واستشارة مجانية.",
    en: "Every package includes: free revisions, thumbnail design, a direct line and a free consultation.",
  } as L,
  order: { ar: "اطلب عبر واتساب", en: "Order via WhatsApp" } as L,
  was: { ar: "بدل", en: "was" } as L,
};

export type PriceItem = {
  name: L;
  price: number;
  was?: number;
  unit: L;
  featured?: boolean;
};

export type PriceGroup = { title: L; icon: string; items: PriceItem[] };

export const priceGroups: PriceGroup[] = [
  {
    title: { ar: "الفيديو الطولي — ريلز وقصص", en: "Vertical — reels & shorts" },
    icon: "smartphone",
    items: [
      {
        name: { ar: "ريلز واحد", en: "Single reel" },
        price: 50,
        unit: { ar: "للفيديو", en: "per video" },
      },
      {
        name: { ar: "باقة 8 ريلز", en: "8-reel pack" },
        price: 250,
        was: 400,
        unit: { ar: "للباقة", en: "per pack" },
        featured: true,
      },
      {
        name: { ar: "باقة 20 ريلز", en: "20-reel pack" },
        price: 750,
        was: 1000,
        unit: { ar: "للباقة", en: "per pack" },
      },
    ],
  },
  {
    title: { ar: "الفيديو العرضي — يوتيوب", en: "Horizontal — YouTube" },
    icon: "film",
    items: [
      {
        name: { ar: "فيديو واحد", en: "Single video" },
        price: 100,
        unit: { ar: "للفيديو", en: "per video" },
      },
      {
        name: { ar: "باقة 4 فيديوهات", en: "4-video pack" },
        price: 300,
        was: 400,
        unit: { ar: "للباقة", en: "per pack" },
        featured: true,
      },
      {
        name: { ar: "باقة 8 فيديوهات", en: "8-video pack" },
        price: 700,
        was: 800,
        unit: { ar: "للباقة", en: "per pack" },
      },
    ],
  },
  {
    title: { ar: "كتابة وإعداد المحتوى", en: "Content writing & prep" },
    icon: "pen",
    items: [
      {
        name: { ar: "فكرة وإعداد فيديو واحد", en: "One video idea & prep" },
        price: 20,
        unit: { ar: "للفكرة", en: "per idea" },
      },
      {
        name: {
          ar: "خطة محتوى شهرية + تقييم واستشارة لحسابك",
          en: "Monthly content plan + account review & consult",
        },
        price: 200,
        was: 400,
        unit: { ar: "شهريًا", en: "per month" },
        featured: true,
      },
    ],
  },
];

export const pricingWa = {
  ar: "مرحبا فراميرا! أرغب بالاستفسار عن باقة:",
  en: "Hi Framira! I'd like to ask about the package:",
} as L;

/* ------------------------------------------------------------------ */
/* Home — course promo                                                 */
/* ------------------------------------------------------------------ */

export const coursePromo = {
  kicker: { ar: "جديد", en: "New" } as L,
  title: {
    ar: "تعلّم تطلع فلوس من مونتاج الهاتف",
    en: "Learn to make money editing on your phone",
  } as L,
  sub: {
    ar: "دورة عملية من الصفر حتى أول عميل — كل الشرح على الهاتف وبأبسط الأدوات.",
    en: "A hands-on course from zero to your first client — taught entirely on a phone, with the simplest tools.",
  } as L,
  cta: { ar: "اكتشف الدورة", en: "Explore the course" } as L,
  chips: [
    { ar: "9 محاور + ملفات", en: "9 modules + files" },
    { ar: "CapCut من الصفر", en: "CapCut from zero" },
    { ar: "متابعة مباشرة", en: "Direct mentorship" },
  ] as L[],
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  tagline: {
    ar: "نجمع بين الإبداع والاحترافية لتحقيق توازن بين الجودة وسرعة التنفيذ.",
    en: "We balance creativity and professionalism — quality work, delivered fast.",
  } as L,
  contactTitle: { ar: "خلّنا نبدأ مشروعك", en: "Let's start your project" } as L,
  contactSub: {
    ar: "اترك بياناتك ونرجع لك خلال يوم عمل، أو راسلنا واتساب مباشرة.",
    en: "Leave your details and we'll get back within a business day — or message us on WhatsApp.",
  } as L,
  form: {
    name: { ar: "الاسم", en: "Name" } as L,
    contact: { ar: "الإيميل أو رقم الواتساب", en: "Email or WhatsApp number" } as L,
    message: { ar: "بماذا نساعدك؟", en: "How can we help?" } as L,
    send: { ar: "أرسل الطلب", en: "Send request" } as L,
    sending: { ar: "جارٍ الإرسال…", en: "Sending…" } as L,
    ok: {
      ar: "وصلنا طلبك! نرجع لك بأقرب وقت.",
      en: "Got it! We'll get back to you shortly.",
    } as L,
    fail: {
      ar: "تعذّر الإرسال حاليًا — راسلنا واتساب وبنرد عليك فورًا.",
      en: "Couldn't send right now — message us on WhatsApp and we'll reply straight away.",
    } as L,
  },
  note: {
    ar: "فراميرا مشروع شخصي لمشاركة الخبرة في صناعة المحتوى والمونتاج.",
    en: "Framira is a personal studio sharing hands-on experience in content creation and editing.",
  } as L,
  rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" } as L,
  builtBy: { ar: "تصميم وتطوير", en: "Site by" } as L,
};

export const MADA_TECH = "https://mada-tech.space";

/* ------------------------------------------------------------------ */
/* Mada-Tech analytics                                                 */
/* ------------------------------------------------------------------ */

/**
 * The script tracks page views on its own; we only add the two moments it
 * cannot infer — someone heading for the course, and someone opening
 * WhatsApp. The key is write-only and ships in the page source by design.
 */
export const ANALYTICS_SRC = "https://analytics.mada-tech.space/ea.js";
export const ANALYTICS_KEY = "ea_BaEULgxfWE2Q2E7X80JQcAXLkngkPuFN";

/* ------------------------------------------------------------------ */
/* Course page                                                         */
/* ------------------------------------------------------------------ */

export const course = {
  hero: {
    kicker: { ar: "دورة فراميرا للمونتاج بالهاتف", en: "The Framira phone-editing course" } as L,
    h1a: { ar: "تعلّم تطلع فلوس", en: "Learn to make money editing" } as L,
    h1b: { ar: "من مونتاج الهاتف", en: "on your phone" } as L,
    sub: {
      ar: "استغل هاتفك لبناء دخل حقيقي: تمنتج بذكاء بعيدًا عن الأدوات المعقّدة، وتسوّق لنفسك بالمحتوى وصولًا لأول عميل.",
      en: "Put your phone to work: edit smart without complicated tools, market yourself with content, and land your first client.",
    } as L,
    ctaEnroll: { ar: "سجّل الآن", en: "Enroll now" } as L,
    ctaWatch: { ar: "شاهد من داخل الدورة", en: "Peek inside the course" } as L,
    priceNote: { ar: "بدل $99", en: "was $99" } as L,
  },
  benefits: {
    kicker: { ar: "ماذا ستحصل", en: "What you get" } as L,
    title: { ar: "كل شيء تحتاجه عند الاشتراك", en: "Everything included with your seat" } as L,
    items: [
      {
        icon: "message",
        title: { ar: "متابعة مباشرة", en: "Direct mentorship" },
        desc: {
          ar: "تواصل معي لأي استفسار — وأي نقطة ما وضحت أعيد شرحها لك.",
          en: "Reach me with any question — anything unclear, I'll re-explain it for you.",
        },
      },
      {
        icon: "folder",
        title: { ar: "مكتبة ملفات وقوالب", en: "Files & templates library" },
        desc: {
          ar: "قوالب وعناصر جاهزة للاستخدام تختصر عليك ساعات المونتاج.",
          en: "Ready-to-use templates and assets that save you hours of editing.",
        },
      },
      {
        icon: "play",
        title: { ar: "شرح عملي 100%", en: "100% hands-on" },
        desc: {
          ar: "تطبيق مباشر على فيديوهات حقيقية، خطوة بخطوة معي.",
          en: "Applied directly to real videos, step by step with me.",
        },
      },
      {
        icon: "file",
        title: { ar: "ملفات PDF عملية", en: "Practical PDF guides" },
        desc: {
          ar: "صناعة المحتوى، التسويق لنفسك، الوصول لأول عميل، وقواعد تسهّل المونتاج.",
          en: "Content creation, self-marketing, landing your first client, and rules that make editing easier.",
        },
      },
      {
        icon: "clock",
        title: { ar: "تعلّم بوقتك", en: "Learn on your time" },
        desc: {
          ar: "دروس مسجلة تتعلمها بأي وقت ومن أي مكان.",
          en: "Recorded lessons you can take anytime, anywhere.",
        },
      },
      {
        icon: "refresh",
        title: { ar: "رجوع دائم للدروس", en: "Come back anytime" },
        desc: {
          ar: "أعد أي درس متى احتجت طوال مدة وصولك الكاملة.",
          en: "Replay any lesson whenever you need throughout your full access.",
        },
      },
    ] as { icon: string; title: L; desc: L }[],
  },
  syllabus: {
    kicker: { ar: "محاور الدورة", en: "The syllabus" } as L,
    title: { ar: "من أول قصّة… لأول عميل", en: "First cut… first client" } as L,
    sub: {
      ar: "9 محاور متدرّجة + مكتبة موارد — كل مستوى فيه فيديوهات من 10 إلى 20 دقيقة بتطبيق مباشر.",
      en: "9 progressive modules + a resource library — each level in 10–20 minute videos with direct practice.",
    } as L,
    modules: [
      {
        title: { ar: "مقدمة في المونتاج", en: "Intro to editing" },
        points: [
          { ar: "ما هو المونتاج ودور المونتير في صناعة المحتوى", en: "What editing is and the editor's role in content" },
          { ar: "أساسيات نظرية مهمة للمبتدئين", en: "Essential theory for beginners" },
          { ar: "التعرف على واجهة CapCut وأدواته", en: "Getting to know CapCut and its tools" },
        ],
      },
      {
        title: { ar: "المستوى الأساسي", en: "The foundation" },
        points: [
          { ar: "أسرع وأسهل طريقة لمونتاج الفيديو", en: "The fastest, easiest way to edit" },
          { ar: "تطبيق عملي كامل على فيديو حقيقي", en: "A complete walkthrough on a real video" },
          { ar: "قصّ اللقطات وترتيبها باحترافية", en: "Cutting and arranging shots professionally" },
        ],
      },
      {
        title: { ar: "المستوى المتوسط", en: "The intermediate level" },
        points: [
          { ar: "تطبيق عملي على فيديو بمستوى متوسط", en: "Hands-on practice on a mid-level video" },
          { ar: "تحسين الإيقاع البصري", en: "Sharpening visual rhythm" },
          { ar: "استخدام العناصر والنصوص باحترافية", en: "Using elements and text like a pro" },
        ],
      },
      {
        title: { ar: "الدروس المتخصصة", en: "Specialist lessons" },
        points: [
          { ar: "احتراف النصوص والعناوين والموسيقى", en: "Mastering titles, captions and music" },
          { ar: "ضبط الإضاءة وإزالة الخلفية", en: "Lighting control and background removal" },
          { ar: "القناع (Mask) والتراكب (Overlay)", en: "Masks and overlays" },
        ],
      },
      {
        title: { ar: "مشروع تطبيقي متكامل", en: "A complete project" },
        points: [
          { ar: "دمج كل المهارات السابقة في فيديو واحد", en: "Combining every skill into one video" },
          { ar: "تطبيق عملي خطوة بخطوة", en: "Built step by step, together" },
        ],
      },
      {
        title: { ar: "المستوى المتقدم", en: "The advanced level" },
        points: [
          { ar: "مونتاج فيديو متقدم من البداية للنهاية", en: "An advanced edit, start to finish" },
          { ar: "التفكير الاحترافي أثناء العمل", en: "Thinking like a professional as you work" },
          { ar: "تحسين تجربة المشاهدة", en: "Elevating the viewing experience" },
        ],
      },
      {
        title: { ar: "أخطاء المونتاج الشائعة", en: "Common editing mistakes" },
        points: [
          { ar: "أكثر الأخطاء التي يقع فيها المبتدئون", en: "The mistakes beginners make most" },
          { ar: "كيف تتجنبها وتطوّر جودة أعمالك", en: "How to avoid them and level up your work" },
        ],
      },
      {
        title: { ar: "عقلية صانع المحتوى", en: "The creator's mindset" },
        points: [
          { ar: "كيف تفكر كصانع محتوى ويخدم المونتاج الفكرة", en: "Thinking like a creator — editing that serves the idea" },
          { ar: "فهم الجمهور والحفاظ على انتباه المشاهد", en: "Reading your audience and holding attention" },
          {
            ar: "منهجية متكاملة لفهم كيفية صناعة المحتوى من الفكرة للتنفيذ",
            en: "A complete method for content creation, from idea to execution",
          },
          {
            ar: "مفاتيح المحتوى الفايرال وكيف تستفيد منها لينتشر محتواك",
            en: "The keys to viral content and how to use them to spread your work",
          },
          {
            ar: "شرح مراحل صناعة المحتوى بالتفصيل",
            en: "Every stage of content production, explained in detail",
          },
          {
            ar: "قواعد كتابة السكريبت والتصوير",
            en: "The rules of script writing and filming",
          },
          {
            ar: "قاعدتان سرّيتان في المونتاج لرفع قيمة الفيديو وتسهيل عملية الإنتاج",
            en: "Two secret editing rules that raise a video's value and simplify production",
          },
        ],
      },
      {
        title: { ar: "بناء مسارك المهني", en: "Building your career" },
        points: [
          { ar: "كيف تبدأ محتواك الخاص وتبني معرض أعمال", en: "Starting your own content and building a portfolio" },
          { ar: "كيف تحصل على أول عميل وتسوّق نفسك كمونتير", en: "Landing your first client and marketing yourself" },
        ],
      },
      {
        title: { ar: "الملفات والموارد الإضافية", en: "Files & extra resources" },
        points: [
          { ar: "مكتبة قوالب وعناصر مساعدة جاهزة", en: "A library of ready templates and helper assets" },
          { ar: "ملفات PDF إضافية ونصائح عملية", en: "Extra PDFs and practical tips" },
        ],
      },
    ] as { title: L; points: L[] }[],
  },
  instructor: {
    kicker: { ar: "مقدمة الدورة", en: "Your instructor" } as L,
    name: { ar: "فرح — مؤسسة فراميرا", en: "Farah — founder of Framira" } as L,
    bio: {
      ar: "خريجة إعلام إلكتروني بخبرة عملية تتجاوز 4 سنوات في المونتاج وصناعة المحتوى وتطوير الحسابات. تعاونت مع صنّاع محتوى ومنصات يتابعها الملايين، وتقدّم تدريبًا عمليًا يركز على المونتاج عبر الهاتف بأسلوب مبسّط — يبني مهارة حقيقية ويوصلك لأول عميل.",
      en: "An e-media graduate with 4+ years of hands-on editing, content creation and account growth. She has worked with creators and platforms followed by millions, and teaches phone editing in a simple, practical style — building real skill and getting you to your first client.",
    } as L,
    chips: [
      { ar: "+4 سنوات خبرة", en: "4+ years of craft" },
      { ar: "+50 عميل", en: "50+ clients" },
      { ar: "+1000 فيديو", en: "1,000+ videos" },
      { ar: "$1000+ دخل شهري من مونتاج الهاتف", en: "$1,000+/mo from phone editing" },
    ] as L[],
  },
  audience: {
    kicker: { ar: "لمن هذه الدورة", en: "Who it's for" } as L,
    title: { ar: "صُمّمت لك إذا كنت…", en: "Built for you, if you're…" } as L,
    items: [
      {
        icon: "seedling",
        title: { ar: "مبتدئ في المونتاج", en: "New to editing" },
        desc: { ar: "نبدأ معك من الصفر تمامًا — بدون أي خبرة سابقة.", en: "We start from absolute zero — no prior experience needed." },
      },
      {
        icon: "camera",
        title: { ar: "صانع محتوى", en: "A content creator" },
        desc: { ar: "ترفع جودة فيديوهاتك وتوفّر تكلفة المونتير.", en: "Raise your video quality and save the editor's fee." },
      },
      {
        icon: "laptop",
        title: { ar: "تبحث عن عمل حر", en: "Chasing freelance work" },
        desc: { ar: "تبني مهارة مطلوبة وتوصل لأول عميل يدفع لك.", en: "Build an in-demand skill and land your first paying client." },
      },
      {
        icon: "store",
        title: { ar: "صاحب مشروع", en: "A business owner" },
        desc: { ar: "تنتج محتوى مشروعك بنفسك وبجودة تليق به.", en: "Produce your own brand content at the quality it deserves." },
      },
    ] as { icon: string; title: L; desc: L }[],
  },
  reel: {
    kicker: { ar: "من داخل الدورة", en: "Inside the course" } as L,
    title: {
      ar: "شاهد ما ستتدرب عليه — والنتائج التي ستصل لها",
      en: "See what you'll practice on — and the results you'll reach",
    } as L,
    sub: {
      ar: "مقتطفات حقيقية من دروس الدورة وتطبيقاتها العملية.",
      en: "Real excerpts from the course lessons and hands-on projects.",
    } as L,
    videos: ["course-1", "course-2", "course-3", "course-4", "course-5"],
  },
  reviews: {
    kicker: { ar: "آراء المتدربين", en: "Student words" } as L,
    title: { ar: "متدربون استفادوا فعلًا", en: "Students who actually got results" } as L,
    items: [
      {
        name: { ar: "ريم", en: "Reem" },
        stars: 5,
        text: {
          ar: "طبّقت أول درسين وركّبت أول فيديو لي بنفس اليوم — الشرح مرتب وواضح.",
          en: "I followed the first two lessons and put together my first video the same day — the teaching is tidy and clear.",
        },
      },
      {
        name: { ar: "عبدالله", en: "Abdullah" },
        stars: 5,
        text: {
          ar: "أفضل استثمار سويته هالسنة… وصلت لأول عميل قبل ما أخلّص الدورة.",
          en: "Best investment I made this year… I landed my first client before even finishing the course.",
        },
      },
      {
        name: { ar: "مريم", en: "Mariam" },
        stars: 5,
        text: {
          ar: "كنت أحسب المونتاج يحتاج لابتوب غالي — طلع كل شيء ممكن من الجوال فعلًا.",
          en: "I thought editing needed an expensive laptop — turns out everything really is possible from a phone.",
        },
      },
      {
        name: { ar: "سالم", en: "Salem" },
        stars: 5,
        text: {
          ar: "مكتبة الملفات والقوالب وحدها تستاهل السعر، والمتابعة المباشرة فرقت معي كثير.",
          en: "The files and templates library alone is worth the price, and the direct mentorship made a real difference.",
        },
      },
    ] as { name: L; stars: number; text: L }[],
  },
  pricing: {
    kicker: { ar: "السعر", en: "Pricing" } as L,
    title: { ar: "استثمار واحد… مهارة تبقى", en: "One investment… a skill that stays" } as L,
    price: 59,
    was: 99,
    save: { ar: "وفّر 40%", en: "Save 40%" } as L,
    includesTitle: { ar: "تشمل الدورة", en: "Your seat includes" } as L,
    includes: [
      { ar: "9 محاور كاملة + مكتبة الملفات والقوالب", en: "All 9 modules + the files & templates library" },
      { ar: "متابعة مباشرة وإجابة على استفساراتك", en: "Direct mentorship and answers to your questions" },
      { ar: "تطبيق عملي على فيديوهات حقيقية", en: "Hands-on practice with real videos" },
      { ar: "ملفات PDF للتسويق والوصول لأول عميل", en: "PDF guides for marketing and your first client" },
      { ar: "رجوع للدروس بأي وقت لمدة سنة كاملة", en: "Replay lessons anytime for a full year" },
    ] as L[],
    payCard: { ar: "ادفع بالبطاقة", en: "Pay by card" } as L,
    payCardNote: { ar: "دفع آمن عبر ثواني", en: "Secure checkout via Thawani" } as L,
    payWa: { ar: "سجّل عبر واتساب", en: "Enroll via WhatsApp" } as L,
    waMsg: {
      ar: "مرحبا فراميرا! أرغب بالتسجيل في دورة المونتاج بالهاتف.",
      en: "Hi Framira! I'd like to enroll in the phone editing course.",
    } as L,
    redirecting: { ar: "جارٍ تحويلك للدفع…", en: "Taking you to checkout…" } as L,
    payFail: {
      ar: "تعذّر فتح صفحة الدفع — جرّب التسجيل عبر واتساب.",
      en: "Couldn't open checkout — try enrolling via WhatsApp.",
    } as L,
  },
  faq: {
    kicker: { ar: "أسئلة شائعة", en: "FAQ" } as L,
    title: { ar: "كل اللي يدور ببالك", en: "Everything on your mind" } as L,
    items: [
      {
        q: { ar: "هل الدورة مناسبة للمبتدئين؟", en: "Is the course beginner-friendly?" },
        a: {
          ar: "نعم — نبدأ من الصفر تمامًا وبدون أي خبرة سابقة.",
          en: "Yes — we start from absolute zero, no prior experience required.",
        },
      },
      {
        q: { ar: "هل أحتاج لابتوب أو معدات احترافية؟", en: "Do I need a laptop or pro gear?" },
        a: {
          ar: "لا. كل شيء نطبّقه من الجوال — الدورة مصممة أصلًا للعمل من الهاتف.",
          en: "No. Everything is done on a phone — the course is designed for it from the ground up.",
        },
      },
      {
        q: { ar: "هل فعلًا أقدر أطلع دخل من مونتاج الهاتف؟", en: "Can I really earn from phone editing?" },
        a: {
          ar: "نعم. أنا بدأت من الهاتف قبل 4 سنوات وتجاوز دخلي 1000$ شهريًا من مونتاج الهاتف فقط — لما تعرف كيف تسوّق لنفسك ووين تلاقي عملاءك، وهذا بالضبط ما أشرحه في نهاية الدورة.",
          en: "Yes. I started on a phone 4 years ago and passed $1,000/month from phone editing alone — once you know how to market yourself and where to find clients, which is exactly what I teach at the end of the course.",
        },
      },
      {
        q: { ar: "كم مدة الدورة؟", en: "How long is the course?" },
        a: {
          ar: "مقسّمة لمستويات، وكل مستوى فيه عدة فيديوهات من 10 إلى 20 دقيقة — معلومات مباشرة على تطبيق عملي تقدر تطبقه معي خطوة بخطوة.",
          en: "It's split into levels, each with several 10–20 minute videos — straight-to-the-point lessons you apply with me step by step.",
        },
      },
      {
        q: { ar: "هل أقدر أسوي فيديوهات احترافية بعد الدورة؟", en: "Will my videos actually look professional after?" },
        a: {
          ar: "نعم — بأبسط الأدوات. لما تتعلم حيل مونتاج الهاتف اللي أشرحها بالدورة، راح تشتغل على فيديوهات مثل اللي أنتجها لصفحاتي وعملائي.",
          en: "Yes — with the simplest tools. Once you learn the phone-editing tricks I share, you'll work on videos like the ones I produce for my pages and clients.",
        },
      },
      {
        q: { ar: "وش يميّز هالدورة عن غيرها؟", en: "What makes this course different?" },
        a: {
          ar: "توصلك لمستوى احترافي بأبسط الطرق وتختصر عليك سنوات من المحاولة. فيها تطبيق مباشر ومتابعة مني — أي شيء ما فهمته ترجع لي وأعيد شرحه لك.",
          en: "It gets you to a professional level by the simplest route and saves you years of trial and error. It's fully hands-on with my direct follow-up — anything unclear, come back and I'll re-explain it.",
        },
      },
      {
        q: { ar: "هل فيها تطبيق عملي؟", en: "Is it hands-on?" },
        a: {
          ar: "نعم — روابط الفيديوهات اللي أستخدمها بالشرح تكون عندك، وتطبّق معي خطوة بخطوة.",
          en: "Yes — you get the same footage I use in the lessons, and you edit along with me step by step.",
        },
      },
      {
        q: { ar: "أقدر أرجع للدروس إذا نسيت شيئًا؟", en: "Can I revisit lessons later?" },
        a: {
          ar: "نعم، ترجع للدروس بأي وقت وتعيدها لمدة سنة كاملة.",
          en: "Yes — replay any lesson, anytime, for a full year.",
        },
      },
      {
        q: { ar: "هل الدورة تستاهل السعر؟", en: "Is it worth the price?" },
        a: {
          ar: "إذا هدفك تطلع أضعاف سعرها وتبني مهارة مطلوبة مثل المونتاج — فقيمتها أعلى من سعرها بكثير.",
          en: "If your goal is to earn back multiples of the price with an in-demand skill like editing — its value is far beyond its cost.",
        },
      },
      {
        q: { ar: "كيف أسجّل؟", en: "How do I enroll?" },
        a: {
          ar: "راسلنا عبر واتساب ونجهّز لك الوصول للدورة مباشرة.",
          en: "Message us on WhatsApp and we'll set up your course access right away.",
        },
        waLink: { ar: "اضغط هنا", en: "Click here" },
      },
    ] as { q: L; a: L; waLink?: L }[],
  },
  finalCta: {
    title: { ar: "خلّ هاتفك يشتغل لك", en: "Put your phone to work" } as L,
    sub: {
      ar: "من أول درس راح تبدأ تمنتج — ومع آخر محور راح تعرف كيف توصل لأول عميل.",
      en: "You'll start editing from the first lesson — and by the last module you'll know how to land your first client.",
    } as L,
  },
};
