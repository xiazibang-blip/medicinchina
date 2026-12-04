export type Hospital = {
  slug: string;
  name: string;
  nameZh: string;
  city: string;
  category: string; // Comprehensive | Cancer | Specialty | International & private
  tagline: string;
  specialties: string[];
  international: string; // note about international services
  about: string;
};

export const hospitals: Hospital[] = [
  {
    slug: "peking-union-medical-college-hospital",
    name: "Peking Union Medical College Hospital",
    nameZh: "北京协和医院",
    city: "Beijing",
    category: "Comprehensive",
    tagline: "China's most renowned general hospital",
    specialties: ["Internal medicine", "Endocrinology", "Rheumatology", "Surgery", "Oncology"],
    international:
      "Runs a dedicated international medical service with English-speaking staff and priority scheduling.",
    about:
      "Founded in 1921, Peking Union Medical College Hospital (PUMCH) is widely regarded as China's leading general hospital. It consistently ranks at the top of China's Fudan hospital rankings and treats a high proportion of complex, referred cases.",
  },
  {
    slug: "west-china-hospital",
    name: "West China Hospital, Sichuan University",
    nameZh: "四川大学华西医院",
    city: "Chengdu",
    category: "Comprehensive",
    tagline: "Among the highest patient volumes in the world",
    specialties: ["Orthopedics", "Anesthesiology", "Oncology", "Respiratory medicine", "Surgery"],
    international:
      "Has an international medical center; Chengdu is a growing destination for international patients.",
    about:
      "West China Hospital is one of the largest hospitals in the world by patient volume. Its scale means deep experience across nearly every specialty, with particular strength in orthopedics and complex surgery.",
  },
  {
    slug: "ruijin-hospital",
    name: "Ruijin Hospital, Shanghai Jiao Tong University",
    nameZh: "上海交通大学医学院附属瑞金医院",
    city: "Shanghai",
    category: "Comprehensive",
    tagline: "Strong in hematology and cellular therapy",
    specialties: ["Hematology", "Oncology", "Endocrinology", "Cardiology", "CAR-T cell therapy"],
    international:
      "A pioneer in CAR-T therapy; experienced in treating international patients for blood cancers.",
    about:
      "Ruijin Hospital is one of Shanghai's most respected teaching hospitals and a national leader in hematology. It has been at the center of China's CAR-T therapy development, treating patients from multiple countries.",
  },
  {
    slug: "fuwai-hospital",
    name: "Fuwai Hospital, Chinese Academy of Medical Sciences",
    nameZh: "中国医学科学院阜外医院",
    city: "Beijing",
    category: "Specialty",
    tagline: "China's leading cardiovascular center",
    specialties: ["Cardiology", "Cardiac surgery", "Heart bypass (CABG)", "Valve surgery", "Congenital heart disease"],
    international:
      "One of the world's highest-volume heart centers; accepts international patients for complex cardiac surgery.",
    about:
      "Fuwai Hospital is China's foremost cardiovascular hospital and one of the highest-volume heart centers in the world. It performs a very large number of bypass and valve procedures each year.",
  },
  {
    slug: "tiantan-hospital",
    name: "Beijing Tiantan Hospital, Capital Medical University",
    nameZh: "首都医科大学附属北京天坛医院",
    city: "Beijing",
    category: "Specialty",
    tagline: "China's leading neurology and neurosurgery center",
    specialties: ["Neurosurgery", "Neurology", "Stroke", "Brain tumor", "Cerebrovascular disease"],
    international:
      "A national center for neurosurgery; coordinates care for international patients with complex neurological conditions.",
    about:
      "Tiantan Hospital is China's premier center for neurology and neurosurgery, handling a very high volume of brain and cerebrovascular cases.",
  },
  {
    slug: "sun-yat-sen-cancer-center",
    name: "Sun Yat-sen University Cancer Center",
    nameZh: "中山大学肿瘤防治中心",
    city: "Guangzhou",
    category: "Cancer",
    tagline: "A leading cancer center and trial site",
    specialties: ["Oncology", "Radiotherapy", "CAR-T cell therapy", "Surgical oncology", "Clinical trials"],
    international:
      "One of China's largest cancer centers; strong in clinical trials and advanced oncology.",
    about:
      "Sun Yat-sen University Cancer Center is one of China's leading cancer hospitals, known for high case volume, radiotherapy and a large clinical-trial portfolio.",
  },
  {
    slug: "jiahui-international-hospital",
    name: "Jiahui International Hospital",
    nameZh: "上海嘉会国际医院",
    city: "Shanghai",
    category: "International & private",
    tagline: "JCI-accredited, built for international patients",
    specialties: ["General medicine", "Surgery", "Oncology", "Health check-ups", "Family medicine"],
    international:
      "JCI-accredited with native English-speaking staff; the most Western-style hospital experience in China.",
    about:
      "Jiahui International Hospital in Shanghai is a JCI-accredited private hospital designed around international patients, with English-speaking physicians and a familiar, Western-style environment.",
  },
  {
    slug: "boao-lecheng-pilot-zone",
    name: "Boao Lecheng International Medical Tourism Pilot Zone",
    nameZh: "博鳌乐城国际医疗旅游先行区",
    city: "Hainan",
    category: "International & private",
    tagline: "Early access to new drugs and devices",
    specialties: ["New oncology drugs", "Advanced devices", "Cell & gene therapy", "Special-access medicines"],
    international:
      "China's special zone for medicines and devices not yet approved elsewhere in China; accessible via Hainan's medical visa-free route.",
    about:
      "Boao Lecheng is a special policy zone in Hainan where patients can legally access medicines and devices that are approved overseas but not yet available in the rest of China.",
  },
];

export function getHospital(slug: string): Hospital | undefined {
  return hospitals.find((h) => h.slug === slug);
}
