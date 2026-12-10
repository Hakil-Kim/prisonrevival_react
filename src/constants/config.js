export const CONFIG = {
  // 홈 화면 팝업 설정 (노출 여부 및 내용)
  popup: {
    enabled: true, // 팝업 노출 여부 (true: 표시, false: 미표시)
    id: "homeless_outreach_20261210", // 팝업 고유 ID ('오늘 하루 보지 않기' 스토리지 키로 사용)
    imageSrc: "/images/notice/homeless_outreach_20261210.jpg",
    altText: "프리즌 리바이벌 홈리스 아웃리치 나눔 안내 포스터",
    linkUrl: "/notice/general?id=m1210gen01", // 클릭 시 이동 링크 (내부 경로 또는 https:// 외부 링크 지원)
    linkButtonText: "공지 상세보기 ➔"
  },
  currentMonthWeeks: 4,
  mainVideoId: "oG_jy34D42M",
  bibleReadingLink: {
    ko: "https://file.prisonrevival.org/homepage/bible_reading_plan_ko.pdf",
    en: "https://file.prisonrevival.org/homepage/bible_reading_plan.pdf"
  },
  evangelismLink: "https://file.prisonrevival.org/homepage/260620_PRISON_%E1%84%8C%E1%85%A5%E1%86%AB%E1%84%83%E1%85%A9%E1%84%91%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AF_%E1%84%92%E1%85%A1%E1%86%AB%E1%84%80%E1%85%AE%E1%86%A8%E1%84%8B%E1%85%A5.pdf",
  lordPrayerCreedLink: "",

  // 주차별 고정 묵상 링크
  devotionalLinks: {
    week1: {
      ko: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      en: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      zh: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      es: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      pt: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      tl: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing"
    },
    week2: {
      ko: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      en: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      zh: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      es: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      pt: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      tl: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing"
    },
    week3: {
      ko: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      en: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      zh: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      es: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      pt: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      tl: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing"
    },
    week4: {
      ko: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      en: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      zh: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      es: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      pt: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing",
      tl: "https://drive.google.com/file/d/1MkPRFdtaMldB0v0oXJhx_U_KsgiL2l4m/view?usp=sharing"
    }
  },

  // 날짜별 묵상 링크 데이터
  weeklyMeditationLinks: {},

  youtubeLinks: {
    shorts: "https://www.youtube.com/@PrisonRevival/shorts",
    intro: "https://youtu.be/oG_jy34D42M?si=3NAyzb4s9bjkmnjU",
    anniversary: "https://youtu.be/qiTprhhuOSs?si=RQMHR9R1iV50CaZo",
    meditation: "https://www.youtube.com/playlist?list=PLY8ptMzVZp7V4DslzbPFEsJA73cu5hvcX",
    inside: "https://www.youtube.com/playlist?list=PLY8ptMzVZp7V4DWZ4Zn5EpKohvzgGCIkV",
    angeltree: "https://www.youtube.com/playlist?list=PLY8ptMzVZp7VbyoLKBaEJV0XkCLp2PTzQ"
  },

  introLinks: {
    press: {
      lawToday: "https://www.lawtoday.co.kr/news/articleView.html?idxno=321",
      goodNews: "https://www.goodnews1.com/news/articleView.html?idxno=441689"
    },
    partners: {
      eunice: "https://eunice825.com",
      samintl: "https://samintl.net",
      iseum: "https://www.iseum.or.kr",
      godpeople: "https://cnts.godpeople.com",
      kyujang: "https://www.kyujang.com",
      jusomang: "https://www.youtube.com/@%EC%98%81%EB%93%B1%ED%8F%AC%EB%AC%B4%EB%A3%8C%EA%B8%89%EC%8B%9D/videos",
      thunder: "http://www.jing.co.kr",
      alliance: "https://prisonalliance.org",
      fellowship: "https://www.prisonfellowship.org",
      omked: "https://komked.org"
    }
  },

  volunteerGuideLinks: {
    kakaoSupport: "http://pf.kakao.com/_ptYAG/chat",
    chatRooms: {
      main: "https://invite.kakao.com/tc/AP7EYFnhfD",
      prayer: "https://invite.kakao.com/tc/ywidwLqV80",
      meditation: "https://invite.kakao.com/tc/OXPpjmI2Qf"
    }
  },

  videoGuides: [
    { id: "v1", titleKey: "guideTitle1", videoId: "videoId1" },
    { id: "v2", titleKey: "guideTitle2", videoId: "videoId2" },
    { id: "v3", titleKey: "guideTitle3", videoId: "videoId3" },
    { id: "v4", titleKey: "guideTitle4", videoId: "videoId4" },
    { id: "v5", titleKey: "guideTitle5", videoId: "videoId5" },
    { id: "v6", titleKey: "guideTitle6", videoId: "videoId6" },
    { id: "v7", titleKey: "guideTitle7", videoId: "videoId7" }
  ],

  contactManagers: [
  {
    "roleKey": "managerRole1",
    "nameKey": "managerName1",
    "kakao": "Prisonrevival",
    "email": "21davidoh@gmail.com",
    "phone": "+82-10-5137-8822",
    "phoneNoteKey": "contactPhoneNote"
  },
  {
    "roleKey": "managerRole2",
    "nameKey": "managerName2",
    "kakao": "labella76",
    "email": "labella76@daum.net",
    "phone": "+82-10-2634-4656",
    "phoneNoteKey": "contactPhoneNote"
  },
  {
    "roleKey": "managerRole3",
    "nameKey": "managerName3",
    "kakao": "youngestddal",
    "email": "ckdm0222@naver.com"
  },
  {
    "roleKey": "managerRole4",
    "nameKey": "managerName4",
    "kakao": "ysol0109",
    "email": "mydog0109@naver.com"
  },
  {
    "roleKey": "managerRole5",
    "nameKey": "managerName5",
    "kakao": "grenge",
    "email": "grenge@hanmail.net"
  },
  {
    "roleKey": "managerRole6",
    "nameKey": "managerName6",
    "kakao": "issue0414",
    "email": "cosmosab2000@gmail.com"
  },
  {
    "roleKey": "managerRole7",
    "nameKey": "managerName7",
    "kakao": "0503cchang@hanmail.net",
    "email": "0503cchang@hanmail.net"
  },
  {
    "roleKey": "managerRole8",
    "nameKey": "managerName8",
    "kakao": "luvsoovin",
    "email": "hjinsbin@gmail.com"
  },
  {
    "roleKey": "managerRole9",
    "nameKey": "managerName9",
    "kakao": "hyunna97",
    "email": "cjuyeon33@nate.com"
  },
  {
    "roleKey": "managerRole10",
    "nameKey": "managerName10",
    "kakao": "loveg8413@naver.com",
    "email": "loveg8413@naver.com"
  },
  {
    "roleKey": "managerRole11",
    "nameKey": "managerName11",
    "kakao": "hakil.kim@kakao.com",
    "email": "hakil.kim@gmail.com"
  },
  {
    "roleKey": "managerRole12",
    "nameKey": "managerName12",
    "kakao": "rladmstjs76@gmail.com",
    "email": "lglory@naver.com"
  },
  {
    "roleKey": "managerRole13",
    "nameKey": "managerName13",
    "kakao": "ginjloveg",
    "email": "ginjloveg@hanmail.net"
  },
  {
    "roleKey": "managerRole14",
    "nameKey": "managerName14",
    "kakao": "yio0822",
    "email": "yio0822@naver.com"
  },
  {
    "roleKey": "managerRole15",
    "nameKey": "managerName15",
    "kakao": "deuk1004",
    "email": "sunny@calebmission.com"
  },
  {
    "roleKey": "managerRole16",
    "nameKey": "managerName16",
    "kakao": "heetamin22",
    "email": "Upfly0505@gmail.com"
  }
]};

