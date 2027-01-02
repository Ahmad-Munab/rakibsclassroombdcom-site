export interface BlogPost {
  slug: string;
  coverSlug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  ctaText: string;
  ctaHref: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "rakibs-classroom-promo-code-2027-guide",
    coverSlug: "acs-class8",
    title:
      "Rakib's Classroom Promo Code 2027 (RCSAVE) — সঠিকভাবে ডিসকাউন্ট নেওয়ার সম্পূর্ণ গাইড",
    excerpt:
      "অনেকেই মোবাইল অ্যাপে ঢুকে কোর্স কিনতে গিয়ে প্রোমো কোড ডিসকাউন্ট মিস করে ফেলেন। জানুন কীভাবে RCSAVE কোড + Ex-ACS ৳৫০০ ছাড় একসাথে পাবেন।",
    category: "Promo & Discount Guide",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-20",
    keywords: [
      "rakibs classroom promo code",
      "rakibs classroom coupon code 2027",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "১. কেন অনেক স্টুডেন্টের প্রোমো কোড কাজ করে না?",
        paragraphs: [
          "সবচেয়ে বড় ভুল হলো সরাসরি মোবাইল অ্যাপের ভেতর থেকে কোর্স কেনা। Rakib's Classroom-এর সিস্টেম অনুযায়ী অ্যাফিলিয়েট/পার্টনার লিংক শুধুমাত্র ওয়েব ব্রাউজারে (Chrome/Safari) সঠিকভাবে ট্র্যাক হয়।",
          "তাই ভর্তি হওয়ার সময় প্রথমে আমাদের ওয়েবসাইট থেকে পার্টনার লিংকে ক্লিক করে ব্রাউজারে লগইন করুন। পেমেন্ট শেষ হওয়ার পর আপনি অ্যাপে লগইন করেই সব ক্লাস করতে পারবেন।",
        ],
      },
      {
        heading: "২. RCSAVE কোড + Ex-ACS ৳৫০০ ডিসকাউন্ট কীভাবে একসাথে পাবেন?",
        paragraphs: [
          "ক্লাস ৬–১০ এবং SSC 27 মাস্টার কোর্সে আগে থেকে ACS/AFS স্টুডেন্ট হয়ে থাকলে আপনি ৳৫০০ পর্যন্ত Ex-Student ডিসকাউন্ট পাবেন। ভালো খবর হলো—এই ছাড়ের সাথে আমাদের পার্টনার কোড (RCSAVE) আলাদাভাবে যোগ হয়, একটির কারণে আরেকটি বাতিল হয় না।",
        ],
        bullets: [
          "ব্রাউজারে rakibsclassroom.com/?ref=RCSAVE লিংক ওপেন করুন",
          "লগইন করে আপনার পছন্দের কোর্স সিলেক্ট করুন",
          "চেকআউটে RCSAVE কোডটি অটোমেটিক বসে যাবে (না বসলে ম্যানুয়ালি লিখে Apply দিন)",
          "bKash / Nagad / Card দিয়ে পেমেন্ট কনফার্ম করুন",
        ],
      },
    ],
    ctaText: "RCSAVE প্রোমো কোড পেজ দেখুন",
    ctaHref: "/promo-code",
  },
  {
    slug: "ssc-27-master-course-review-syllabus-discount",
    coverSlug: "smc27",
    title: "SSC 27 Master Course রিভিউ: সিলেবাস, টিচার প্যানেল, বই ও ডিসকাউন্ট",
    excerpt:
      "SSC 27 ব্যাচের বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগের জন্য Rakib's Classroom × ACS-এর মাস্টার কোর্স কেন সবচেয়ে জনপ্রিয়? বিস্তারিত জানুন।",
    category: "SSC 27",
    readTime: "৪ মিনিট পড়া",
    publishedAt: "2026-12-20",
    keywords: [
      "ssc 27 master course",
      "rakibs classroom ssc 27",
      "ssc master course coupon",
    ],
    sections: [
      {
        heading: "SSC 27 মাস্টার কোর্সে কী কী থাকছে?",
        paragraphs: [
          "SSC 27 Master Course (Science)-এ ১২০+ লাইভ ও রেকর্ডেড ক্লাস, অধ্যায়ভিত্তিক লেকচার শিট, ডেইলি ও উইকলি এক্সাম এবং বোর্ড স্ট্যান্ডার্ড মডেল টেস্ট থাকছে। অফিসিয়াল অফার প্রাইস ৳৩,৫০০ (রেগুলার ৳৫,০০০)।",
          "মানবিক ও ব্যবসায় শিক্ষা বিভাগের জন্য আলাদা SSC Master Course (Arts & Commerce) রয়েছে মাত্র ৳১,৭০০ টাকায় (৪৫+ ডেডিকেটেড ক্লাস)।",
        ],
      },
      {
        heading: "বইসহ নেওয়া ভালো নাকি শুধু কোর্স?",
        paragraphs: [
          "আপনি চাইলে শুধু কোর্স (৳৩,৫০০) অথবা ৬টি কম্প্যাক্ট সিরিজ বইসহ কম্বো (৳৫,৫০০) নিতে পারেন। আলাদাভাবে SSC 2027 কম্প্যাক্ট সিরিজ বইয়ের বান্ডেলও আমাদের বুক স্টোর থেকে অর্ডার করা যাবে।",
        ],
      },
    ],
    ctaText: "SSC 27 মাস্টার কোর্স বিস্তারিত দেখুন",
    ctaHref: "/courses/smc27",
  },
  {
    slug: "hsc-28-chemistry-sanjay-vs-pahlovi-hemel",
    coverSlug: "hsc-28-pcmb-ebi-full",
    title:
      "HSC 28 Chemistry: সঞ্জয় দাদা নাকি পাহলভী ও হিমেল ভাইয়া — কোন বান্ডেল নেবে?",
    excerpt:
      "HSC 28 PCMB ফুল বান্ডেল কেনার আগে অনেকেই কনফিউজড হয়ে যায় কেমিস্ট্রিতে কোন টিচার প্যানেল নেবে। দুই বান্ডেলের পার্থক্য জেনে নাও।",
    category: "HSC 28",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-20",
    keywords: [
      "hsc 28 pcmb ebi full",
      "pahlovi hemel chemistry hsc 28",
      "acs hsc 28 course",
    ],
    sections: [
      {
        heading: "দুইটি বান্ডেলের মূল পার্থক্য কী?",
        paragraphs: [
          "PCMB + EBI Full (ChemShifu / সঞ্জয় দাদা) বান্ডেলটির দাম ৳২১,০০০, যেখানে ফিজিক্স, ম্যাথ, বায়োলজি, বাংলা, ইংরেজি, আইসিটির পাশাপাশি কেমিস্ট্রি পড়াবেন সঞ্জয় দাদা।",
          "অন্যদিকে PCMB + EBI Full (Chemistry by Pahlovi & Hemel) বান্ডেলটির দাম ৳২২,২৫০ (২৭ সাইকেল), যেখানে কেমিস্ট্রিতে থাকছেন পাহলভী ভাইয়া ও হিমেল ভাইয়া। এই স্পেশাল বান্ডেলটি সাধারণত শুধু অফিশিয়াল পার্টনার লিংকের মাধ্যমেই পাওয়া যায়।",
        ],
      },
      {
        heading: "তোমার জন্য কোনটা সেরা?",
        paragraphs: [
          "দুই প্যানেলই অসাধারণ! তুমি যদি আগে থেকেই পাহলভী ও হিমেল ভাইয়ার ক্লাস ফলো করে থাকো, তাহলে সরাসরি আমাদের WhatsApp-এ নক দিয়ে এক্সক্লুসিভ পার্টনার লিংকটি নিয়ে নিতে পারো। আর বাজেট-ফ্রেন্ডলি ফুল প্যাকেজ চাইলে ৳২১,০০০-এর PCMB+EBI বান্ডেলটি সেরা।",
        ],
      },
    ],
    ctaText: "HSC 28 সকল কোর্স ও বান্ডেল দেখুন",
    ctaHref: "/courses?category=hsc-28",
  },
  {
    slug: "class-6-to-10-academic-course-2027-guide",
    coverSlug: "acs-class-9-science-full",
    title:
      "ক্লাস ৬ থেকে ১০ একাডেমিক কোর্স ২০২৭: রুটিন, খরচ ও Ex-ACS ডিসকাউন্ট গাইড",
    excerpt:
      "ক্লাস ৬, ৭, ৮, ৯ ও ১০-এর ফুল ইয়ার একাডেমিক প্রোগ্রাম ২০২৭-এ ভর্তি হওয়ার আগে কোর্স ফি, বান্ডেল অপশন এবং ডিসকাউন্টের নিয়ম জেনে নিন।",
    category: "Class 6–10",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-20",
    keywords: [
      "class 6 7 8 9 10 academic course 2027",
      "rakibs classroom class 9 10",
      "acs future school class 9 10",
    ],
    sections: [
      {
        heading: "ক্লাস ৬–৮ ও ক্লাস ৯–১০-এর কোর্স কাঠামো",
        paragraphs: [
          "ক্লাস ৬, ৭ ও ৮-এর জন্য রয়েছে ১৪৮–১৭৭টি লাইভ ক্লাসের ফুল ইয়ার একাডেমিক কোর্স (৳১১,০০০–৳১২,০০০)। এতে অর্ধবার্ষিক ও বার্ষিক পরীক্ষার সম্পূর্ণ প্রস্তুতি নিশ্চিত হয়।",
          "ক্লাস ৯ ও ১০-এ সায়েন্স, আর্টস ও কমার্স—তিন বিভাগের জন্যই আলাদা ফুল বান্ডেল (৳১১,০০০–৳১৪,০০০), PCMMB বান্ডেল (৳৯,০০০) এবং একক সাবজেক্ট কোর্স (৳২,০০০) রয়েছে।",
        ],
      },
      {
        heading: "সর্বোচ্চ ছাড়ে কীভাবে ভর্তি হবেন?",
        paragraphs: [
          "ক্লাস ৬–১০ ফুল কোর্সগুলোতে Ex-ACS/AFS ডিসকাউন্টের পাশাপাশি আমাদের RCSAVE পার্টনার কোডের ইনস্ট্যান্ট ডিসকাউন্ট একসাথে কাজ করে। ভর্তি হতে সমস্যা হলে সরাসরি আমাদের WhatsApp-এ মেসেজ দিন।",
        ],
      },
    ],
    ctaText: "ক্লাস ৬–১০ কোর্সসমূহ দেখুন",
    ctaHref: "/courses?category=class-9",
  },
  {
    slug: "rakibs-classroom-coupon-code-live-checkout-test-2027",
    coverSlug: "smc27-artscommerce",
    title:
      "Rakib's Classroom Coupon Code 2027: কোন কোডে আসল ডিসকাউন্ট বেশি? (লাইভ চেকআউট গাইড)",
    excerpt:
      "ইন্টারনেটে অনেক ফেক কুপন কোড বা ৳১,০০০ ছাড়ের ভুয়া দাবি দেখা যায়। লাইভ চেকআউটে কোন কোডটি সত্যি কাজ করে এবং কীভাবে RCSAVE দিয়ে সর্বোচ্চ ৳২০০ অতিরিক্ত ছাড় পাবেন জানুন।",
    category: "Promo & Discount Guide",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-21",
    keywords: [
      "rakibs classroom coupon code",
      "rakibs classroom promo code 2027",
      "ssc 27 master course coupon code",
      "RCSAVE promo code",
    ],
    sections: [
      {
        heading: "অন্যান্য সাইটের ফেক প্রাইস বনাম আসল চেকআউট ডিসকাউন্ট",
        paragraphs: [
          "গুগলে সার্চ করলে অনেক ওয়েবসাইটে দেখা যায় SSC 27 মাস্টার কোর্সে ৳১,০০০ ডিসকাউন্ট বা ক্লাস ১০ কোর্স ৳১২,০০০ টাকায় পাওয়া যাবে বলে দাবি করা হয়। কিন্তু চেকআউটে গেলে দেখা যায় বেশিরভাগ কোডেই ৳০ বা সর্বোচ্চ ৳১০০ ছাড় আসে।",
          "আমাদের ভেরিফায়েড অফিশিয়াল পার্টনার কোড RCSAVE ব্যবহার করলে SSC 27 মাস্টার কোর্সে সরাসরি ৳১৫০ এবং ক্লাস ৬–১০ ও HSC 28 ফুল বান্ডেলে ৳২০০ পর্যন্ত ইনস্ট্যান্ট ডিসকাউন্ট অটো-অ্যাপ্লাই হয়—কোনো ফেক প্রতিশ্রুতি ছাড়াই।",
        ],
      },
      {
        heading: "১ ক্লিকে কীভাবে সর্বোচ্চ ছাড়ে ভর্তি হবেন?",
        paragraphs: [
          "ম্যানুয়ালি কোড টাইপ করতে গিয়ে অনেক সময় ব্রাউজারে কোড কাজ করে না। তাই নিচের বাটনে ক্লিক করে সরাসরি Chrome বা Safari ব্রাউজারে rakibsclassroom.com ওপেন করুন—চেকআউট পেজেই RCSAVE ডিসকাউন্ট দেখতে পাবেন।",
        ],
        bullets: [
          "SSC 27 Master Course (Science): ৳৩,৫০০ → RCSAVE কোডে ৳৩,৩৫০ (Ex-ACS হলে আরও -৳৫০০)",
          "ক্লাস ৯ ও ১০ Science Full: EARLYBIRD (-৳১,০০০) + Ex-ACS (-৳১,০০০) + RCSAVE (-৳২০০)",
          "HSC 28 PCMB + EBI Full: অফিশিয়াল ম্যাক্সিমাম ৳২০০ ইনস্ট্যান্ট পার্টনার ছাড়",
        ],
      },
    ],
    ctaText: "ভেরিফায়েড RCSAVE কুপন ও ডিসকাউন্ট দেখুন",
    ctaHref: "/promo-code",
  },
  {
    slug: "class-9-10-earlybird-ex-acs-rcsave-stacking-guide",
    coverSlug: "acs-class-10-science-full",
    title:
      "ক্লাস ৯ ও ১০ একাডেমিক কোর্স ২০২৭: EARLYBIRD + Ex-ACS + RCSAVE একসাথে ৳২,২০০ ছাড় নেওয়ার নিয়ম",
    excerpt:
      "ক্লাস ৯ ও ১০-এর একাডেমিক কোর্সে মেইন ওয়েবসাইটের EARLYBIRD ৳১,০০০ ছাড়ের সাথে কীভাবে Ex-ACS ৳১,০০০ এবং RCSAVE ৳২০০ বোনাস একসাথে স্ট্যাক করবেন? সম্পূর্ণ ধাপ দেখুন।",
    category: "Class 6–10",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-21",
    keywords: [
      "class 10 academic course 2027 discount",
      "class 9 academic course 2027 coupon",
      "rakibs classroom earlybird coupon",
      "acs future school discount code",
    ],
    sections: [
      {
        heading: "৩টি ডিসকাউন্ট কি সত্যি একসাথে কাজ করে?",
        paragraphs: [
          "হ্যাঁ! ক্লাস ৬, ৭, ৮, ৯ এবং ১০-এর ফুল ইয়ার একাডেমিক প্রোগ্রামে অফিশিয়াল EARLYBIRD কুপন (৳১,০০০) এবং Ex-ACS/AFS স্টুডেন্ট ভেরিফিকেশন ছাড় (৳১,০০০)-এর পাশাপাশি আমাদের অফিশিয়াল পার্টনার লিংক (?ref=RCSAVE) ব্যবহার করলে আরও ৳১৫০–৳২০০ ইনস্ট্যান্ট ছাড় যোগ হয়।",
          "এছাড়া একসাথে পুরো ফি দিতে না পারলে ৬০/৪০ কিস্তি (Installment) সুবিধাও রয়েছে।",
        ],
      },
      {
        heading: "সঠিক নিয়মে স্ট্যাকিং করার ৩টি ধাপ",
        paragraphs: [
          "সঠিক নিয়মে ব্রাউজারে ভর্তি হলে কোনো ডিসকাউন্ট মিস হবে না:",
        ],
        bullets: [
          "ধাপ ১: আমাদের সাইট থেকে আপনার ক্লাস ও বিভাগের কোর্স পেজে যান এবং 'ভর্তি হোন' বাটনে ক্লিক করুন",
          "ধাপ ২: Chrome/Safari ব্রাউজারে আপনার ফোন নম্বর দিয়ে লগইন করে Ex-ACS/AFS অপশন থাকলে ভেরিফাই করুন",
          "ধাপ ৩: চেকআউটে EARLYBIRD ও RCSAVE ছাড় একসাথে চেক করে bKash/Nagad দিয়ে পেমেন্ট করুন",
        ],
      },
    ],
    ctaText: "ক্লাস ১০ Science ফুল কোর্স ও অফার দেখুন",
    ctaHref: "/courses/acs-class-10-science-full",
  },
  {
    slug: "hsc-28-promo-code-pcmb-ebi-bundle-discount-2027",
    coverSlug: "hsc-28-pcmb-full",
    title:
      "HSC 28 Promo Code 2027 (RCSAVE): PCMB + EBI ফুল বান্ডেল ও কম্প্যাক্ট বইয়ে সর্বোচ্চ ডিসকাউন্ট",
    excerpt:
      "ACS HSC 28 PCMB + EBI ফুল বান্ডেল, একক সাবজেক্ট সাইকেল এবং ১২টি বইয়ের বান্ডেলে ভেরিফায়েড প্রোমো কোড RCSAVE ব্যবহার করে কীভাবে সর্বোচ্চ ৳২০০ পর্যন্ত ইনস্ট্যান্ট ছাড় পাবেন।",
    category: "HSC 28",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-21",
    keywords: [
      "hsc 28 promo code",
      "acs hsc 28 coupon code",
      "rakibs classroom hsc 28 discount",
      "hsc 28 pcmb ebi full coupon",
    ],
    sections: [
      {
        heading: "HSC 28-এ কোন বান্ডেলে কত টাকা পার্টনার ডিসকাউন্ট?",
        paragraphs: [
          "Rakib's Classroom × ACS-এর HSC 28 প্রোগ্রামে ২ বছরের ফুল বান্ডেল (PCMB + EBI Full এবং PCMB Full)-এ অফিশিয়াল পার্টনার ডিসকাউন্টের সর্বোচ্চ সীমা হলো ৳২০০—যা আমাদের RCSAVE কোডে পুরোপুরি চালু আছে।",
          "আর ১ম বর্ষ বা ২য় বর্ষ মাল্টি-সাবজেক্ট বান্ডেলে ৳১০০ এবং একক সাবজেক্ট (Physics, Chemistry, Math, Biology All Cycles)-এ ৳৫০ ইনস্ট্যান্ট ছাড় পাওয়া যায়।",
        ],
      },
      {
        heading: "HSC 28 বইয়ের বান্ডেল অর্ডার করার নিয়ম",
        paragraphs: [
          "আপনি চাইলে কোর্সের সাথে বই (Course + Books) নিতে পারেন অথবা আমাদের বুক স্টোর পেজ থেকে আলাদাভাবে HSC 28-এর ১ম পত্র ১২টি বইয়ের বান্ডেল কিংবা সাইকেলভিত্তিক বই অর্ডার করতে পারেন।",
        ],
      },
    ],
    ctaText: "HSC 28 PCMB + EBI ফুল বান্ডেল দেখুন",
    ctaHref: "/courses/hsc-28-pcmb-ebi-full",
  },
  {
    slug: "rakibs-classroom-ssc-2028-academic-course-discount-guide",
    coverSlug: "acs-class-9-science-full",
    title:
      "Rakib's Classroom SSC 2028 (Class 9) Academic Course: ফি, সিলেবাস ও ৳২,২০০ ছাড়ের নিয়ম",
    excerpt:
      "SSC 2028 ব্যাচের (ক্লাস ৯ সায়েন্স, আর্টস ও কমার্স) শিক্ষার্থীদের জন্য Rakib's Classroom × ACS-এর ফুল ইয়ার একাডেমিক কোর্স, বই, ৬০/৪০ কিস্তি এবং RCSAVE প্রোমো কোডের সম্পূর্ণ গাইড।",
    category: "SSC 2028",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-24",
    keywords: [
      "rakibs classroom ssc 2028",
      "rakib's classroom ssc 2028",
      "rakib classroom ssc 28",
      "class 9 academic course 2027",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "SSC 2028 (Class 9) একাডেমিক কোর্সে কী কী থাকছে?",
        paragraphs: [
          "SSC 2028 ব্যাচের জন্য ক্লাস ৯-এর শুরু থেকেই সায়েন্স, আর্টস ও কমার্স—তিন বিভাগের জন্য আলাদা ফুল ইয়ার একাডেমিক কোর্স রয়েছে। প্রতিদিন লাইভ ক্লাস, কালারফুল লেকচার শিট, ডেইলি কুইজ এবং বোর্ড স্ট্যান্ডার্ড লিখিত পরীক্ষার মাধ্যমে ৯ম ও ১০ম শ্রেণির ভিত্তি শক্ত করা হয়।",
          "যারা শুধু বিজ্ঞান বিভাগের মূল ৫টি বিষয় পড়তে চায় তাদের জন্য PCMMB বান্ডেল (৳৯,০০০) এবং সব বিষয়সহ ফুল বান্ডেল (৳১৪,০০০) রয়েছে।",
        ],
      },
      {
        heading: "SSC 2028 কোর্সে কীভাবে সর্বোচ্চ ৳২,৩০০ ছাড় ও ৬০/৪০ কিস্তি পাবেন?",
        paragraphs: [
          "ক্লাস ৯ (SSC 2028) ফুল কোর্সগুলোতে মেইন সাইটের EARLYBIRD (-৳১,০০০) ও Ex-ACS/AFS (-৳১,০০০) ডিসকাউন্টের পাশাপাশি আমাদের অফিশিয়াল পার্টনার কোড RCSAVE ব্যবহার করলে আরও ৳১৫০–৳২০০ ইনস্ট্যান্ট ডিসকাউন্ট যোগ হয়।",
        ],
        bullets: [
          "Class 9 Science Full: EARLYBIRD + Ex-ACS + RCSAVE (-৳২০০) একসাথে স্ট্যাক হয়",
          "Class 9 Arts & Commerce Full: RCSAVE কোডে অতিরিক্ত -৳১৫০ ইনস্ট্যান্ট ছাড়",
          "একসাথে পুরো টাকা না থাকলে প্রথমে ৫০% দিয়ে ক্লাস শুরু করুন, বাকি ৫০% ৩০ দিনের মধ্যে!",
        ],
      },
    ],
    ctaText: "SSC 2028 (Class 9) সকল কোর্স দেখুন",
    ctaHref: "/courses?category=class-9",
  },
  {
    slug: "rakibs-classroom-login-app-vs-browser-coupon-guide",
    coverSlug: "smc27",
    title:
      "Rakib's Classroom Login & App গাইড: অ্যাপ বনাম ব্রাউজার — কীভাবে লগইন করে কুপন (RCSAVE) ব্যবহার করবেন?",
    excerpt:
      "Rakib's Classroom-এ লগইন করতে বা প্রোমো কোড (RCSAVE) অ্যাপ্লাই করতে সমস্যা হচ্ছে? জানুন কীভাবে Chrome/Safari ব্রাউজারে লগইন করে সর্বোচ্চ ডিসকাউন্ট নিশ্চিত করবেন এবং অ্যাপে ক্লাস করবেন।",
    category: "Login & Promo Guide",
    readTime: "২ মিনিট পড়া",
    publishedAt: "2026-12-24",
    keywords: [
      "rakibs classroom login",
      "rakibs classroom app",
      "acs coupon code hsc 28",
      "acs arts commerce course",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "Rakib's Classroom-এ সঠিকভাবে লগইন ও ভর্তি হওয়ার নিয়ম",
        paragraphs: [
          "অনেক শিক্ষার্থী সরাসরি মোবাইল অ্যাপে ঢুকে কোর্স কিনতে গিয়ে রেফারাল বা পার্টনার ডিসকাউন্ট মিস করে ফেলেন। মনে রাখবেন: ভর্তি ও পেমেন্ট সবসময় Chrome বা Safari ওয়েব ব্রাউজার থেকে আমাদের পার্টনার লিংকের (?ref=RCSAVE) মাধ্যমে করতে হবে।",
          "পেমেন্ট সম্পন্ন হওয়ার ১ মিনিটের মধ্যেই আপনি Rakib's Classroom মোবাইল অ্যাপে একই ফোন নম্বর বা গুগল অ্যাকাউন্ট দিয়ে লগইন করে সব লাইভ ও রেকর্ডেড ক্লাস করতে পারবেন।",
        ],
        bullets: [
          "ধাপ ১: Chrome/Safari ব্রাউজারে আমাদের কোর্স লিংকে ক্লিক করুন (RCSAVE অটো-অ্যাপ্লাই হবে)",
          "ধাপ ২: আপনার ফোন নম্বর বা Google অ্যাকাউন্ট দিয়ে Rakib's Classroom-এ লগইন করুন",
          "ধাপ ৩: চেকআউটে ডিসকাউন্ট নিশ্চিত করে bKash / Nagad / Card দিয়ে পেমেন্ট করুন",
          "ধাপ ৪: এরপর Play Store থেকে Rakib's Classroom App ইনস্টল করে লগইন করে ক্লাস শুরু করুন!",
        ],
      },
    ],
    ctaText: "সকল কোর্স ও RCSAVE প্রোমো কোড দেখুন",
    ctaHref: "/promo-code",
  },
  {
    slug: "acs-hsc-28-ict-book-ebi-course-discount-guide",
    coverSlug: "hsc-28-ebi-ict",
    title:
      "ACS HSC 28 ICT Book & EBI Course (বাংলা, ইংরেজি, ICT): সিলেবাস, বই ও ডিসকাউন্ট গাইড",
    excerpt:
      "HSC 28 ব্যাচের জন্য ACS EBI (Bangla, English, ICT) ফুল কম্বো, ICT কম্প্যাক্ট বই এবং RCSAVE প্রোমো কোড দিয়ে কীভাবে সর্বোচ্চ ছাড়ে ভর্তি হবেন—সবিস্তারে জানুন।",
    category: "HSC 28",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-25",
    keywords: [
      "acs ict book hsc 28",
      "hsc 28 ebi ict course",
      "rakib's classroom hsc",
      "acs coupon code hsc 28",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "HSC 28-এ EBI ও ICT-এর প্রস্তুতি কেন শুরু থেকেই জরুরি?",
        paragraphs: [
          "বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা—তিন বিভাগের জন্যই বাংলা, ইংরেজি ও ICT (EBI) বোর্ড পরীক্ষায় A+ পাওয়ার সবচেয়ে সহজ পথ। ACS HSC 28 EBI Full Combo-তে মাত্র ৳২,৫০০ টাকায় তিন বিষয় একসাথে এবং আলাদাভাবে ICT কোর্স মাত্র ৳১,২৫০ টাকায় পাওয়া যায়।",
          "এছাড়া HSC 28-এর কম্প্যাক্ট সিরিজ বইগুলো আমাদের বুক স্টোর থেকে হোম ডেলিভারিসহ অর্ডার করা যাবে।",
        ],
      },
      {
        heading: "কীভাবে RCSAVE কোড দিয়ে EBI ও ICT কোর্সে ভর্তি হবেন?",
        paragraphs: [
          "আমাদের ভেরিফায়েড পার্টনার লিংকে ক্লিক করে ব্রাউজার থেকে লগইন করলেই RCSAVE কোড অটো-অ্যাপ্লাই হবে। বড় PCMB+EBI বান্ডেলে ৳২০০ পর্যন্ত ইনস্ট্যান্ট ডিসকাউন্ট ও ৬০/৪০ কিস্তি সুবিধাও রয়েছে।",
        ],
      },
    ],
    ctaText: "HSC 28 EBI ও ICT কোর্স দেখুন",
    ctaHref: "/courses/hsc-28-ebi-ict",
  },
  {
    slug: "acs-arts-commerce-hsc-27-28-course-review-discount",
    coverSlug: "acs-arts-commerce-hsc-27-28",
    title:
      "ACS Arts & Commerce Master Course (HSC 27 & 28): সব বিষয় একসাথে, ফি ও ভর্তি গাইড",
    excerpt:
      "মানবিক ও ব্যবসায় শিক্ষা বিভাগের HSC 27 ও HSC 28 শিক্ষার্থীদের জন্য ACS Arts & Commerce Master Course-এর সম্পূর্ণ সিলেবাস, ক্লাস রুটিন ও ডিসকাউন্টের বিস্তারিত।",
    category: "Arts & Commerce",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-25",
    keywords: [
      "acs arts course",
      "acs commerce course",
      "acs arts commerce hsc 27 28",
      "rakibs classroom arts commerce",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "মানবিক ও ব্যবসায় শিক্ষার জন্য কেন এই মাস্টার কোর্স সেরা?",
        paragraphs: [
          "ACS Arts & Commerce Master Course (HSC 27 & 28) সাজানো হয়েছে ঢাকা বিশ্ববিদ্যালয় ও দেশসেরা টিচার প্যানেল দিয়ে। মাত্র ৳২,৫০০ টাকায় মানবিক ও ব্যবসায় শিক্ষার গুরুত্বপূর্ণ সব অধ্যায়ের লাইভ ক্লাস, লেকচার শিট ও বোর্ড স্ট্যান্ডার্ড পরীক্ষা পাওয়া যায়।",
          "ক্লাস ৯–১০ এবং SSC 27-এর মানবিক ও ব্যবসায় শিক্ষা বিভাগের শিক্ষার্থীদের জন্যও আমাদের আলাদা ফুল বান্ডেল ও RCSAVE ডিসকাউন্ট (৳১০০–৳৩৫০ ছাড়!) চালু রয়েছে।",
        ],
      },
    ],
    ctaText: "ACS Arts & Commerce কোর্স বিস্তারিত দেখুন",
    ctaHref: "/courses/acs-arts-commerce-hsc-27-28",
  },
  {
    slug: "hsc-28-bangla-banjon-5-abida-apu-review-discount",
    coverSlug: "hsc-28-by-abida-apu",
    title:
      "HSC 28 বাংলা ব্যঞ্জন ৫.০ by Abida Apu: সিলেবাস, ক্লাস রিভিউ ও RCSAVE ডিসকাউন্ট গাইড",
    excerpt:
      "HSC 28 ব্যাচের সবচেয়ে জনপ্রিয় বাংলা কোর্স 'বাংলা ব্যঞ্জন ৫.০' (আবিদা পারভীন চৌধুরী আপু, ঢাবি)-এর ফুল সিলেবাস, লেকচার শিট, বই ও RCSAVE ডিসকাউন্টে ভর্তির নিয়ম জানুন।",
    category: "HSC 28",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-26",
    keywords: [
      "bangla banjon 5.0",
      "abida apu hsc 28 bangla",
      "hsc 28 by abida apu",
      "rakibs classroom hsc 28 bangla",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "বাংলা ব্যঞ্জন ৫.০ (HSC 28)-এ কী কী থাকছে?",
        paragraphs: [
          "ঢাকা বিশ্ববিদ্যালয়ের আবিদা পারভীন চৌধুরী আপুর 'বাংলা ব্যঞ্জন ৫.০' কোর্সটি HSC 28 বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা—সব বিভাগের শিক্ষার্থীদের জন্য সাজানো। এতে বাংলা ১ম ও ২য় পত্রের গদ্য, পদ্য, ব্যাকরণ ও নির্মিতির সম্পূর্ণ বোর্ড প্রস্তুতি কভার করা হয়।",
          "প্রতিটি ক্লাসের সাথে থাকছে প্রিমিয়াম লেকচার শিট, প্র্যাকটিস শিট, রেকর্ডেড আর্কাইভ এবং বোর্ড স্ট্যান্ডার্ড মডেল টেস্ট।",
        ],
      },
      {
        heading: "কীভাবে RCSAVE কোড দিয়ে সর্বোচ্চ ছাড়ে ভর্তি হবেন?",
        paragraphs: [
          "সরাসরি Chrome/Safari ব্রাউজারে আমাদের ভেরিফায়েড পার্টনার লিংকে ক্লিক করে লগইন করলেই RCSAVE কোড অ্যাপ্লাই হয়ে যাবে। ভর্তি বা পেমেন্টে কোনো সাহায্য লাগলে সরাসরি আমাদের WhatsApp-এ নক দিন।",
        ],
      },
    ],
    ctaText: "বাংলা ব্যঞ্জন ৫.০ কোর্স ও অফার দেখুন",
    ctaHref: "/courses/hsc-28-by-abida-apu",
  },
  {
    slug: "hsc-28-pcmb-full-vs-1st-year-bundle-comparison-2027",
    coverSlug: "hsc-28-pcmb-full",
    title:
      "HSC 28 PCMB Full (1st + 2nd Year) নাকি 1st Year Full — কোন বান্ডেল নিলে বেশি লাভ?",
    excerpt:
      "HSC 28 বিজ্ঞান বিভাগের শিক্ষার্থীরা প্রায়ই কনফিউজড হয় ২ বছরের PCMB Full বান্ডেল নেবে নাকি শুধু 1st Year Full। খরচ, সাইকেল সংখ্যা ও RCSAVE ডিসকাউন্টের পূর্ণ তুলনা।",
    category: "HSC 28",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-26",
    keywords: [
      "hsc 28 pcmb full",
      "hsc 28 pcmb 1st year full",
      "rakib's classroom hsc 28",
      "acs hsc 28 bundle discount",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "১ম বর্ষ বান্ডেল বনাম ২ বছরের ফুল বান্ডেলের পার্থক্য",
        paragraphs: [
          "HSC 28 PCMB 1st Year Full বান্ডেলে Physics, Chemistry, Higher Math ও Biology-এর ১ম পত্রের সব ১২টি একাডেমিক সাইকেল একসাথে পাওয়া যায়। অন্যদিকে PCMB Full (1st + 2nd Year) বান্ডেলে ১ম ও ২য় পত্রের সব ২৪টি সাইকেল একসাথে নেওয়ায় আলাদা আলাদা কেনার চেয়ে কয়েক হাজার টাকা সাশ্রয় হয়।",
          "আর বাংলা, ইংরেজি ও ICT-সহ সব ২৬+ সাইকেল একসাথে চাইলে PCMB + EBI Full বান্ডেলটি সবচেয়ে সেরা চয়েস।",
        ],
      },
      {
        heading: "সর্বোচ্চ ছাড়ে কীভাবে ভর্তি হবে?",
        paragraphs: [
          "আমাদের অফিশিয়াল পার্টনার কোড RCSAVE ব্যবহার করলে HSC 28-এর সব মাল্টি-সাবজেক্ট ফুল বান্ডেলে অ্যাকাডেমির সর্বোচ্চ ইনস্ট্যান্ট ডিসকাউন্ট অটো-অ্যাপ্লাই হয়। যেকোনো কনফিউশনে সরাসরি আমাদের WhatsApp-এ মেসেজ দাও।",
        ],
      },
    ],
    ctaText: "HSC 28 PCMB Full বান্ডেল দেখুন",
    ctaHref: "/courses/hsc-28-pcmb-full",
  },
  {
    slug: "class-10-science-pcmmb-physics-academic-course-2027-guide",
    coverSlug: "acs-class-10-science-full",
    title:
      "ক্লাস ১০ বিজ্ঞান, PCMMB ও পদার্থবিজ্ঞান একাডেমিক কোর্স ২০২৭: সিলেবাস, ফি ও সর্বোচ্চ ছাড়",
    excerpt:
      "দশম শ্রেণির শিক্ষার্থীদের জন্য Class 10 Science Full, PCMMB বান্ডেল এবং একক পদার্থবিজ্ঞান (Physics) কোর্সের সম্পূর্ণ তুলনা, ৬০/৪০ কিস্তি ও RCSAVE ডিসকাউন্ট গাইড।",
    category: "Class 10",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-26",
    keywords: [
      "class 10 science academic course 2027",
      "class 10 pcmmb bundle",
      "class 10 physics rakibs classroom",
      "rakibs classroom class 10",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "ক্লাস ১০-এ কোন প্যাকেজটি তোমার জন্য সেরা?",
        paragraphs: [
          "তুমি যদি বাংলা, ইংরেজি, ICT, BGS-সহ বিজ্ঞান বিভাগের সব বিষয় এক কোর্সে গুছিয়ে পড়তে চাও, তাহলে ক্লাস ১০ Science ফুল একাডেমিক কোর্স ২০২৭ সেরা। আর শুধু Physics, Chemistry, Higher Math, General Math ও Biology চাইলে PCMMB বান্ডেলটি দারুণ বাজেট-ফ্রেন্ডলি।",
          "যারা শুধু নির্দিষ্ট একটি বিষয় (যেমন ১০ম শ্রেণি পদার্থবিজ্ঞান, রসায়ন বা জীববিজ্ঞান) দুর্বলতা কাটাতে চাও, তাদের জন্য আলাদা একক সাবজেক্ট কোর্সও রয়েছে।",
        ],
      },
      {
        heading: "EARLYBIRD + Ex-ACS + RCSAVE একসাথে সর্বোচ্চ ছাড়!",
        paragraphs: [
          "ক্লাস ১০ ফুল কোর্সগুলোতে EARLYBIRD ও Ex-ACS ছাড়ের পাশাপাশি আমাদের RCSAVE কোডে অ্যাকাডেমির সর্বোচ্চ পার্টনার ডিসকাউন্ট স্ট্যাক হয় এবং ৬০/৪০ কিস্তি সুবিধাও রয়েছে।",
        ],
      },
    ],
    ctaText: "ক্লাস ১০ সকল কোর্স ও অফার দেখুন",
    ctaHref: "/courses?category=class-10",
  },
  {
    slug: "rakibs-classroom-app-login-browser-discount-guide",
    coverSlug: "acs-class-9-science-full",
    title:
      "Rakib's Classroom App & Login Guide (2027) — ব্রাউজারে লগইন করে যেভাবে RCSAVE ডিসকাউন্ট পাবে",
    excerpt:
      "অনেকে Rakib's Classroom app বা login খুঁজে সরাসরি অ্যাপ থেকে কোর্স কিনতে গিয়ে ডিসকাউন্ট হারান। জেনে নিন Chrome/Safari ব্রাউজারে লগইন করে কীভাবে RCSAVE + ৬০/৪০ কিস্তি পাবেন।",
    category: "App & Login Guide",
    readTime: "২ মিনিট পড়া",
    publishedAt: "2026-12-29",
    keywords: [
      "rakibs classroom app",
      "rakibs classroom login",
      "rakib's classroom.com",
      "rakibs classroom ssc 2028",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "Rakib's Classroom অ্যাপে লগইন করার আগে যা জানা জরুরি",
        paragraphs: [
          "Rakib's Classroom × ACS-এর লাইভ ক্লাস, রেকর্ডেড ভিডিও, লেকচার শিট ও এক্সাম করার জন্য মোবাইল অ্যাপটি দারুণ। তবে নতুন কোর্সে ভর্তি হওয়ার সময় সরাসরি অ্যাপ থেকে পেমেন্ট করলে পার্টনার রেফারাল কোড (RCSAVE) অনেক সময় ট্র্যাক হয় না।",
          "তাই সেরা উপায় হলো—প্রথমে Chrome বা Safari ব্রাউজারে rakibsclassroom.com/?ref=RCSAVE লিংকে ঢুকে আপনার ফোন নম্বর বা Google অ্যাকাউন্ট দিয়ে লগইন করে কোর্সটি কিনুন। পেমেন্ট সফল হলেই অ্যাপে একই নম্বর দিয়ে লগইন করে সব ক্লাস করতে পারবেন!",
        ],
      },
      {
        heading: "SSC 2028 (ক্লাস ৯), ক্লাস ১০ ও HSC 28-এ ইনস্ট্যান্ট ডিসকাউন্ট + ফ্রি হুডি",
        paragraphs: [
          "ব্রাউজারে আমাদের ভেরিফায়েড পার্টনার লিংক থেকে ভর্তি হলে ক্লাস ৬–১০ ফুল বান্ডেলে EARLYBIRD + RCSAVE মিলিয়ে ৳১,৩০০ পর্যন্ত ইনস্ট্যান্ট ছাড়, ৬০/৪০ কিস্তি এবং কুরিয়ারে ফ্রি Official Hoodie + Water Bottle পাওয়া যাবে।",
        ],
        bullets: [
          "ধাপ ১: Chrome/Safari ব্রাউজারে rakibsclassroom.com/?ref=RCSAVE ওপেন করুন",
          "ধাপ ২: আপনার ফোন নম্বর বা Google দিয়ে Login করুন",
          "ধাপ ৩: কোর্স সিলেক্ট করে RCSAVE অটো-অ্যাপ্লাই দেখে bKash/Nagad-এ পেমেন্ট করুন",
          "ধাপ ৪: এরপর Rakib's Classroom App-এ লগইন করে ক্লাস শুরু করুন!",
        ],
      },
    ],
    ctaText: "সরাসরি RCSAVE অফিশিয়াল লিংকে লগইন করুন",
    ctaHref: "/promo-code",
  },
  {
    slug: "acs-hsc-28-compact-series-ict-books-coupon-code-guide",
    coverSlug: "hsc-28-ebi-full-hsc-combo-acs",
    title:
      "ACS HSC 28 Compact Series & ICT Books + Coupon Code (RCSAVE) — সম্পূর্ণ গাইড",
    excerpt:
      "HSC 28 ব্যাচের Physics, Chemistry (ChemShifu), Math, Biology ও ICT Compact Series বইয়ের দাম, হোম ডেলিভারি ও অফিশিয়াল কুপন কোড RCSAVE ব্যবহারের নিয়ম জানুন।",
    category: "HSC 28 Books & Coupon",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-29",
    keywords: [
      "acs ict book hsc 28",
      "acs compact series book hsc 28",
      "acs coupon code hsc 28",
      "rakib's classroom hsc",
      "chemshifu hsc 28",
    ],
    sections: [
      {
        heading: "HSC 28 Compact Series ও ICT বই কেন জনপ্রিয়?",
        paragraphs: [
          "HSC 28 বোর্ড পরীক্ষা ও এডমিশন প্রস্তুতির জন্য ACS-এর Compact Series ও ICT বইগুলো প্রতিটি অধ্যায়ের টাইপভিত্তিক ফর্মুলা, বোর্ড CQ/MCQ এবং শর্টকাট নোটসহ সাজানো।",
          "আপনি চাইলে কোর্সের সাথে কম্বো হিসেবে অথবা আমাদের বুক স্টোর থেকে আলাদাভাবে সারাদেশে হোম ডেলিভারিতে অর্ডার করতে পারবেন।",
        ],
      },
      {
        heading: "HSC 28 কোর্স ও বইয়ে অফিশিয়াল কুপন কোড (RCSAVE)",
        paragraphs: [
          "HSC 28-এর PCMB Full, PCMB + EBI Full, EBI Full Combo (বাংলা+ইংরেজি+ICT) এবং ChemShifu Chemistry কোর্সগুলোতে আমাদের ভেরিফায়েড কোড RCSAVE ব্যবহার করলে অফিশিয়াল সর্বোচ্চ পার্টনার ডিসকাউন্ট অটোমেটিক অ্যাপ্লাই হয়।",
        ],
      },
    ],
    ctaText: "HSC 28 কোর্স ও Compact Series বই দেখুন",
    ctaHref: "/books",
  },
  {
    slug: "class-10-arts-commerce-academic-course-2027-review-discount",
    coverSlug: "acs-class-10-arts-full",
    title:
      "ক্লাস ১০ মানবিক (Arts) ও ব্যবসায় শিক্ষা (Commerce) একাডেমিক কোর্স ২০২৭: ফি, ৬০/৪০ কিস্তি ও RCSAVE ছাড়",
    excerpt:
      "Rakib's Classroom × ACS ক্লাস ১০ মানবিক ও ব্যবসায় শিক্ষা ফুল একাডেমিক কোর্স ২০২৭-এ ৳১,৩০০ পর্যন্ত ছাড়, ৬০/৪০ কিস্তি ও ফ্রি Official Hoodie + Water Bottle পাওয়ার সম্পূর্ণ গাইড।",
    category: "Class 10 Arts & Commerce",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2026-12-29",
    keywords: [
      "class 10 arts academic course 2027",
      "class 10 commerce academic course 2027",
      "ক্লাস ১০ মানবিক একাডেমিক কোর্স ২০২৭",
      "rakibs classroom class 10 arts",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "ক্লাস ১০ মানবিক ও ব্যবসায় শিক্ষা ফুল কোর্সে কী কী থাকছে?",
        paragraphs: [
          "দশম শ্রেণির মানবিক (Arts) ও ব্যবসায় শিক্ষা (Commerce) বিভাগের শিক্ষার্থীদের জন্য বাংলা, ইংরেজি, সাধারণ গণিত, ICT এবং সকল গ্রুপ সাবজেক্টের সম্পূর্ণ বোর্ড প্রস্তুতি এক কোর্সেই সাজানো হয়েছে।",
          "রেগুলার ফি ৳১২,০০০ হলেও অফিশিয়াল ডিসকাউন্ট, EARLYBIRD (৳১,০০০) ও আমাদের পার্টনার কোড RCSAVE (৳৩০০) মিলে সর্বনিম্ন ৳৯,৭০০ (Ex-ACS হলে আরও ৳১,০০০ ছাড় — মাত্র ৳৮,৭০০!)-এ ভর্তি হওয়া যাবে।",
        ],
      },
      {
        heading: "৬০/৪০ কিস্তি + ফ্রি Official Hoodie & Water Bottle",
        paragraphs: [
          "একসাথে পুরো টাকা দিতে না পারলে আজ মাত্র ৬০% কিস্তি দিয়েই ক্লাস শুরু করতে পারবে এবং বাকি ৪০% পরে পরিশোধের সুযোগ থাকছে। সাথে থাকছে সারাদেশে কুরিয়ারে ফ্রি Official Hoodie + Water Bottle গিফট!",
        ],
      },
    ],
    ctaText: "ক্লাস ১০ মানবিক ও কমার্স কোর্স দেখুন",
    ctaHref: "/courses?category=class-10",
  },
  {
    slug: "class-6-7-8-9-academic-course-2027-complete-discount-guide",
    coverSlug: "acs-class8",
    title:
      "রাকিব ক্লাস রুম (Class 6, 7, 8 & 9) একাডেমিক কোর্স ২০২৭: ফি, আর্টস সাবজেক্ট, ৬০/৪০ কিস্তি ও RCSAVE ছাড়",
    excerpt:
      "Rakib's Classroom × ACS ক্লাস ৬, ৭, ৮ এবং ক্লাস ৯ (বিজ্ঞান, মানবিক/আর্টস ও ব্যবসায় শিক্ষা) ফুল একাডেমিক কোর্স ২০২৭-এ কীভাবে ৳১৪,০০০ থেকে ৳১১,৭০০-এ ভর্তি হবে জানুন।",
    category: "Class 6–9 Academic",
    readTime: "৩ মিনিট পড়া",
    publishedAt: "2027-01-02",
    keywords: [
      "acs class 6 course",
      "class 7 academic course 2027",
      "class 8 academic course 2027",
      "class 9 arts subjects",
      "আর্টস এর সাবজেক্ট কি কি ক্লাস ৯",
      "রাকিব ক্লাস রুম",
      "rakibs classroom ssc 2028",
      "RCSAVE",
    ],
    sections: [
      {
        heading: "ক্লাস ৬, ৭, ৮ ও ৯ (SSC 2028) কোর্সে কীভাবে ৳১১,৭০০-এ ভর্তি হবে?",
        paragraphs: [
          "অনেক শিক্ষার্থী প্রথম পেজে ৳১৪,০০০ দেখে ঘাবড়ে যায়। কিন্তু আমাদের সরাসরি চেকআউট লিংকে (?ref=RCSAVE&coupon=EARLYBIRD) ঢুকলে ২–৩ সেকেন্ডের মধ্যেই ৩টি ছাড় একসাথে অটো-স্ট্যাক হয়:",
        ],
        bullets: [
          "১. কুপন কোড (EARLYBIRD): -৳১,০০০ ছাড় (১৪ জানুয়ারি ২০২৭ পর্যন্ত!)",
          "২. এক্স-স্টুডেন্ট ছাড় (Ex-ACS / AFS): পুরোনো নম্বর ম্যাচ হলেই -৳১,০০০ ছাড়",
          "৩. পার্টনার / অ্যাফিলিয়েট কোড (RCSAVE): -৳৩০০ ইনস্ট্যান্ট ছাড়",
          "ফাইনাল প্রাইস: ৳১১,৭০০ (নতুন স্টুডেন্ট ৳১২,৭০০) — আর ৬০/৪০ কিস্তিতে আজ মাত্র ৳৭,০২০–৳৭,৬২০!",
        ],
      },
      {
        heading: "ক্লাস ৯ আর্টস (মানবিক) বিভাগে কী কী সাবজেক্ট পড়ানো হয়?",
        paragraphs: [
          "ক্লাস ৯ মানবিক (Arts) ফুল একাডেমিক কোর্সে বাংলা, ইংরেজি, সাধারণ গণিত, ICT, সাধারণ বিজ্ঞান এবং গ্রুপ সাবজেক্ট হিসেবে ইতিহাস ও বিশ্বসভ্যতা, ভূগোল ও পরিবেশ, পৌরনীতি ও নাগরিকতা এবং অর্থনীতি/কৃষিশিক্ষা সম্পূর্ণ বোর্ড সিলেবাস অনুযায়ী পড়ানো হয়।",
        ],
      },
    ],
    ctaText: "ক্লাস ৬–৯ সকল কোর্স ও ডিসকাউন্ট দেখুন",
    ctaHref: "/courses?category=class-6-8",
  },
];
