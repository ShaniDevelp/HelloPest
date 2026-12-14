// Bilingual content: services, FAQs, reviews, select options.
// Select options keep an English `value` so leads arrive in one language.
import { site } from '../config';

type ServiceText = {
  name: string;
  chip: string; // short label for the quote picker
  short: string;
  title: string; // <title>
  description: string; // meta description
  signs: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};
export type Service = ServiceText & { slug: string; priceFrom: number };

const services: { slug: string; priceFrom: number; en: ServiceText; ar: ServiceText }[] = [
  {
    slug: 'cockroach-control',
    priceFrom: 149,
    en: {
      name: 'Cockroach Control',
      chip: 'Cockroaches',
      short: 'Gel baiting and targeted spray that clears German and American cockroaches from kitchens and drains.',
      title: 'Cockroach Control in Dubai & UAE | Same-Day Service',
      description: 'Fast, odourless cockroach treatment for apartments, villas and restaurants across the UAE. Dubai Municipality approved. Free quote in minutes.',
      signs: ['Droppings like ground pepper in cabinets', 'Musty smell in the kitchen', 'Egg cases behind appliances', 'Sightings at night near drains'],
      process: ['Inspection of kitchen, bathrooms and drains', 'Gel bait in cracks and hinges', 'Residual spray at entry points', 'Follow-up visit after 2–3 weeks'],
      faqs: [
        { q: 'Do I need to leave my home?', a: 'For gel treatment, no. For spray treatment, we recommend leaving for 2–3 hours and ventilating afterwards.' },
        { q: 'How long until the cockroaches are gone?', a: 'Most homes see a sharp drop within 3–5 days. The follow-up visit removes newly hatched nymphs.' },
        { q: 'Is the treatment safe for kids and pets?', a: 'We use Dubai Municipality approved, low-toxicity products and give clear re-entry instructions.' },
      ],
    },
    ar: {
      name: 'مكافحة الصراصير',
      chip: 'صراصير',
      short: 'طُعم جل ورش موجّه يقضي على الصراصير الألمانية والأمريكية في المطابخ والمصارف.',
      title: 'مكافحة الصراصير في دبي والإمارات | خدمة في نفس اليوم',
      description: 'علاج سريع وبدون رائحة للصراصير في الشقق والفلل والمطاعم في جميع أنحاء الإمارات. معتمد من بلدية دبي. عرض سعر مجاني خلال دقائق.',
      signs: ['فضلات تشبه الفلفل المطحون داخل الخزائن', 'رائحة عفنة في المطبخ', 'أكياس بيض خلف الأجهزة', 'ظهورها ليلاً قرب المصارف'],
      process: ['فحص المطبخ والحمامات والمصارف', 'وضع طُعم الجل في الشقوق والمفصلات', 'رش وقائي عند نقاط الدخول', 'زيارة متابعة بعد 2–3 أسابيع'],
      faqs: [
        { q: 'هل يجب أن أغادر المنزل؟', a: 'في العلاج بالجل لا داعي لذلك. أما في العلاج بالرش فننصح بالمغادرة لمدة 2–3 ساعات ثم تهوية المكان.' },
        { q: 'متى تختفي الصراصير؟', a: 'تلاحظ معظم المنازل انخفاضاً كبيراً خلال 3–5 أيام، وتقضي زيارة المتابعة على الحوريات حديثة الفقس.' },
        { q: 'هل العلاج آمن للأطفال والحيوانات الأليفة؟', a: 'نستخدم منتجات منخفضة السمية معتمدة من بلدية دبي، ونقدّم تعليمات واضحة لموعد العودة.' },
      ],
    },
  },
  {
    slug: 'bed-bug-treatment',
    priceFrom: 299,
    en: {
      name: 'Bed Bug Treatment',
      chip: 'Bed bugs',
      short: 'Two-visit treatment for mattresses, bed frames, sofas and carpets with a written warranty.',
      title: 'Bed Bug Treatment in Dubai & UAE | Warranty Included',
      description: 'Get rid of bed bugs for good. Two-visit treatment with warranty for apartments and villas across the UAE. Call or WhatsApp for a same-day visit.',
      signs: ['Itchy bites in lines on arms or legs', 'Small blood spots on sheets', 'Dark spots on mattress seams', 'Sweet, musty odour in the bedroom'],
      process: ['Room-by-room inspection', 'Treatment of mattresses, frames and furniture', 'Crack and crevice spraying', 'Second visit after 10–14 days'],
      faqs: [
        { q: 'Do I need to throw away my mattress?', a: 'Usually not. We treat mattresses and recommend encasements for heavy infestations.' },
        { q: 'Why are two visits needed?', a: 'Bed bug eggs are resistant to treatment. The second visit removes bugs that hatch after the first.' },
        { q: 'How should I prepare?', a: 'Wash bedding at 60°C, clear items from under beds and vacuum floors. We send a checklist after booking.' },
      ],
    },
    ar: {
      name: 'علاج بق الفراش',
      chip: 'بق الفراش',
      short: 'علاج على زيارتين للمراتب وهياكل الأسرّة والكنب والسجاد، مع ضمان مكتوب.',
      title: 'علاج بق الفراش في دبي والإمارات | مع ضمان',
      description: 'تخلّص من بق الفراش نهائياً. علاج على زيارتين مع ضمان للشقق والفلل في جميع أنحاء الإمارات. اتصل أو راسلنا على واتساب لزيارة في نفس اليوم.',
      signs: ['لدغات مثيرة للحكة على شكل خطوط في الذراعين أو الساقين', 'بقع دم صغيرة على الشراشف', 'بقع داكنة على حواف المرتبة', 'رائحة حلوة عفنة في غرفة النوم'],
      process: ['فحص كل غرفة على حدة', 'معالجة المراتب والهياكل والأثاث', 'رش الشقوق والفجوات', 'زيارة ثانية بعد 10–14 يوماً'],
      faqs: [
        { q: 'هل يجب أن أتخلّص من المرتبة؟', a: 'غالباً لا. نعالج المراتب وننصح بأغطية واقية في حالات الإصابة الشديدة.' },
        { q: 'لماذا نحتاج إلى زيارتين؟', a: 'بيض بق الفراش مقاوم للعلاج، والزيارة الثانية تقضي على الحشرات التي تفقس بعد الزيارة الأولى.' },
        { q: 'كيف أستعد للزيارة؟', a: 'اغسل المفارش على حرارة 60 درجة، وأخلِ المساحة تحت الأسرّة، ونظّف الأرضيات بالمكنسة. نرسل لك قائمة تحضير بعد الحجز.' },
      ],
    },
  },
  {
    slug: 'termite-control',
    priceFrom: 499,
    en: {
      name: 'Termite Control',
      chip: 'Termites',
      short: 'Pre- and post-construction termite treatment and baiting systems for villas and buildings.',
      title: 'Termite Control in Dubai & UAE | Villas & Buildings',
      description: 'Protect your villa from termite damage. Inspection, soil treatment and baiting systems across the UAE, backed by a long-term warranty.',
      signs: ['Mud tubes on walls or foundations', 'Hollow-sounding wooden doors or skirting', 'Discarded wings near windows', 'Bubbling paint on walls'],
      process: ['Full property inspection', 'Soil or wood treatment at affected points', 'Baiting stations where suitable', 'Scheduled monitoring visits'],
      faqs: [
        { q: 'Do you offer pre-construction treatment?', a: 'Yes. We treat soil before foundations are laid and provide the certificate required for completion.' },
        { q: 'How long does protection last?', a: 'Post-construction treatment typically comes with a 1–5 year warranty depending on the method.' },
      ],
    },
    ar: {
      name: 'مكافحة النمل الأبيض',
      chip: 'نمل أبيض',
      short: 'معالجة النمل الأبيض قبل البناء وبعده، وأنظمة الطُعوم للفلل والمباني.',
      title: 'مكافحة النمل الأبيض في دبي والإمارات | فلل ومبانٍ',
      description: 'احمِ فيلتك من أضرار النمل الأبيض. فحص ومعالجة التربة وأنظمة الطُعوم في جميع أنحاء الإمارات، مع ضمان طويل الأمد.',
      signs: ['أنفاق طينية على الجدران أو الأساسات', 'أبواب أو حواف خشبية يصدر عنها صوت أجوف', 'أجنحة متساقطة قرب النوافذ', 'انتفاخ الطلاء على الجدران'],
      process: ['فحص شامل للعقار', 'معالجة التربة أو الخشب في المواقع المصابة', 'محطات طُعم عند الحاجة', 'زيارات مراقبة مجدولة'],
      faqs: [
        { q: 'هل تقدمون المعالجة قبل البناء؟', a: 'نعم، نعالج التربة قبل صب الأساسات ونقدّم الشهادة المطلوبة لإنجاز المشروع.' },
        { q: 'كم تدوم الحماية؟', a: 'تأتي المعالجة بعد البناء عادةً بضمان من سنة إلى 5 سنوات حسب الطريقة المستخدمة.' },
      ],
    },
  },
  {
    slug: 'rodent-control',
    priceFrom: 249,
    en: {
      name: 'Rodent Control',
      chip: 'Rats & mice',
      short: 'Rat and mouse removal with proofing of entry points and tamper-proof bait stations.',
      title: 'Rat & Mouse Control in Dubai & UAE | Fast Removal',
      description: 'Safe, effective rodent control for homes, restaurants and warehouses in the UAE. Entry-point proofing and monitoring included.',
      signs: ['Gnaw marks on food packaging or cables', 'Droppings along walls', 'Scratching noises in ceilings at night', 'Greasy rub marks on skirting'],
      process: ['Inspection and entry-point mapping', 'Tamper-proof bait stations and traps', 'Sealing gaps and openings', 'Monitoring and removal visits'],
      faqs: [
        { q: 'Is it safe for my pets?', a: 'We use locked, tamper-proof bait stations placed out of reach of children and pets.' },
        { q: 'How many visits are needed?', a: 'Typically 2–3 visits over 2–4 weeks, depending on the size of the infestation.' },
      ],
    },
    ar: {
      name: 'مكافحة القوارض',
      chip: 'فئران وجرذان',
      short: 'التخلص من الفئران والجرذان مع سد نقاط الدخول ومحطات طُعم آمنة ومغلقة.',
      title: 'مكافحة الفئران والجرذان في دبي والإمارات | إزالة سريعة',
      description: 'مكافحة آمنة وفعّالة للقوارض في المنازل والمطاعم والمستودعات في الإمارات، تشمل سد نقاط الدخول والمراقبة.',
      signs: ['آثار قضم على عبوات الطعام أو الأسلاك', 'فضلات على امتداد الجدران', 'أصوات خدش في الأسقف ليلاً', 'آثار دهنية على حواف الجدران'],
      process: ['الفحص وتحديد نقاط الدخول', 'محطات طُعم ومصائد آمنة ومغلقة', 'سد الفجوات والفتحات', 'زيارات مراقبة وإزالة'],
      faqs: [
        { q: 'هل العلاج آمن لحيواناتي الأليفة؟', a: 'نستخدم محطات طُعم مقفلة وآمنة، توضع بعيداً عن متناول الأطفال والحيوانات الأليفة.' },
        { q: 'كم عدد الزيارات المطلوبة؟', a: 'عادةً من 2 إلى 3 زيارات خلال 2–4 أسابيع، حسب حجم الإصابة.' },
      ],
    },
  },
  {
    slug: 'mosquito-control',
    priceFrom: 199,
    en: {
      name: 'Mosquito & Fly Control',
      chip: 'Mosquitoes',
      short: 'Garden fogging, larviciding and breeding-site treatment for villas and outdoor areas.',
      title: 'Mosquito Control in Dubai & UAE | Villa Gardens & Pools',
      description: 'Enjoy your garden again. Mosquito fogging and larvicide treatment for villas, compounds and outdoor areas across the UAE.',
      signs: ['Bites in the evening outdoors', 'Standing water in plant pots or drains', 'Swarms near pools and irrigation', 'Larvae in water features'],
      process: ['Breeding-site inspection', 'Larvicide in standing water', 'Fogging of garden and shaded areas', 'Monthly maintenance plans available'],
      faqs: [
        { q: 'How long does fogging last?', a: 'Fogging gives immediate relief. For lasting results we combine it with larviciding and monthly visits.' },
        { q: 'Is it safe for my pool and plants?', a: 'Yes. We use approved products and avoid spraying directly into pools and edible plants.' },
      ],
    },
    ar: {
      name: 'مكافحة البعوض والذباب',
      chip: 'بعوض وذباب',
      short: 'تبخير الحدائق ومعالجة اليرقات وأماكن التكاثر للفلل والمساحات الخارجية.',
      title: 'مكافحة البعوض في دبي والإمارات | حدائق الفلل والمسابح',
      description: 'استمتع بحديقتك من جديد. تبخير ومعالجة يرقات البعوض للفلل والمجمعات السكنية والمساحات الخارجية في جميع أنحاء الإمارات.',
      signs: ['لدغات في المساء خارج المنزل', 'مياه راكدة في أحواض الزرع أو المصارف', 'أسراب قرب المسابح وأنظمة الري', 'يرقات في النوافير والأحواض المائية'],
      process: ['فحص أماكن التكاثر', 'مبيد يرقات في المياه الراكدة', 'تبخير الحديقة والأماكن المظللة', 'خطط صيانة شهرية متاحة'],
      faqs: [
        { q: 'كم يدوم مفعول التبخير؟', a: 'يمنح التبخير راحة فورية، وللحصول على نتائج دائمة نجمعه مع معالجة اليرقات وزيارات شهرية.' },
        { q: 'هل هو آمن للمسبح والنباتات؟', a: 'نعم، نستخدم منتجات معتمدة ونتجنب الرش المباشر في المسابح وعلى النباتات الصالحة للأكل.' },
      ],
    },
  },
  {
    slug: 'disinfection-services',
    priceFrom: 179,
    en: {
      name: 'Disinfection & Sanitisation',
      chip: 'Disinfection',
      short: 'Approved disinfection for homes, offices and move-in / move-out cleaning.',
      title: 'Disinfection Services in Dubai & UAE | Homes & Offices',
      description: 'Professional disinfection and sanitisation for apartments, villas and offices in the UAE. Ideal before move-in. Same-day slots available.',
      signs: ['Moving into a new property', 'After illness in the household', 'High-traffic offices and clinics', 'Regular hygiene compliance'],
      process: ['Site assessment', 'Surface and air disinfection', 'High-touch point treatment', 'Certificate on request'],
      faqs: [
        { q: 'Do you provide a certificate?', a: 'Yes, a disinfection certificate is available on request for offices and commercial premises.' },
        { q: 'How long does it take?', a: 'A typical apartment takes 1–2 hours. Re-entry is usually possible within an hour.' },
      ],
    },
    ar: {
      name: 'التعقيم والتطهير',
      chip: 'تعقيم',
      short: 'تعقيم معتمد للمنازل والمكاتب، وقبل الانتقال إلى سكن جديد أو بعد مغادرته.',
      title: 'خدمات التعقيم في دبي والإمارات | منازل ومكاتب',
      description: 'تعقيم وتطهير احترافي للشقق والفلل والمكاتب في الإمارات، مثالي قبل الانتقال. مواعيد متاحة في نفس اليوم.',
      signs: ['الانتقال إلى عقار جديد', 'بعد إصابة أحد أفراد المنزل بمرض', 'المكاتب والعيادات كثيرة الزوار', 'الالتزام الدوري بمعايير النظافة'],
      process: ['تقييم الموقع', 'تعقيم الأسطح والهواء', 'معالجة الأماكن كثيرة اللمس', 'شهادة عند الطلب'],
      faqs: [
        { q: 'هل تقدمون شهادة تعقيم؟', a: 'نعم، تتوفر شهادة تعقيم عند الطلب للمكاتب والمنشآت التجارية.' },
        { q: 'كم يستغرق التعقيم؟', a: 'تستغرق الشقة العادية من ساعة إلى ساعتين، ويمكن العودة عادةً خلال ساعة.' },
      ],
    },
  },
];

const areas = [
  { value: 'Dubai', ar: 'دبي' },
  { value: 'Abu Dhabi', ar: 'أبوظبي' },
  { value: 'Sharjah', ar: 'الشارقة' },
  { value: 'Ajman', ar: 'عجمان' },
  { value: 'Ras Al Khaimah', ar: 'رأس الخيمة' },
  { value: 'Umm Al Quwain', ar: 'أم القيوين' },
  { value: 'Fujairah', ar: 'الفجيرة' },
];

const propertyTypes = [
  { value: 'Apartment', ar: 'شقة' },
  { value: 'Villa', ar: 'فيلا' },
  { value: 'Office', ar: 'مكتب' },
  { value: 'Restaurant / Kitchen', ar: 'مطعم / مطبخ' },
  { value: 'Warehouse', ar: 'مستودع' },
  { value: 'Other', ar: 'أخرى' },
];

// TODO: replace with real Google reviews (with permission) before launch.
const testimonials = {
  en: [
    { name: 'Sarah M.', area: 'Dubai Marina', text: 'Booked on WhatsApp in the morning, technician arrived the same afternoon. No cockroaches since.' },
    { name: 'Ahmed K.', area: 'Al Barsha', text: 'Very professional bed bug treatment. They explained everything and came back for the second visit on time.' },
    { name: 'James R.', area: 'Arabian Ranches', text: 'Mosquito problem in our garden is finally under control with their monthly plan.' },
  ],
  ar: [
    { name: 'سارة م.', area: 'دبي مارينا', text: 'حجزت عبر واتساب صباحاً ووصل الفني بعد الظهر في نفس اليوم. لا صراصير منذ ذلك الحين.' },
    { name: 'أحمد ك.', area: 'البرشاء', text: 'علاج احترافي جداً لبق الفراش. شرحوا لي كل شيء وعادوا للزيارة الثانية في موعدها.' },
    { name: 'جيمس ر.', area: 'المرابع العربية', text: 'مشكلة البعوض في حديقتنا أصبحت أخيراً تحت السيطرة بفضل خطتهم الشهرية.' },
  ],
};

const homeFaqs = {
  en: [
    { q: 'Are you approved by Dubai Municipality?', a: `Yes. We are licensed by the Dubai Municipality Public Health Pest Control Section (licence ${site.dmLicense}) and use only approved products.` },
    { q: 'Do you offer same-day service?', a: 'Yes, in most areas of Dubai, Sharjah and Abu Dhabi if you book before 2pm.' },
    { q: 'Is there a warranty?', a: 'Every treatment includes a service warranty. If pests return within the warranty period, we re-treat free of charge.' },
    { q: 'How do I pay?', a: 'Card, bank transfer or cash after the service. Prices include VAT.' },
  ],
  ar: [
    { q: 'هل أنتم معتمدون من بلدية دبي؟', a: `نعم، نحن مرخّصون من قسم مكافحة آفات الصحة العامة في بلدية دبي (ترخيص رقم ${site.dmLicense}) ونستخدم منتجات معتمدة فقط.` },
    { q: 'هل تقدمون الخدمة في نفس اليوم؟', a: 'نعم، في معظم مناطق دبي والشارقة وأبوظبي عند الحجز قبل الساعة 2 ظهراً.' },
    { q: 'هل يوجد ضمان؟', a: 'كل علاج يشمل ضمان خدمة. إذا عادت الحشرات خلال فترة الضمان، نعيد العلاج مجاناً.' },
    { q: 'كيف أدفع؟', a: 'بالبطاقة أو التحويل البنكي أو نقداً بعد الخدمة. الأسعار شاملة ضريبة القيمة المضافة.' },
  ],
};

const build = (lang: 'en' | 'ar') => ({
  services: services.map((s): Service => ({ slug: s.slug, priceFrom: s.priceFrom, ...s[lang] })),
  areas: areas.map((a) => ({ value: a.value, label: lang === 'ar' ? a.ar : a.value })),
  propertyTypes: propertyTypes.map((p) => ({ value: p.value, label: lang === 'ar' ? p.ar : p.value })),
  testimonials: testimonials[lang],
  homeFaqs: homeFaqs[lang],
});

export const content = { en: build('en'), ar: build('ar') };
export const serviceSlugs = services.map((s) => s.slug);
export const areaNamesEn = areas.map((a) => a.value);
