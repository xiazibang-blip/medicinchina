export type Specialty = {
  slug: string;
  name: string;
  description: string;
  hospitalSlugs: string[];
};

export const specialties: Specialty[] = [
  {
    slug: "cancer-oncology",
    name: "Best cancer & oncology hospitals in China",
    description:
      "China treats more cancer patients than almost any country, and for advanced therapies like CAR-T it is now a realistic option for international patients. These are the centers most international patients are matched to.",
    hospitalSlugs: [
      "cancer-hospital-cams",
      "peking-university-cancer-hospital",
      "sun-yat-sen-cancer-center",
      "peking-union-medical-college-hospital",
      "ruijin-hospital",
      "west-china-hospital",
    ],
  },
  {
    slug: "cardiology-heart-surgery",
    name: "Best cardiology & heart surgery hospitals in China",
    description:
      "China's cardiovascular centers run among the highest surgical volumes in the world. A heart bypass costs roughly $10,500 in China versus $70,000–200,000 in the United States.",
    hospitalSlugs: [
      "fuwai-hospital",
      "beijing-anzhen-hospital",
      "zhongshan-hospital",
      "peking-union-medical-college-hospital",
    ],
  },
  {
    slug: "orthopedics-joint-replacement",
    name: "Best orthopedic & joint replacement hospitals in China",
    description:
      "Knee and hip replacements are among the most common procedures international patients travel for. China's orthopedic centers perform them at very high volume, at a fraction of Western prices.",
    hospitalSlugs: [
      "peking-university-third-hospital",
      "beijing-jishuitan-hospital",
      "west-china-hospital",
    ],
  },
  {
    slug: "neurology-neurosurgery",
    name: "Best neurology & neurosurgery hospitals in China",
    description:
      "For complex brain and spine conditions, China's neurosurgery centers handle very high case volumes. These are the leading hospitals for neurology and neurosurgery.",
    hospitalSlugs: [
      "tiantan-hospital",
      "xuanwu-hospital",
      "huashan-hospital",
    ],
  },
  {
    slug: "ivf-fertility",
    name: "Best IVF & fertility hospitals in China",
    description:
      "IVF in China costs roughly $4,000–7,000 per cycle versus $15,000–25,000 in the US. Note that Chinese IVF generally requires a marriage certificate, so eligibility is confirmed first.",
    hospitalSlugs: [
      "beijing-obstetrics-gynecology-hospital",
      "peking-university-third-hospital",
    ],
  },
  {
    slug: "pediatric-children",
    name: "Best pediatric & children's hospitals in China",
    description:
      "China's children's hospitals treat the full range of pediatric conditions at very high volume. This is the leading center for pediatric care.",
    hospitalSlugs: [
      "beijing-childrens-hospital",
    ],
  },
  {
    slug: "ophthalmology-eye",
    name: "Best ophthalmology & eye hospitals in China",
    description:
      "For eye surgery and eye conditions, China's leading ophthalmology center is world-renowned.",
    hospitalSlugs: [
      "beijing-tongren-hospital",
    ],
  },
  {
    slug: "traditional-chinese-medicine",
    name: "Best traditional Chinese medicine (TCM) hospitals in China",
    description:
      "TCM — acupuncture, herbal medicine and related practices — is one of China's most distinctive offerings for international patients, best received at licensed hospitals.",
    hospitalSlugs: [
      "beijing-hospital-of-tcm",
      "ruijin-hospital",
    ],
  },
  {
    slug: "health-checkup",
    name: "Best hospitals for health check-ups in China",
    description:
      "A full executive screening can be completed in one to two days in China, at a fraction of Western prices. These hospitals run dedicated check-up programs for international patients.",
    hospitalSlugs: [
      "peking-union-medical-college-hospital",
      "jiahui-international-hospital",
      "zhongshan-hospital",
    ],
  },
  {
    slug: "dental-stomatology",
    name: "Best dental & oral surgery hospitals in China",
    description:
      "Dental implants and oral surgery in China cost a fraction of Western prices. Shanghai's leading oral-maxillofacial center is world-famous.",
    hospitalSlugs: [
      "shanghai-ninth-hospital",
    ],
  },
  {
    slug: "respiratory-lung",
    name: "Best respiratory & lung disease hospitals in China",
    description:
      "For lung cancer, thoracic surgery and respiratory disease, China's specialized chest hospitals offer high volume and advanced care.",
    hospitalSlugs: [
      "shanghai-chest-hospital",
      "zhongshan-hospital",
    ],
  },
  {
    slug: "dermatology",
    name: "Best dermatology hospitals in China",
    description:
      "China's leading dermatology centers treat complex skin disease at high volume.",
    hospitalSlugs: [
      "huashan-hospital",
    ],
  },
  {
    slug: "plastic-surgery",
    name: "Best plastic & reconstructive surgery hospitals in China",
    description:
      "For plastic, reconstructive and craniofacial surgery, China's specialized centers are world-renowned.",
    hospitalSlugs: [
      "shanghai-ninth-hospital",
      "xijing-hospital",
    ],
  },
  {
    slug: "urology",
    name: "Best urology hospitals in China",
    description:
      "For urological conditions and surgery, these are China's leading urology centers.",
    hospitalSlugs: [
      "renji-hospital",
      "peking-union-medical-college-hospital",
    ],
  },
  {
    slug: "gastroenterology",
    name: "Best gastroenterology & digestive hospitals in China",
    description:
      "For digestive, liver and hepatobiliary disease, China's gastroenterology centers offer deep specialty experience.",
    hospitalSlugs: [
      "xijing-hospital",
      "renji-hospital",
      "zhejiang-first-hospital",
    ],
  },
];

export function getSpecialty(slug: string): Specialty | undefined {
  return specialties.find((s) => s.slug === slug);
}
