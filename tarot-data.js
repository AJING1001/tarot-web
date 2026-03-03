// 大阿尔卡那（22 张）简化牌库：可按同结构扩展到 78 张
// 结构说明：
// - meanings: { general|love|career: { upright, reversed } }
// - advice: { general|love|career }
// - yesno: { upright: "是/否/看情况", reversed: "是/否/看情况" }（用于“是/否”牌阵）
(function () {
  const DECK = [
    {
      id: 0,
      num: "0",
      name: "愚者",
      meanings: {
        general: {
          upright: "新的开始、自由、冒险、直觉、勇气",
          reversed: "冲动、鲁莽、逃避责任、方向迷失",
        },
        love: {
          upright: "心动与新鲜感、勇敢靠近、轻松相处",
          reversed: "不稳定、玩心太重、承诺不足",
        },
        career: {
          upright: "新机会、跨界尝试、学习曲线、先做再优化",
          reversed: "准备不足、选择轻率、三分钟热度",
        },
      },
      advice: {
        general: "允许自己开始，但别把“自由”当成不负责；先迈一步，再用行动修正方向。",
        love: "可以试着靠近，但要看清对方是否也愿意认真投入。",
        career: "适合启动新项目/新岗位；先做 MVP，把风险切成小块。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
    {
      id: 1,
      num: "I",
      name: "魔术师",
      meanings: {
        general: { upright: "行动力、资源整合、掌控感、创造力", reversed: "虚张声势、目标不清、技巧被滥用" },
        love: { upright: "主动表达、把关系推进、用行动兑现承诺", reversed: "花言巧语、隐瞒、操控与试探" },
        career: { upright: "能力到位、谈判与执行、把想法落地", reversed: "资源错配、画饼、执行断档" },
      },
      advice: {
        general: "你手里有牌，关键在于明确目标并马上行动，把“可能性”变成“进度”。",
        love: "表达要真诚，别只靠技巧；给对方明确的安全感。",
        career: "把资源拉齐（人/钱/时间），先交付一个能跑的版本。",
      },
      yesno: { upright: "是", reversed: "否" },
    },
    {
      id: 2,
      num: "II",
      name: "女祭司",
      meanings: {
        general: { upright: "直觉、潜意识、观察、留白、沉静", reversed: "误判直觉、情绪压抑、信息不透明" },
        love: { upright: "慢热、暧昧期观察、保持边界", reversed: "猜疑、隐瞒、冷战或回避沟通" },
        career: { upright: "研究与学习、先收集信息、避免冲动决策", reversed: "信息缺口、被误导、判断偏差" },
      },
      advice: {
        general: "先别急着定论：把信息补齐，让直觉在安静里浮现。",
        love: "多观察对方是否言行一致；不确定时先守住边界。",
        career: "适合做调研/复盘；重大选择最好再多拿到一手信息。",
      },
      yesno: { upright: "看情况", reversed: "看情况" },
    },
    {
      id: 3,
      num: "III",
      name: "女皇",
      meanings: {
        general: { upright: "丰盛、滋养、稳定成长、照顾与创造", reversed: "匮乏感、过度依赖、给予失衡" },
        love: { upright: "关系升温、被照顾与被珍惜、适合经营", reversed: "安全感不足、情绪勒索、付出不对等" },
        career: { upright: "创造力与产出、团队氛围好、资源增多", reversed: "拖延、过度消耗、缺乏边界导致内耗" },
      },
      advice: {
        general: "先把自己养好：规律作息、稳定情绪，你的状态会带动整体运势。",
        love: "用“好好相处”来经营，而不是用“索取”来证明爱。",
        career: "把精力投向能持续产出的事情；别让讨好型工作方式耗干你。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
    {
      id: 4,
      num: "IV",
      name: "皇帝",
      meanings: {
        general: { upright: "秩序、责任、边界、规划、稳定", reversed: "控制欲、僵化、固执、权力冲突" },
        love: { upright: "稳定与承诺、明确关系规则与边界", reversed: "强势压制、冷硬、缺乏柔软沟通" },
        career: { upright: "组织力与管理、建立制度、推进执行", reversed: "内斗、权责不清、被强控或强控他人" },
      },
      advice: {
        general: "把规则写下来：什么能做、什么不能做，边界越清晰，越不焦虑。",
        love: "承诺需要温度；坚定之外也要学会倾听与共情。",
        career: "适合定计划、定流程；遇到冲突时先对齐权责与目标。",
      },
      yesno: { upright: "是", reversed: "否" },
    },
    {
      id: 5,
      num: "V",
      name: "教皇",
      meanings: {
        general: { upright: "传统、规范、学习、指导、价值观", reversed: "反叛、质疑权威、脱离共识" },
        love: { upright: "见家长/公开关系、价值观对齐、稳定交往", reversed: "三观不合、规则束缚、关系不被认可" },
        career: { upright: "考试证书、培训提升、向导师学习、遵循流程", reversed: "不服管理、路径不适配、规则掣肘" },
      },
      advice: {
        general: "从成熟体系里借力：请教有经验的人，比闷头硬扛更快。",
        love: "看重长期就要谈清价值观与未来规划。",
        career: "适合考证/跟导师；但也要确认这条路径是否真适合你。",
      },
      yesno: { upright: "看情况", reversed: "否" },
    },
    {
      id: 6,
      num: "VI",
      name: "恋人",
      meanings: {
        general: { upright: "选择、连接、坦诚沟通、价值观一致", reversed: "犹豫、关系失衡、诱惑、沟通断裂" },
        love: { upright: "双向奔赴、做出选择、关系更进一步", reversed: "三心二意、暧昧拖延、第三方干扰" },
        career: { upright: "合作顺畅、选择清晰、团队默契", reversed: "合作破裂、意见分歧、选择成本变高" },
      },
      advice: {
        general: "先对自己诚实：你真正想要的是什么？答案清楚了，选择就不难。",
        love: "需要一个明确的选择与承诺；拖着不谈只会消耗彼此。",
        career: "合作可以，但要写清边界与分工，避免后续扯皮。",
      },
      yesno: { upright: "是", reversed: "否" },
    },
    {
      id: 7,
      num: "VII",
      name: "战车",
      meanings: {
        general: { upright: "推进、决心、胜利、控制力、行动", reversed: "失控、分心、硬冲、方向摇摆" },
        love: { upright: "关系推进、主动争取、明确下一步", reversed: "强推导致反感、节奏不一致" },
        career: { upright: "冲刺期、谈判推进、目标达成概率高", reversed: "资源分散、节奏失衡、团队各拉各的" },
      },
      advice: {
        general: "把力气用在一个方向上，别被外界的噪音拖走节奏。",
        love: "推进之前先对齐节奏：你快他慢，就容易翻车。",
        career: "适合冲刺交付；但别硬扛，及时调整策略与分工。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
    {
      id: 8,
      num: "VIII",
      name: "力量",
      meanings: {
        general: { upright: "温柔的力量、自信、耐心、驯服本能", reversed: "自我怀疑、情绪失控、压力过载" },
        love: { upright: "包容与耐心、慢慢修复、信任增长", reversed: "缺乏安全感、争吵升级、控制不住情绪" },
        career: { upright: "稳扎稳打、扛压能力强、长期主义", reversed: "倦怠、心态崩、被压力压垮" },
      },
      advice: {
        general: "别用蛮力赢，用耐心赢。你越稳定，事情越容易被你带回正轨。",
        love: "降低对抗，用理解替代指责；关系需要被温柔地修复。",
        career: "给自己设休息点；持续输出靠的是节律，而不是硬撑。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
    {
      id: 9,
      num: "IX",
      name: "隐者",
      meanings: {
        general: { upright: "独处、内省、寻找答案、慢下来", reversed: "封闭、逃避、过度孤立" },
        love: { upright: "需要空间、慢慢确认、成熟的靠近", reversed: "冷淡疏离、拒绝沟通、关系降温" },
        career: { upright: "研究与打磨、深度工作、找导师/方向", reversed: "闭门造车、与团队脱节" },
      },
      advice: {
        general: "答案在你自己身上：先把内心理顺，再决定往哪走。",
        love: "可以慢，但要让对方知道你不是消失；沟通你的节奏与需求。",
        career: "适合学习/沉淀；别只埋头做，适度同步进度与反馈。",
      },
      yesno: { upright: "看情况", reversed: "否" },
    },
    {
      id: 10,
      num: "X",
      name: "命运之轮",
      meanings: {
        general: { upright: "转机、变化、好运、周期更替", reversed: "阻滞、时机未到、反复" },
        love: { upright: "关系出现转机、机会来临、意外进展", reversed: "旧问题循环、反复拉扯" },
        career: { upright: "窗口期、机会与贵人、项目转向", reversed: "进展卡顿、时机不利、需要耐心" },
      },
      advice: {
        general: "顺势而为：把握当下的机会，同时做好 Plan B。",
        love: "别急着控结果；给变化一点空间，关系可能迎来新阶段。",
        career: "留意机会窗口；卡顿时先稳住基本盘，等风再起。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
    {
      id: 11,
      num: "XI",
      name: "正义",
      meanings: {
        general: { upright: "公平、因果、责任、理性判断", reversed: "偏见、失衡、逃避责任、误判" },
        love: { upright: "关系需要讲清规则、对等付出、坦诚沟通", reversed: "不公平对待、双标、旧账翻不清" },
        career: { upright: "合同/制度/流程、评估与审计、按规则行事", reversed: "规则不公、背锅、判断失误" },
      },
      advice: {
        general: "把事情讲清、算清：权责与边界越清楚，越能减少后患。",
        love: "别用情绪裁决；把事实摆出来，再决定要不要继续。",
        career: "涉及合同与承诺务必留痕；用事实与数据保护自己。",
      },
      yesno: { upright: "看情况", reversed: "否" },
    },
    {
      id: 12,
      num: "XII",
      name: "倒吊人",
      meanings: {
        general: { upright: "暂停、换角度、牺牲与等待、重新理解", reversed: "无谓牺牲、拖延、卡在原地" },
        love: { upright: "先放下控制、换位思考、给彼此时间", reversed: "一方单方面付出、耗着不动" },
        career: { upright: "策略性暂停、调整方向、等待更合适的时机", reversed: "投入产出失衡、继续下去也无解" },
      },
      advice: {
        general: "现在不是强推的时刻：先停一下，换个角度再看。",
        love: "别用牺牲换爱；需要对等，才值得继续投入。",
        career: "如果一直卡住，可能需要改路径，而不是加班加点硬顶。",
      },
      yesno: { upright: "看情况", reversed: "否" },
    },
    {
      id: 13,
      num: "XIII",
      name: "死神",
      meanings: {
        general: { upright: "结束与重生、断舍离、阶段性收尾", reversed: "抗拒结束、拖延、旧模式回潮" },
        love: { upright: "旧相处模式需要结束，才能进入新阶段", reversed: "舍不得放手、复合反复、纠缠不清" },
        career: { upright: "项目/岗位转折、结构性调整、重启", reversed: "转型阻力大、旧问题不断复发" },
      },
      advice: {
        general: "真正的礼物是“腾出位置”：结束不是惩罚，是更新的入口。",
        love: "如果关系一直重复同样的伤害，先结束旧模式，再谈未来。",
        career: "该砍的砍、该换的换；别把精力耗在注定要收尾的东西上。",
      },
      yesno: { upright: "否", reversed: "否" },
    },
    {
      id: 14,
      num: "XIV",
      name: "节制",
      meanings: {
        general: { upright: "平衡、融合、节奏、疗愈、耐心", reversed: "失衡、过度、急躁、无法调和" },
        love: { upright: "磨合期、慢慢变好、彼此调适", reversed: "沟通不畅、互相消耗、节奏对不上" },
        career: { upright: "跨部门协作、资源整合、稳定推进", reversed: "协调失败、目标冲突、节奏崩盘" },
      },
      advice: {
        general: "用时间换质量：把节奏调顺，事情自然会变稳。",
        love: "别急着要答案，先把相处方式调到舒服的频率。",
        career: "把冲突点摊开谈，找到折中方案；小步快跑比大起大落强。",
      },
      yesno: { upright: "看情况", reversed: "否" },
    },
    {
      id: 15,
      num: "XV",
      name: "恶魔",
      meanings: {
        general: { upright: "执念、诱惑、上瘾、欲望与束缚", reversed: "挣脱束缚、看清真相、戒断" },
        love: { upright: "强烈吸引、占有欲、关系容易失衡", reversed: "看清依赖、开始恢复边界" },
        career: { upright: "利益诱惑、短期收益、风险与代价", reversed: "摆脱不良环境、拒绝内耗" },
      },
      advice: {
        general: "问自己一句：我是在选择，还是在被牵着走？把“代价”也算进去。",
        love: "激情不等于爱；如果是控制与依赖，先把边界立起来。",
        career: "警惕用健康/名誉换短期收益；逆位则适合果断止损。",
      },
      yesno: { upright: "否", reversed: "看情况" },
    },
    {
      id: 16,
      num: "XVI",
      name: "塔",
      meanings: {
        general: { upright: "突变、崩塌、真相显现、重建", reversed: "延迟的崩塌、强行维持、余震" },
        love: { upright: "关系真相暴露、结构性问题爆发", reversed: "问题压着不谈、迟早要面对" },
        career: { upright: "组织/项目剧变、推倒重来、黑天鹅", reversed: "变化被拖延、隐患未清" },
      },
      advice: {
        general: "别怕碎：碎的是不稳的结构。重建时先把地基打牢。",
        love: "与其粉饰太平，不如把真相摊开；决定留或走都要基于现实。",
        career: "先稳住关键风险（资金/备份/沟通）；把损失控制在可承受范围内。",
      },
      yesno: { upright: "否", reversed: "否" },
    },
    {
      id: 17,
      num: "XVII",
      name: "星星",
      meanings: {
        general: { upright: "希望、疗愈、灵感、长期愿景", reversed: "失望、信心不足、目标模糊" },
        love: { upright: "温柔的靠近、修复与重燃希望", reversed: "灰心、对关系缺乏期待" },
        career: { upright: "灵感与愿景、长期项目、口碑与机会", reversed: "缺少方向感、容易自我否定" },
      },
      advice: {
        general: "把注意力从“担心”转回“愿景”：你想成为什么样的人，就往那个方向走。",
        love: "以更温柔的方式沟通与相处，关系有机会恢复到更好的状态。",
        career: "适合立中长期目标；用小里程碑积累信心与成果。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
    {
      id: 18,
      num: "XVIII",
      name: "月亮",
      meanings: {
        general: { upright: "迷雾、不确定、情绪波动、潜意识", reversed: "真相浮现、走出迷雾、焦虑缓解" },
        love: { upright: "容易误会与猜测、暧昧不明", reversed: "误会消退、开始看清对方与自己" },
        career: { upright: "信息不完整、项目不透明、方向不清", reversed: "逐渐明确、风险被看见并处理" },
      },
      advice: {
        general: "不要用想象填空：把事实问清楚，把证据找出来。",
        love: "别在猜测里内耗；直接沟通比反复试探更有效。",
        career: "先把信息透明化（需求/风险/责任）；逆位是好转信号。",
      },
      yesno: { upright: "看情况", reversed: "看情况" },
    },
    {
      id: 19,
      num: "XIX",
      name: "太阳",
      meanings: {
        general: { upright: "成功、清晰、快乐、正向能量", reversed: "热情下降、延迟的好消息、过度自信" },
        love: { upright: "甜蜜与坦诚、公开与确定、关系明朗", reversed: "忽冷忽热、期待落差，但仍有希望" },
        career: { upright: "成果被看见、进展顺利、好消息与认可", reversed: "成就感不足、细节拖慢进度" },
      },
      advice: {
        general: "把好事做实：清晰表达、积极行动，你会得到更多支持。",
        love: "适合推进公开/确定关系；坦诚会带来更强的安全感。",
        career: "乘胜追击，但别飘；把细节补齐，成果就更稳。",
      },
      yesno: { upright: "是", reversed: "是" },
    },
    {
      id: 20,
      num: "XX",
      name: "审判",
      meanings: {
        general: { upright: "觉醒、复盘、召唤、重要决定", reversed: "逃避评估、拖延决定、错过机会" },
        love: { upright: "关系走向关键节点：要么升级要么结束旧模式", reversed: "不愿面对问题、反复纠结" },
        career: { upright: "阶段性评估、跳槽/转向、被看见与召回", reversed: "不敢做选择、对机会视而不见" },
      },
      advice: {
        general: "该做的决定现在做：复盘、承认、调整，然后走向新阶段。",
        love: "把问题摆在台面上，给关系一次“重启”或“体面收尾”的机会。",
        career: "适合做关键选择；把过往经验整理成你的新能力与新路径。",
      },
      yesno: { upright: "是", reversed: "否" },
    },
    {
      id: 21,
      num: "XXI",
      name: "世界",
      meanings: {
        general: { upright: "圆满、完成、整合、阶段性胜利", reversed: "未完成、差临门一脚、收尾拖延" },
        love: { upright: "关系成熟稳定、共同规划未来", reversed: "缺少最终确认、距离感或节奏不同" },
        career: { upright: "项目收官、成果落袋、影响力扩大", reversed: "收尾问题多、最后一公里难" },
      },
      advice: {
        general: "庆祝你的完成，也别忘了复盘：你用什么方式赢的，下次还能复制。",
        love: "适合谈未来与落地计划；把“我们”落实到具体行动。",
        career: "把成果沉淀成资产（作品集/案例/复盘）；逆位则优先把收尾做干净。",
      },
      yesno: { upright: "是", reversed: "看情况" },
    },
  ];

  window.TAROT_DECK = DECK;
})();

