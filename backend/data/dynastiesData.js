/**
 * 朝代详细数据
 */
export const dynasties = [
  {
    id: "xia",
    name: "夏朝",
    period: "约前2070年-约前1600年",
    duration: "约470年",
    description: "中国历史上第一个世袭制朝代，标志着中国从原始社会进入奴隶社会",
    capital: "阳城（今河南登封）",
    territory: "黄河中下游地区，以今河南西部、山西南部为中心",
    completeness: 30,
    culture: {
      achievements: ["青铜器初步使用", "历法初创", "文字萌芽"],
      religion: "祖先崇拜、自然崇拜",
      society: "奴隶制社会初期，世袭制取代禅让制"
    },
    missingInfo: ["详细的政治制度", "经济发展状况", "文化艺术", "具体历史事件记载"]
  },
  {
    id: "shang",
    name: "商朝",
    period: "约前1600年-约前1046年",
    duration: "约554年",
    description: "中国历史上第一个有直接文字记载的王朝，甲骨文的发现证实了商朝的存在",
    capital: "殷（今河南安阳）",
    territory: "以河南为中心，势力范围北至辽宁，南达湖北，西至陕西，东至海滨",
    completeness: 45,
    culture: {
      achievements: ["甲骨文", "青铜器鼎盛", "天文历法", "丝织技术"],
      religion: "占卜祭祀、祖先崇拜、上帝崇拜",
      society: "奴隶制社会成熟期，神权与王权结合"
    },
    missingInfo: ["甲骨文详细解读", "祭祀制度细节", "手工业发展"]
  },
  {
    id: "zhou",
    name: "周朝",
    period: "约前1046年-前256年",
    duration: "约790年",
    description: "中国历史上延续时间最长的朝代，分为西周和东周，东周又分为春秋和战国",
    capital: "镐京（西周）、洛邑（东周）",
    territory: "西周时期控制黄河中下游，东周时期诸侯割据，疆域分散",
    completeness: 60,
    subPeriods: [
      { name: "西周", period: "前1046年-前771年", description: "周朝鼎盛时期，实行分封制和宗法制" },
      { name: "春秋", period: "前770年-前476年", description: "诸侯争霸，礼崩乐坏，百家争鸣开始" },
      { name: "战国", period: "前475年-前221年", description: "七雄并立，变法图强，最终秦统一六国" }
    ],
    culture: {
      achievements: ["礼乐制度", "《诗经》《周易》", "百家争鸣", "铁器使用"],
      religion: "天命观、祖先崇拜",
      society: "分封制、宗法制、井田制"
    },
    missingInfo: ["诸侯国详细历史", "百家争鸣学术细节", "民间生活记载"]
  },
  {
    id: "qin",
    name: "秦朝",
    period: "前221年-前207年",
    duration: "15年",
    description: "中国历史上第一个统一的中央集权制帝国，奠定了中国两千多年政治制度的基本格局",
    capital: "咸阳（今陕西咸阳）",
    territory: "北至长城，南至南海，东至大海，西至陇西，统一六国后疆域空前广大",
    completeness: 70,
    culture: {
      achievements: ["统一文字（小篆）", "统一度量衡", "统一货币", "修筑长城", "建造兵马俑"],
      religion: "追求长生不老，方士文化盛行",
      society: "郡县制、法家思想治国、严刑峻法"
    },
    missingInfo: ["郡县制实施细节", "焚书坑儒真相", "长城修建过程"]
  },
  {
    id: "han",
    name: "汉朝",
    period: "前202年-220年",
    duration: "405年",
    description: "继秦朝之后的大一统王朝，是中国历史上最强盛的时代之一，汉族由此得名",
    capital: "长安（西汉）、洛阳（东汉）",
    territory: "疆域东至朝鲜，西达中亚，南抵越南，北及蒙古高原",
    completeness: 75,
    subPeriods: [
      { name: "西汉", period: "前202年-8年", description: "汉高祖刘邦建立，经文景之治、汉武盛世" },
      { name: "新朝", period: "9年-23年", description: "王莽篡汉建立，推行改制失败" },
      { name: "东汉", period: "25年-220年", description: "光武帝刘秀建立，后期外戚宦官专权" }
    ],
    culture: {
      achievements: ["造纸术", "地动仪", "《史记》《汉书》", "丝绸之路", "太学"],
      religion: "儒学独尊、道教兴起、佛教传入",
      society: "三公九卿制、察举制、编户齐民"
    },
    missingInfo: ["丝绸之路贸易细节", "科技发明过程", "民族融合历程"]
  },
  {
    id: "tang",
    name: "唐朝",
    period: "618年-907年",
    duration: "289年",
    description: "中国历史上最强盛的朝代之一，政治开明、经济繁荣、文化灿烂，被誉为中国封建社会的黄金时代",
    capital: "长安（今陕西西安）",
    territory: "疆域空前辽阔，东至日本海，西达咸海，北抵贝加尔湖，南至越南",
    completeness: 80,
    culture: {
      achievements: ["唐诗", "书法绘画", "雕塑建筑", "音乐舞蹈", "科举制度完善"],
      religion: "三教并行（儒释道）",
      society: "三省六部制、科举制、均田制、府兵制"
    },
    missingInfo: ["安史之乱详细过程", "唐诗创作背景", "对外交流细节"]
  },
  {
    id: "song",
    name: "宋朝",
    period: "960年-1279年",
    duration: "319年",
    description: "经济文化高度发达的朝代，商品经济空前繁荣，科技发明众多，但军事上积弱",
    capital: "开封（北宋）、临安（南宋）",
    territory: "北宋控制中原及南方，南宋偏安江南",
    completeness: 78,
    subPeriods: [
      { name: "北宋", period: "960年-1127年", description: "赵匡胤建立，结束五代十国分裂" },
      { name: "南宋", period: "1127年-1279年", description: "靖康之变后南迁，最终被蒙古灭亡" }
    ],
    culture: {
      achievements: ["活字印刷术", "指南针应用", "火药武器", "宋词", "理学"],
      religion: "理学兴盛、禅宗发展",
      society: "重文轻武、科举扩大、市民文化兴起"
    },
    missingInfo: ["市民生活细节", "科技创新过程", "海外贸易记录"]
  },
  {
    id: "ming",
    name: "明朝",
    period: "1368年-1644年",
    duration: "276年",
    description: "最后一个由汉族建立的大一统王朝，前期国力强盛，郑和下西洋展示了强大的航海能力",
    capital: "南京（初期）、北京（永乐后）",
    territory: "疆域北至长城，南至南海，东至大海，西至嘉峪关",
    completeness: 82,
    culture: {
      achievements: ["郑和下西洋", "《永乐大典》", "长城重修", "小说戏曲繁荣"],
      religion: "理学官方化、民间宗教兴起",
      society: "内阁制度、厂卫制度、八股取士"
    },
    missingInfo: ["郑和下西洋航海日志", "内阁制度演变", "农民起义细节"]
  },
  {
    id: "qing",
    name: "清朝",
    period: "1644年-1912年",
    duration: "268年",
    description: "中国历史上最后一个封建王朝，前期康乾盛世国力强盛，后期闭关锁国导致落后挨打",
    capital: "北京",
    territory: "疆域最大时包括今中国全境、蒙古、俄罗斯远东部分地区",
    completeness: 85,
    culture: {
      achievements: ["《四库全书》", "康熙字典", "圆明园", "京剧形成"],
      religion: "儒学正统、藏传佛教受重视",
      society: "军机处、八旗制度、科举延续"
    },
    missingInfo: ["民间秘密结社", "洋务运动细节", "晚清改革尝试"]
  }
];

export function getDynastyById(id) {
  return dynasties.find(d => d.id === id);
}
