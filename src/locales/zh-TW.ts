export default {
  meta: {
    title: '薛佾展（ShowXD）— 軟體工程師',
    description: '薛佾展（ShowXD）— 以 Python 為主要語言的軟體工程師，專注於後端與系統工程。',
  },
  profile: {
    name: '薛佾展',
    location: '台灣',
  },
  nav: {
    'label': '主要導覽',
    'skip_to_content': '跳至主要內容',
    'menu': '選單',
    'language_toggle': 'EN',
    'switch_language': '切換為英文',
    'principles': '原則',
    'work': '作品',
    'experience': '經歷',
    'toolbox': '工具',
    'beyond-code': '工作之外',
    'contact': '聯絡',
  },
  hero: {
    taglines: ['軟體工程師', 'Python 工程師', '後端與系統工程'],
    // One string: a line break would render as a stray space between Chinese sentences.
    bio: '我是一名以 Python 為主要語言的軟體工程師，專注於後端與系統工程。'
      + '工作內容涵蓋後端開發、即時影像串流、網路通訊與設備整合、伺服器部署與維運，以及自動化測試與 CI/CD。'
      + '我畢業於逢甲大學資訊工程碩士班，長期發展方向為 AI Infrastructure 與 Distributed Systems。',
    cta_work: '查看作品',
    cta_contact: '聯絡方式',
  },
  principles: {
    title: '工程原則',
    items: {
      correctness: {
        title: '正確優先於巧妙',
        description: '明顯正確的程式碼，比只是看起來厲害的程式碼更有價值。',
      },
      clarity: {
        title: '清晰優先於複雜',
        description: '複雜度必須有實際需求作為理由。',
      },
      evidence: {
        title: '證據優先於假設',
        description: '依據量測、日誌與測試做決定，而不是猜測。',
      },
      maintainability: {
        title: '可維護性優先於捷徑',
        description: '程式碼被閱讀與修改的次數，遠多於被撰寫的次數。',
      },
    },
  },
  skills: {
    title: '技術工具',
    subtitle: '實際在工作或研究中使用過的技術與工具。',
    exploring_title: '目前學習中',
    exploring_note: '正在學習的主題，尚未列為實務經驗。',
    categories: {
      languages: '程式語言',
      backend: '後端與資料庫',
      infrastructure: '基礎架構與系統',
      networking: '網路與串流',
      testing: '測試與 DevSecOps',
      ai: 'AI 與機器學習',
    },
  },
  projects: {
    title: '精選作品',
    subtitle: '來自工作、研究所研究與大學時期的作品。',
    filter_label: '依類別篩選專案',
    view_source: '原始碼',
    view_demo: '線上展示',
    categories: {
      all: '所有專案',
      work: '工作',
      research: '研究',
      academic: '學業',
      personal: '個人',
    },
    items: {
      'video-streaming': {
        description: '現職中負責的即時影像串流、網路通訊與設備整合。為保護機密資訊，不公開實作細節。',
      },
      'ai-programming-education': {
        description: '碩士研究：AI 輔助程式設計教育平台，整合自行微調的 LLM 與 Prompt Engineering，並提供線上程式撰寫及執行環境。',
      },
      'neural-network-comparison': {
        description: '與金融領域教授合作的神經網路模型比較，負責資料清洗、特徵處理、向量化及模型預測。',
      },
      'vision-transport': {
        description: '大學專題：使用 Jetson Nano 開發的視覺避障運送系統。',
      },
      'smart-security-door': {
        description: '大學專題：使用 Arduino 與伺服馬達開發的智慧安全門。',
      },
      'personal-website': {
        description: '本網站：以 Vue 3、TypeScript 與 UnoCSS 建置的中英雙語個人網站，透過 GitHub Actions 部署至 GitHub Pages。',
      },
    },
  },
  experience: {
    title: '經歷',
    subtitle: '工作與學歷。',
    types: {
      work: '工作',
      education: '學歷',
    },
    items: {
      'current-role': {
        role: 'Python 工程師',
        period: '現職',
        description: [
          'Python 軟體開發，以及後端系統開發與維護。',
          '即時影像串流、網路通訊與設備整合。',
          '伺服器部署與系統維運。',
          '自動化測試、CI/CD，以及程式碼品質與安全檢測。',
        ],
      },
      'masters': {
        role: '資訊工程碩士',
        organization: '逢甲大學',
        description: [
          '研究主題：AI 輔助程式設計教育平台，整合自行微調的 LLM 與 Prompt Engineering，並提供線上程式撰寫及執行環境。',
          '負責維護教授的 Django 網站。',
          '與金融領域教授合作進行神經網路模型比較，負責資料清洗、特徵處理、向量化及模型預測。',
        ],
      },
      'undergraduate': {
        role: '大學時期',
        description: [
          '學習 Python、JavaScript 與演算法設計；自主學習後端開發、資料庫設計及伺服器建置。',
          '參與校內程式設計競賽及 CPE；參與人工智慧研究社。',
          '牛奶產量預測競賽第三名。',
          '使用 Jetson Nano 開發視覺避障運送系統，以及使用 Arduino 與伺服馬達開發智慧安全門。',
        ],
      },
    },
  },
  beyond: {
    title: '工作之外',
    subtitle: '工程之外，我的時間通常花在：',
    items: {
      'japanese-music': '日系音樂',
      'anime': '動漫',
      'games': '遊戲',
      'travel': '旅行',
    },
  },
  contact: {
    title: '聯絡方式',
    subtitle: '可以透過 GitHub 或 LinkedIn 與我聯絡。',
    external: '在新分頁開啟',
  },
  footer: {
    built_with: '以 Vue 3、TypeScript 與 UnoCSS 建置。',
  },
}
