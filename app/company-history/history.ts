import { comeupInterview, comeupPreview, koreaAiAward, mathUp } from "./latest-news";

const companyArchive = "https://visual.camp/company-history/";
export const mwcBarcelona = "https://visual.camp/visualcamp-at-mwc22-in-barcelona/";

export type HistoryYear = {
  year: number;
  events: { date: string; text: string; source: string; id?: string }[];
};

export const companyHistory: HistoryYear[] = [
  {
    year: 2026,
    events: [
      comeupInterview,
      comeupPreview,
      {
        date: "2026-11-25",
        text: "VisualCamp reported supplying READ to at least 550 Korean public schools and 200 private education providers, and exporting the software to Mexico and Kazakhstan.",
        source: "https://kr.aving.net/news/articleView.html?idxno=1817371",
      },
      {
        date: "2026-11-25",
        text: "VisualCamp reported holding 20 registered patents in Korea and seven in the United States.",
        source: "https://kr.aving.net/news/articleView.html?idxno=1817371",
      },
      koreaAiAward,
      mathUp,
      {
        date: "2026-11-09",
        text: "ReadAI published the schedule for its second national literacy assessment, listing November 9 for registration and December 15 for the start of testing.",
        source: "https://readai.kr/contest",
      },
      {
        date: "2026-10-19",
        text: "VisualCamp launched Cheonjimun for students preparing for the nonfiction reading section of Korea’s college entrance exam.",
        source: "https://www.etnews.com/20261020000333",
      },
      {
        date: "2026-09-17",
        text: "VisualCamp announced plans for a 60-school Hindi reading program in Haryana and explored work in Maharashtra and Andhra Pradesh.",
        source: "https://www.prnewswire.com/apac/news-releases/visualcamp-accelerates-india-literacy-mission-expands-to-maharashtra-and-andhra-pradesh-scales-up-haryana-initiative-302880095.html",
      },
      {
        date: "2026-09-10",
        text: "VisualCamp won first place at the Upstart 26 Korea–India pitch competition in Seoul.",
        source: "https://www.prnewswire.com/apac/news-releases/visualcamp-accelerates-india-literacy-mission-expands-to-maharashtra-and-andhra-pradesh-scales-up-haryana-initiative-302880095.html",
      },
      {
        date: "2026-08-03",
        text: "VisualCamp launched ReadClass for English reading instruction. It won gold at the EDU+ Awards later in August.",
        source: "https://www.etnews.com/20260818000334",
      },
      {
        date: "2026-08-03",
        text: "VisualCamp reported receiving a letter of intent from Haryana for a reading pilot in Nuh district.",
        source: "https://www.prnewswire.com/in/news-releases/visualcamp-to-launch-ai-powered-literacy-assessment-poc-in-indian-public-schools-this-september-302839912.html",
      },
      {
        date: "2026-08",
        text: "VisualCamp reported that its reading software was in use at more than ten schools through Oxford Education Mexico.",
        source: "https://www.prnewswire.com/in/news-releases/visualcamp-to-launch-ai-powered-literacy-assessment-poc-in-indian-public-schools-this-september-302839912.html",
      },
      {
        date: "2026-05-07",
        text: "VisualCamp presented awards after its first national ReadAI literacy competition.",
        source: "https://www.etnews.com/20260508000236",
      },
      {
        date: "2026-02",
        text: "VisualCamp reported completing a literacy pilot in five government schools in Haryana, India.",
        source: "https://kr.aving.net/news/articleView.html?idxno=1817371",
      },
      {
        date: "2026-01",
        text: "VisualCamp and TIME Education C&P signed an agreement to distribute their literacy programs overseas.",
        source: "https://www.etnews.com/20260129000082",
      },
      {
        date: "2026-01",
        text: "ReadAI presented ways to use printed books with its reading software at Education Korea.",
        source: "https://m.blog.naver.com/readai/224161445933",
      },
    ],
  },
  {
    year: 2025,
    events: [
      {
        date: "2025-12-20",
        text: "An EBS documentary on reading featured ReadAI’s eye tracking technology.",
        source: "https://m.blog.naver.com/readai/224120032238",
      },
      {
        date: "2025-11-18",
        text: "Korea’s Next-Generation World-Class Product program selected READ for School.",
        source: "https://www.venturesquare.net/1015019/",
      },
      {
        date: "2025-11",
        text: "DIDAC India listed READ for School and named Infiniti Edusolution as its Indian distribution partner.",
        source: "https://didacindia.com/wp-content/uploads/2025/11/Didac-India-2025_Digital-Catalogue-1-2025.pdf#page=299",
      },
      {
        date: "2025-10",
        text: "ReadAI received a FIX Innovation Award at the Future Innovation Tech Expo in Daegu.",
        source: "https://www.venturesquare.net/1010409/",
      },
      {
        date: "2025-09",
        text: "At EdTech Korea Fair, VisualCamp demonstrated ReadAI and presented a literacy project with KERIS for students from multicultural backgrounds.",
        source: "https://m.blog.naver.com/readai/224017204541",
      },
      {
        date: "2025-08-26",
        text: "Ujeon Middle School in Jeonju used READ for School to build a reading exercise from students’ collaborative writing.",
        source: "https://m.blog.naver.com/readforschool/223993803583",
      },
      {
        date: "2025-08-05",
        text: "VisualCamp reported that more than 100 academies had adopted ReadAI within its first 100 days.",
        source: "https://www.etnews.com/20250805000128",
      },
      {
        date: "2025-07",
        text: "Techville Education’s Cheddars marketplace featured READ for School in its foundational learning collection.",
        source: "https://www.kmjournal.net/news/articleView.html?idxno=1917",
      },
      {
        date: "2025-06",
        text: "VisualCamp exhibited READ for School at NextRise in Seoul.",
        source: "https://www.kmjournal.net/news/articleView.html?idxno=1917",
      },
      {
        date: "2025-05-19",
        text: "Students at Unrim Middle School in Gwangju used the ACLA reading assessment in class.",
        source: "https://m.blog.naver.com/readforschool/223875499696",
      },
      {
        date: "2025-04-23",
        text: "READ for School won Korea’s April New Software Product Award in the multimedia and service software category.",
        source: "https://www.etnews.com/20250423000028",
      },
      {
        date: "2025-04",
        text: "READ for School received Grade 1 under Korea’s Good Software certification program.",
        source: "https://www.etnews.com/20250424000212",
      },
      {
        date: "2025-03",
        text: "VisualCamp launched ReadAI for private reading and essay-writing academies in late March.",
        source: "https://weekly.donga.com/economy/article/all/11/5857912/1",
      },
      {
        date: "2025-03-19",
        text: "READ for School introduced ACLA, its revised curriculum-based reading assessment for schools.",
        source: "https://m.blog.naver.com/readforschool/223802396124",
      },
      {
        date: "2025-03-06",
        text: "VisualCamp donated READ for School to Kyungsung University for international students learning Korean.",
        source: "https://m.etnews.com/20250307000051",
      },
      {
        date: "2025-01",
        text: "VisualCamp showed READ for School at Education Korea and briefed academy distributors on ReadAI.",
        source: "https://www.etnews.com/20250120000358",
      },
      {
        date: "2025-01",
        text: "At Bett in London, VisualCamp signed a deal with a Mexican education company to supply English-language reading software.",
        source: "https://www.newsprime.co.kr/news/article/?no=698970",
      },
    ],
  },
  {
    year: 2024,
    events: [
      {
        date: "2024-12-05",
        text: "VisualCamp presented ReadAI to academy operators at an online and in-person product briefing.",
        source: "https://www.etnews.com/20241206000182",
      },
      {
        date: "2024-12-02",
        text: "READ for School opened recruitment for teacher research groups to field-test its software.",
        source: "https://m.blog.naver.com/readforschool/223681046583",
      },
      {
        date: "2024-11-26",
        text: "The Eyedid Flutter beta supported both Android and iOS.",
        source: "https://docs.eyedid.ai/nonversioning/updates/mobile/updates-flutter/",
      },
      {
        date: "2024-11-25",
        text: "READ for School described revisions to RoCAT reports, including a reliability check and learning strategies.",
        source: "https://m.blog.naver.com/readforschool/223672006221",
      },
      {
        date: "2024-11-21",
        text: "VisualCamp and Hanoi University agreed to offer READ for School at no cost to 300 students majoring in Korean.",
        source: "https://www.etnews.com/20241122000091",
      },
      {
        date: "2024-11",
        text: "Teachers shared classroom uses of READ for School in grades three through six at an education technology practice fair.",
        source: "https://m.blog.naver.com/readforschool/223666452508",
      },
      {
        date: "2024-10-18",
        text: "VisualCamp released the first Eyedid SDK beta for iOS.",
        source: "https://docs.eyedid.ai/nonversioning/updates/mobile/updates-mobile-ios/",
      },
      {
        date: "2024-09-25",
        text: "The first Eyedid Android SDK beta became available to developers.",
        source: "https://docs.eyedid.ai/nonversioning/updates/mobile/updates-mobile-android/",
      },
      {
        date: "2024-09-03",
        text: "VisualCamp released the first desktop C++ beta of its Eyedid SDK.",
        source: "https://docs.eyedid.ai/nonversioning/updates/desktop/updates-desktop-cpp/#100-beta1",
      },
      {
        date: "2024-09",
        text: "READ for School won the KERIS President’s Award for teaching and learning innovation at the K-EdTech Contest.",
        source: "https://www.etnews.com/20240926000009",
      },
      {
        date: "2024-08-02",
        text: "VisualCamp, HappyNarae and Seoul National University signed a research agreement on children’s literacy.",
        source: "https://www.happynarae.com/happy2/connect/media_view.jsp?noticeSeq=1291",
      },
      {
        date: "2024-07-15",
        text: "VisualCamp announced the release of RoCAT, an adaptive reading assessment for schools.",
        source: "https://www.etnews.com/20240715000103",
      },
      {
        date: "2024-06-19",
        text: "VisualCamp received a presidential commendation for helping children and young adults access reading education.",
        source: "https://www.etnews.com/20240620000078",
      },
      {
        date: "2024-04-08",
        text: "VisualCamp renamed its SeeSo developer toolkit Eyedid SDK.",
        source: "https://docs.eyedid.ai/nonversioning/updates/desktop/updates-desktop-web/",
      },
      {
        date: "2024-04-02",
        text: "VisualCamp relaunched SeeSo Labs as Eyedid. Researchers could upload images or videos to study which parts drew viewers’ attention.",
        source: "https://www.prnewswire.com/news-releases/eyedid-transforming-gaze-tracking-for-enhanced-user-experience-302102388.html",
      },
      {
        date: "2024-03",
        text: "The Financial Times included VisualCamp in its annual ranking of high-growth companies in Asia-Pacific.",
        source: companyArchive,
      },
      {
        date: "2024-02-05",
        text: "Brightbell and VisualCamp announced an agreement to develop XIGHT, a service for studying customer behavior in physical stores.",
        source: "https://www.newswire.co.kr/newsRead.php?no=983778",
      },
      {
        date: "2024-02",
        text: "READ for School launched in February, bringing gaze-based reading assessment and practice into Korean classrooms.",
        source: "https://weekly.donga.com/economy/article/all/11/5857912/1",
      },
      {
        date: "2024-01",
        text: "VisualCamp exhibited at Education Korea.",
        source: "https://m.blog.naver.com/readforschool/223737098154",
      },
      {
        date: "2024",
        text: "Four middle schools in South Gyeongsang took part in a three-month evaluation of READ for School.",
        source: "https://jbedutechlab.kr/link/2025/04/23/9201e9c2-e480-4aa3-a732-f5bde9075cb6.pdf#page=8",
      },
    ],
  },
  {
    year: 2023,
    events: [
      {
        date: "2023-12",
        text: "VisualCamp received the Prime Minister’s Award at the 18th Korea Internet Awards.",
        source: companyArchive,
      },
      {
        date: "2023-09-11",
        text: "SeeSo’s Flutter SDK reached version 1.0 for Android and iOS.",
        source: "https://docs.eyedid.ai/nonversioning/updates/mobile/updates-flutter/#100",
      },
      {
        date: "2023-09-02",
        text: "A study published in Scientific Reports used SeeSo to record children’s eye movements during research on ADHD assessment at Ajou University Hospital.",
        source: "https://www.nature.com/articles/s41598-023-41654-9",
      },
      {
        date: "2023-09-01",
        text: "VisualCamp launched SeeSo Labs for eye tracking studies and heatmaps. Early users included the Catholic University of Korea, Korea National University of Education and the University of Georgia.",
        source: "https://www.newswire.co.kr/newsRead.php?no=973228",
      },
      {
        date: "2023-07-20",
        text: "SeeSo’s web SDK added mobile browser support, allowing developers to run gaze tracking in a phone browser.",
        source: "https://docs.eyedid.ai/nonversioning/updates/desktop/updates-desktop-web/#250",
      },
      {
        date: "2023-07-18",
        text: "SeeSo’s desktop C++ SDK added support for macOS.",
        source: "https://docs.eyedid.ai/nonversioning/updates/desktop/updates-desktop-cpp/#410",
      },
      {
        date: "2023-07",
        text: "SeeSo’s mobile SDKs added fixation coordinates, face information and separate measurements for each eye.",
        source: "https://docs.eyedid.ai/nonversioning/updates/mobile/updates-mobile-android/#310",
      },
      {
        date: "2023-06-15",
        text: "VisualCamp and Korea’s National Center for the Rights of the Child agreed to provide READ free to children in care and young people leaving care.",
        source: "https://www.newswire.co.kr/newsRead.php?no=968865",
      },
      {
        date: "2023-06",
        text: "At VivaTech in Paris, VisualCamp demonstrated how gaze data could inform online product recommendations and in-store displays.",
        source: "https://visual.camp/visualcamp-eye-tracking-software-at-vivatech/",
      },
      {
        date: "2023-04-01",
        text: "VisualCamp opened the public beta of READ, a Korean reading practice app that uses eye tracking.",
        source: "https://www.newswire.co.kr/newsRead.php?no=964318",
      },
      {
        date: "2023-04",
        text: "READ won the EdTech grand prize at Mobile Awards Korea.",
        source: "https://www.dizzotv.com/site/data/html_dir/2023/04/12/2023041280104.html",
      },
      {
        date: "2023-01",
        text: "SeeSo Edu received a CES 2023 Innovation Award for its use of eye tracking in education. The award was announced in November 2022.",
        source: "https://visual.camp/visualcamp-wins-ces-innovation-award-for-second-consecutive-year-for-its-eye-tracking-technology/",
      },
      {
        date: "2023",
        text: "Korea’s 1,000+ program for deep-tech startups selected VisualCamp.",
        source: companyArchive,
      },
      {
        date: "2023",
        text: "An elementary school in Seoul and a middle school in Daegu began using READ, according to teachers interviewed the following year.",
        source: "https://www.fnnews.com/news/202402150924084761",
      },
    ],
  },
  {
    year: 2022,
    events: [
      {
        date: "2022-11-28",
        text: "A Seoul National University student used SeeSo to build a gaze-controlled wheelchair prototype.",
        source: "https://www.etnews.com/20221128000190",
      },
      {
        date: "2022-11-17",
        text: "VisualCamp named Kyowon and Woongjin among the education companies licensing its eye tracking software.",
        source: "https://www.newswire.co.kr/newsRead.php?no=955676",
      },
      {
        date: "2022-10-18",
        text: "VisualCamp exhibited at the Korean pavilion at TechCrunch Disrupt in San Francisco.",
        source: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?CONTENTS_NO=1&MENU_ID=110&SITE_NO=3&bbsGbn=245&bbsSn=245&pNttSn=197924",
      },
      {
        date: "2022-10-12",
        text: "VisualCamp introduced Cashy, a U.S. cashback app that used eye tracking to learn which products caught a shopper’s attention.",
        source: "https://visual.camp/leading-eye-tracking-technology-startup-visualcamp-launches-cashback-app-cashy/",
      },
      {
        date: "2022-10",
        text: "At GITEX in Dubai, VisualCamp received the Future Innovators Award.",
        source: "https://visual.camp/visualcamp-wins-future-innovators-award-at-gitex-2022-dubai/",
      },
      {
        date: "2022-09",
        text: "VisualCamp and ACONIC agreed to pilot gaze-based shopping recommendations on ACONIC’s CONIA platform.",
        source: "https://www.newswire.co.kr/newsRead.php?no=952094",
      },
      {
        date: "2022-08-09",
        text: "VisualCamp supplied SeeSo to SKY Pediatric Clinic and announced a pre-release version of their gaze-based dyslexia screening tool.",
        source: "https://www.newswire.co.kr/newsRead.php?no=949137",
      },
      {
        date: "2022-08-08",
        text: "Millie’s Library added automatic scrolling to its gaze-controlled reader, extending its earlier hands-free page-turning feature.",
        source: "https://www.millie.town/pr/87/",
      },
      {
        date: "2022-07-15",
        text: "VisualCamp and B&VIIT Eye Center announced a joint research project on predicting myopia.",
        source: "https://www.newswire.co.kr/newsRead.php?no=948020",
      },
      {
        date: "2022-06-27",
        text: "Invest Seoul selected VisualCamp for the first cohort of its Core 100 investment promotion program.",
        source: "https://www.venturesquare.net/857827/",
      },
      {
        date: "2022-06-17",
        text: "Co-founder Jaeseung Park joined a consultation with Korea’s prime minister on investment and regulatory barriers for startups.",
        source: "https://gonggam.korea.kr/newsContentView.es?mid=a12501000000&section_id=NCCD_POLICY_TOTAL&news_id=EBC6D4014DAF4203E0540021F662AC5F",
      },
      {
        date: "2022-05-12",
        text: "VisualCamp and OmniConnect formed a consortium to offer gaze-based engagement reports for online lessons.",
        source: "https://www.newswire.co.kr/newsRead.php?no=944771",
      },
      {
        date: "2022-05-03",
        text: "i-Scream Edu’s HomeLearn AI tutor launched with a gaze-controlled game and a screen-distance alert powered by SeeSo.",
        source: "https://www.newswire.co.kr/newsRead.php?no=945016",
      },
      {
        date: "2022-04-20",
        text: "VisualCamp demonstrated its camera-based eye tracking SDK at World IT Show in Seoul.",
        source: "https://visual.camp/%eb%b9%84%ec%a3%bc%ec%96%bc%ec%ba%a0%ed%94%84-2022-%ec%9b%94%eb%93%9cit%ec%87%bc%ec%84%9c-%eb%b3%84%eb%8f%84%ec%9d%98-%ed%95%98%eb%93%9c%ec%9b%a8%ec%96%b4%ea%b0%80-%ed%95%84%ec%9a%94-%ec%97%86/",
      },
      {
        date: "2022-04-05",
        text: "SeeSo added configurable attention regions, letting developers specify the part of a screen to monitor.",
        source: "https://docs.eyedid.ai/nonversioning/updates/mobile/updates-mobile-ios/#250",
      },
      {
        date: "2022-04",
        text: "VisualCamp and SKY Pediatric Clinic agreed to develop a gaze-based screening tool for dyslexia.",
        source: "https://www.newswire.co.kr/newsRead.php?no=949137",
      },
      {
        date: "2022-04",
        text: "VisualCamp outlined how SeeSo Edu could use eye movements to analyze reading ahead of Education Korea.",
        source: "https://visual.camp/%eb%b9%84%ec%a3%bc%ec%96%bc%ec%ba%a0%ed%94%84-ai-%ea%b8%b0%eb%b0%98-%eb%8f%85%ed%95%b4-%eb%8a%a5%eb%a0%a5-%eb%b6%84%ec%84%9d-%ea%b8%b0%ec%88%a0-%ec%84%a0%eb%b4%ac/",
      },
      {
        date: "2022-04",
        text: "OmniConnect released a learning engagement prototype built with VisualCamp’s eye tracking technology.",
        source: "https://www.newswire.co.kr/newsRead.php?no=944771",
      },
      {
        date: "2022-02-28",
        text: "At MWC Barcelona, VisualCamp demonstrated gaze-controlled scrolling and selection, and showed Kimi, its screen-distance alert app for children.",
        source: mwcBarcelona,
      },
      {
        date: "2022-02",
        text: "Korea’s science ministry recognized VisualCamp under its R&D innovation product program, and the product entered the public procurement register.",
        source: "https://visual.camp/2022-ai-%ec%96%91%ec%9e%ac-%ed%97%88%eb%b8%8c-%ec%8a%a4%ed%83%80%ed%8a%b8%ec%97%85-ceo-%ec%9d%b8%ea%b3%b5%ec%a7%80%eb%8a%a5-%ea%b8%b0%eb%b0%98-%ec%8b%9c%ec%84%a0%ec%b6%94%ec%a0%81-%ec%86%8c%ed%94%84/",
      },
      {
        date: "2022-01-11",
        text: "VisualCamp introduced Kimi, an Android app that uses the front camera to alert children when their screen is too close.",
        source: "https://visual.camp/visualcamp-app-kimi/",
      },
      {
        date: "2022-01-04",
        text: "VisualCamp received U.S. patent 11,216,067 for a method of tracking gaze on a device.",
        source: "https://patents.google.com/patent/US11216067B2/en",
      },
      {
        date: "2022-01",
        text: "The SeeSo SDK received a CES 2022 Innovation Award in the software and mobile apps category, announced in November 2021.",
        source: "https://visual.camp/visualcamp-wins-ces-innovation-award-for-second-consecutive-year-for-its-eye-tracking-technology/",
      },
      {
        date: "2022",
        text: "VisualCamp reported signing a contract with a U.S. entertainment company in the second half of 2022.",
        source: "https://visual.camp/2022-ai-%ec%96%91%ec%9e%ac-%ed%97%88%eb%b8%8c-%ec%8a%a4%ed%83%80%ed%8a%b8%ec%97%85-ceo-%ec%9d%b8%ea%b3%b5%ec%a7%80%eb%8a%a5-%ea%b8%b0%eb%b0%98-%ec%8b%9c%ec%84%a0%ec%b6%94%ec%a0%81-%ec%86%8c%ed%94%84/",
      },
    ],
  },
  {
    year: 2021,
    events: [
      {
        date: "2021-11",
        text: "SeeSo placed in the top three for Frontier Digital Technologies at Singapore’s SLINGSHOT startup competition.",
        source: "https://www.prnewswire.com/news-releases/visualcamp-eye-tracking-software-seeso-placed-top-3-in-frontier-digital-technologies-at-slingshot-2021-301433390.html",
      },
      {
        date: "2021-11",
        text: "Through the SeeSo Ambassador program, VisualCamp offered free commercial licenses to independent developers and researchers.",
        source: "https://www.newswire.co.kr/newsRead.php?no=934104",
      },
      {
        date: "2021-11",
        text: "By November, VisualCamp and MegaStudy had launched an app that helped students preparing for Korea’s college entrance exam monitor their concentration.",
        source: "https://www.newswire.co.kr/newsRead.php?no=935407",
      },
      {
        date: "2021-09",
        text: "VisualCamp joined the online Korean pavilion at TechCrunch Disrupt.",
        source: "https://dream.kotra.or.kr/kotranews/cms/news/actionKotraBoardDetail.do?CONTENTS_NO=1&MENU_ID=110&SITE_NO=3&bbsGbn=245&bbsSn=245&pNttSn=191268",
      },
      {
        date: "2021-08",
        text: "VisualCamp supplied its User Status API to i-Scream Edu for HomeLearn and began work on a concentration-training service with i-Scream Kids.",
        source: "https://www.newswire.co.kr/newsRead.php?no=928493",
      },
      {
        date: "2021-06-30",
        text: "SeeSo won the GSMA Global Mobile Award for Best Mobile Innovation for Connected Living at MWC Barcelona.",
        source: "https://www.gsma.com/newsroom/press-release/gsma-reveals-winners-of-2021-glomo-awards/",
      },
      {
        date: "2021-05-17",
        text: "SeeSo SDK 2.4 added APIs for attention, drowsiness and eye blinks.",
        source: "https://docs.eyedid.ai/nonversioning/updates/desktop/updates-desktop-web/#240",
      },
      {
        date: "2021-03-26",
        text: "VisualCamp released SeeSo for web browsers and a beta SDK for Windows PCs.",
        source: "https://docs.eyedid.ai/nonversioning/updates/desktop/updates-desktop-web/#230",
      },
    ],
  },
  {
    year: 2020,
    events: [
      {
        date: "2020-12-23",
        text: "Millie’s Library announced hands-free page turning in its e-book reader using VisualCamp’s eye tracking.",
        source: "https://visual.camp/millie-integrated-visualcamps-eye-tracking-software-to-its-e-book-viewer-to-turning-the-page-with-eyes/",
      },
      {
        date: "2020-12-10",
        text: "LG Uplus added SeeSo to its U+ Chodeungnara learning app to give students attention alerts and generate learning reports.",
        source: "https://visual.camp/lg-u-education-service-integrated-visualcamps-eye-tracking-software/",
      },
      {
        date: "2020-12-02",
        text: "VisualCamp placed third at the K-Global K-Pitch startup competition.",
        source: "https://visual.camp/visualcamp-won-3rd-place-at-k-pitch-of-k-global-2020/",
      },
      {
        date: "2020-12",
        text: "VisualCamp and HM International, operator of Ktown4u, agreed to develop gaze-based shopping features.",
        source: "https://www.newswire.co.kr/newsRead.php?no=915486",
      },
      {
        date: "2020-12",
        text: "At its Hack Day, VisualCamp’s teams tested prototypes for gaze-based page turning and recommendations.",
        source: "https://visual.camp/visualcamp-2020-hackathon/",
      },
      {
        date: "2020-11-13",
        text: "VisualCamp took first place at KOTRA’s Global Open Innovation Korea pitch competition.",
        source: "https://visual.camp/visualcamp-won-1st-prize-at-global-open-innovation-korea-2020/",
      },
      {
        date: "2020-11-06",
        text: "SeeSo 2.2.0 improved gaze tracking on tablets held in landscape orientation and reduced jitter around blinks.",
        source: "https://visual.camp/seeso-2-2-0-updated-version-is-released/",
      },
      {
        date: "2020-10-15",
        text: "VisualCamp published EyeScroll and SeeSoBook demos showing how readers could scroll text or select items using their eyes.",
        source: "https://visual.camp/eye-click-eye-scrolling/",
      },
      {
        date: "2020-10-08",
        text: "Chungdahm Learning and VisualCamp agreed to develop and pilot eye tracking for live online classes.",
        source: "https://visual.camp/visualcamp-chungdahm-learning-mou/",
      },
      {
        date: "2020-09-15",
        text: "VisualCamp, Woongjin Thinkbig and Gooroomee signed an agreement to develop an online learning platform with eye tracking.",
        source: "https://visual.camp/woongjin-gooroomee/",
      },
      {
        date: "2020-08-21",
        text: "VisualCamp moved from Pangyo to the AI Yangjae Hub in Seoul.",
        source: "https://visual.camp/visualcamp_moving/",
      },
      {
        date: "2020-08-03",
        text: "VisualCamp and DoBrain announced their selection for SK’s Impact Unicorn program after building a gaze-based developmental screening prototype.",
        source: "https://visual.camp/visualcamp-and-dobrain-have-been-selected-as-sk-impact-unicorn-combined-model-contest/",
      },
      {
        date: "2020-07-22",
        text: "VisualCamp and Blaubit signed an agreement to develop eye tracking for remote exam proctoring.",
        source: "https://www.newswire.co.kr/newsRead.php?no=908246",
      },
      {
        date: "2020-07",
        text: "VisualCamp and DoBrain began clinical testing of a beta app for screening children at risk of developmental disorders.",
        source: "https://www.newswire.co.kr/newsRead.php?no=908714",
      },
      {
        date: "2020-06-17",
        text: "SeeSo 2.0 brought the mobile eye tracking SDK to Android developers and updated the iOS version.",
        source: "https://www.newswire.co.kr/newsRead.php?no=906458",
      },
      {
        date: "2020-06-01",
        text: "VisualCamp signed a distribution agreement with SK C&C to offer its mobile eye tracking software through Cloud Z.",
        source: "https://www.newswire.co.kr/newsRead.php?no=905781",
      },
      {
        date: "2020-05",
        text: "L’Oréal selected VisualCamp for partnership discussions through a Korea International Trade Association startup program.",
        source: "https://www.kita.net/board/pressData/pressDataDetail.do?no=9166",
      },
      {
        date: "2020-04-13",
        text: "VisualCamp opened the SeeSo developer portal for SDK licensing, documentation and usage management.",
        source: "https://visual.camp/seesowebsite-launching/",
      },
      {
        date: "2020-03-05",
        text: "SeeSo Web Analysis launched on iOS, letting people review their gaze paths and heatmaps while browsing mobile websites.",
        source: "https://visual.camp/gaze-web-analysis-app/",
      },
      {
        date: "2020-02",
        text: "VisualCamp and Dot agreed to develop accessible kiosks for people with disabilities.",
        source: "https://www.newswire.co.kr/newsRead.php?no=908714",
      },
      {
        date: "2020-02",
        text: "VisualCamp described advertising proof-of-concept work with Coupang and AfreecaTV to measure which parts of a screen caught viewers’ attention.",
        source: "https://visual.camp/advertisement/",
      },
      {
        date: "2020-02",
        text: "VisualCamp published an exploratory iPhone study comparing how volunteers read prose, poetry and scripts in an e-book viewer.",
        source: "https://visual.camp/e-book/",
      },
      {
        date: "2020",
        text: "VisualCamp established a U.S. corporation.",
        source: companyArchive,
      },
      {
        date: "2020",
        text: "Korea’s Ministry of SMEs and Startups named VisualCamp a rising startup.",
        source: companyArchive,
      },
      {
        date: "2020",
        text: "Visang M-Learning adopted VisualCamp’s eye tracking software in its tablet-based learning services.",
        source: "https://www.newswire.co.kr/newsRead.php?no=926611",
      },
    ],
  },
  {
    year: 2019,
    events: [
      {
        date: "2019-11-01",
        text: "By November, Konkuk University Hospital’s rehabilitation team was using VisualCamp’s VR eye tracking to research a diagnostic model for patients.",
        source: "https://www.newswire.co.kr/newsRead.php?no=896548",
      },
      {
        date: "2019-10-21",
        text: "VisualCamp won an excellence award at the World Conference on VR Industry in Nanchang, China.",
        source: "https://visual.camp/selected-as-top-10-companies-from-2019-world-conference-on-vr-industry/",
      },
      {
        date: "2019-09-17",
        text: "Korea Credit Guarantee Fund selected VisualCamp for its First Penguin program for young companies.",
        source: "https://visual.camp/visualcamp-has-selected-as-first-penguin-corporation-by-kodit/",
      },
      {
        date: "2019-09",
        text: "VisualCamp tested gaze-based shopping recommendations in a proof of concept with CJ.",
        source: "https://www.prnewswire.com/news-releases/visualcamp-releases-free-mobile-web-analysis-app-301019500.html",
      },
      {
        date: "2019-08-26",
        text: "VisualCamp received a Prime Minister’s Award at Korea’s Innovative Technology Show.",
        source: "https://visual.camp/visualcamp-honored-with-prime-minister-award-from-innovative-technology-show-2019/",
      },
      {
        date: "2019-08",
        text: "VisualCamp and a Beijing youth culture and arts foundation agreed to develop eye tracking technology for older adults’ healthcare.",
        source: "https://www.newswire.co.kr/newsRead.php?no=894167",
      },
      {
        date: "2019-07",
        text: "VisualCamp and INNOTIVE signed an agreement to develop personalized product recommendations for mobile shopping apps.",
        source: "https://visual.camp/mou-with-innotive-inc-a-shopping-mall-platform-of-korea/",
      },
      {
        date: "2019-06-24",
        text: "VisualCamp made its smartphone eye tracking SDK available for developers to download ahead of MWC Shanghai.",
        source: "https://visual.camp/mwc-shanghai-2019-review/",
      },
      {
        date: "2019-06-03",
        text: "B&VIIT Eye Center and VisualCamp agreed to research how eye movements could help screen for dyslexia and eye conditions such as strabismus.",
        source: "https://www.newswire.co.kr/newsRead.php?no=889309",
      },
      {
        date: "2019-06",
        text: "At MWC Shanghai, VisualCamp showed an infrared eye tracking module that attached to tablets and laptops.",
        source: "https://visual.camp/mwc-shanghai-2019-review/",
      },
      {
        date: "2019-04-02",
        text: "VisualCamp and Konkuk University Hospital’s rehabilitation team agreed to study VR gaze data in patients with disorders of consciousness.",
        source: "https://www.newswire.co.kr/newsRead.php?no=885963",
      },
      {
        date: "2019-04",
        text: "VisualCamp received a Prime Minister’s Award at Korea’s Impact Tech Awards.",
        source: "https://visual.camp/visualcamp-honored-with-prime-minister-award-from-innovative-technology-show-2019/",
      },
      {
        date: "2019-04",
        text: "VisualCamp adapted its eye tracking software to run on HTC’s standalone VIVE Focus headset.",
        source: "https://www.newswire.co.kr/newsRead.php?no=887299",
      },
      {
        date: "2019-02",
        text: "At MWC Barcelona, VisualCamp demonstrated how to analyze viewers’ gaze on smartphone advertisements.",
        source: "https://www.prnewswire.com/news-releases/visualcamp-unveiled-gaze-analysis-demo-for-mobile-advertisements-at-mwc-2019-300801963.html",
      },
      {
        date: "2019-02",
        text: "VisualCamp and Jangkong Media signed a contract to develop and supply a remote eye tracking module.",
        source: "https://visual.camp/mwc-shanghai-2019-review/",
      },
      {
        date: "2019-01",
        text: "At CES in Las Vegas, VisualCamp demonstrated smartphone camera eye tracking, a clip-on infrared tracker and gaze-based rendering for VR.",
        source: "https://visual.camp/ces-2019-review/",
      },
      {
        date: "2019",
        text: "VisualCamp received a V-Award at VR EXPO 2019 for its eye tracking work.",
        source: "https://visual.camp/visualcamp-takes-eye-tracking-tech-to-next-level-the-korea-times/",
      },
    ],
  },
  {
    year: 2018,
    events: [
      {
        date: "2018-12-17",
        text: "VisualCamp signed a cooperation agreement with Shenzhen’s Greenroot angel investment firm to explore eye tracking for accessible devices and digital signage in China.",
        source: "https://www.newswire.co.kr/newsRead.php?no=881257",
      },
      {
        date: "2018-12-13",
        text: "VisualCamp took third prize at Beijing’s Dongseung Cup and reached the top ten at IPIEC Global.",
        source: "https://www.newswire.co.kr/newsRead.php?no=880934",
      },
      {
        date: "2018-12-10",
        text: "VisualCamp and Shinhan Bank demonstrated a prototype ATM that users could operate with their eyes.",
        source: "https://visual.camp/shinhan-futures-lab-demoday-visualcamp-developed-gaze-controlling-atm-with-sinhan-bank/",
      },
      {
        date: "2018-12-02",
        text: "VisualCamp and Pimax signed an agreement to develop an eye tracking module for Pimax’s 8K VR headset.",
        source: "https://www.newswire.co.kr/newsRead.php?no=880139",
      },
      {
        date: "2018-11",
        text: "VisualCamp and Thirteenth Floor agreed to develop VR and mobile content using eye tracking.",
        source: "https://www.newswire.co.kr/newsRead.php?no=879832",
      },
      {
        date: "2018-10",
        text: "VisualCamp supplied eye tracking technology to ETRI for research on measuring motion sickness in VR.",
        source: "https://www.newswire.co.kr/newsRead.php?no=877933",
      },
      {
        date: "2018-09",
        text: "VisualCamp launched TrueGaze VR Analysis, a web service for designing VR studies and analyzing participants’ gaze data.",
        source: "https://visual.camp/visualcamps-gaze-data-analysis-solution-truegaze-released/",
      },
      {
        date: "2018-07-06",
        text: "VisualCamp hosted a two-day mobile eye tracking hackathon in Seoul. Participants built and demonstrated apps using its SDK.",
        source: "https://www.venturesquare.net/765739/",
      },
      {
        date: "2018-07",
        text: "VisualCamp raised US$1.5 million in Series A financing from investors including Capstone Partners and Shinhan-affiliated funds.",
        source: "https://visual.camp/visualcamp-an-eye-tracking-technology-company-has-raised-1-5-million-in-series-a-funding/",
      },
      {
        date: "2018-06",
        text: "At MWC Shanghai, VisualCamp showed people how to scroll on an iPhone 8 using only their eyes and the phone’s front camera.",
        source: "https://visual.camp/smartphone-eyetracking/",
      },
      {
        date: "2018-06",
        text: "At MWC Shanghai, VisualCamp and TUS-VR signed an agreement to commercialize mobile eye tracking in China.",
        source: "https://www.newswire.co.kr/newsRead.php?no=871501",
      },
      {
        date: "2018-05",
        text: "VisualCamp signed a Chinese sales agency agreement with Tsinghua’s TUS-VR before launching TrueGaze VR Analysis.",
        source: "https://www.newswire.co.kr/newsRead.php?no=874569",
      },
      {
        date: "2018-03-09",
        text: "VisualCamp signed a US$1.25 million supply contract with Tsinghua University’s new-technology research center.",
        source: "https://www.kicchina.org/uploadfile/2019/0316/20190316052710271.pdf#page=29",
      },
      {
        date: "2018-02",
        text: "At MWC Barcelona, VisualCamp demonstrated a standalone VR headset and reported reaching agreements to supply its eye tracking SDK to VR companies.",
        source: "https://www.newswire.co.kr/newsRead.php?no=865187",
      },
      {
        date: "2018",
        text: "VisualCamp earned Korea’s Inno-Biz certification for technology innovation.",
        source: companyArchive,
      },
    ],
  },
  {
    year: 2017,
    events: [
      {
        date: "2017-12-14",
        text: "VisualCamp and Tsinghua University’s new technology research center signed an agreement to collaborate on eye tracking in China.",
        source: "https://www.newswire.co.kr/newsRead.php?no=862010",
      },
      {
        date: "2017-12-12",
        text: "VisualCamp won first place at the K-Global China Demo Day in Shanghai for its VR eye tracking technology.",
        source: "https://visual.camp/visualcamps-eye-tracking-win-the-frist-prize-at-k-global-china-demo-day/",
      },
      {
        date: "2017-06",
        text: "Samsung’s Exynos VR III reference headset incorporated VisualCamp’s eye tracking technology.",
        source: "https://m.etnews.com/20170703000342",
      },
      {
        date: "2017",
        text: "VisualCamp received second prize from Alibaba and third prize from SoftBank.",
        source: companyArchive,
      },
      {
        date: "2017",
        text: "Korea’s Ministry of Science and ICT awarded the company a commendation.",
        source: companyArchive,
      },
    ],
  },
  {
    year: 2016,
    events: [
      {
        date: "2016-12",
        text: "VisualCamp received ₩500 million from Capstone Partners in December after a ₩200 million investment from the Korea Software Financial Cooperative in November.",
        source: "https://www.kicchina.org/uploadfile/2019/0316/20190316044024945.pdf#page=33",
      },
      {
        date: "2016-03",
        text: "VisualCamp joined the Born2Global incubator at Korea’s Startup Campus.",
        source: "https://www.prnewswire.com/news-releases/visualcamp-secures-its-place-in-red-herring-top-100-asia-award-300319173.html",
      },
      {
        date: "2016-02",
        text: "At MWC Barcelona, VisualCamp demonstrated how a VR headset could track a user’s eyes.",
        source: "https://m.etnews.com/20160223000260",
      },
      {
        date: "2016",
        text: "Red Herring selected VisualCamp for its Top 100 Asia list.",
        source: "https://m.etnews.com/20180315000154",
      },
      {
        date: "2016",
        text: "The co-founders published a study in the Smart Media Journal on measuring which advertisements people looked at inside a VR headset.",
        source: "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002154197",
      },
    ],
  },
  {
    year: 2015,
    events: [
      {
        date: "2015-09-01",
        text: "VisualCamp secured ₩200 million in seed funding from KOISRA Seed Partners.",
        source: "https://www.kicchina.org/uploadfile/2019/0316/20190316044024945.pdf#page=33",
      },
      {
        date: "2015",
        text: "VisualCamp developed software that let people type by moving their eyes.",
        source: "https://bizhankook.com/articles/19869.html",
      },
      {
        date: "2015",
        text: "VisualCamp gained venture company status and certification for its in-house research institute.",
        source: companyArchive,
      },
      {
        date: "2015",
        text: "VisualCamp demonstrated eye tracking for a mobile VR headset at DLD Tel Aviv.",
        source: "https://www.kicchina.org/uploadfile/2019/0316/20190316044024945.pdf#page=33",
      },
    ],
  },
  {
    year: 2014,
    events: [
      {
        date: "2014-11-19",
        text: "Yunchan Suk and Jaeseung Park founded VisualCamp in South Korea.",
        source: "https://www.kicchina.org/uploadfile/2019/0316/20190316044024945.pdf#page=33",
      },
    ],
  },
];
