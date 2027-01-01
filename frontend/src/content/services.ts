export type FaqItem = { question: string; answer: string };

export type ServicePage = {
  slug: string;
  seo: { title: string; description: string; keyword: string };
  h1: string;
  subtitle: string;
  intro: string[];
  howWeHelp: string[];
  faqs: FaqItem[];
  ctaLabel: string;
  ctaHref: string;
  relatedLinks: { label: string; href: string }[];
};

export const servicePages: Record<string, ServicePage> = {
  "career-counselling-vadodara": {
    slug: "/career-counselling-vadodara",
    seo: {
      title: "Career Counselling in Vadodara | KAREER Studio",
      description:
        "Explore your academic and career potential with KAREER Studio’s personalised career counselling, psychometric assessments and education planning in Vadodara.",
      keyword: "career counselling in Vadodara",
    },
    h1: "Personalised Career Counselling in Vadodara",
    subtitle: "Choose your future with understanding, not guesswork.",
    intro: [
      "Not sure which stream, degree or career to pursue? KAREER Studio helps school students and families make informed academic decisions through structured psychometric assessment, career exploration and one-to-one education planning. We consider strengths, interests, learning patterns, aspirations and academic progress together.",
    ],
    howWeHelp: [
      "Understand academic potential, career interests and abilities.",
      "Explore suitable careers, subjects, streams and qualifications.",
      "Create a personalised five-year education roadmap and student portfolio.",
      "Review progress periodically and adjust the plan as the student develops.",
    ],
    faqs: [
      {
        question: "When should I seek career counselling?",
        answer:
          "Before major subject, stream or degree decisions. Starting early gives students more time to explore and prepare.",
      },
      {
        question: "Will an aptitude test tell me exactly which career to choose?",
        answer:
          "No. Assessment findings support exploration; a counsellor also considers aspirations, academic performance and circumstances.",
      },
    ],
    ctaLabel: "Book a Free Career Planning Consultation",
    ctaHref: "/contact?service=career-planning",
    relatedLinks: [
      { label: "Stream Selection Test", href: "/stream-selection-test" },
      { label: "Adversity Quotient Test", href: "/adversity-quotient-test" },
      {
        label: "Career-Focused Study Abroad",
        href: "/study-abroad-consultants-vadodara",
      },
    ],
  },
  "study-abroad-consultants-vadodara": {
    slug: "/study-abroad-consultants-vadodara",
    seo: {
      title: "Study Abroad Consultants in Vadodara | KAREER Studio",
      description:
        "Plan international education around your career goals with independent study abroad guidance in Vadodara. Explore programmes, universities and scholarships.",
      keyword: "study abroad consultants in Vadodara",
    },
    h1: "Career-Focused Study Abroad Consultants in Vadodara",
    subtitle: "Choose your career before choosing your country.",
    intro: [
      "Studying abroad is a major academic and financial decision. KAREER Studio helps Indian students compare international education opportunities across destinations such as the USA, UK, Germany and Netherlands, based on career goals, academic potential and financial readiness. We represent students to universities, not universities to students.",
    ],
    howWeHelp: [
      "Identify a career-aligned qualification and suitable destinations.",
      "Build your academic profile and develop a reasoned university shortlist.",
      "Plan applications, admission requirements, scholarships and funding.",
      "Receive visa and pre-departure guidance as part of the education journey.",
    ],
    faqs: [
      {
        question: "When should I begin preparing for Fall 2027 admissions?",
        answer:
          "Start as early as possible. Requirements and deadlines vary by country, course and university; we can review your timeline and the options still available.",
      },
      {
        question: "Can you help with study abroad after Class 12?",
        answer:
          "Yes. Our undergraduate planning begins with career and qualification choices, then considers suitable institutions and application preparation.",
      },
    ],
    ctaLabel: "Book a Free Study Abroad Consultation",
    ctaHref: "/contact?service=study-abroad",
    relatedLinks: [
      {
        label: "Study Abroad Readiness Test",
        href: "/study-abroad-readiness-test",
      },
      {
        label: "Education & Career Planning",
        href: "/career-counselling-vadodara",
      },
      {
        label: "Ivy League Admissions",
        href: "/ivy-league-admission-consulting",
      },
    ],
  },
  "ivy-league-admission-consulting": {
    slug: "/ivy-league-admission-consulting",
    seo: {
      title: "Ivy League Admissions Consulting in India | KAREER Studio",
      description:
        "Prepare for Ivy League and highly selective university applications through profile building, academic planning, essay guidance and admissions consulting.",
      keyword: "Ivy League admission consultants India",
    },
    h1: "Ivy League Admissions Consulting for Indian Students",
    subtitle: "Build a genuine profile, not just an application.",
    intro: [
      "Ambitious students benefit from thoughtful planning well before university applications. KAREER Studio’s Ivy League admission coaching helps students identify strengths, develop meaningful academic and extracurricular pursuits, and prepare a coherent undergraduate application to highly selective institutions.",
    ],
    howWeHelp: [
      "Evaluate university admission readiness and profile strengths.",
      "Plan sustained academic and extracurricular development.",
      "Receive guidance on relevant test preparation, essays and applications.",
      "Prepare for admission interviews and review progress along the way.",
    ],
    faqs: [
      {
        question: "When should Ivy League profile building begin?",
        answer:
          "Class 9 is a useful starting point for early exploration, but the right starting point depends on the student’s circumstances and goals.",
      },
      {
        question: "Does admission coaching guarantee admission?",
        answer:
          "No. Highly selective universities make independent decisions. Coaching supports preparation and authentic applications, not a guaranteed outcome.",
      },
    ],
    ctaLabel: "Book a Free Admissions Planning Consultation",
    ctaHref: "/contact?service=ivy-league",
    relatedLinks: [
      {
        label: "Education & Career Planning",
        href: "/career-counselling-vadodara",
      },
      {
        label: "Career-Focused Study Abroad",
        href: "/study-abroad-consultants-vadodara",
      },
    ],
  },
  "stream-selection-test": {
    slug: "/stream-selection-test",
    seo: {
      title: "Stream Selection Test After 10th | KAREER Studio",
      description:
        "Confused about Science, Commerce or Arts? Explore aptitude, interests and subject fit with KAREER Studio’s stream selection assessment and guidance.",
      keyword: "stream selection test after 10th",
    },
    h1: "Stream Selection Test After Class 10",
    subtitle: "Your marks matter. So do your abilities and interests.",
    intro: [
      "Choosing Science, Commerce or Arts is not simply a question of marks or peer preferences. The Stream Selection Test helps students and parents explore aptitude, interests and strengths in the context of possible subjects, streams and future career pathways.",
    ],
    howWeHelp: [
      "Explore how different academic streams fit your interests and strengths.",
      "Understand the relationship between subject choices and future career pathways.",
      "Identify questions to discuss with parents and a career counsellor.",
      "Make a considered stream choice with reference to academic performance and aspirations.",
    ],
    faqs: [
      {
        question: "Can I take a stream selection assessment before Class 10?",
        answer:
          "Students can start exploring options before the final stream decision. Contact us to discuss age and assessment suitability.",
      },
      {
        question: "Will the test decide my stream for me?",
        answer:
          "No. The assessment informs the decision; academic requirements, preferences and counselling are also important.",
      },
    ],
    ctaLabel: "Enquire About the Stream Selection Test",
    ctaHref: "/contact?service=stream-selection-test",
    relatedLinks: [
      {
        label: "Education & Career Planning",
        href: "/career-counselling-vadodara",
      },
      { label: "Adversity Quotient Test", href: "/adversity-quotient-test" },
    ],
  },
  "study-abroad-readiness-test": {
    slug: "/study-abroad-readiness-test",
    seo: {
      title: "Study Abroad Readiness Test | KAREER Studio",
      description:
        "Understand your preparation for international education with KAREER Studio’s Study Abroad Readiness Test and a readiness-focused planning conversation.",
      keyword: "study abroad readiness test",
    },
    h1: "Study Abroad Readiness Test for Indian Students",
    subtitle: "Before you pack your bags, understand how prepared you are.",
    intro: [
      "International education involves academic expectations, practical independence and adapting to unfamiliar environments. Our Study Abroad Readiness Test helps students and families reflect on preparation and identify areas that may benefit from further planning before departure or applications.",
    ],
    howWeHelp: [
      "Reflect on academic preparation and independent learning.",
      "Explore practical readiness, adaptability and independent decision-making.",
      "Identify topics for discussion around finances, support and preparation.",
      "Use the findings as a starting point for a realistic readiness plan.",
    ],
    faqs: [
      {
        question: "Is this a university eligibility test?",
        answer:
          "No. University admission eligibility depends on the specific institution and programme. This is a preparation and planning assessment.",
      },
      {
        question: "Does readiness mean I am guaranteed to succeed abroad?",
        answer:
          "No. Readiness can change over time. Findings help identify areas to strengthen, not predict outcomes.",
      },
    ],
    ctaLabel: "Enquire About the Study Abroad Readiness Test",
    ctaHref: "/contact?service=study-abroad-readiness",
    relatedLinks: [
      {
        label: "Career-Focused Study Abroad",
        href: "/study-abroad-consultants-vadodara",
      },
      {
        label: "Education & Career Planning",
        href: "/career-counselling-vadodara",
      },
      { label: "Adversity Quotient Test", href: "/adversity-quotient-test" },
    ],
  },
  "adversity-quotient-test": {
    slug: "/adversity-quotient-test",
    seo: {
      title: "Adversity Quotient Test for Students | KAREER Studio",
      description:
        "Explore how students respond to challenges and setbacks through KAREER Studio’s Adversity Quotient assessment and student development guidance.",
      keyword: "adversity quotient test for students",
    },
    h1: "Adversity Quotient Test for Students",
    subtitle: "Success also depends on how we respond when things do not go as planned.",
    intro: [
      "Students experience academic pressure, changes and setbacks differently. Our Adversity Quotient (AQ) assessment provides a structured opportunity to explore how students approach challenges, persistence and adaptability. The aim is to support reflection and identify areas for development, not label a student.",
    ],
    howWeHelp: [
      "Explore responses to everyday challenges and setbacks.",
      "Reflect on coping tendencies, persistence and adaptability.",
      "Identify useful topics for a constructive parent-student conversation.",
      "Consider approaches to building resilience as part of education planning.",
    ],
    faqs: [
      {
        question: "What is the purpose of an adversity quotient assessment?",
        answer:
          "It is intended to support discussion about responses to adversity, resilience and potential development needs.",
      },
      {
        question: "Is the AQ test a mental health diagnosis?",
        answer:
          "No. It is a developmental assessment, not a diagnosis or substitute for care from a qualified mental health professional.",
      },
    ],
    ctaLabel: "Enquire About the Adversity Quotient Test",
    ctaHref: "/contact?service=adversity-quotient",
    relatedLinks: [
      {
        label: "Education & Career Planning",
        href: "/career-counselling-vadodara",
      },
      { label: "Stream Selection Test", href: "/stream-selection-test" },
      {
        label: "Study Abroad Readiness Test",
        href: "/study-abroad-readiness-test",
      },
    ],
  },
};

export const homeSpecialisations = [
  {
    number: "01",
    title: "Education & Career Planning Consulting",
    tagline: "Personalised career counselling for school students in Vadodara.",
    description:
      "Discover your academic potential and career potential before choosing a stream, subjects or qualifications. Our career assessment and counselling process brings together aptitude, interests, learning patterns and individual aspirations to guide informed decisions.",
    bullets: [
      "Psychometric and career aptitude assessments",
      "Stream and subject selection after Class 10",
      "Career exploration and planning after Class 12",
      "A personalised five-year education roadmap",
      "Student education portfolio development",
      "Periodic progress reviews and corrective action planning",
    ],
    href: "/career-counselling-vadodara",
    cta: "Explore Career Counselling",
  },
  {
    number: "02",
    title: "Career-Focused Study Abroad",
    tagline: "Choose a career before choosing a country.",
    description:
      "Looking for study abroad consultants in Vadodara? KAREER Studio helps Indian students plan international education around their abilities, career aspirations, academic profile and financial circumstances. Studying abroad should be a step towards a global career, not simply an immigration strategy.",
    note: "We represent students to universities, not universities to students. As an independent student representative, our focus is finding the right education opportunity for you.",
    bullets: [
      "Career-aligned programme and qualification selection",
      "Country and university evaluation, including USA, UK, Germany, Netherlands and other suitable destinations",
      "Academic profile development and university shortlisting",
      "Application and admission management",
      "Scholarship guidance and financial planning",
      "Visa and pre-departure guidance",
    ],
    href: "/study-abroad-consultants-vadodara",
    cta: "Explore Study Abroad Planning",
  },
  {
    number: "03",
    title: "Ivy League & Elite University Admissions Consulting",
    tagline: "Extraordinary aspirations need thoughtful, early preparation.",
    description:
      "Admission to highly selective universities requires more than strong marks. Students need consistent academic effort, intellectual curiosity, meaningful activities, initiative and a well-considered application strategy.",
    description2:
      "Our Ivy League admission coaching helps Indian students build a distinctive, authentic profile and prepare for undergraduate applications to Ivy League and other highly selective global universities.",
    bullets: [
      "University admission readiness assessment",
      "Long-term academic and extracurricular planning",
      "Personal profile development",
      "SAT and other relevant standardised test preparation guidance",
      "Application strategy and personal essay guidance",
      "Admission interview preparation",
    ],
    href: "/ivy-league-admission-consulting",
    cta: "Explore Ivy League Admissions",
  },
  {
    number: "04",
    title: "Assessment & Student Development Centre",
    tagline: "Understand the student before planning the future.",
    description:
      "Our Assessment Centre offers more than 10 assessment solutions, including psychometric and Brainography assessments, to explore students’ cognitive abilities, aptitude, career interests, personality, learning preferences, emotional resilience, career and employability readiness, study abroad readiness and parenting approaches.",
    description2:
      "Assessment findings are interpreted alongside academic results, aspirations, individual circumstances and professional counselling.",
    assessments: [
      {
        title: "Stream Selection Test",
        text: "Confused between Science, Commerce and Arts? Our stream selection test helps students identify suitable academic streams and subjects after Class 10 by exploring aptitude, interests and individual strengths.",
        href: "/stream-selection-test",
        cta: "Explore Stream Selection Test",
      },
      {
        title: "Study Abroad Readiness Test",
        text: "Is your child ready to study abroad? This assessment helps families review academic preparation, independence, adaptability and other practical aspects of international education readiness before taking the next step.",
        href: "/study-abroad-readiness-test",
        cta: "Explore Study Abroad Readiness Test",
      },
      {
        title: "Adversity Quotient Test",
        text: "How does a student respond to setbacks, pressure and challenges? Our Adversity Quotient (AQ) assessment explores resilience, adaptability and coping tendencies to support a constructive student development conversation. It is not a clinical diagnostic test.",
        href: "/adversity-quotient-test",
        cta: "Explore Adversity Quotient Test",
      },
    ],
    href: "/stream-selection-test",
    cta: "View Assessments",
  },
];

export const whyChoose = [
  {
    title: "Student first",
    text: "Recommendations begin with the student’s abilities, interests and aspirations.",
  },
  {
    title: "Assessment-based guidance",
    text: "We use structured assessments and counselling to inform decisions, rather than relying on marks, trends or social pressure alone.",
  },
  {
    title: "Career before qualification",
    text: "Identify career possibilities before choosing a programme or university.",
  },
  {
    title: "Global perspective",
    text: "Explore relevant education and career opportunities in India and abroad.",
  },
  {
    title: "Long-term engagement",
    text: "Education planning is a continuous process, not merely a one-time counselling session.",
  },
  {
    title: "Employability focus",
    text: "Plan beyond admission and graduation to the capabilities needed for professional life.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "When should a student start career counselling?",
    answer:
      "Ideally, begin before important subject or stream choices. Students in Classes 8–12 can use counselling to explore abilities and options, and older students can review degree and career decisions.",
  },
  {
    question: "How is KAREER Studio different from a study abroad agent?",
    answer:
      "We follow a student-first, career-focused approach. Recommendations begin with the student’s potential, career aspirations and circumstances rather than a predetermined list of universities.",
  },
  {
    question: "Can I visit KAREER Studio in Vadodara for a consultation?",
    answer:
      "Yes. Book a free initial consultation to discuss your questions and the most relevant service for your situation.",
  },
];