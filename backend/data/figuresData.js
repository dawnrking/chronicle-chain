/**
 * 历史人物详细数据（非帝王）
 */
export const figures = [
  // 思想家
  {
    id: "figure_kongzi",
    name: "孔子",
    dynasty: "zhou",
    period: "前551年-前479年",
    category: "思想家",
    title: "至圣先师",
    birthplace: "鲁国陬邑（今山东曲阜）",
    biography: "孔子，名丘，字仲尼，春秋时期鲁国人，中国古代伟大的思想家、教育家，儒家学派创始人。他创办私学，有弟子三千，贤者七十二人。晚年整理《诗》《书》《礼》《乐》《易》《春秋》六经，其言行被弟子记录为《论语》。",
    achievements: [
      { title: "创立儒学", description: "创立儒家学派，提出仁、义、礼、智、信等核心思想" },
      { title: "开创私学", description: "打破贵族垄断教育的局面，开创私人办学先河" },
      { title: "整理六经", description: "整理《诗》《书》《礼》《乐》《易》《春秋》，传承文化" },
      { title: "周游列国", description: "周游列国十四年，宣传政治主张" }
    ],
    quotes: [
      "学而时习之，不亦说乎",
      "己所不欲，勿施于人",
      "三人行，必有我师焉",
      "知之为知之，不知为不知，是知也"
    ],
    influence: "孔子是中国历史上最伟大的思想家之一，儒学成为中国两千多年的主流思想，对东亚文化圈产生深远影响。",
    relatedFigures: ["颜回", "子贡", "子路", "曾子", "孟子"],
    status: "verified"
  },
  {
    id: "figure_laozi",
    name: "老子",
    dynasty: "zhou",
    period: "约前571年-前471年",
    category: "思想家",
    title: "道家始祖",
    birthplace: "楚国苦县（今河南鹿邑）",
    biography: "老子，姓李名耳，字聃，春秋时期楚国人，道家学派创始人。曾任周朝守藏室之史（图书馆馆长）。晚年骑青牛西出函谷关，应关令尹喜之请著《道德经》五千言，后不知所终。",
    achievements: [
      { title: "创立道家", description: "创立道家学派，提出道法自然、无为而治等思想" },
      { title: "著《道德经》", description: "著《道德经》五千言，是道家经典" },
      { title: "影响后世", description: "道家思想对中国哲学、宗教、文化产生深远影响" }
    ],
    quotes: [
      "道可道，非常道；名可名，非常名",
      "上善若水",
      "天下难事，必作于易；天下大事，必作于细",
      "知人者智，自知者明"
    ],
    influence: "老子是道家学派创始人，《道德经》是中国历史上最伟大的哲学著作之一，对中国乃至世界哲学产生深远影响。",
    relatedFigures: ["庄子", "尹喜"],
    status: "verified"
  },
  {
    id: "figure_mozi",
    name: "墨子",
    dynasty: "zhou",
    period: "约前468年-前376年",
    category: "思想家",
    title: "墨家始祖",
    birthplace: "鲁国（一说宋国）",
    biography: "墨子，名翟，春秋战国之际思想家，墨家学派创始人。出身平民，曾学儒术，后自立门户。他主张兼爱、非攻、尚贤、节用，反对儒家的等级观念和繁文缛节。墨家组织严密，有武装力量，专门帮助弱小国家防御侵略。",
    achievements: [
      { title: "创立墨家", description: "创立墨家学派，与儒家并称显学" },
      { title: "提出兼爱非攻", description: "主张兼爱（无差别的爱）、非攻（反对侵略战争）" },
      { title: "发展科技", description: "在光学、力学、几何学等方面有重要贡献" },
      { title: "组织墨者", description: "建立严密的墨家组织，帮助弱国防御" }
    ],
    quotes: [
      "兼相爱，交相利",
      "非攻",
      "尚贤使能",
      "节用"
    ],
    influence: "墨子是先秦时期与孔子齐名的思想家，墨家曾与儒家并称显学。其科学思想在中国古代独树一帜。",
    relatedFigures: ["禽滑厘", "公输班"],
    status: "pending",
    missingInfo: ["生平详细经历", "墨家机关术", "与儒家辩论"],
    reward: 40
  },
  // 军事家
  {
    id: "figure_sunwu",
    name: "孙武",
    dynasty: "zhou",
    period: "约前545年-约前470年",
    category: "军事家",
    title: "兵圣",
    birthplace: "齐国乐安（今山东惠民）",
    biography: "孙武，字长卿，春秋时期齐国人，后仕于吴国，是中国古代最伟大的军事家。他著有《孙子兵法》十三篇，被誉为兵学圣典，对后世军事思想产生深远影响。他辅佐吴王阖闾，西破强楚，北威齐晋，使吴国成为春秋霸主。",
    achievements: [
      { title: "著《孙子兵法》", description: "著《孙子兵法》十三篇，是世界上最早的军事著作" },
      { title: "辅佐吴王", description: "辅佐吴王阖闾，训练军队，使吴国强盛" },
      { title: "柏举之战", description: "指挥柏举之战，五战五胜，攻入楚都郢城" }
    ],
    quotes: [
      "知己知彼，百战不殆",
      "兵者，诡道也",
      "上兵伐谋，其次伐交，其次伐兵，其下攻城",
      "不战而屈人之兵，善之善者也"
    ],
    influence: "孙武是中国历史上最伟大的军事家，《孙子兵法》被译成多国文字，对世界军事思想产生深远影响。",
    relatedFigures: ["吴王阖闾", "伍子胥", "孙膑"],
    status: "verified"
  },
  {
    id: "figure_hanxin",
    name: "韩信",
    dynasty: "han",
    period: "约前231年-前196年",
    category: "军事家",
    title: "兵仙",
    birthplace: "淮阴（今江苏淮安）",
    biography: "韩信，淮阴人，西汉开国功臣，中国历史上最杰出的军事家之一。他曾受胯下之辱，后投奔刘邦，被萧何月下追回，拜为大将军。他明修栈道、暗度陈仓，背水一战，十面埋伏，战无不胜，为刘邦夺取天下立下汗马功劳。",
    achievements: [
      { title: "暗度陈仓", description: "明修栈道、暗度陈仓，帮助刘邦还定三秦" },
      { title: "背水一战", description: "井陉之战背水列阵，大破赵军二十万" },
      { title: "灭魏赵燕齐", description: "连续灭魏、赵、燕、齐，开辟北方战场" },
      { title: "垓下之战", description: "十面埋伏、四面楚歌，击败项羽" }
    ],
    quotes: [
      "韩信点兵，多多益善",
      "成也萧何，败也萧何",
      "国士无双"
    ],
    influence: "韩信是中国历史上最杰出的军事家之一，其军事才能被后人称为兵仙，创造了多个经典战例。",
    relatedFigures: ["刘邦", "萧何", "项羽", "张良"],
    status: "verified"
  },
  {
    id: "figure_yueifei",
    name: "岳飞",
    dynasty: "song",
    period: "1103年-1142年",
    category: "军事家",
    title: "民族英雄",
    birthplace: "相州汤阴（今河南汤阴）",
    biography: "岳飞，字鹏举，南宋抗金名将，中国历史上著名的民族英雄。他自幼习武，精忠报国，率领岳家军北伐抗金，收复大片失地。正当抗金形势大好之际，被秦桧以莫须有的罪名害死于风波亭，年仅39岁。",
    achievements: [
      { title: "组建岳家军", description: "组建纪律严明、战斗力强的岳家军" },
      { title: "收复襄阳六郡", description: "收复襄阳、郢州等六郡，稳定南宋防线" },
      { title: "郾城大捷", description: "郾城之战大破金军主力铁浮屠、拐子马" },
      { title: "朱仙镇大捷", description: "进军朱仙镇，距开封仅四十五里" }
    ],
    quotes: [
      "精忠报国",
      "还我河山",
      "直捣黄龙府，与诸君痛饮耳",
      "文臣不爱钱，武臣不惜死，天下太平矣"
    ],
    influence: "岳飞是中国历史上最著名的民族英雄之一，其精忠报国的精神激励着一代又一代中华儿女。",
    relatedFigures: ["秦桧", "宋高宗", "岳云", "韩世忠"],
    status: "verified"
  },
  // 科学家
  {
    id: "figure_zuchongzhi",
    name: "祖冲之",
    dynasty: "nan_bei",
    period: "429年-500年",
    category: "科学家",
    title: "数学家、天文学家",
    birthplace: "范阳郡遒县（今河北涞水）",
    biography: "祖冲之，字文远，南北朝时期著名数学家、天文学家。他将圆周率精确计算到小数点后七位，这一纪录保持了近千年。他还编制了《大明历》，制造了指南车、千里船等机械。",
    achievements: [
      { title: "计算圆周率", description: "将圆周率精确到3.1415926与3.1415927之间" },
      { title: "编制《大明历》", description: "编制《大明历》，首次将岁差引入历法" },
      { title: "发明机械", description: "制造指南车、千里船、水碓磨等机械" },
      { title: "著《缀术》", description: "著数学著作《缀术》，被列为唐代国子监教材" }
    ],
    quotes: [],
    influence: "祖冲之是中国古代最伟大的科学家之一，其圆周率计算成就领先世界近千年，被誉为中国科学史上的丰碑。",
    relatedFigures: ["祖暅之（子）"],
    status: "pending",
    missingInfo: ["圆周率计算方法", "大明历编制过程", "机械发明"],
    reward: 35
  },
  {
    id: "figure_shenkuo",
    name: "沈括",
    dynasty: "song",
    period: "1031年-1095年",
    category: "科学家",
    title: "科学家、政治家",
    birthplace: "杭州钱塘（今浙江杭州）",
    biography: "沈括，字存中，北宋著名科学家、政治家。他博学多才，在天文、地理、物理、化学、数学、医学等领域都有重要贡献。晚年撰写《梦溪笔谈》，记录了大量科学发现和技术发明，被誉为中国科学史上的里程碑。",
    achievements: [
      { title: "著《梦溪笔谈》", description: "著《梦溪笔谈》，记录科学发现和技术发明" },
      { title: "发现磁偏角", description: "发现地磁偏角，比欧洲早400年" },
      { title: "记录活字印刷", description: "记录毕昇发明活字印刷术的过程" },
      { title: "研究石油", description: "首次使用石油一词，预言石油大用" }
    ],
    quotes: [
      "石油至多，生于地中无穷"
    ],
    influence: "沈括是中国古代最伟大的科学家之一，《梦溪笔谈》被誉为中国科学史上的坐标，对后世科学发展产生深远影响。",
    relatedFigures: ["王安石", "毕昇"],
    status: "pending",
    missingInfo: ["科学实验记录", "发现磁偏角过程", "地质学观察"],
    reward: 45
  },
  // 文学家
  {
    id: "figure_sima_qian",
    name: "司马迁",
    dynasty: "han",
    period: "约前145年-约前86年",
    category: "文学家",
    title: "史圣",
    birthplace: "夏阳（今陕西韩城）",
    biography: "司马迁，字子长，西汉著名史学家、文学家。他继承父亲司马谈遗志，历时十四年著成《史记》，开创了纪传体通史的先河。因替李陵辩护触怒汉武帝，受宫刑，但仍忍辱负重完成巨著。",
    achievements: [
      { title: "著《史记》", description: "著《史记》，开创纪传体通史体例" },
      { title: "游历天下", description: "二十岁开始游历天下，搜集史料" },
      { title: "继承父志", description: "继承父亲司马谈遗志，完成史书" }
    ],
    quotes: [
      "人固有一死，或重于泰山，或轻于鸿毛",
      "究天人之际，通古今之变，成一家之言",
      "桃李不言，下自成蹊"
    ],
    influence: "司马迁是中国历史上最伟大的史学家，《史记》被鲁迅誉为史家之绝唱，无韵之离骚，对后世史学和文学产生深远影响。",
    relatedFigures: ["司马谈（父）", "汉武帝", "李陵"],
    status: "verified"
  },
  {
    id: "figure_libai",
    name: "李白",
    dynasty: "tang",
    period: "701年-762年",
    category: "文学家",
    title: "诗仙",
    birthplace: "碎叶城（今吉尔吉斯斯坦托克马克）",
    biography: "李白，字太白，号青莲居士，唐代伟大的浪漫主义诗人，被后人誉为诗仙。他性格豪放，喜好饮酒，一生创作诗歌千余首，诗风雄奇飘逸，想象丰富，语言流转自然，代表作有《将进酒》《蜀道难》《望庐山瀑布》等。",
    achievements: [
      { title: "诗歌创作", description: "创作诗歌千余首，现存九百余首" },
      { title: "浪漫主义", description: "将浪漫主义诗歌推向高峰" },
      { title: "诗仙美誉", description: "被后人誉为诗仙，与杜甫并称李杜" }
    ],
    quotes: [
      "天生我材必有用，千金散尽还复来",
      "长风破浪会有时，直挂云帆济沧海",
      "飞流直下三千尺，疑是银河落九天",
      "举杯邀明月，对影成三人"
    ],
    influence: "李白是中国历史上最伟大的诗人之一，其诗歌对后世文学产生深远影响，被誉为诗仙。",
    relatedFigures: ["杜甫", "贺知章", "唐玄宗", "高力士"],
    status: "verified"
  },
  {
    id: "figure_dufu",
    name: "杜甫",
    dynasty: "tang",
    period: "712年-770年",
    category: "文学家",
    title: "诗圣",
    birthplace: "巩县（今河南巩义）",
    biography: "杜甫，字子美，自号少陵野老，唐代伟大的现实主义诗人，被后人誉为诗圣。他一生坎坷，忧国忧民，诗歌反映社会现实，被称为诗史。代表作有《三吏》《三别》《春望》《茅屋为秋风所破歌》等。",
    achievements: [
      { title: "诗歌创作", description: "创作诗歌一千四百余首" },
      { title: "现实主义", description: "将现实主义诗歌推向高峰" },
      { title: "诗圣诗史", description: "被誉为诗圣，诗歌被称为诗史" }
    ],
    quotes: [
      "安得广厦千万间，大庇天下寒士俱欢颜",
      "会当凌绝顶，一览众山小",
      "国破山河在，城春草木深",
      "读书破万卷，下笔如有神"
    ],
    influence: "杜甫是中国历史上最伟大的诗人之一，其诗歌反映社会现实，忧国忧民，对后世文学产生深远影响。",
    relatedFigures: ["李白", "高适", "严武"],
    status: "verified"
  },
  {
    id: "figure_sushi",
    name: "苏轼",
    dynasty: "song",
    period: "1037年-1101年",
    category: "文学家",
    title: "文豪",
    birthplace: "眉州眉山（今四川眉山）",
    biography: "苏轼，字子瞻，号东坡居士，北宋著名文学家、书画家。他与父苏洵、弟苏辙合称三苏，是唐宋八大家之一。他诗词文赋书画俱佳，一生仕途坎坷，屡遭贬谪，但始终乐观豁达。",
    achievements: [
      { title: "文学成就", description: "诗词文赋俱佳，是宋代文学最高成就的代表" },
      { title: "开创豪放词", description: "开创豪放词派，代表作《念奴娇·赤壁怀古》" },
      { title: "书画造诣", description: "书法列宋四家之首，绘画开文人画先河" }
    ],
    quotes: [
      "大江东去，浪淘尽，千古风流人物",
      "但愿人长久，千里共婵娟",
      "竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生",
      "人生到处知何似，应似飞鸿踏雪泥"
    ],
    influence: "苏轼是中国历史上最伟大的文学家之一，诗词文赋书画俱佳，对后世文学艺术产生深远影响。",
    relatedFigures: ["苏洵（父）", "苏辙（弟）", "王安石", "欧阳修"],
    status: "verified"
  }
];

export function getFiguresByDynasty(dynastyId) {
  return figures.filter(f => f.dynasty === dynastyId);
}

export function getFigureById(id) {
  return figures.find(f => f.id === id);
}

export function getFiguresByCategory(category) {
  return figures.filter(f => f.category === category);
}

export function getPendingFigures() {
  return figures.filter(f => f.status === "pending");
}
