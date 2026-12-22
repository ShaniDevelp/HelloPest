// Bilingual content: services, FAQs, select options.
// Select options keep an English `value` so leads arrive in one language.
import { site } from '../config';
import { sectors, type Sector } from './sectors';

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
export type Service = ServiceText & { slug: string };

const services: { slug: string; en: ServiceText; ar: ServiceText }[] = [
  {
    slug: 'cockroach-control',
    en: {
      name: 'Cockroach Control',
      chip: 'Cockroaches',
      short: 'Gel baiting and targeted spray that clears German and American cockroaches from kitchens and drains.',
      title: 'Cockroach Control in Dubai | Same-Day Service',
      description: 'Fast, odourless cockroach treatment for apartments, villas and restaurants across Dubai. Free quote in minutes.',
      signs: ['Droppings like ground pepper in cabinets', 'Musty smell in the kitchen', 'Egg cases behind appliances', 'Sightings at night near drains'],
      process: ['Inspection of kitchen, bathrooms and drains', 'Gel bait in cracks and hinges', 'Residual spray at entry points', 'Follow-up visit after 2–3 weeks'],
      faqs: [
        { q: 'Do I need to leave my home?', a: 'For gel treatment, no. For spray treatment, we recommend leaving for 2–3 hours and ventilating afterwards.' },
        { q: 'How long until the cockroaches are gone?', a: 'Most homes see a sharp drop within 3–5 days. The follow-up visit removes newly hatched nymphs.' },
        { q: 'Is the treatment safe for kids and pets?', a: 'We use low-toxicity products and give clear re-entry instructions.' },
      ],
    },
    ar: {
      name: 'مكافحة الصراصير',
      chip: 'صراصير',
      short: 'طُعم جل ورش موجّه يقضي على الصراصير الألمانية والأمريكية في المطابخ والمصارف.',
      title: 'مكافحة الصراصير في دبي | خدمة في نفس اليوم',
      description: 'علاج سريع وبدون رائحة للصراصير في الشقق والفلل والمطاعم في جميع أنحاء دبي. عرض سعر مجاني خلال دقائق.',
      signs: ['فضلات تشبه الفلفل المطحون داخل الخزائن', 'رائحة عفنة في المطبخ', 'أكياس بيض خلف الأجهزة', 'ظهورها ليلاً قرب المصارف'],
      process: ['فحص المطبخ والحمامات والمصارف', 'وضع طُعم الجل في الشقوق والمفصلات', 'رش وقائي عند نقاط الدخول', 'زيارة متابعة بعد 2–3 أسابيع'],
      faqs: [
        { q: 'هل يجب أن أغادر المنزل؟', a: 'في العلاج بالجل لا داعي لذلك. أما في العلاج بالرش فننصح بالمغادرة لمدة 2–3 ساعات ثم تهوية المكان.' },
        { q: 'متى تختفي الصراصير؟', a: 'تلاحظ معظم المنازل انخفاضاً كبيراً خلال 3–5 أيام، وتقضي زيارة المتابعة على الحوريات حديثة الفقس.' },
        { q: 'هل العلاج آمن للأطفال والحيوانات الأليفة؟', a: 'نستخدم منتجات منخفضة السمية، ونقدّم تعليمات واضحة لموعد العودة.' },
      ],
    },
  },
  {
    slug: 'bed-bug-treatment',
    en: {
      name: 'Bed Bug Treatment',
      chip: 'Bed bugs',
      short: 'Two-visit treatment for mattresses, bed frames, sofas and carpets with a written warranty.',
      title: 'Bed Bug Treatment in Dubai | Warranty Included',
      description: 'Get rid of bed bugs for good. Two-visit treatment with warranty for apartments and villas across Dubai. Call or WhatsApp for a same-day visit.',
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
      title: 'علاج بق الفراش في دبي | مع ضمان',
      description: 'تخلّص من بق الفراش نهائياً. علاج على زيارتين مع ضمان للشقق والفلل في جميع أنحاء دبي. اتصل أو راسلنا على واتساب لزيارة في نفس اليوم.',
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
    en: {
      name: 'Termite Control',
      chip: 'Termites',
      short: 'Pre- and post-construction termite treatment and baiting systems for villas and buildings.',
      title: 'Termite Control in Dubai | Villas & Buildings',
      description: 'Protect your villa from termite damage. Inspection, soil treatment and baiting systems across Dubai, backed by a long-term warranty.',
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
      title: 'مكافحة النمل الأبيض في دبي | فلل ومبانٍ',
      description: 'احمِ فيلتك من أضرار النمل الأبيض. فحص ومعالجة التربة وأنظمة الطُعوم في جميع أنحاء دبي، مع ضمان طويل الأمد.',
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
    en: {
      name: 'Rodent Control',
      chip: 'Rats & mice',
      short: 'Rat and mouse removal with proofing of entry points and tamper-proof bait stations.',
      title: 'Rat & Mouse Control in Dubai | Fast Removal',
      description: 'Safe, effective rodent control for homes, restaurants and warehouses in Dubai. Entry-point proofing and monitoring included.',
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
      title: 'مكافحة الفئران والجرذان في دبي | إزالة سريعة',
      description: 'مكافحة آمنة وفعّالة للقوارض في المنازل والمطاعم والمستودعات في دبي، تشمل سد نقاط الدخول والمراقبة.',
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
    en: {
      name: 'Mosquito & Fly Control',
      chip: 'Mosquitoes',
      short: 'Garden fogging, larviciding and breeding-site treatment for villas and outdoor areas.',
      title: 'Mosquito Control in Dubai | Villa Gardens & Pools',
      description: 'Enjoy your garden again. Mosquito fogging and larvicide treatment for villas, compounds and outdoor areas across Dubai.',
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
      title: 'مكافحة البعوض في دبي | حدائق الفلل والمسابح',
      description: 'استمتع بحديقتك من جديد. تبخير ومعالجة يرقات البعوض للفلل والمجمعات السكنية والمساحات الخارجية في جميع أنحاء دبي.',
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
    en: {
      name: 'Disinfection & Sanitisation',
      chip: 'Disinfection',
      short: 'Approved disinfection for homes, offices and move-in / move-out cleaning.',
      title: 'Disinfection Services in Dubai | Homes & Offices',
      description: 'Professional disinfection and sanitisation for apartments, villas and offices in Dubai. Ideal before move-in. Same-day slots available.',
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
      title: 'خدمات التعقيم في دبي | منازل ومكاتب',
      description: 'تعقيم وتطهير احترافي للشقق والفلل والمكاتب في دبي، مثالي قبل الانتقال. مواعيد متاحة في نفس اليوم.',
      signs: ['الانتقال إلى عقار جديد', 'بعد إصابة أحد أفراد المنزل بمرض', 'المكاتب والعيادات كثيرة الزوار', 'الالتزام الدوري بمعايير النظافة'],
      process: ['تقييم الموقع', 'تعقيم الأسطح والهواء', 'معالجة الأماكن كثيرة اللمس', 'شهادة عند الطلب'],
      faqs: [
        { q: 'هل تقدمون شهادة تعقيم؟', a: 'نعم، تتوفر شهادة تعقيم عند الطلب للمكاتب والمنشآت التجارية.' },
        { q: 'كم يستغرق التعقيم؟', a: 'تستغرق الشقة العادية من ساعة إلى ساعتين، ويمكن العودة عادةً خلال ساعة.' },
      ],
    },
  },
  {
    slug: 'ant-control',
    en: {
      name: 'Ant Control',
      chip: 'Ants',
      short: 'Colony-targeted baiting that wipes out ghost, pharaoh and carpenter ants at the source.',
      title: 'Ant Control in Dubai | Same-Day Service',
      description: 'Get rid of ants in your kitchen, bathroom or garden. Colony baiting for apartments and villas across Dubai, with warranty. Call or WhatsApp.',
      signs: ['Trails of tiny ants along counters and skirting', 'Ants in sugar, pet food or the bin', 'Small piles of soil or sand near cracks', 'Winged ants indoors in warm months'],
      process: ['Trace trails back to nests and entry points', 'Slow-acting bait the workers carry to the colony', 'Barrier treatment at doors, pipes and cracks', 'Follow-up check after 2 weeks'],
      faqs: [
        { q: 'Why not just spray the ants I can see?', a: 'Spraying kills the workers but can split the colony into new nests. Baiting lets the ants carry the treatment back and wipe out the queen.' },
        { q: 'How long does it take?', a: 'Activity usually drops within a few days, and most colonies are gone within 1–2 weeks.' },
        { q: 'Is it safe in the kitchen?', a: 'Yes. Baits go into cracks and closed stations, out of reach of kids and pets.' },
      ],
    },
    ar: {
      name: 'مكافحة النمل',
      chip: 'نمل',
      short: 'طُعوم تستهدف المستعمرة وتقضي على النمل الشبح والفرعوني والنجار من المصدر.',
      title: 'مكافحة النمل في دبي | خدمة في نفس اليوم',
      description: 'تخلّص من النمل في المطبخ أو الحمام أو الحديقة. طُعوم للمستعمرات في الشقق والفلل في جميع أنحاء دبي، مع ضمان. اتصل أو راسلنا على واتساب.',
      signs: ['خطوط من النمل الصغير على الأسطح والحواف', 'نمل في السكر أو طعام الحيوانات أو سلة المهملات', 'أكوام صغيرة من التراب أو الرمل قرب الشقوق', 'نمل مجنّح داخل المنزل في الأشهر الحارة'],
      process: ['تتبّع خطوط النمل حتى الأعشاش ونقاط الدخول', 'طُعم بطيء المفعول ينقله النمل إلى المستعمرة', 'معالجة حاجزة عند الأبواب والأنابيب والشقوق', 'فحص متابعة بعد أسبوعين'],
      faqs: [
        { q: 'لماذا لا نرش النمل الظاهر فقط؟', a: 'الرش يقتل النمل العامل لكنه قد يقسم المستعمرة إلى أعشاش جديدة. أما الطُعم فينقله النمل إلى المستعمرة ويقضي على الملكة.' },
        { q: 'كم يستغرق العلاج؟', a: 'ينخفض النشاط عادةً خلال أيام قليلة، وتختفي معظم المستعمرات خلال أسبوع إلى أسبوعين.' },
        { q: 'هل العلاج آمن في المطبخ؟', a: 'نعم. توضع الطُعوم في الشقوق ومحطات مغلقة بعيداً عن متناول الأطفال والحيوانات الأليفة.' },
      ],
    },
  },
  {
    slug: 'lizard-control',
    en: {
      name: 'Lizard Control',
      chip: 'Lizards',
      short: 'Humane gecko and lizard control: we remove the insects they feed on and seal their way in.',
      title: 'Lizard Control in Dubai | Geckos & House Lizards',
      description: 'Geckos on your walls? Lizard control for apartments and villas across Dubai: insect treatment, entry-point sealing and repellent. Call or WhatsApp.',
      signs: ['Geckos on walls and ceilings at night', 'Small droppings with a white tip', 'Lizards near lights, AC units and windows', 'Lots of insects around outdoor lights'],
      process: ['Inspection of entry points, gaps and lighting', 'Treatment of the insects lizards feed on', 'Sealing gaps around doors, windows and pipes', 'Repellent in hiding spots and advice to keep them out'],
      faqs: [
        { q: 'Are house geckos dangerous?', a: "No, but their droppings are unhygienic and most people don't want them indoors." },
        { q: 'Do you kill the lizards?', a: 'We focus on removing their food and blocking entry, so lizards leave and stay out.' },
        { q: 'Will they come back?', a: 'Much less likely once insects are controlled and gaps are sealed. Your warranty covers a re-visit.' },
      ],
    },
    ar: {
      name: 'مكافحة السحالي',
      chip: 'سحالي',
      short: 'مكافحة إنسانية للأبراص والسحالي: نزيل الحشرات التي تتغذى عليها ونسد طرق دخولها.',
      title: 'مكافحة السحالي في دبي | الأبراص والسحالي المنزلية',
      description: 'أبراص على جدرانك؟ مكافحة السحالي للشقق والفلل في جميع أنحاء دبي: علاج الحشرات وسد نقاط الدخول ومواد طاردة. اتصل أو راسلنا على واتساب.',
      signs: ['أبراص على الجدران والأسقف ليلاً', 'فضلات صغيرة ذات طرف أبيض', 'سحالي قرب الأضواء ووحدات التكييف والنوافذ', 'كثرة الحشرات حول الأضواء الخارجية'],
      process: ['فحص نقاط الدخول والفتحات والإضاءة', 'علاج الحشرات التي تتغذى عليها السحالي', 'سد الفتحات حول الأبواب والنوافذ والأنابيب', 'مواد طاردة في أماكن الاختباء ونصائح لإبعادها'],
      faqs: [
        { q: 'هل الأبراص المنزلية خطيرة؟', a: 'لا، لكن فضلاتها غير صحية ولا يرغب معظم الناس بوجودها داخل المنزل.' },
        { q: 'هل تقتلون السحالي؟', a: 'نركّز على إزالة غذائها ومنع دخولها، فتغادر السحالي ولا تعود.' },
        { q: 'هل ستعود مرة أخرى؟', a: 'يقل ذلك كثيراً بعد مكافحة الحشرات وسد الفتحات، والضمان يشمل زيارة إضافية.' },
      ],
    },
  },
  {
    slug: 'snake-scorpion-control',
    en: {
      name: 'Snake & Scorpion Control',
      chip: 'Snakes & scorpions',
      short: 'Safe removal and prevention for villas near desert and garden areas.',
      title: 'Snake & Scorpion Control in Dubai | Villas & Gardens',
      description: 'Snake and scorpion control for villas and compounds in Dubai. Inspection, safe removal, perimeter treatment and prevention advice. Call or WhatsApp now.',
      signs: ['Scorpions in shoes, garages or under stones', 'Shed snake skin in the garden', 'Holes and burrows near walls and plants', 'Villa backing onto open desert or construction'],
      process: ['Inspection of garden, walls, drains and storage', 'Safe removal by trained technicians', 'Perimeter treatment against scorpions and their prey', 'Sealing gaps and advice to keep the garden clear'],
      faqs: [
        { q: 'I found a snake at home. What do I do?', a: "Keep kids and pets away, don't try to catch it, and call or WhatsApp us straight away." },
        { q: 'Can you stop scorpions coming back?', a: 'Perimeter treatment, sealing gaps and clearing debris greatly reduce scorpions. We advise on what to change in the garden.' },
        { q: 'Is the treatment safe for my garden?', a: 'Yes. We use targeted products around the perimeter and hiding spots, not blanket spraying.' },
      ],
    },
    ar: {
      name: 'مكافحة الثعابين والعقارب',
      chip: 'ثعابين وعقارب',
      short: 'إزالة آمنة ووقاية للفلل القريبة من الصحراء والحدائق.',
      title: 'مكافحة الثعابين والعقارب في دبي | فلل وحدائق',
      description: 'مكافحة الثعابين والعقارب للفلل والمجمعات السكنية في دبي. فحص وإزالة آمنة ومعالجة محيطية ونصائح وقائية. اتصل أو راسلنا على واتساب الآن.',
      signs: ['عقارب في الأحذية أو المرآب أو تحت الحجارة', 'جلد ثعبان منسلخ في الحديقة', 'ثقوب وجحور قرب الجدران والنباتات', 'فيلا مطلة على صحراء مفتوحة أو موقع بناء'],
      process: ['فحص الحديقة والجدران والمصارف والمخازن', 'إزالة آمنة على يد فنيين مدرّبين', 'معالجة محيطية ضد العقارب وفرائسها', 'سد الفتحات ونصائح للحفاظ على نظافة الحديقة'],
      faqs: [
        { q: 'وجدت ثعباناً في المنزل، ماذا أفعل؟', a: 'أبعد الأطفال والحيوانات الأليفة، ولا تحاول الإمساك به، واتصل بنا أو راسلنا على واتساب فوراً.' },
        { q: 'هل يمكن منع عودة العقارب؟', a: 'المعالجة المحيطية وسد الفتحات وإزالة المخلفات تقلل العقارب كثيراً، وننصحك بما يجب تغييره في الحديقة.' },
        { q: 'هل العلاج آمن لحديقتي؟', a: 'نعم. نستخدم منتجات موجّهة حول المحيط وأماكن الاختباء، وليس رشاً شاملاً.' },
      ],
    },
  },
  {
    slug: 'bird-control',
    en: {
      name: 'Bird Control',
      chip: 'Pigeons & birds',
      short: 'Pigeon netting, spikes and cleaning for balconies, rooftops and AC units.',
      title: 'Pigeon & Bird Control in Dubai | Balcony Netting',
      description: 'Stop pigeons nesting on your balcony or AC units. Bird netting, spikes and droppings cleaning for apartments, villas and buildings across Dubai.',
      signs: ['Pigeons nesting on balconies or behind AC units', 'Droppings on windows, railings and cars', 'Noise and feathers early in the morning', 'Gutters or drains blocked by nests'],
      process: ['Survey of balconies, ledges and rooftop', 'Nest and droppings removal with disinfection', 'Netting, spikes or wire fitted to the area', 'Check-up visit to make sure birds stay out'],
      faqs: [
        { q: 'Does netting harm the birds?', a: "No. Netting and spikes only stop birds landing and nesting. It's a humane way to keep them off." },
        { q: 'Will netting spoil my balcony view?', a: "We use fine, UV-stable netting that's hard to see from inside." },
        { q: 'Do you clean the droppings?', a: 'Yes. We remove nests and droppings and disinfect the area before fitting.' },
      ],
    },
    ar: {
      name: 'مكافحة الطيور',
      chip: 'حمام وطيور',
      short: 'شبك وأشواك للحمام وتنظيف الشرفات والأسطح ووحدات التكييف.',
      title: 'مكافحة الحمام والطيور في دبي | شبك للشرفات',
      description: 'امنع الحمام من التعشيش على شرفتك أو وحدات التكييف. شبك وأشواك للطيور وتنظيف الفضلات للشقق والفلل والمباني في جميع أنحاء دبي.',
      signs: ['حمام يعشش في الشرفات أو خلف وحدات التكييف', 'فضلات على النوافذ والدرابزين والسيارات', 'ضوضاء وريش في الصباح الباكر', 'انسداد المزاريب أو المصارف بسبب الأعشاش'],
      process: ['معاينة الشرفات والحواف والسطح', 'إزالة الأعشاش والفضلات مع التعقيم', 'تركيب شبك أو أشواك أو أسلاك في المكان', 'زيارة متابعة للتأكد من ابتعاد الطيور'],
      faqs: [
        { q: 'هل يؤذي الشبك الطيور؟', a: 'لا. الشبك والأشواك تمنع الطيور من الهبوط والتعشيش فقط، وهي طريقة إنسانية لإبعادها.' },
        { q: 'هل سيحجب الشبك إطلالة الشرفة؟', a: 'نستخدم شبكاً رفيعاً مقاوماً للأشعة فوق البنفسجية يصعب رؤيته من الداخل.' },
        { q: 'هل تنظفون الفضلات؟', a: 'نعم. نزيل الأعشاش والفضلات ونعقّم المكان قبل التركيب.' },
      ],
    },
  },
];

const areas = [
  { value: 'Dubai Marina', ar: 'دبي مارينا' },
  { value: 'JVC', ar: 'قرية جميرا الدائرية' },
  { value: 'Al Barsha', ar: 'البرشاء' },
  { value: 'Business Bay', ar: 'الخليج التجاري' },
  { value: 'Downtown Dubai', ar: 'وسط مدينة دبي' },
  { value: 'Jumeirah', ar: 'جميرا' },
  { value: 'Deira', ar: 'ديرة' },
  { value: 'Bur Dubai', ar: 'بر دبي' },
  { value: 'Al Qusais', ar: 'القصيص' },
  { value: 'Mirdif', ar: 'مردف' },
  { value: 'International City', ar: 'المدينة العالمية' },
  { value: 'Arabian Ranches', ar: 'المرابع العربية' },
];

const propertyTypes = [
  { value: 'Apartment', ar: 'شقة' },
  { value: 'Villa', ar: 'فيلا' },
  { value: 'Office', ar: 'مكتب' },
  { value: 'Restaurant / Kitchen', ar: 'مطعم / مطبخ' },
  { value: 'Warehouse', ar: 'مستودع' },
  { value: 'Other', ar: 'أخرى' },
];

const homeFaqs = {
  en: [
    { q: 'Do you offer same-day service?', a: 'Yes, in most areas of Dubai if you book before 2pm.' },
    { q: 'Is there a warranty?', a: 'Every treatment includes a service warranty. If pests return within the warranty period, we re-treat free of charge.' },
    { q: 'How do I pay?', a: 'Card, bank transfer or cash after the service.' },
  ],
  ar: [
    { q: 'هل تقدمون الخدمة في نفس اليوم؟', a: 'نعم، في معظم مناطق دبي عند الحجز قبل الساعة 2 ظهراً.' },
    { q: 'هل يوجد ضمان؟', a: 'كل علاج يشمل ضمان خدمة. إذا عادت الحشرات خلال فترة الضمان، نعيد العلاج مجاناً.' },
    { q: 'كيف أدفع؟', a: 'بالبطاقة أو التحويل البنكي أو نقداً بعد الخدمة.' },
  ],
};

const build = (lang: 'en' | 'ar') => ({
  services: services.map((s): Service => ({ slug: s.slug, ...s[lang] })),
  areas: areas.map((a) => ({ value: a.value, label: lang === 'ar' ? a.ar : a.value })),
  propertyTypes: propertyTypes.map((p) => ({ value: p.value, label: lang === 'ar' ? p.ar : p.value })),
  homeFaqs: homeFaqs[lang],
  sectors: sectors.map((x): Sector => ({ slug: x.slug, services: x.services, ...x[lang] })),
});

export const content = { en: build('en'), ar: build('ar') };
export const serviceSlugs = services.map((s) => s.slug);
export const areaNamesEn = areas.map((a) => a.value);

export const sectorSlugs = sectors.map((x) => x.slug);
