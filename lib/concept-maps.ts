import type { SubjectId } from '@/lib/exam-types'

export type MapGroup = { title: string; points: string[] }
export type MapBranch = { title: string; groups: MapGroup[]; questionIds: string[] }
export type ConceptMap = { root: string; branches: MapBranch[] }

const g = (title: string, ...points: string[]): MapGroup => ({ title, points })

export const CONCEPT_MAPS: Record<SubjectId, ConceptMap> = {
  earth: {
    root: 'علم الأرض',
    branches: [
      {
        title: 'الكون والنجوم',
        questionIds: ['es-mcq-1', 'es-mcq-5', 'es-mcq-7', 'es-mcq-19', 'es-mcq-29', 'es-term-3', 'es-term-6', 'es-term-7', 'es-term-21', 'es-tf-11', 'es-tf-15', 'es-tf-17'],
        groups: [
          g('الكون', 'علم الكون: دراسة نشأة الكون وتطوره', 'عمر الكون: الزمن منذ الانفجار العظيم (نحو 13.7 مليار سنة)'),
          g('المجرات', 'مجموعات هائلة من النجوم والغاز والغبار تربطها الجاذبية', 'النجوم الصغيرة في العمر تقع في الذراع'),
          g('النجم', 'كرة ضخمة مضيئة من الغاز، أغلبها هيدروجين وهيليوم', 'الأسخن: النجوم الزرقاء'),
          g('الثقب الأسود', 'كثافة هائلة وجاذبية قوية جدًا', 'لا تهرب منه المادة ولا الإشعاع'),
        ],
      },
      {
        title: 'الفضاء والمدارات',
        questionIds: ['es-mcq-8', 'es-mcq-20', 'es-mcq-22', 'es-mcq-30', 'es-term-8', 'es-term-9', 'es-term-22', 'es-tf-18'],
        groups: [
          g('المدار', 'مسار منحنٍ لجسم حول آخر بتأثير الجاذبية', 'محطة الفضاء الدولية: المدار المنخفض'),
          g('كبلر 2', 'سرعة الكوكب تتناسب عكسيًا مع بُعده عن الشمس', 'أقرب للشمس = أسرع'),
          g('المركبات الفضائية', 'أنظمة مصممة للعمل في الفضاء، تختلف باختلاف مهامها'),
          g('مهمة سعودية صينية', 'مدينة الملك عبد العزيز للعلوم والتقنية مع الصين: تشانج ليونار'),
        ],
      },
      {
        title: 'المعادن',
        questionIds: ['es-mcq-3', 'es-mcq-10', 'es-mcq-13', 'es-mcq-16', 'es-mcq-23', 'es-term-5', 'es-term-10', 'es-term-11', 'es-term-12', 'es-term-15', 'es-term-18', 'es-tf-4', 'es-tf-6', 'es-tf-7', 'es-tf-13'],
        groups: [
          g('المعدن', 'مادة طبيعية صلبة غير عضوية', 'لها مكونات كيميائية معينة وبناء بلوري محدد'),
          g('البلورة', 'جسم صلب تترتب ذراته بنمط متكرر منتظم', 'غير مكتملة الأوجه أكثر شيوعًا من المكتملة'),
          g('خصائص المعدن', 'القساوة: قابلية المعدن للخدش', 'البريق: كيف يعكس الضوء', 'المخدش: لون المسحوق، أفيد للمعادن الفلزية'),
          g('أمثلة', 'الألماس: أقسى المعادن', 'الجرافيت: أقلام الرصاص والتشحيم', 'الأحجار الكريمة: ثمينة ونادرة وجميلة وقاسية'),
          g('القشرة الأرضية', 'الأول وفرة: الأكسجين', 'الثاني: السيليكون'),
        ],
      },
      {
        title: 'الصخور',
        questionIds: ['es-mcq-6', 'es-mcq-15', 'es-mcq-18', 'es-mcq-24', 'es-mcq-28', 'es-term-1', 'es-term-17', 'es-term-20', 'es-tf-2', 'es-tf-8', 'es-tf-9', 'es-tf-10', 'es-tf-16'],
        groups: [
          g('الصهارة', 'تتأثر بالحرارة والضغط والمياه، ولا يؤثر فيها الزمن', 'الأكثر سيليكا: الريوليتية', 'إذا تدفقت على السطح: لابة'),
          g('النارية', 'الجوفية: تتبلور داخل الأرض', 'السطحية: تتبلور على السطح', 'بعضها مواد بناء لمتانتها وجمالها'),
          g('الرسوبية', 'البريشيا: فتاتية خشنة بقطع مدببة', 'الطين: حبيبات صغيرة ناعمة جدًا', 'الحجر الجيري: يكثر في البحار الضحلة والشعاب المرجانية'),
          g('المسامية', 'النسبة المئوية للفراغات بين حبيبات الصخر'),
          g('تجوية أم تعرية؟', 'التجوية: تفتيت الصخر في مكانه', 'التعرية: إزالة الرسوبيات ونقلها'),
        ],
      },
      {
        title: 'الصفائح الأرضية',
        questionIds: ['es-mcq-4', 'es-mcq-9', 'es-mcq-17', 'es-mcq-25', 'es-mcq-27', 'es-term-4', 'es-term-19', 'es-tf-14', 'es-tf-19'],
        groups: [
          g('الحدود المتباعدة', 'الصفائح تبتعد بعضها عن بعض', 'توسع قاع المحيط: إنتاج قاع محيط جديد باستمرار'),
          g('الطرح', 'غطس الصفائح في الستار'),
          g('حزام النار', 'يحيط بالمحيط الهادي'),
          g('جهاز قياس المغناطيسية', 'يكشف التغيرات الطفيفة في المجالات المغناطيسية لدراسة قاع المحيط'),
        ],
      },
      {
        title: 'الزلازل',
        questionIds: ['es-mcq-2', 'es-mcq-11', 'es-mcq-12', 'es-mcq-21', 'es-term-13', 'es-term-14', 'es-tf-1', 'es-tf-5', 'es-tf-12', 'es-list-1'],
        groups: [
          g('أنواع الموجات', 'الأولية: أول ما يصل', 'الثانوية: تصل بعدها', 'السطحية: الأكثر دمارًا'),
          g('القياس', 'مقياس ريختر: عددي يقيس طاقة أكبر الأمواج الزلزالية', 'الفرق الزمني بين الأولية والثانوية يحدد بُعد المركز السطحي'),
          g('الفجوات الزلزالية', 'أجزاء من صدع نشط لم تتعرض لزلازل كبيرة منذ زمن طويل'),
          g('المخاطر', 'تسونامي من أخطر مخاطر الزلازل'),
        ],
      },
      {
        title: 'البراكين',
        questionIds: ['es-mcq-14', 'es-mcq-26', 'es-term-2', 'es-term-16', 'es-tf-3', 'es-list-2'],
        groups: [
          g('الدرعية', 'قليلة الانحدار وتمتد مسافات طويلة'),
          g('المركبة', 'أكبر خطر على الإنسان والبيئة'),
          g('المخروطية', 'النوع الثالث من أنواع البراكين'),
          g('أجزاء وظواهر', 'الفوهة: تجويف عند القمة حول العنق المركزي', 'الشقوق: كسور طويلة في القشرة'),
        ],
      },
    ],
  },
  english: {
    root: 'الإنجليزي',
    branches: [
      {
        title: 'قطعة الملك فيصل',
        questionIds: ['kf-1', 'kf-2', 'kf-3', 'kf-4', 'kf-t1', 'kf-t2', 'kf-r1', 'kf-r2'],
        groups: [
          g('التواريخ', '1905: born in Riyadh — وُلد', '1919: Paris Peace Conference, visited the UK', '1925: viceroy of the Hejaz and Foreign Minister', '1930s: trips abroad (Palestine)', '1945: United Nations', '1962: Prime Minister — 1964: King', '1975: died at 70'),
          g('اشتهر بـ', 'piety — التقوى', 'intellectual powers — القدرات الفكرية', 'quick mind — سرعة البديهة'),
          g('الضمائر', 'he = King Faisal', 'its = the Kingdom'),
        ],
      },
      {
        title: 'قطعة UBER',
        questionIds: ['ub-1', 'ub-2', 'ub-3', 'ub-4', 'ub-t1', 'ub-t2', 'ub-r1', 'ub-r2'],
        groups: [
          g('الفكرة', 'modern transport system — نظام مواصلات حديث', 'aims at: a car on demand to go anywhere', 'depends on the internet'),
          g('المزايا', 'GPS maps تساعد السائق', 'pay with cash or card', 'many cars to choose', 'تعرف مدة الرحلة وتكلفتها'),
          g('الضمائر', 'It = UBER', 'he = the driver'),
        ],
      },
      {
        title: 'قطعة دور المعلّم',
        questionIds: ['te-1', 'te-2', 'te-3', 'te-4', 'te-t1', 'te-t2', 'te-r1', 'te-r2'],
        groups: [
          g('داخل المدرسة', 'teaches and guides — يعلّم ويرشد', 'provides materials', 'trains them to think for themselves'),
          g('خارج المدرسة', 'sets examples and gives advice', 'solves their problems, like a father', 'في الصيف يشاركهم الأنشطة'),
          g('الضمائر', 'He = the teacher', 'them = students'),
        ],
      },
      {
        title: 'القواعد',
        questionIds: ['g-1', 'g-2', 'g-3', 'g-4', 'g-5', 'g-6', 'g-7', 'g-8', 'g-9', 'g-10', 'g-11', 'g-12', 'cw-1', 'cw-2', 'cw-3', 'cw-4', 'cw-5', 'cw-6', 'cw-7', 'cw-8'],
        groups: [
          g('another', 'another + مفرد: another one'),
          g('used to', 'used to / didn’t use to + المصدر: used to live'),
          g('المستقبل التام المستمر', 'will have been + V-ing: will have been studying'),
          g('الربط', 'both … and: كلاهما (فعل جمع)', 'not only … but also', 'either … or', 'neither … nor'),
          g('because of', 'because of + اسم: because of the rain', 'because + جملة'),
          g('المبني للمجهول', 'be + التصريف الثالث: should be avoided, to be respected'),
          g('المقارنة', 'small → smaller than', 'big → bigger than'),
          g('was / were', 'you → were', 'he / she / it → was'),
          g('for / since', 'for + مدة: for a month', 'since + نقطة بداية: since 5 o’clock'),
          g('does', 'he / she / it → does'),
        ],
      },
      {
        title: 'المفردات',
        questionIds: ['kf-a1', 'kf-a2', 'ub-a1', 'ub-a2', 'te-a1', 'te-a2', 'm-predators', 'm-rank', 'm-swallow', 'm-witness', 'm-fearsome', 'm-intended', 'm-doze', 'm-ditch', 'wb-1', 'wb-2', 'wb-3', 'wb-4', 'wb-5', 'wb-6'],
        groups: [
          g('المضادات', 'beginning ≠ end', 'slow ≠ quick', 'old ≠ modern', 'short ≠ long', 'bad ≠ good', 'unhealthy ≠ healthy'),
          g('التوصيل (أ)', 'predators: animals that live by hunting others', 'rank: position in an ordered group', 'hard to swallow: not easy to believe', 'witness: observe an incident'),
          g('التوصيل (ب)', 'fearsome: causing great fear', 'intended: meant or planned', 'doze off: fall asleep', 'ditch: leave, get rid of'),
          g('بنك الكلمات', 'repetitive: متكرر', 'reputation: سمعة', 'delusion: وهم', 'lucrative: مربح', 'logo: شعار', 'founder: مؤسس', 'conspiracy: مؤامرة'),
        ],
      },
    ],
  },
}
