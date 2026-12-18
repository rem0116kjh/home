export const sdkUrl = "https://sdk.eyedid.ai/";

export const classroomProducts = [
  {
    "key": "readai",
    "short": "ReadAI",
    "homepage": "https://readai.kr/",
    "video": "https://readai-public-bucket.s3.ap-northeast-2.amazonaws.com/manager-landing/videos/eyetracking.mp4",
    "videoDescription": "A moving highlight follows the reader’s gaze across a Korean passage.",
    "more": "https://readai.kr/#director-decision",
    "moreLabel": "Read academy stories in Korean",
    "edition": "For academies",
    "lesson": "Choose a student’s next book",
    "application": "Tutors review the question a student paused on alongside the answer they found. The RoCAT literacy assessment helps them explain their choice of book and reading exercise to parents.",
    "feedback": "You found “It dances.” in the text. What clues tell you how a dance can show the way?"
  },
  {
    "key": "school",
    "short": "READ for School",
    "homepage": "https://www.readfor.school/en",
    "video": "https://www.readfor.school/feature_3.mp4",
    "videoDescription": "A teacher previews a Korean reading assignment and the activities that go with it.",
    "more": "https://www.readfor.school/en/features",
    "moreLabel": "Explore classroom features",
    "edition": "For schools",
    "lesson": "Plan the next class reading lesson",
    "application": "Teachers compare the phrases students reread with the sentences they chose as the main idea. The class responses help them plan a lesson on telling a main idea from a supporting example.",
    "feedback": "You connected how long the bee waggles with how far away the flowers are."
  }
] as const;
export type EducationProduct = (typeof classroomProducts)[number];
