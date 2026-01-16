/**
 * 帝王详细数据
 */
export const emperors = [
  // 夏朝
  {
    id: "emperor_dayu",
    name: "大禹",
    dynasty: "xia",
    reign: "约前2070年-约前2025年",
    title: "夏后",
    birthDeath: "生卒年不详",
    biography: "大禹，姒姓，名文命，是中国古代传说中的治水英雄。他继承父亲鲧的事业，采用疏导的方法治理洪水，历时十三年，三过家门而不入，终于治水成功。舜帝禅位于他，建立夏朝，开创了中国历史上第一个世袭制王朝。",
    achievements: [
      { title: "治理洪水", description: "采用疏导法治水，开凿龙门、疏通九河，历时十三年成功治理洪水" },
      { title: "建立夏朝", description: "接受舜帝禅让，建立夏朝，定都阳城，开创世袭制先河" },
      { title: "划分九州", description: "将天下划分为九州（冀、兖、青、徐、扬、荆、豫、梁、雍），奠定中国行政区划基础" },
      { title: "铸造九鼎", description: "收集九州之铜铸造九鼎，象征九州统一，成为国家权力象征" }
    ],
    evaluation: "大禹是中华民族的治水英雄和立国始祖，其治水精神和公而忘私的品格成为中华民族的宝贵精神财富。",
    quotes: [
      "三过家门而不入",
      "天下为公"
    ],
    relatedFigures: ["鲧（父）", "启（子）", "舜帝", "伯益"],
    portrait: null
  },
  // 商朝
  {
    id: "emperor_shangtang",
    name: "商汤",
    dynasty: "shang",
    reign: "约前1600年-约前1588年",
    title: "商王",
    birthDeath: "生卒年不详",
    biography: "商汤，子姓，名履，商朝开国君主。他任用贤相伊尹，积蓄力量，先后灭掉夏朝的附属国，最后在鸣条之战中击败夏桀，建立商朝。商汤以仁德著称，实行德政，使商朝初期政治清明、百姓安居。",
    achievements: [
      { title: "灭夏建商", description: "鸣条之战击败夏桀，推翻夏朝暴政，建立商朝" },
      { title: "网开三面", description: "打猎时只设三面网，留一面让动物逃生，体现仁德之心" },
      { title: "任用伊尹", description: "不拘一格任用奴隶出身的伊尹为相，开创任人唯贤先例" },
      { title: "祷雨救民", description: "大旱时以身祷雨，愿以己身换取降雨，感动上天" }
    ],
    evaluation: "商汤是中国历史上著名的贤君，以仁德治国，推翻暴政，其革命精神和仁政思想影响深远。",
    quotes: [
      "网开三面",
      "苟日新，日日新，又日新"
    ],
    relatedFigures: ["伊尹", "仲虺", "夏桀"],
    portrait: null
  },
  // 秦朝
  {
    id: "emperor_qinshihuang",
    name: "秦始皇",
    dynasty: "qin",
    reign: "前221年-前210年",
    title: "皇帝",
    birthDeath: "前259年-前210年",
    birthplace: "赵国邯郸（今河北邯郸）",
    biography: "秦始皇嬴政，嬴姓赵氏，名政，秦庄襄王之子。13岁即位为秦王，39岁统一六国，建立中国历史上第一个统一的中央集权帝国。他自称始皇帝，废分封、行郡县，统一文字、货币、度量衡，修筑长城，建造阿房宫和骊山陵墓。",
    achievements: [
      { title: "统一六国", description: "用十年时间先后灭韩、赵、魏、楚、燕、齐，结束战国分裂局面" },
      { title: "创立皇帝制度", description: "自称始皇帝，确立皇帝至高无上的地位，影响中国两千多年" },
      { title: "推行郡县制", description: "废除分封制，将全国分为36郡，由中央直接管辖" },
      { title: "统一文字度量衡", description: "以小篆为标准文字，统一货币、度量衡，促进经济文化交流" },
      { title: "修筑长城", description: "连接燕、赵、秦旧长城，修筑万里长城抵御匈奴" },
      { title: "修建驰道", description: "以咸阳为中心修建通往全国的驰道，便于军事调动和政令传达" }
    ],
    evaluation: "秦始皇是中国历史上最具影响力的帝王之一，功过参半。统一六国、创立制度是千古伟业，但焚书坑儒、严刑峻法、大兴土木也给人民带来沉重负担。",
    quotes: [
      "朕为始皇帝，后世以计数，二世三世至于万世，传之无穷",
      "六王毕，四海一"
    ],
    relatedFigures: ["李斯", "蒙恬", "赵高", "吕不韦", "扶苏", "胡亥"],
    portrait: null
  },
  // 汉朝
  {
    id: "emperor_liubang",
    name: "汉高祖刘邦",
    dynasty: "han",
    reign: "前202年-前195年",
    title: "皇帝",
    birthDeath: "前256年-前195年",
    birthplace: "沛县丰邑（今江苏丰县）",
    biography: "刘邦，字季，沛县人，汉朝开国皇帝。出身平民，曾任泗水亭长。秦末农民起义爆发后，他在沛县起兵响应，后入关中灭秦。楚汉战争中击败项羽，统一天下，建立汉朝，定都长安。",
    achievements: [
      { title: "灭秦兴汉", description: "率军入关中，接受秦王子婴投降，灭亡秦朝" },
      { title: "击败项羽", description: "楚汉战争历时四年，最终在垓下之战击败项羽，统一天下" },
      { title: "约法三章", description: "入咸阳后与百姓约法三章：杀人者死，伤人及盗抵罪，赢得民心" },
      { title: "建立汉朝", description: "称帝建汉，定都长安，开创四百年汉室基业" },
      { title: "分封与郡县并行", description: "实行郡国并行制，既分封功臣又设郡县，稳定政局" }
    ],
    evaluation: "刘邦出身布衣而得天下，善于用人，知人善任，是中国历史上杰出的政治家。其建立的汉朝成为中国历史上最强盛的王朝之一。",
    quotes: [
      "大风起兮云飞扬，威加海内兮归故乡，安得猛士兮守四方",
      "运筹帷幄之中，决胜千里之外，吾不如子房"
    ],
    relatedFigures: ["张良", "萧何", "韩信", "项羽", "吕后", "樊哙"],
    portrait: null
  },
  {
    id: "emperor_hanwudi",
    name: "汉武帝刘彻",
    dynasty: "han",
    reign: "前141年-前87年",
    title: "皇帝",
    birthDeath: "前156年-前87年",
    birthplace: "长安（今陕西西安）",
    biography: "汉武帝刘彻，西汉第七位皇帝，在位54年，是中国历史上在位时间最长的皇帝之一。他雄才大略，开疆拓土，北击匈奴，开通丝绸之路，独尊儒术，建立太学，使汉朝达到鼎盛。",
    achievements: [
      { title: "北击匈奴", description: "派卫青、霍去病北伐匈奴，收复河套，打通河西走廊，解除匈奴威胁" },
      { title: "开通丝绸之路", description: "派张骞出使西域，开辟丝绸之路，促进中西方交流" },
      { title: "独尊儒术", description: "采纳董仲舒建议，罢黜百家、独尊儒术，确立儒学正统地位" },
      { title: "建立太学", description: "在长安设立太学，培养人才，发展教育" },
      { title: "推恩令", description: "颁布推恩令，削弱诸侯王势力，加强中央集权" },
      { title: "盐铁官营", description: "实行盐铁官营，增加财政收入" }
    ],
    evaluation: "汉武帝是中国历史上最伟大的帝王之一，文治武功卓著，使汉朝成为当时世界上最强大的帝国。但晚年穷兵黩武，耗费国力，也留下教训。",
    quotes: [
      "犯我强汉者，虽远必诛",
      "寇可往，我亦可往"
    ],
    relatedFigures: ["卫青", "霍去病", "张骞", "司马迁", "董仲舒", "李广"],
    portrait: null
  },
  // 唐朝
  {
    id: "emperor_litaizong",
    name: "唐太宗李世民",
    dynasty: "tang",
    reign: "626年-649年",
    title: "皇帝",
    birthDeath: "598年-649年",
    birthplace: "武功（今陕西武功）",
    biography: "李世民，唐朝第二位皇帝，唐高祖李渊次子。他在隋末战乱中随父起兵，立下赫赫战功。玄武门之变后即位，开创贞观之治，被誉为中国历史上最英明的帝王之一。",
    achievements: [
      { title: "贞观之治", description: "励精图治，虚心纳谏，任用贤能，开创中国历史上著名的治世" },
      { title: "击灭东突厥", description: "派李靖北伐，击灭东突厥，解除北方威胁，被尊为天可汗" },
      { title: "完善三省六部制", description: "完善中央官制，三省相互制约，提高行政效率" },
      { title: "修订律法", description: "修订《贞观律》，宽简刑法，减少死刑条款" },
      { title: "重视人才", description: "任用房玄龄、杜如晦、魏征等贤臣，虚心纳谏" },
      { title: "发展科举", description: "完善科举制度，扩大取士范围，选拔人才" }
    ],
    evaluation: "唐太宗是中国历史上最杰出的帝王之一，贞观之治成为后世治国的典范。他虚心纳谏、知人善任的品格尤为后人称道。",
    quotes: [
      "以铜为镜，可以正衣冠；以古为镜，可以知兴替；以人为镜，可以明得失",
      "水能载舟，亦能覆舟"
    ],
    relatedFigures: ["魏征", "房玄龄", "杜如晦", "长孙无忌", "李靖", "李渊"],
    portrait: null
  },
  {
    id: "emperor_wuzetian",
    name: "武则天",
    dynasty: "tang",
    reign: "690年-705年",
    title: "皇帝",
    birthDeath: "624年-705年",
    birthplace: "利州（今四川广元）",
    biography: "武则天，名曌，中国历史上唯一的正统女皇帝。她14岁入宫为才人，后成为唐高宗皇后，逐步掌握朝政。690年自立为帝，改国号为周，在位15年。她知人善任，发展科举，使社会经济继续发展。",
    achievements: [
      { title: "称帝建周", description: "67岁登基称帝，成为中国历史上唯一的女皇帝" },
      { title: "发展科举", description: "创立殿试制度，开武举，扩大科举取士范围" },
      { title: "重用人才", description: "不拘一格选拔人才，狄仁杰、张柬之等名臣辈出" },
      { title: "发展经济", description: "重视农业，编撰《兆人本业记》，指导农业生产" },
      { title: "巩固边疆", description: "收复安西四镇，维护西域稳定" }
    ],
    evaluation: "武则天是中国历史上最具传奇色彩的人物之一，她打破性别限制登上帝位，在位期间政治清明、经济发展，为开元盛世奠定基础。",
    quotes: [
      "无字碑留待后人评说"
    ],
    relatedFigures: ["唐高宗", "狄仁杰", "上官婉儿", "太平公主", "唐中宗"],
    portrait: null
  },
  // 宋朝
  {
    id: "emperor_zhaokuangyin",
    name: "宋太祖赵匡胤",
    dynasty: "song",
    reign: "960年-976年",
    title: "皇帝",
    birthDeath: "927年-976年",
    birthplace: "洛阳夹马营",
    biography: "赵匡胤，宋朝开国皇帝。他出身军人世家，在后周官至殿前都点检。960年发动陈桥兵变，黄袍加身，建立宋朝。他采取先南后北的统一策略，结束五代十国分裂局面。",
    achievements: [
      { title: "陈桥兵变", description: "黄袍加身，和平夺权，建立宋朝" },
      { title: "杯酒释兵权", description: "以和平方式解除将领兵权，防止武将专权" },
      { title: "统一南方", description: "先后灭南平、后蜀、南汉、南唐，基本统一南方" },
      { title: "重文轻武", description: "确立文官治国方针，提高文人地位" },
      { title: "改革官制", description: "分割相权，加强皇权，完善中央集权" }
    ],
    evaluation: "赵匡胤结束五代乱世，建立宋朝，开创了中国历史上经济文化最繁荣的时代。杯酒释兵权的智慧解决了武将专权问题，但重文轻武也埋下军事积弱的隐患。",
    quotes: [
      "卧榻之侧，岂容他人鼾睡"
    ],
    relatedFigures: ["赵普", "赵光义", "石守信", "潘美"],
    portrait: null
  },
  // 明朝
  {
    id: "emperor_zhuyuanzhang",
    name: "明太祖朱元璋",
    dynasty: "ming",
    reign: "1368年-1398年",
    title: "皇帝",
    birthDeath: "1328年-1398年",
    birthplace: "濠州钟离（今安徽凤阳）",
    biography: "朱元璋，明朝开国皇帝，中国历史上唯一从乞丐成为皇帝的人。他出身贫苦农民家庭，曾做过和尚、乞丐。元末参加红巾军起义，逐步壮大势力，1368年在应天府称帝，建立明朝，北伐灭元。",
    achievements: [
      { title: "驱逐蒙元", description: "北伐灭元，恢复汉族统治，建立明朝" },
      { title: "废除丞相", description: "废除丞相制度，加强皇权，设六部直接对皇帝负责" },
      { title: "严惩贪腐", description: "制定严刑峻法惩治贪官，剥皮实草以儆效尤" },
      { title: "休养生息", description: "减轻赋税，兴修水利，恢复社会经济" },
      { title: "建立卫所制", description: "创立卫所制度，寓兵于农，保障国防" },
      { title: "编修《大明律》", description: "制定《大明律》，完善法律制度" }
    ],
    evaluation: "朱元璋从社会最底层崛起，建立大明王朝，是中国历史上最具传奇色彩的帝王。他勤政爱民，但也猜忌多疑，大杀功臣，留下争议。",
    quotes: [
      "驱逐胡虏，恢复中华",
      "天下初定，百姓财力俱困，譬犹初飞之鸟，不可拔其羽"
    ],
    relatedFigures: ["马皇后", "刘伯温", "徐达", "常遇春", "李善长", "胡惟庸"],
    portrait: null
  },
  {
    id: "emperor_zhudi",
    name: "明成祖朱棣",
    dynasty: "ming",
    reign: "1402年-1424年",
    title: "皇帝",
    birthDeath: "1360年-1424年",
    birthplace: "应天府（今江苏南京）",
    biography: "朱棣，明太祖朱元璋第四子，通过靖难之役夺取皇位。他迁都北京，五次亲征蒙古，派郑和七下西洋，编纂《永乐大典》，开创永乐盛世。",
    achievements: [
      { title: "迁都北京", description: "营建北京城，迁都北京，天子守国门" },
      { title: "郑和下西洋", description: "派郑和七次下西洋，展示国威，促进海外贸易" },
      { title: "五征蒙古", description: "五次亲征蒙古，打击北元残余势力" },
      { title: "编纂《永乐大典》", description: "组织编纂中国古代最大的类书《永乐大典》" },
      { title: "设立内阁", description: "设立内阁制度，辅佐皇帝处理政务" }
    ],
    evaluation: "朱棣是明朝最有作为的皇帝之一，开创永乐盛世，使明朝国力达到鼎盛。但靖难之役的合法性争议和对建文旧臣的残酷镇压也受到批评。",
    quotes: [
      "天子守国门，君王死社稷"
    ],
    relatedFigures: ["郑和", "姚广孝", "解缙", "建文帝"],
    portrait: null
  },
  // 清朝
  {
    id: "emperor_kangxi",
    name: "康熙帝玄烨",
    dynasty: "qing",
    reign: "1661年-1722年",
    title: "皇帝",
    birthDeath: "1654年-1722年",
    birthplace: "北京紫禁城",
    biography: "爱新觉罗·玄烨，清朝第四位皇帝，8岁即位，在位61年，是中国历史上在位时间最长的皇帝。他智擒鳌拜、平定三藩、收复台湾、抵御沙俄，开创康乾盛世。",
    achievements: [
      { title: "智擒鳌拜", description: "14岁时设计擒拿权臣鳌拜，开始亲政" },
      { title: "平定三藩", description: "历时8年平定吴三桂等三藩之乱，巩固统一" },
      { title: "收复台湾", description: "派施琅攻克台湾，设台湾府，统一全国" },
      { title: "抵御沙俄", description: "两次雅克萨之战击败沙俄，签订《尼布楚条约》" },
      { title: "三征噶尔丹", description: "三次亲征准噶尔，击败噶尔丹，稳定西北" },
      { title: "编纂典籍", description: "主持编纂《康熙字典》《古今图书集成》等巨著" }
    ],
    evaluation: "康熙帝是中国历史上最杰出的帝王之一，文治武功卓著，奠定了清朝鼎盛的基础。他学贯中西，勤政爱民，被誉为千古一帝。",
    quotes: [
      "国家用人，当以德为本，才艺次之",
      "读书一日，则有一日之益"
    ],
    relatedFigures: ["孝庄太后", "鳌拜", "吴三桂", "施琅", "明珠", "索额图"],
    portrait: null
  },
  {
    id: "emperor_qianlong",
    name: "乾隆帝弘历",
    dynasty: "qing",
    reign: "1735年-1796年",
    title: "皇帝",
    birthDeath: "1711年-1799年",
    birthplace: "北京雍和宫",
    biography: "爱新觉罗·弘历，清朝第六位皇帝，在位60年后禅位，实际掌权63年，是中国历史上实际执政时间最长的皇帝。他六下江南，十全武功，编纂《四库全书》，将清朝推向鼎盛。",
    achievements: [
      { title: "十全武功", description: "两平准噶尔、平定大小和卓、两平金川、平台湾、降缅甸、降安南、两平廓尔喀" },
      { title: "编纂《四库全书》", description: "主持编纂中国古代最大的丛书，收书3400余种" },
      { title: "六下江南", description: "六次南巡，考察民情，兴修水利" },
      { title: "疆域最大", description: "清朝疆域在乾隆时期达到最大，超过1300万平方公里" }
    ],
    evaluation: "乾隆帝将清朝推向鼎盛，但晚年好大喜功、闭关锁国，重用和珅导致吏治腐败，为清朝衰落埋下隐患。",
    quotes: [
      "天朝物产丰盈，无所不有，原不藉外夷货物以通有无"
    ],
    relatedFigures: ["和珅", "纪晓岚", "刘墉", "福康安", "雍正帝"],
    portrait: null
  }
];

export function getEmperorsByDynasty(dynastyId) {
  return emperors.filter(e => e.dynasty === dynastyId);
}

export function getEmperorById(id) {
  return emperors.find(e => e.id === id);
}
