const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
const yearEl = document.getElementById('year');
const revealItems = document.querySelectorAll('.reveal');
const langToggle = document.querySelector('.lang-toggle');
const descriptionMeta = document.querySelector('meta[name="description"]');

const translations = {
  zh: {
    title: '知新星 | 一站式涉外知识产权智能服务平台',
    description: '知新星为企业提供涉外知识产权、品牌出海、海外市场拓展与科创项目服务，助力企业全球化布局。',
    menuAria: '打开菜单',
    brand: 'IPNOVA 知新星',
    navAbout: '公司概览',
    navModules: '服务模块',
    navCases: '客户案例',
    navFaq: '常见问题',
    navContact: '联系我们',
    heroKicker: 'IPNOVA PRODUCT MANUALS',
    heroTitle: '让全球商业无界，让中国知识产权立足世界',
    heroDesc: '知新星是一站式涉外知识产权智能服务平台，围绕“获权、用权、维权”与企业出海全生命周期需求，提供可落地、可执行、可复盘的国际化服务方案。',
    heroBtnPrimary: '咨询全球服务',
    heroBtnGhost: '查看四大模块',
    metricTitle: '关键能力数据',
    metric1Value: '68 国',
    metric1Label: '领事馆资源覆盖',
    metric2Value: '近 40 国',
    metric2Label: '本土商协会链接',
    metric3Value: '500+',
    metric3Label: '行业龙头服务经验',
    metric4Value: '1 小时内',
    metric4Label: '全球快速问题响应',
    aboutKicker: '公司概览',
    aboutTitle: '国际化专业团队 + AI 智能平台 + 全球服务网络',
    aboutCard1Title: '平台定位',
    aboutCard1Desc: '知新星是“青岛市跨境电商优秀服务商”“青岛市中小企业服务中心服务商”，以国际国内资源协同与专业团队能力，赋能企业全球化布局与品牌拓展。',
    aboutCard2Title: '全球布局',
    aboutCard2Desc: '团队与分支机构覆盖中国（青岛、广州、北京、济南、潍坊、合肥）以及意大利、英国、法国、美国、马来西亚、新加坡、葡萄牙、巴西。',
    aboutCard3Title: '服务成果',
    aboutCard3Desc: '已为海信、海尔卡奥斯、科捷智能、酷特、辛化集团等 500+ 企业提供服务，并参与多地政府专精特新与小巨人企业赋能工作。',
    advTitle: '公司优势',
    adv1: '一站式知识产权体系服务',
    adv2: '全链条知识产权服务能力',
    adv3: '全球服务网络与国际顶尖专家团队',
    adv4: 'AI 智能化平台驱动高标准项目交付',
    modulesKicker: '四大服务模块',
    modulesTitle: '从知识产权保护到全球市场拓展的一体化服务',
    m1Title: '涉外知识产权服务',
    m1Desc: '通过获权、用权、维权三维体系，覆盖专利、商标、著作权全球注册、风险排查、成果转化与维权。',
    m2Title: '品牌出海服务',
    m2Desc: '覆盖 ODI 备案、公司设立、资质认证、海外考察、政策咨询与培训，缩短企业出海落地周期。',
    m3Title: '海外市场拓展服务',
    m3Desc: '依托全球政商资源与采购对接能力，提供国际市场调研、精准买家链接、人才交流引进等实战服务。',
    m4Title: '科创项目服务',
    m4Desc: '基于“政策精准匹配 + 全流程服务”模式，提供政策精解、规划导航、项目申报与效能评估。',
    casesKicker: '客户案例',
    casesTitle: '以结果为导向的实战交付能力',
    case1Title: '智能科技上市公司',
    case1Desc: '完成全球知识产权战略实施，并通过科创项目咨询助力客户申报国家级专精特新等资质。',
    case2Title: '饰品出口领军企业',
    case2Desc: '搭建分级知识产权保护模型与商业秘密保护体系，提升高频上新场景下的维权效率与风险控制能力。',
    case3Title: '国家级科研院所',
    case3Desc: '重构成果转化路径，推动技术成果交易价值显著提升，形成“评估-测试-对焦-成交”闭环。',
    case4Title: '337 与 TRO 危机应对项目',
    case4Desc: '通过 48-72 小时跨境联动响应与法律反制组合策略，帮助客户恢复平台运营并降低商业损失。',
    faqKicker: '常见问题',
    faqTitle: '企业最关心的三件事',
    faq1Q: 'Q1: 你们适合哪些企业？',
    faq1A: '适用于有出海规划、正在海外拓展、或已遇到知识产权风险与市场准入挑战的成长型与龙头企业。',
    faq2Q: 'Q2: 是否可以按阶段合作？',
    faq2A: '可以。可从单项服务切入，再扩展到“知识产权 + 市场拓展 + 科创项目”组合，匹配企业不同发展周期。',
    faq3Q: 'Q3: 项目响应速度如何？',
    faq3A: '提供全球 1 小时内快速问题响应机制，重大跨境风险场景可启动多地团队联动与应急策略。',
    contactKicker: '联系知新星',
    contactTitle: '客户支持与联系方式',
    contactAddr: '青岛总部：山东省青岛市李沧区巨峰路 176 号信联天地 3 号楼 2310 室',
    contactEmailLabel: '客服邮箱：',
    contactWechat: '微信公众号：知新星',
    contactBtn: '发送合作需求',
    copyrightPrefix: '©',
    copyrightName: '知新星 IPNOVA. All rights reserved.',
    footerSlogan: 'Make every innovative action generate value.'
  },
  en: {
    title: 'IPNOVA | Global IP and Cross-Border Innovation Services',
    description: 'IPNOVA provides foreign-related IP, global brand expansion, overseas market development, and innovation project services for international growth.',
    menuAria: 'Open menu',
    brand: 'IPNOVA',
    navAbout: 'Company',
    navModules: 'Services',
    navCases: 'Cases',
    navFaq: 'FAQ',
    navContact: 'Contact',
    heroKicker: 'IPNOVA PRODUCT MANUALS',
    heroTitle: 'Borderless Global Business, Stronger Chinese IP Worldwide',
    heroDesc: 'IPNOVA is a one-stop intelligent service platform for foreign-related intellectual property. We support the full lifecycle of global expansion with actionable strategies across rights acquisition, utilization, and protection.',
    heroBtnPrimary: 'Consult Now',
    heroBtnGhost: 'View 4 Modules',
    metricTitle: 'Core Capability Metrics',
    metric1Value: '68 Countries',
    metric1Label: 'Consulate Resource Coverage',
    metric2Value: 'Nearly 40',
    metric2Label: 'Local Chamber Networks',
    metric3Value: '500+',
    metric3Label: 'Leading Enterprise Clients',
    metric4Value: 'Within 1 Hour',
    metric4Label: 'Global Rapid Response',
    aboutKicker: 'Company Profile',
    aboutTitle: 'International Teams + AI Platform + Global Service Network',
    aboutCard1Title: 'Who We Are',
    aboutCard1Desc: 'IPNOVA is recognized as an outstanding cross-border e-commerce and SME service provider in Qingdao, empowering global growth through professional teams and integrated resources.',
    aboutCard2Title: 'Global Presence',
    aboutCard2Desc: 'Our teams and branches operate across China (Qingdao, Guangzhou, Beijing, Jinan, Weifang, Hefei), as well as Italy, the UK, France, the US, Malaysia, Singapore, Portugal, and Brazil.',
    aboutCard3Title: 'Track Record',
    aboutCard3Desc: 'We have served 500+ leading enterprises, including Hisense, Haier COSMOPlat, and others, while supporting multiple government programs for specialized SME development.',
    advTitle: 'Key Advantages',
    adv1: 'One-stop IP system services',
    adv2: 'Full-chain IP service capabilities',
    adv3: 'Global network with top international experts',
    adv4: 'AI-enabled delivery with high standards',
    modulesKicker: 'Four Service Modules',
    modulesTitle: 'Integrated Services from IP Protection to Global Market Growth',
    m1Title: 'Foreign-Related IP Services',
    m1Desc: 'A three-dimensional framework of acquisition, utilization, and enforcement, covering global patent, trademark, and copyright registration, risk checks, conversion, and rights defense.',
    m2Title: 'Global Brand Expansion',
    m2Desc: 'End-to-end support including ODI filing, company setup, qualification certification, overseas visits, policy consulting, and training to accelerate market entry.',
    m3Title: 'Overseas Market Development',
    m3Desc: 'Leveraging global government and business resources to provide market research, buyer matching, procurement connections, and international talent exchange.',
    m4Title: 'Innovation Project Services',
    m4Desc: 'Policy-matching plus full-process execution, including policy interpretation, roadmap planning, project application, and performance evaluation.',
    casesKicker: 'Client Cases',
    casesTitle: 'Execution Built Around Measurable Results',
    case1Title: 'Listed Intelligent Tech Company',
    case1Desc: 'Implemented global IP strategy and supported innovation project applications for national-level specialized enterprise recognition.',
    case2Title: 'Leading Accessories Exporter',
    case2Desc: 'Built a tiered IP protection model and trade secret system to improve enforcement efficiency in high-frequency product launch scenarios.',
    case3Title: 'National Research Institute',
    case3Desc: 'Redesigned commercialization pathways and significantly improved transaction value through an assessment-to-deal process.',
    case4Title: 'Section 337 & TRO Crisis Response',
    case4Desc: 'Activated 48-72 hour cross-border legal response mechanisms to restore platform operations and reduce business losses.',
    faqKicker: 'FAQ',
    faqTitle: 'Three Questions Enterprises Ask Most',
    faq1Q: 'Q1: Which companies are best suited for your services?',
    faq1A: 'Growth-stage and leading enterprises planning global expansion, entering overseas markets, or facing IP and market-entry risks.',
    faq2Q: 'Q2: Can we cooperate in phases?',
    faq2A: 'Yes. You can start with a single service and scale to a combined model of IP, market development, and innovation project support.',
    faq3Q: 'Q3: How fast is your response?',
    faq3A: 'We provide rapid response within one hour globally, with multi-region emergency coordination for major cross-border risks.',
    contactKicker: 'Contact IPNOVA',
    contactTitle: 'Customer Support & Contact',
    contactAddr: 'Qingdao HQ: Room 2310, Building 3, Xinlian Tiandi, No.176 Jufeng Road, Licang District, Qingdao, Shandong, China',
    contactEmailLabel: 'Email: ',
    contactWechat: 'WeChat Official Account: 知新星',
    contactBtn: 'Send Inquiry',
    copyrightPrefix: '©',
    copyrightName: 'IPNOVA. All rights reserved.',
    footerSlogan: 'Make every innovative action generate value.'
  }
};

function applyLanguage(lang) {
  const activeLang = translations[lang] ? lang : 'zh';
  const dict = translations[activeLang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.dataset.i18nAriaLabel;
    if (dict[key]) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  if (descriptionMeta && dict.description) {
    descriptionMeta.setAttribute('content', dict.description);
  }

  if (dict.title) {
    document.title = dict.title;
  }

  document.documentElement.lang = activeLang === 'zh' ? 'zh-CN' : 'en';
  if (langToggle) {
    langToggle.textContent = activeLang === 'zh' ? 'EN' : '中文';
    langToggle.setAttribute('aria-label', activeLang === 'zh' ? 'Switch to English' : '切换到中文');
  }

  localStorage.setItem('siteLang', activeLang);
}

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const current = localStorage.getItem('siteLang') || 'zh';
    applyLanguage(current === 'zh' ? 'en' : 'zh');
  });
}

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

applyLanguage(localStorage.getItem('siteLang') || 'zh');
