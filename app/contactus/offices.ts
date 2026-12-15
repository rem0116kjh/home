// Office details and Seoul phone numbers from https://visual.camp/contactus/
export const hqEmail = "contactus@visual.camp";

export const offices = [
  {
    city: "Seoul",
    region: "South Korea · Headquarters",
    lang: "en",
    address: ["6F, Jeongseon Building, 13 Dongsan-ro", "Seocho-gu, Seoul, Republic of Korea"],
    email: hqEmail,
  },
  {
    city: "Silicon Valley",
    region: "United States",
    lang: "en",
    address: ["3003 N 1st St, Suite 221", "San Jose, CA 95134, USA"],
    email: "jae.pyeon@visual.camp",
  },
  {
    city: "Beijing",
    region: "China",
    address: ["北京海淀区海淀西大街48号", "车库咖啡4楼"],
    lang: "zh-Hans",
    wechat: "sapereaude714",
  },
] as const;

export const hqNumbers = [
  { label: "Phone", number: "+82 70-7945-7799" },
  { label: "Mobile", number: "+82 10-8320-0714" },
  { label: "Fax", number: "0303-3447-7798" },
];
