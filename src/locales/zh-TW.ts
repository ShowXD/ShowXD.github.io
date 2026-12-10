export default {
  lang: '中',
  profile: {
    name: '薛佾展',
    location: '台灣',
  },
  nav: {
    home: '首頁',
    about: '關於我',
    skills: '技能',
    projects: '專案',
    experience: '經歷',
    contact: '聯絡方式',
  },
  hero: {
    greeting: 'Hello，我是',
    taglines: ['軟體工程師', 'Python 工程師', '後端與系統工程'],
    bio: `我是一名以 Python 為主要語言的軟體工程師，專注於後端與系統工程。
  工作內容涵蓋後端開發、即時影像串流、網路通訊與設備整合、伺服器部署與維運，以及自動化測試與 CI/CD。
  我畢業於逢甲大學資訊工程碩士班，長期發展方向為 AI Infrastructure 與 Distributed Systems。`,
    cta_work: '查看作品',
    cta_contact: '聯絡方式',
  },
  about: {
    title: '關於我',
    subtitle: '簡單介紹一下我是誰，以及我做些什麼。',
    who_am_i: '我是誰？',
  },
  skills: {
    title: '技能',
    subtitle: '實際在工作或研究中使用過的技術與工具。',
    exploring_title: '目前學習中',
    exploring_note: '正在學習的主題，尚未列為實務經驗。',
    categories: {
      all: '全部',
      languages: '程式語言',
      backend: '後端與資料庫',
      infrastructure: '基礎架構與系統',
      networking: '網路與串流',
      testing: '測試與 DevSecOps',
      ai: 'AI 與機器學習',
    },
  },
  projects: {
    title: '專案',
    subtitle: '來自工作、研究所研究與大學時期的作品。',
    view_source: '查看原始碼',
    view_demo: '查看線上展示',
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
  contact: {
    title: '聯絡方式',
    subtitle: '歡迎隨時聯絡。',
    info_text: '可以透過 GitHub 或 LinkedIn 找到我。',
    location_label: '所在地',
    find_me_on: '找到我',
    form: {
      title: '傳送訊息',
      name: '姓名',
      email: '電子郵件',
      message: '訊息內容',
      name_placeholder: '王小明',
      email_placeholder: 'example@gmail.com',
      message_placeholder: '你的訊息...',
      submit: '送出訊息',
      submitting: '傳送中...',
      success: '訊息已送出！我會盡快回覆你。',
      error: '出現錯誤，請改由 GitHub 或 LinkedIn 聯絡我。',
      err_name: '請輸入姓名。',
      err_email: '請輸入有效的電子郵件。',
      err_message: '訊息至少需要 10 個字元。',
    },
  },
  footer: {
    built_with: '使用 Vue 3、UnoCSS &',
  },
}
