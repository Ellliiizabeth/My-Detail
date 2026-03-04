export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  description: string;
  descriptionEn: string;
  images: string[];
  link?: string;
  tags: string[];
  year: string;
}

export interface Photo {
  id: string;
  image: string;
  location: string;
  locationEn: string;
  year: string;
  orientation: 'landscape' | 'portrait';
}

import imgImage11 from '@/assets/xgt-cover.png';
import imgImage12 from "@/assets/xgt-1.png";
import imgImage13 from "@/assets/xgt-2.png";
import imgImage14 from "@/assets/xgt-3.png";
import imgImage15 from "@/assets/xgt-4.png";
import imgImage10 from "@/assets/indicator-1.png";
import imgImage16 from "@/assets/indicator-2.jpg";
import imgImage1 from '@/assets/fzzt-1.png';
import imgImage2 from '@/assets/fzzt-2.png';
import imgImage3 from '@/assets/fzzt-3.png';
import imgImage4 from '@/assets/fzzt-4.png';
import imgImage5 from "@/assets/por.png";
import imgImage6 from "@/assets/citywalk.png";
import imgImage7 from "@/assets/fact-2.png";
import imgImage8 from "@/assets/fact-1.jpg";
import imgImage9 from "@/assets/fact-3.jpg";
import imgImage17 from "@/assets/miaodong.png";
import imgImage18 from "@/assets/fleeting-cover.png";
import imgImage19 from "@/assets/fleeting-1.png";
import imgImage20 from "@/assets/fleeting-2.png";
import imgImage21 from "@/assets/Info-cover.png";
import imgImage22 from "@/assets/Info-1.png";
import imgImage23 from "@/assets/Info-2.png";
import imgImage24 from "@/assets/fleeting-3.png";
import imgImage26 from "@/assets/visual-1.png";
import imgImage27 from "@/assets/visual-2.png";
import imgImage28 from "@/assets/Key-1.png";
import imgImage29 from "@/assets/Key-2.png";
import imgImage30 from "@/assets/ycy-1.png";
import imgImage31 from "@/assets/ycy-2.png";
import imgImage32 from "@/assets/ycy-3.png";
import imgImage33 from "@/assets/miaodong-1.png";
import imgImage34 from "@/assets/drone-4.png";
import imgImage35 from "@/assets/drone-3.png";
import imgImage36 from "@/assets/drone-2.png";
import imgImage37 from "@/assets/drone-1.png";
import imgImage38 from "@/assets/EU-1.png";
import imgImage39 from "@/assets/EU-2.png";
import imgImage40 from "@/assets/EU-3.png";
import imgImage41 from "@/assets/renmin-1.png";
import imgImage42 from "@/assets/renmin-2.png";
import imgImage43 from "@/assets/haibao-2.png";
import imgImage44 from "@/assets/haibao.png";
import imgImage45 from "@/assets/ditie.png";
import imgImage46 from "@/assets/mingxinpian.png";
import imgImage47 from "@/assets/yilabao.png";
import imgImage48 from "@/assets/shouce.png";
import imgImage49 from "@/assets/menpiao.png";
import imgImage50 from "@/assets/zhuobu.png";
import imgImage51 from "@/assets/caidan.png";
import imgImage52 from "@/assets/brandpost.png";
import imgImage53 from "@/assets/brandpost2.png";
import imgImage54 from "@/assets/xcxg.png";
import imgImage55 from "@/assets/xcxg-2.png";
import imgImage56 from "@/assets/ppt.png";
import imgImage57 from "@/assets/shouce2.png";
import imgImage58 from "@/assets/xiamen1.png";
import imgImage59 from "@/assets/xiamen2.png";
import imgImage60 from "@/assets/xiamen3.png";
import imgImage61 from "@/assets/xiamen4.png";
import imgImage62 from "@/assets/xiamen5.png";
import imgImage63 from "@/assets/chengdu1.jpg";
import imgImage64 from "@/assets/chengdu2.png";
import imgImage65 from "@/assets/chengdu3.png";
import imgImage66 from "@/assets/chengdu4.png";
import imgImage67 from "@/assets/chengdu5.jpg";
import imgImage68 from "@/assets/chengdu6.jpg";

export const projectsData: Project[] = [
  // Data Story & Visualization - 按新顺序
  {
    id: 'women-in-literature',
    title: '复制粘贴女主角',
    titleEn: 'Women in Literature',
    category: 'Data Story & Visualization',
    description: '套路、市场和想象力的坍塌。利用数据分析结果，结合编辑、作者、读者三方视角，可视化呈现女频网络文学创作中，女性形象突围面临的结构化困境。',
    descriptionEn: 'Women in Literature - Data analysis and visualization of female characters in literature.',
    images: [imgImage1, imgImage2, imgImage3, imgImage4],
    link: 'https://ellliiizabeth.github.io/DataStory/',
    tags: ['Data Journalism', 'Literature', 'Gender Study'],
    year: '2025'
  },
  {
    id: 'Bouquet-for-her',
    title: '献给她的花束',
    titleEn: 'Bouquet for Her',
    category: 'Data Story & Visualization',
    description: '关于中国更年期女性抑郁症的数据新闻作品，包括一张数据海报与一张静态长图。目前中国抑郁症人群约有9500万，但关于更年期女性患者的确切统计仍是空白。通过数据可视化和信息设计，呈现这一被忽视群体的真实处境。',
    descriptionEn: 'Bouquet for her - A data journalism piece about depression among menopausal women in China. With approximately 95 million people suffering from depression in China, statistics about menopausal women remain largely absent. This project uses data visualization and information design to reveal the real situation of this overlooked group.',
    images: [imgImage11, imgImage12, imgImage13, imgImage14, imgImage15],
    tags: ['Data Journalism', 'Information Design', 'Social Issue'],
    year: '2024'
  },
  {
    id: 'infococoon',
    title: '推荐算法的内容牢笼',
    titleEn: 'Info Cocoon',
    category: 'Data Story & Visualization',
    description: '为何，如何，何解？探索社交媒体推荐算法如何影响用户的信息接收。详情请点击下方查看项目。',
    descriptionEn: 'Info cocoon - Exploring how social media recommendation algorithms affect user information reception.',
    images: [imgImage21, imgImage22, imgImage23],
    link: 'https://syy404.github.io/infofy/',
    tags: ['Data Journalism', 'Interactive Web', 'Algorithm Study'],
    year: '2024'
  },
  {
    id: 'fleeting-years',
    title: '似水与流年',
    titleEn: 'Fleeting Years',
    category: 'Data Story & Visualization',
    description: '中老年女性抑郁困境纪实。动态交互网页作品，通过可视化数据、交互叙事，呈现这一群体的结构困境。详情请点击下方查看项目。',
    descriptionEn: 'Fleeting Years - Dynamic interactive web project exploring visual narratives of time passage.',
    images: [imgImage18, imgImage19, imgImage20, imgImage24],
    link: 'https://readymag.website/u1381102247/fleeting-years/',
    tags: ['Data Journalism', 'Visual Narrative', 'Social Issue'],
    year: '2024'
  },
  {
    id: 'cgtn-interactive',
    title: '事实核查相关数据图表',
    titleEn: 'Fact-check Organisation Distribution',
    category: 'Data Story & Visualization',
    description: '(1)CGTN数据可视化交互网页项目，呈现全球南方地区事实核查组织的分布情况。 (2)伊以冲突中的关键节点网络图，展示了这一冲突中的主要角色与互动关系。',
    descriptionEn: 'Fact-check Organisation - CGTN interactive data visualization web project, presenting the distribution of fact-checking organizations in the Global South.',
    images: [imgImage7, imgImage8, imgImage9],
    link: 'https://www.therealfacthunter.com/network-diagrams-of-global-leaders-s-statements-on-isreael-iran-conflict-2025.html?clienttype=8&version=8.1.6.101&from=win32_yunguanjia&channel=00000000000000000000000013000001&privilege=&pri_extra=',
    tags: ['Interactive Design', 'Data Visualization', 'Web Design'],
    year: '2025'
  },

  // System
  {
    id: 'indicators',
    title: '智能指标推荐系统',
    titleEn: 'Intelligent Indicators Analysis System',
    category: 'System',
    description: '文献计量指标智能推荐工具，帮助研究者选择合适的评价指标。负责了该项目的设计与开发。',
    descriptionEn: 'Intelligent recommendation tool for bibliometric indicators, helping researchers choose appropriate evaluation metrics.',
    images: [imgImage10, imgImage16],
    tags: ['System Design', 'UI/UX', 'Research Tool'],
    year: '2025'
  },
  {
    id: 'visual-assets',
    title: '视觉资产管理系统',
    titleEn: 'Visual Assets Management System',
    category: 'System',
    description: '参与视觉资产管理系统的前期设计。',
    descriptionEn: 'Visual asset management system design.',
    images: [imgImage26, imgImage27],
    tags: ['System Design', 'Asset Management'],
    year: '2025'
  },
  {
    id: 'trump-ai',
    title: '关键人物分析系统-AI助手',
    titleEn: 'Government Key Figures Analysis System - AI Assistant',
    category: 'System',
    description: '为整个系统开发基于针对性数据回答用户问题的AI助手。',
    descriptionEn: 'AI assistant for analyzing questions related to key figures.',
    images: [imgImage28, imgImage29],
    tags: ['AI', 'System Design', 'Assistant Tool'],
    year: '2025'
  },
  {
    id: 'poreviewer',
    title: '可视化舆情回顾分析系统',
    titleEn: 'POReviewer: A Visualization System for Retrospective Public Opinion Analysis',
    category: 'System',
    description: '基于可视化技术的舆情回顾分析系统，帮助用户理解和分析公众舆论的演变。参与该系统和部分可视化的设计。',
    descriptionEn: 'A visualization system for retrospective public opinion analysis, helping users understand and analyze the evolution of public opinion.',
    images: [imgImage5],
    tags: ['Visualization', 'System Design', 'Public Opinion'],
    year: '2025'
  },
  {
    id: 'wewalk',
    title: '“Wewalk" CityWalk软件',
    titleEn: 'Wewalk CityWalk App',
    category: 'System',
    description: 'Citywalk信息服务平台，为城市探索者提供路线推荐和信息服务。参与该项目的初期用户调研和UI设计，获得大学生创新创业大赛北京市级立项。',
    descriptionEn: 'Citywalk information service platform providing route recommendations and information services for urban explorers. Beijing municipal-level project in the University Student Innovation and Entrepreneurship Competition.',
    images: [imgImage6],
    tags: ['UI/UX Design', 'Mobile App', 'City Exploration'],
    year: '2023'
  },


  // Social Media
  {
    id: 'Baike',
    title: '秒懂艺术',
    titleEn: 'Art at a Glance',
    category: 'Media Content',
    description: '与秒懂百科共创账号“秒懂艺术”，用AIGC技术让艺术名作复活，产出科普视频30+条，全平台获赞1.4w+。获得2026百科年度校园AIGC创作者称号。',
    descriptionEn: 'Created 30+ viral AIGC videos animating famous artworks in collaboration with Baike’s official channel. Achieved 14k+ total likes through innovative AI-driven storytelling and art education. Recognized as 2026 Campus AIGC Creator of the Year.',
    images: [imgImage33, imgImage17],
    link: 'https://v.douyin.com/YIBoxjX47R4/',
    tags: ['AIGC', 'Creative Award', 'Experimental'],
    year: '2025'
  },
  {
    id: 'ai-lab',
    title: '一尘焰',
    titleEn: 'AI Lab',
    category: 'Media Content',
    description: 'AIGC自媒体，先后合作完成了《京韵风华录》、《灯笼映岁》等多媒体获奖作品，参加2025“海浪电影周AI电影黑客松”。',
    descriptionEn: 'Collaboratively created award-winning multimedia works, blending AI technology with traditional aesthetics. Joined the 2025 Aranya Waves Film Festival as an AI Film Hackathon contestant.',
    images: [imgImage30, imgImage31, imgImage32],
    tags: ['AIGC', 'Creative Award', 'Experimental'],
    year: '2024'
  },
  {
    id: 'cgtn-drone',
    title: '真相猎手',
    titleEn: "Fact Hunter",
    category: 'Media Content',
    description: '参与CGTN旗下事实核查品牌Fact Hunter的初步搭建，面向官方网站、国际社媒（X、Facebook等）策划系列品牌内容，打造全球公信力，工作期间账号涨粉1.6w+。运用Google反搜、InformationTracer等工具进行事实核查，独立设计可视化交互图表与动态数据视频，产出12篇图文稿件，共获赞2k+，其中一篇发布于CGTN Technology。',
    descriptionEn: 'CGTN fact-checking brand. Created fact-checking content for X, Facebook, and CGTN Technology website. One article published on CGTN Technology.',
    images: [imgImage35, imgImage34, imgImage36, imgImage37],
    link: 'https://news.cgtn.com/news/2025-07-16/-China-s-Drone-Man-How-AI-manipulated-video-fooled-the-internet--1F3R5ld5gNq/p.html?clienttype=8&version=7.61.0.105&from=win32_yunguanjia&channel=00000000000000000000000013000001&privilege=&pri_extra=',
    tags: ['Social Media', 'Content Creation', 'Photo Story'],
    year: '2023'
  },
  {
    id: 'visa-free',
    title: '中国欧盟商会公众号',
    titleEn: 'European Chamber Official Account',
    category: 'Media Content',
    description: '统筹官方公众号、视频号、播客、Newsletter等多媒体内容矩阵的日常发布，负责预告剪辑、内容排版及宣传视频策划。将签证政策、经济议题等复杂信息转化为可视化数据或互动推文，提升专业内容的可读性与触达广度。定期搜集行业资讯、复盘账号互动数据，运营期间涨粉1.5w+。参与《欧盟企业在华建议书2024/25》的线下发布，协助完成活动采访、线上新闻推广与品牌传播。',
    descriptionEn: 'Visa-free series posts and data videos for European Chamber WeChat account and video channel.',
    images: [imgImage38, imgImage39, imgImage40],
    link: 'https://mp.weixin.qq.com/s/1gt6LzauOPhGlOUZr6PbKg',
    tags: ['Social Media', 'Data Video', 'WeChat'],
    year: '2024'
  },
  {
    id: 'peoples-daily',
    title: '人民日报摄影作品',
    titleEn: "Photo Series on People's Daily",
    category: 'Media Content',
    description: '参与人民网《职场半边天》《撑起广厦的人》等内容项目的拍摄与制作，两篇作品阅读量分别达16w+、18w+，后者被人民交通网、西南商报转载；独立策划并完成新华社记者专访《选择一种生命体验》，覆盖采访、拍摄全流程。',
    descriptionEn: 'Participated in planning two photo story series, The Builders of the City and Woman Who Hold Up Half the Workplace; photographed and wrote two featured character stories for each series, reaching over 300K readers and reposted by national media.',
    images: [imgImage41, imgImage42],
    link: 'https://www.peopleapp.com/rmhphotos/30043731161',
    tags: ['WeChat', 'Photography', 'Feature Story'],
    year: '2023'
  },

  // Design
  {
    id: 'graphic-design',
    title: '迎新海报',
    titleEn: 'College Post',
    category: 'Design',
    description: '为新入校学生设计的迎新海报，整合品牌视觉与信息。',
    descriptionEn: 'Welcome posters for new students, integrating brand visual identity and information.',
    images: [imgImage43],
    tags: ['Graphic Design', 'Visual Design'],
    year: '2023-2024'
  },
  {
    id: 'graphic-poster-2023',
    title: '毕业晚会海报',
    titleEn: 'Graduation Poster',
    category: 'Design',
    description: '毕业晚会活动海报与主视觉设计。',
    descriptionEn: 'Event posters and key visuals for the graduation ceremony, integrating brand visual identity and information.',
    images: [imgImage44],
    tags: ['Graphic Design', 'Poster'],
    year: '2023'
  },
  {
    id: 'material-design',
    title: '地贴',
    titleEn: 'Ditie Design',
    category: 'Design',
    description: '品牌物料与宣传品设计。',
    descriptionEn: 'Brand materials and promotional design.',
    images: [imgImage45],
    tags: ['Material Design', 'Brand'],
    year: '2023-2024'
  },
  {
    id: 'material-brochure-2023',
    title: '明信片',
    titleEn: 'Post Card',
    category: 'Design',
    description: '为产品发布设计宣传册与折页，统一视觉语言与信息结构。',
    descriptionEn: 'Designed brochures and leaflets for a product launch, unifying visual language and information hierarchy.',
    images: [imgImage46],
    tags: ['Material Design', 'Brochure'],
    year: '2023'
  },
  {
    id: 'material-poster-2024',
    title: '易拉宝',
    titleEn: 'Event Posters & Roll-ups',
    category: 'Design',
    description: '为年度活动设计主视觉海报与现场易拉宝物料。',
    descriptionEn: 'Designed key visual posters and on-site roll-up materials for the annual event.',
    images: [imgImage47],
    tags: ['Material Design', 'Poster'],
    year: '2024'
  },
  {
    id: 'material-packaging-2024',
    title: '人物手册',
    titleEn: 'Character Manual',
    category: 'Design',
    description: '为戏剧节目设计人物手册，包含人物介绍、使用说明与注意事项。',
    descriptionEn: 'Designed character manuals for theatrical programs, including character introduction, usage instructions, and precautions.',
    images: [imgImage48],
    tags: ['Material Design', 'Packaging'],
    year: '2024'
  },
  {
    id: 'brand-design',
    title: '门票',
    titleEn: 'Ticket Design',
    category: 'Design',
    description: '为活动设计门票视觉系统，整合品牌视觉与信息。',
    descriptionEn: 'Designed ticket visual system for events, integrating brand visual identity and information.',
    images: [imgImage49],
    tags: ['Brand Design', 'Visual Identity'],
    year: '2023-2024'
  },
  {
    id: 'brand-identity-2023',
    title: '桌布',
    titleEn: 'Brand Identity & Applications',
    category: 'Design',
    description: '为品牌设计桌布与应用，整合品牌视觉与信息。',
    descriptionEn: 'Designed brand wallpapers and applications to integrate brand visual identity and information.',
    images: [imgImage50],
    tags: ['Brand Design', 'Logo'],
    year: '2023'
  },
  {
    id: 'brand-guidelines-2024',
    title: '菜单',
    titleEn: 'Brand Guidelines',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage51],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  {
    id: 'brand-guidelines-2024',
    title: '品牌海报',
    titleEn: 'Brand Guidelines',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage52],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  {
    id: 'brand-guidelines-2024',
    title: '品牌海报',
    titleEn: 'Brand Guidelines',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage53],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  {
    id: 'brand-guidelines-2024',
    title: '公众号头图',
    titleEn: 'Brand Guidelines',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage54],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  {
    id: 'brand-guidelines-2024',
    title: '公众号尾图',
    titleEn: 'Brand Guidelines',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage55],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  {
    id: 'brand-guidelines-2024',
    title: '信息图表',
    titleEn: 'Brand Guidelines',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage56],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  {
    id: 'brand-guidelines-2024',
    title: '人物手册',
    titleEn: 'Character Manual',
    category: 'Design',
    description: '品牌色彩、字体与版式系统化指南文件。',
    descriptionEn: 'Systematic guidelines on brand color, typography, and layout.',
    images: [imgImage57],
    tags: ['Brand Design', 'Guidelines'],
    year: '2024'
  },
  // Photography
  {
    id: 'portrait',
    title: '人像摄影',
    titleEn: 'Portrait Photography',
    category: 'Photography',
    description: '人像摄影作品集。',
    descriptionEn: 'Portrait photography collection.',
    images: [imgImage11],
    tags: ['Photography', 'Portrait'],
    year: '2023-2024'
  },
  {
    id: 'landscape',
    title: '风光摄影',
    titleEn: 'Landscape Photography',
    category: 'Photography',
    description: '风光摄影作品集。',
    descriptionEn: 'Landscape photography collection.',
    images: [imgImage13],
    tags: ['Photography', 'Landscape'],
    year: '2023-2024'
  }
];

// Photography data - individual photos grouped by location and event
export const photosData: Photo[] = [
  // 厦门, 2025
  {
    id: 'xiamen-1',
    image: imgImage58,
    location: '厦门',
    locationEn: 'Xiamen',
    year: '2025',
    orientation: 'portrait'
  },
  {
    id: 'xiamen-2',
    image: imgImage59,
    location: '厦门',
    locationEn: 'Xiamen',
    year: '2025',
    orientation: 'landscape'
  },
  {
    id: 'xiamen-3',
    image: imgImage60,
    location: '厦门',
    locationEn: 'Xiamen',
    year: '2025',
    orientation: 'portrait'
  },
  {
    id: 'xiamen-4',
    image: imgImage61,
    location: '厦门',
    locationEn: 'Xiamen',
    year: '2025',
    orientation: 'landscape'
  },
  {
    id: 'xiamen-4',
    image: imgImage62,
    location: '厦门',
    locationEn: 'Xiamen',
    year: '2025',
    orientation: 'landscape'
  },

  // 成都, 2023
  {
    id: 'chengdu-1',
    image: imgImage63,
    location: '成都',
    locationEn: 'Chengdu',
    year: '2023',
    orientation: 'landscape'
  },
  {
    id: 'chengdu-2',
    image: imgImage64,
    location: '成都',
    locationEn: 'Chengdu',
    year: '2023',
    orientation: 'portrait'
  },
  {
    id: 'chengdu-3',
    image: imgImage65,
    location: '成都',
    locationEn: 'Chengdu',
    year: '2023',
    orientation: 'portrait'
  },
  {
    id: 'chengdu-4',
    image: imgImage66,
    location: '成都',
    locationEn: 'Chengdu',
    year: '2023',
    orientation: 'portrait'
  },
  {
    id: 'chengdu-5',
    image: imgImage67,
    location: '成都',
    locationEn: 'Chengdu',
    year: '2023',
    orientation: 'portrait'
  },
  {
    id: 'chengdu-6',
    image: imgImage68,
    location: '成都',
    locationEn: 'Chengdu',
    year: '2023',
    orientation: 'portrait'
  }
];

// Helper function to get project by ID
export const getProjectById = (id: string): Project | undefined => {
  return projectsData.find(project => project.id === id);
};

// Helper function to get projects by category
export const getProjectsByCategory = (category: string): Project[] => {
  return projectsData.filter(project => project.category === category);
};

// Helper function to get photos grouped by location and year
export const getPhotosGrouped = (): Map<string, Photo[]> => {
  const grouped = new Map<string, Photo[]>();
  
  photosData.forEach(photo => {
    const key = `${photo.location}, ${photo.year}`;
    if (!grouped.has(key)) {
      grouped.set(key, []);
    }
    grouped.get(key)!.push(photo);
  });
  
  return grouped;
};
