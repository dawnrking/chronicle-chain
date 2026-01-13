/**
 * 中国历史数据库 - 包含朝代、重要事件和待补充内容
 */

export const dynasties = [
  {
    id: "xia",
    name: "夏朝",
    period: "约前2070年-约前1600年",
    description: "中国历史上第一个世袭制朝代",
    emperors: ["大禹", "启", "太康", "仲康", "相", "少康", "杼", "槐", "芒", "泄", "不降", "扃", "廑", "孔甲", "皋", "发", "桀"],
    capital: "阳城（今河南登封）",
    completeness: 30,
    missingInfo: ["详细的政治制度", "经济发展状况", "文化艺术", "具体历史事件记载"]
  },
  {
    id: "shang",
    name: "商朝",
    period: "约前1600年-约前1046年",
    description: "中国历史上第一个有直接文字记载的王朝",
    emperors: ["商汤", "太丁", "外丙", "中壬", "太甲", "沃丁", "太庚", "小甲", "雍己", "太戊", "中丁", "外壬", "河亶甲", "祖乙", "祖辛", "沃甲", "祖丁", "南庚", "阳甲", "盘庚", "小辛", "小乙", "武丁", "祖庚", "祖甲", "廪辛", "康丁", "武乙", "文丁", "帝乙", "帝辛"],
    capital: "殷（今河南安阳）",
    completeness: 45,
    missingInfo: ["甲骨文详细解读", "祭祀制度细节", "手工业发展"]
  },
  {
    id: "zhou",
    name: "周朝",
    period: "约前1046年-前256年",
    description: "中国历史上延续时间最长的朝代",
    subPeriods: ["西周", "东周（春秋战国）"],
    keyFigures: ["周文王", "周武王", "周公旦", "孔子", "老子", "孟子", "庄子", "韩非子"],
    capital: "镐京、洛邑",
    completeness: 60,
    missingInfo: ["诸侯国详细历史", "百家争鸣学术细节", "民间生活记载"]
  },
  {
    id: "qin",
    name: "秦朝",
    period: "前221年-前207年",
    description: "中国历史上第一个统一的中央集权制帝国",
    emperors: ["秦始皇嬴政", "秦二世胡亥", "秦王子婴"],
    capital: "咸阳",
    completeness: 70,
    missingInfo: ["郡县制实施细节", "焚书坑儒真相", "长城修建过程"]
  },
  {
    id: "han",
    name: "汉朝",
    period: "前202年-220年",
    description: "继秦朝之后的大一统王朝，分为西汉和东汉",
    subPeriods: ["西汉", "新朝", "东汉"],
    keyFigures: ["刘邦", "刘彻", "王莽", "刘秀", "班固", "张衡", "蔡伦"],
    capital: "长安、洛阳",
    completeness: 75,
    missingInfo: ["丝绸之路贸易细节", "科技发明过程", "民族融合历程"]
  },
  {
    id: "tang",
    name: "唐朝",
    period: "618年-907年",
    description: "中国历史上最强盛的朝代之一",
    emperors: ["李渊", "李世民", "李治", "武则天", "李隆基", "李亨"],
    capital: "长安",
    completeness: 80,
    missingInfo: ["安史之乱详细过程", "唐诗创作背景", "对外交流细节"]
  },
  {
    id: "song",
    name: "宋朝",
    period: "960年-1279年",
    description: "经济文化高度发达的朝代",
    subPeriods: ["北宋", "南宋"],
    keyFigures: ["赵匡胤", "王安石", "苏轼", "岳飞", "朱熹"],
    capital: "开封、临安",
    completeness: 78,
    missingInfo: ["市民生活细节", "科技创新过程", "海外贸易记录"]
  },
  {
    id: "ming",
    name: "明朝",
    period: "1368年-1644年",
    description: "最后一个由汉族建立的大一统王朝",
    emperors: ["朱元璋", "朱棣", "朱厚照", "朱翊钧", "朱由检"],
    capital: "南京、北京",
    completeness: 82,
    missingInfo: ["郑和下西洋航海日志", "内阁制度演变", "农民起义细节"]
  },
  {
    id: "qing",
    name: "清朝",
    period: "1644年-1912年",
    description: "中国历史上最后一个封建王朝",
    emperors: ["努尔哈赤", "皇太极", "顺治", "康熙", "雍正", "乾隆", "嘉庆", "道光", "咸丰", "同治", "光绪", "宣统"],
    capital: "北京",
    completeness: 85,
    missingInfo: ["民间秘密结社", "洋务运动细节", "晚清改革尝试"]
  }
];

// 历史事件待补充列表
export const pendingEvents = [
  {
    id: "event_001",
    dynasty: "qin",
    title: "焚书坑儒的真相",
    description: "秦始皇焚书坑儒事件的具体过程和影响",
    difficulty: "hard",
    reward: 50,
    hints: ["涉及李斯建议", "坑杀的主要是方士", "焚烧的书籍类型"],
    status: "pending"
  },
  {
    id: "event_002",
    dynasty: "han",
    title: "张骞出使西域",
    description: "张骞两次出使西域的详细经历",
    difficulty: "medium",
    reward: 30,
    hints: ["第一次出使被匈奴扣留", "带回葡萄、苜蓿等作物", "开辟丝绸之路"],
    status: "pending"
  },
  {
    id: "event_003",
    dynasty: "tang",
    title: "玄奘西行取经",
    description: "玄奘法师西行取经的真实历程",
    difficulty: "medium",
    reward: 35,
    hints: ["历时17年", "途经110个国家", "带回佛经657部"],
    status: "pending"
  },
  {
    id: "event_004",
    dynasty: "song",
    title: "活字印刷术发明",
    description: "毕昇发明活字印刷术的过程和影响",
    difficulty: "easy",
    reward: 20,
    hints: ["泥活字", "北宋庆历年间", "比欧洲早400年"],
    status: "pending"
  },
  {
    id: "event_005",
    dynasty: "ming",
    title: "郑和下西洋",
    description: "郑和七次下西洋的航海记录",
    difficulty: "hard",
    reward: 60,
    hints: ["船队规模", "到达非洲东海岸", "外交与贸易"],
    status: "pending"
  }
];

// 历史人物待补充
export const pendingFigures = [
  {
    id: "figure_001",
    name: "墨子",
    dynasty: "zhou",
    description: "墨家学派创始人，主张兼爱非攻",
    missingInfo: ["生平详细经历", "墨家机关术", "与儒家辩论"],
    reward: 40
  },
  {
    id: "figure_002",
    name: "祖冲之",
    dynasty: "nan_bei",
    description: "南北朝时期著名数学家、天文学家",
    missingInfo: ["圆周率计算方法", "大明历编制过程", "机械发明"],
    reward: 35
  },
  {
    id: "figure_003",
    name: "沈括",
    dynasty: "song",
    description: "北宋科学家，著有《梦溪笔谈》",
    missingInfo: ["科学实验记录", "发现磁偏角过程", "地质学观察"],
    reward: 45
  }
];

// 获取朝代信息
export function getDynastyById(id) {
  return dynasties.find(d => d.id === id);
}

// 获取待补充事件
export function getPendingEventsByDynasty(dynastyId) {
  return pendingEvents.filter(e => e.dynasty === dynastyId);
}

// 获取所有待补充内容
export function getAllPendingContent() {
  return {
    events: pendingEvents.filter(e => e.status === "pending"),
    figures: pendingFigures
  };
}
