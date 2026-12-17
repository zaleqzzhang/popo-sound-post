(function () {
  const units = [
    {
      id: "u1",
      vol: "2A",
      volLabel: "二年级上册",
      number: 1,
      englishTitle: "It's Time to Get Up",
      titleZh: "起床啦，时间邮差",
      station: "晨光钟楼",
      badge: "⏰",
      accent: "#ff8062",
      accentSoft: "#fff0e9",
      summary: "认识整点，说出不同时间该做的事。",
      story: {
        sender: "爱打鸣的小闹钟",
        emoji: "⏰",
        need: "Baobao 今天差点睡过头！请你把时间和动作准确送进信里，帮它准时到校。"
      },
      words: [
        { en: "clock", zh: "时钟", emoji: "⏰" },
        { en: "get up", zh: "起床", emoji: "🌅" },
        { en: "go to school", zh: "去上学", emoji: "🎒" },
        { en: "go home", zh: "回家", emoji: "🏠" },
        { en: "go to bed", zh: "上床睡觉", emoji: "🛏️" },
        { en: "early", zh: "早早地", emoji: "🌙" }
      ],
      listenWordIds: [0, 1, 2, 3, 4],
      pairs: [
        { q: "What time is it?", qZh: "现在几点了？", a: "It's seven o'clock.", aZh: "七点了。" },
        { q: "When do you get up?", qZh: "你什么时候起床？", a: "It's time to get up.", aZh: "该起床了。" },
        { q: "What time is it now?", qZh: "现在几点了？", a: "It's eight o'clock.", aZh: "八点了。" },
        { q: "When do you go to bed?", qZh: "你什么时候睡觉？", a: "Please go to bed early.", aZh: "请早点睡觉。" }
      ],
      listenSentence: { en: "It's seven o'clock.", zh: "七点了。" },
      trainSentence: { en: "It's time to go to school.", zh: "该去上学了。" },
      stamp: {
        word: "clock",
        zh: "时钟",
        emoji: "⏰",
        chunks: ["cl", "ock"],
        tip: "先听 cl 的开头，再接上 ock，时钟就滴答走起来啦。"
      },
      roleplay: {
        scene: "清晨，小闹钟指着墙上的时钟问你。",
        speaker: "小闹钟",
        speakerEmoji: "⏰",
        prompt: "What time is it?",
        promptZh: "现在几点了？",
        model: "It's seven o'clock.",
        modelZh: "七点了。",
        options: [
          { en: "It's seven o'clock.", zh: "七点了。", correct: true },
          { en: "It's Monday.", zh: "星期一。", correct: false },
          { en: "It's rainy.", zh: "下雨了。", correct: false }
        ],
        tip: "问时间，就用 It's + 数字 + o'clock 来回答。"
      },
      teach: {
        wrong: "It's time to gets up.",
        right: "It's time to get up.",
        prompt: "啵啵把起床这句话说变形了，帮它修一修。",
        reasons: [
          { zh: "It's time to 后面用动词原形 get。", correct: true },
          { zh: "起床这个词一定要加 s。", correct: false }
        ]
      },
      keySentence: { en: "It's seven o'clock. It's time to get up.", zh: "七点了，该起床了。" },
      parent: {
        target: "What time is it? — It's ... o'clock. / It's time to ...",
        tonight: "把家里的钟拨到整点，家长问 What time is it?，孩子答出时间，再说一件这个时间要做的事。",
        steps: [
          "先一起听两遍，不急着翻译。",
          "指着钟面问 What time is it?，等孩子 5 秒。",
          "先肯定孩子听出的数字，再自然重复整句。"
        ],
        homeTask: "睡前说一次 It's time to go to bed.，明早说一次 It's time to get up.",
        pitfall: "先不急着讲抽象语法，把 o'clock 和 It's time to 当成完整声音块听熟。",
        question: "你今天最想在几点做什么事？试着用 It's time to ... 说一说。",
        microTip: "孩子漏掉 o'clock 时，只补这一个词块，不要整句重来三遍。"
      },
      stampReward: { emoji: "⏰", name: "晨光钟楼", subtitle: "准时送达" }
    },
    {
      id: "u2",
      vol: "2A",
      volLabel: "二年级上册",
      number: 2,
      englishTitle: "Ways to Go to School",
      titleZh: "风铃车站出发",
      station: "风铃车站",
      badge: "🚌",
      accent: "#5fb4e8",
      accentSoft: "#eaf7ff",
      summary: "询问上学方式，用 by bus / walk 说出路线。",
      story: {
        sender: "风铃车站的兔站长",
        emoji: "🐇",
        need: "校铃快响啦！兔站长需要你帮忙确认每个小伙伴怎么去学校，再把迟到的小象接上。"
      },
      words: [
        { en: "bus", zh: "公交车", emoji: "🚌" },
        { en: "car", zh: "小汽车", emoji: "🚗" },
        { en: "bike", zh: "自行车", emoji: "🚲" },
        { en: "walk", zh: "步行", emoji: "🚶" },
        { en: "late", zh: "迟到的", emoji: "⏳" },
        { en: "help", zh: "帮助", emoji: "🤝" }
      ],
      listenWordIds: [0, 1, 2, 3],
      pairs: [
        { q: "How do you go to school?", qZh: "你怎么去学校？", a: "I go to school by bus.", aZh: "我坐公交车去学校。" },
        { q: "How do you go to school?", qZh: "你怎么去学校？", a: "I walk to school.", aZh: "我步行去学校。" },
        { q: "What's wrong?", qZh: "怎么啦？", a: "I will be late.", aZh: "我要迟到了。" },
        { q: "Can you help me?", qZh: "你能帮帮我吗？", a: "I can help you.", aZh: "我可以帮你。" }
      ],
      listenSentence: { en: "I walk to school.", zh: "我步行去学校。" },
      trainSentence: { en: "I go to school by bus.", zh: "我坐公交车去学校。" },
      stamp: {
        word: "bike",
        zh: "自行车",
        emoji: "🚲",
        chunks: ["b", "ike"],
        tip: "b 的轻音加上 ike，两个声音一合，自行车就出发。"
      },
      roleplay: {
        scene: "兔站长在车站门口，想知道你每天怎么来上学。",
        speaker: "兔站长",
        speakerEmoji: "🐇",
        prompt: "How do you go to school?",
        promptZh: "你怎么去学校？",
        model: "I walk to school.",
        modelZh: "我步行去学校。",
        options: [
          { en: "I walk to school.", zh: "我步行去学校。", correct: true },
          { en: "It's seven o'clock.", zh: "七点了。", correct: false },
          { en: "I will be late.", zh: "我要迟到了。", correct: false }
        ],
        tip: "问上学方式，要回答 by bus / by bike，步行则说 walk to school。"
      },
      teach: {
        wrong: "I go to school by walk.",
        right: "I walk to school.",
        prompt: "啵啵坐上了“步行车”？帮它换成自然的说法。",
        reasons: [
          { zh: "走路直接用 walk to school，不需要 by。", correct: true },
          { zh: "walk 前面一定要加 by。", correct: false }
        ]
      },
      keySentence: { en: "How do you go to school? — I go to school by bus.", zh: "你怎么去学校？我坐公交车去学校。" },
      parent: {
        target: "How do you go to school? — I go to school by bus / I walk to school.",
        tonight: "放学路上一起指认公交车、小汽车和自行车；到家后轮流问 How do you go to school?",
        steps: [
          "先让孩子听一听，再说出听到的交通方式。",
          "如果孩子卡住，只提示 by + 交通工具。",
          "孩子说 walk 时，重点表扬整句节奏。"
        ],
        homeTask: "画一张从家到学校的小路线图，在每种交通方式旁说一个英文词。",
        pitfall: "by walk 是二年级最常见的表达错误；遇到时直接示范 I walk to school.，不用反复纠正。",
        question: "今天上学路上，你看到了哪些交通工具？",
        microTip: "把 by bus、by bike、walk to school 当作词块来听，比单独背语法更自然。"
      },
      stampReward: { emoji: "🚌", name: "风铃车站", subtitle: "准点出发" }
    },
    {
      id: "u3",
      vol: "2A",
      volLabel: "二年级上册",
      number: 3,
      englishTitle: "We Like Sports",
      titleZh: "运动小达人",
      station: "跃动草场",
      badge: "🏀",
      accent: "#47b781",
      accentSoft: "#e9f9f0",
      summary: "说出最喜欢的运动和会做的动作。",
      story: {
        sender: "爱比赛的袋鼠教练",
        emoji: "🦘",
        need: "草场运动会马上开始，可是比赛项目卡被风吹乱了。请把运动名称和能力口令准确送到赛场！"
      },
      words: [
        { en: "sport", zh: "运动", emoji: "🏃" },
        { en: "basketball", zh: "篮球", emoji: "🏀" },
        { en: "football", zh: "足球", emoji: "⚽" },
        { en: "ping-pong", zh: "乒乓球", emoji: "🏓" },
        { en: "jump rope", zh: "跳绳", emoji: "🪢" },
        { en: "run fast", zh: "跑得快", emoji: "🏃‍➡️" },
        { en: "jump high", zh: "跳得高", emoji: "🦘" }
      ],
      listenWordIds: [1, 2, 3, 4, 5, 6],
      pairs: [
        { q: "What sport do you like best?", qZh: "你最喜欢什么运动？", a: "I like basketball best.", aZh: "我最喜欢篮球。" },
        { q: "Can you jump high?", qZh: "你能跳得高吗？", a: "I can jump high.", aZh: "我能跳得高。" },
        { q: "Can you run fast?", qZh: "你能跑得快吗？", a: "I can't run fast.", aZh: "我不能跑得快。" },
        { q: "Let's play together!", qZh: "我们一起玩吧！", a: "Sports are fun.", aZh: "运动真有趣。" }
      ],
      listenSentence: { en: "I can jump high.", zh: "我能跳得高。" },
      trainSentence: { en: "I like basketball best.", zh: "我最喜欢篮球。" },
      stamp: {
        word: "sport",
        zh: "运动",
        emoji: "🏃",
        chunks: ["sp", "ort"],
        tip: "先把 sp 连在一起，再合上 ort，就是 sport。"
      },
      roleplay: {
        scene: "袋鼠教练举着麦克风，采访你最喜欢的运动。",
        speaker: "袋鼠教练",
        speakerEmoji: "🦘",
        prompt: "What sport do you like best?",
        promptZh: "你最喜欢什么运动？",
        model: "I like basketball best.",
        modelZh: "我最喜欢篮球。",
        options: [
          { en: "I like basketball best.", zh: "我最喜欢篮球。", correct: true },
          { en: "I like spring best.", zh: "我最喜欢春天。", correct: false },
          { en: "I can swim.", zh: "我会游泳。", correct: false }
        ],
        tip: "问最喜欢的运动，回答 I like + 运动 + best。"
      },
      teach: {
        wrong: "I can jumps high.",
        right: "I can jump high.",
        prompt: "啵啵一紧张，把 jump 多加了尾巴。请小教练修一修。",
        reasons: [
          { zh: "can 后面的动词保持原形，用 jump。", correct: true },
          { zh: "I 后面的动词都要加 s。", correct: false }
        ]
      },
      keySentence: { en: "What sport do you like best? — I like basketball best.", zh: "你最喜欢什么运动？我最喜欢篮球。" },
      parent: {
        target: "What sport do you like best? — I like ... best. / I can ...",
        tonight: "在客厅做三个动作：跳高、快跑、接球；每做一个动作，就一起说一句 I can ...",
        steps: [
          "家长先示范一个动作和一个短句。",
          "换孩子边做边说，不追求一次发音完美。",
          "把 can 后面的动词读清楚，尤其是 jump、run、catch。"
        ],
        homeTask: "设计一个家庭迷你运动会，让孩子给每个项目贴英文名字。",
        pitfall: "球类运动常搭配 play，但本单元重点是 like ... best 和 can + 动词原形，不要一次塞入太多语法。",
        question: "你最喜欢哪一个运动？为什么？",
        microTip: "孩子说 I can jumps high 时，回示范 I can jump high.，让孩子跟说原句即可。"
      },
      stampReward: { emoji: "🏀", name: "跃动草场", subtitle: "活力满格" }
    },
    {
      id: "u4",
      vol: "2A",
      volLabel: "二年级上册",
      number: 4,
      englishTitle: "My Week",
      titleZh: "Builder 的一周",
      station: "七日日历街",
      badge: "📅",
      accent: "#f0ad3d",
      accentSoft: "#fff7df",
      summary: "认识星期，安排每天做的事情。",
      story: {
        sender: "日历街的小狗 Builder",
        emoji: "🐶",
        need: "Builder 的一周故事被风吹散了！星期一领到小狗，星期二画房子，请把每天的故事送回正确日历。"
      },
      words: [
        { en: "Monday", zh: "星期一", emoji: "1️⃣" },
        { en: "Tuesday", zh: "星期二", emoji: "2️⃣" },
        { en: "Wednesday", zh: "星期三", emoji: "3️⃣" },
        { en: "Thursday", zh: "星期四", emoji: "4️⃣" },
        { en: "Friday", zh: "星期五", emoji: "5️⃣" },
        { en: "Saturday", zh: "星期六", emoji: "6️⃣" },
        { en: "Sunday", zh: "星期日", emoji: "7️⃣" },
        { en: "paint", zh: "涂色；刷漆", emoji: "🖌️" }
      ],
      listenWordIds: [0, 1, 2, 4, 7],
      pairs: [
        { q: "What day is it today?", qZh: "今天星期几？", a: "It's Friday.", aZh: "今天星期五。" },
        { q: "What do you do on Friday?", qZh: "星期五你做什么？", a: "I play football on Friday.", aZh: "我星期五踢足球。" },
        { q: "What do you do on Monday?", qZh: "星期一你做什么？", a: "I get a little dog on Monday.", aZh: "我星期一得到一只小狗。" },
        { q: "What do you do on Tuesday?", qZh: "星期二你做什么？", a: "I draw a house on Tuesday.", aZh: "我星期二画一座房子。" }
      ],
      listenSentence: { en: "I play football on Friday.", zh: "我星期五踢足球。" },
      trainSentence: { en: "I play football on Friday.", zh: "我星期五踢足球。" },
      stamp: {
        word: "Friday",
        zh: "星期五",
        emoji: "5️⃣",
        chunks: ["Fri", "day"],
        tip: "很多星期词都以 day 结尾，Fri + day 就是 Friday。"
      },
      roleplay: {
        scene: "日历街的邮筒问今天星期几，请你看看日历回答。",
        speaker: "日历邮筒",
        speakerEmoji: "📮",
        prompt: "What day is it today?",
        promptZh: "今天星期几？",
        model: "It's Friday.",
        modelZh: "今天星期五。",
        options: [
          { en: "It's Friday.", zh: "今天星期五。", correct: true },
          { en: "It's seven o'clock.", zh: "七点了。", correct: false },
          { en: "It's sunny.", zh: "天气晴朗。", correct: false }
        ],
        tip: "问星期几，回答 It's + 星期。"
      },
      teach: {
        wrong: "I play football in Friday.",
        right: "I play football on Friday.",
        prompt: "啵啵把星期五前面的小词用错了，帮它换回来。",
        reasons: [
          { zh: "具体的星期前用 on，on Friday。", correct: true },
          { zh: "所有星期前面都用 in。", correct: false }
        ]
      },
      keySentence: { en: "What day is it today? — It's Friday.", zh: "今天星期几？今天星期五。" },
      parent: {
        target: "What day is it today? — It's ... / I ... on ...",
        tonight: "在家庭日历上圈出今天，再请孩子说一句今天或星期五做的事。",
        steps: [
          "家长指日历问 What day is it today?。",
          "孩子说出星期后，再追问 What do you do on ...?",
          "把 on 和星期连在一起听，弱化抽象规则。"
        ],
        homeTask: "一起把一周七天写成小火车车厢，每天睡前说一次 It's ... today.",
        pitfall: "Tuesday 和 Thursday、Wednesday 的读音容易混，先用日历顺序帮孩子建立整体印象。",
        question: "这一周里，哪一天你最期待？为什么？",
        microTip: "星期词首字母都要大写；写卡片时顺手提醒一次就够了。"
      },
      stampReward: { emoji: "📅", name: "七日日历街", subtitle: "一周好计划" }
    },
    {
      id: "u5",
      vol: "2A",
      volLabel: "二年级上册",
      number: 5,
      englishTitle: "My Weekend",
      titleZh: "松鼠奶奶的生日",
      station: "周末邮乐场",
      badge: "🎈",
      accent: "#ff9b55",
      accentSoft: "#fff2e6",
      summary: "聊聊周末做什么，学会安排家庭小事。",
      story: {
        sender: "准备生日惊喜的松鼠一家",
        emoji: "🐿️",
        need: "松鼠奶奶的生日就在周末！请大家把读书、打扫、做卡片和煮面这些任务准确送到周末邮乐场。"
      },
      words: [
        { en: "weekend", zh: "周末", emoji: "🎪" },
        { en: "Saturday", zh: "星期六", emoji: "6️⃣" },
        { en: "Sunday", zh: "星期日", emoji: "7️⃣" },
        { en: "read books", zh: "读书", emoji: "📚" },
        { en: "clean my room", zh: "整理房间", emoji: "🧹" },
        { en: "make a card", zh: "做一张卡片", emoji: "💌" },
        { en: "cook noodles", zh: "煮面条", emoji: "🍜" }
      ],
      listenWordIds: [3, 4, 5, 6],
      pairs: [
        { q: "What do you do on the weekend?", qZh: "你周末做什么？", a: "I read books on Sunday.", aZh: "我星期日读书。" },
        { q: "What do you do on Saturday?", qZh: "你星期六做什么？", a: "I clean my room on Saturday.", aZh: "我星期六整理房间。" },
        { q: "What do you do for Grandma?", qZh: "你为奶奶做什么？", a: "I make a card.", aZh: "我做一张卡片。" },
        { q: "What do you do on Sunday?", qZh: "你星期日做什么？", a: "I cook noodles on Sunday.", aZh: "我星期日煮面条。" }
      ],
      listenSentence: { en: "I clean my room on Saturday.", zh: "我星期六整理房间。" },
      trainSentence: { en: "I read books on Sunday.", zh: "我星期日读书。" },
      stamp: {
        word: "weekend",
        zh: "周末",
        emoji: "🎪",
        chunks: ["week", "end"],
        tip: "week 是一周，end 是末尾；一周的末尾就是 weekend。"
      },
      roleplay: {
        scene: "松鼠奶奶笑眯眯地问你周末最喜欢做什么。",
        speaker: "松鼠奶奶",
        speakerEmoji: "🐿️",
        prompt: "What do you do on the weekend?",
        promptZh: "你周末做什么？",
        model: "I read books on Sunday.",
        modelZh: "我星期日读书。",
        options: [
          { en: "I read books on Sunday.", zh: "我星期日读书。", correct: true },
          { en: "I go to school by bus.", zh: "我坐公交车去学校。", correct: false },
          { en: "I'm eight.", zh: "我八岁。", correct: false }
        ],
        tip: "回答周末活动，说清动作和星期：I + 活动 + on + 星期。"
      },
      teach: {
        wrong: "What do you do in the weekend?",
        right: "What do you do on the weekend?",
        prompt: "啵啵把“在周末”的小词说错了，请你当语法小邮差。",
        reasons: [
          { zh: "周末固定搭配 on the weekend。", correct: true },
          { zh: "weekend 前面只能用 in。", correct: false }
        ]
      },
      keySentence: { en: "What do you do on the weekend? — I read books on Sunday.", zh: "你周末做什么？我星期日读书。" },
      parent: {
        target: "What do you do on the weekend? — I ... on Saturday / Sunday.",
        tonight: "周末真的和孩子做一件小事，再请他用英语说出 I ... on Saturday/Sunday。",
        steps: [
          "先听孩子说，不急着纠正每个音。",
          "帮孩子把动作和星期说清楚。",
          "做完事情后，再回头说一遍完整的句子。"
        ],
        homeTask: "做一张周末小计划卡，只写两件事，并给每件事配一幅小画。",
        pitfall: "on the weekend、on Saturday 是固定搭配；不要只背规则，放进真实周末计划里反复说。",
        question: "这个周末，你最想和谁一起做什么？",
        microTip: "孩子能说出动作就值得肯定，星期和 on 可以下一次再补完整。"
      },
      stampReward: { emoji: "🎈", name: "周末邮乐场", subtitle: "快乐有计划" }
    },
    {
      id: "u6",
      vol: "2A",
      volLabel: "二年级上册",
      number: 6,
      englishTitle: "Animals Are Fun",
      titleZh: "动物侦探社",
      station: "奇趣动物谷",
      badge: "🐒",
      accent: "#8b70d8",
      accentSoft: "#f2edff",
      summary: "观察动物外形和能力，玩一场动物侦探游戏。",
      story: {
        sender: "爱出谜语的猴子侦探",
        emoji: "🐒",
        need: "动物谷的选手卡全混在一起了！请根据长耳朵、强壮的腿和快跑、游泳本领，把每张卡送回主人手里。"
      },
      words: [
        { en: "monkey", zh: "猴子", emoji: "🐒" },
        { en: "rabbit", zh: "兔子", emoji: "🐰" },
        { en: "duck", zh: "鸭子", emoji: "🦆" },
        { en: "tiger", zh: "老虎", emoji: "🐯" },
        { en: "elephant", zh: "大象", emoji: "🐘" },
        { en: "climb high", zh: "爬得高", emoji: "🧗" },
        { en: "run fast", zh: "跑得快", emoji: "🐆" },
        { en: "swim fast", zh: "游得快", emoji: "🐬" }
      ],
      listenWordIds: [0, 1, 2, 3, 4],
      pairs: [
        { q: "What animal is this?", qZh: "这是什么动物？", a: "It's a white rabbit.", aZh: "它是一只白兔。" },
        { q: "What does it have?", qZh: "它有什么？", a: "It has two long ears.", aZh: "它有两只长耳朵。" },
        { q: "Can it run fast?", qZh: "它能跑得快吗？", a: "It can run fast.", aZh: "它能跑得快。" },
        { q: "What can the monkey do?", qZh: "猴子会做什么？", a: "It can climb high.", aZh: "它能爬得很高。" }
      ],
      listenSentence: { en: "It can run fast.", zh: "它能跑得快。" },
      trainSentence: { en: "It has two long ears.", zh: "它有两只长耳朵。" },
      stamp: {
        word: "rabbit",
        zh: "兔子",
        emoji: "🐰",
        chunks: ["rab", "bit"],
        tip: "rab 加 bit，两个声音连起来，就是蹦蹦跳跳的 rabbit。"
      },
      roleplay: {
        scene: "动物侦探指向一只白兔，请你用完整句子回答。",
        speaker: "猴子侦探",
        speakerEmoji: "🐒",
        prompt: "What animal is this?",
        promptZh: "这是什么动物？",
        model: "It's a white rabbit.",
        modelZh: "它是一只白兔。",
        options: [
          { en: "It's a white rabbit.", zh: "它是一只白兔。", correct: true },
          { en: "It's a yellow duck.", zh: "它是一只黄鸭。", correct: false },
          { en: "It's a monkey.", zh: "它是一只猴子。", correct: false }
        ],
        tip: "回答动物是什么，用 It's a + 颜色 + 动物。"
      },
      teach: {
        wrong: "It have long ears.",
        right: "It has long ears.",
        prompt: "啵啵把“它有”说错啦，帮它把句子送回正确轨道。",
        reasons: [
          { zh: "it 是第三人称单数，要用 has。", correct: true },
          { zh: "have 和 has 在任何句子里都一样。", correct: false }
        ]
      },
      keySentence: { en: "What animal is this? — It's a white rabbit. It has two long ears.", zh: "这是什么动物？它是一只白兔，有两只长耳朵。" },
      parent: {
        target: "What animal is this? — It's a ... / It has ... / It can ...",
        tonight: "玩动物猜谜：家长说 It has long ears. It can run fast.，孩子猜动物，再互换角色。",
        steps: [
          "先描述一个最明显的特征，不直接说答案。",
          "孩子猜出后，请他说一句 It's a ...。",
          "再一起加上 It has ... 或 It can ...。"
        ],
        homeTask: "用家里的玩偶或动物卡，做三张“外形 + 本领”小档案。",
        pitfall: "It have 是孩子很常见的错误；不贴标签，直接示范 It has，让孩子跟说一遍。",
        question: "如果让你养一种动物，你会选什么？它有什么本领？",
        microTip: "先让孩子听懂描述，再鼓励他说；能说出 It's a rabbit 已经很棒。"
      },
      stampReward: { emoji: "🐒", name: "奇趣动物谷", subtitle: "观察小侦探" }
    },
    {
      id: "u7",
      vol: "2B",
      volLabel: "二年级下册",
      number: 7,
      englishTitle: "Lovely Seasons",
      titleZh: "风车奶奶的明信片",
      station: "四季风车坡",
      badge: "🌈",
      accent: "#ef7e9c",
      accentSoft: "#fff0f4",
      summary: "感受四季天气，表达最喜欢的季节和活动。",
      story: {
        sender: "转个不停的风车奶奶",
        emoji: "🧚",
        need: "春风、夏雨、秋叶和冬雪把季节明信片吹散了。请听清天气和活动，把四季重新送回风车坡。"
      },
      words: [
        { en: "spring", zh: "春天", emoji: "🌸" },
        { en: "summer", zh: "夏天", emoji: "🏖️" },
        { en: "autumn", zh: "秋天", emoji: "🍂" },
        { en: "winter", zh: "冬天", emoji: "❄️" },
        { en: "warm", zh: "温暖的", emoji: "🌤️" },
        { en: "hot", zh: "炎热的", emoji: "🔥" },
        { en: "cool", zh: "凉爽的", emoji: "🍃" },
        { en: "cold", zh: "寒冷的", emoji: "🧊" }
      ],
      listenWordIds: [0, 1, 2, 3],
      pairs: [
        { q: "Which season do you like best?", qZh: "你最喜欢哪个季节？", a: "I like spring best.", aZh: "我最喜欢春天。" },
        { q: "What's spring like?", qZh: "春天怎么样？", a: "Spring is warm.", aZh: "春天很温暖。" },
        { q: "What do you do in winter?", qZh: "冬天你做什么？", a: "We play in the snow.", aZh: "我们在雪地里玩。" },
        { q: "What do you see in spring?", qZh: "春天你看到什么？", a: "We see flowers bloom.", aZh: "我们看到花儿开放。" }
      ],
      listenSentence: { en: "Spring is warm.", zh: "春天很温暖。" },
      trainSentence: { en: "We play in the snow.", zh: "我们在雪地里玩。" },
      stamp: {
        word: "spring",
        zh: "春天",
        emoji: "🌸",
        chunks: ["spr", "ing"],
        tip: "把 spr 轻轻连在一起，再接 ing，春天的声音就冒芽了。"
      },
      roleplay: {
        scene: "风车奶奶坐在开满花的山坡上，问你喜欢哪个季节。",
        speaker: "风车奶奶",
        speakerEmoji: "🧚",
        prompt: "Which season do you like best?",
        promptZh: "你最喜欢哪个季节？",
        model: "I like spring best.",
        modelZh: "我最喜欢春天。",
        options: [
          { en: "I like spring best.", zh: "我最喜欢春天。", correct: true },
          { en: "I like Monday best.", zh: "我最喜欢星期一。", correct: false },
          { en: "It's warm today.", zh: "今天很暖和。", correct: false }
        ],
        tip: "问最喜欢的季节，用 I like + 季节 + best 回答。"
      },
      teach: {
        wrong: "We play on the snow.",
        right: "We play in the snow.",
        prompt: "啵啵站到了雪地外面？帮它找到正确的“在雪地里”。",
        reasons: [
          { zh: "在雪地里用 in the snow。", correct: true },
          { zh: "snow 前面只能用 on。", correct: false }
        ]
      },
      keySentence: { en: "Which season do you like best? — I like spring best. Spring is warm.", zh: "你最喜欢哪个季节？我最喜欢春天，春天很温暖。" },
      parent: {
        target: "Which season do you like best? — I like ... best. / ... is warm / hot / cool / cold.",
        tonight: "翻出四季衣服或照片，一起选出最喜欢的季节，再说一句天气和活动。",
        steps: [
          "先问 Which season do you like best?。",
          "孩子说出季节后，再追问天气 warm / hot / cool / cold。",
          "最后一起说一个季节活动，如 We play in the snow."
        ],
        homeTask: "在窗边观察一棵树，分别说说四季里它可能是什么样子。",
        pitfall: "季节 + 天气 + 活动要连成一段真实表达，不必只背孤立单词。",
        question: "你最喜欢哪个季节？为什么？",
        microTip: "孩子说 I like spring. 时，可以追问 best，让表达更贴近单元目标。"
      },
      stampReward: { emoji: "🌈", name: "四季风车坡", subtitle: "四季观察家" }
    },
    {
      id: "u8",
      vol: "2B",
      volLabel: "二年级下册",
      number: 8,
      englishTitle: "Weather",
      titleZh: "今天天气我来播",
      station: "云朵气象台",
      badge: "🌦️",
      accent: "#43aac5",
      accentSoft: "#e9f8fc",
      summary: "播报天气，并为不同天气搭配衣服。",
      story: {
        sender: "戴云朵帽的天气播报员",
        emoji: "☁️",
        need: "今晚的天气直播就要开始，可晴、雨、风、雪的图标和衣服卡全乱了。请帮播报员完成今天的节目！"
      },
      words: [
        { en: "sunny", zh: "晴朗的", emoji: "☀️" },
        { en: "windy", zh: "有风的", emoji: "🌬️" },
        { en: "cloudy", zh: "多云的", emoji: "☁️" },
        { en: "rainy", zh: "下雨的", emoji: "🌧️" },
        { en: "snowy", zh: "下雪的", emoji: "🌨️" },
        { en: "T-shirt", zh: "T 恤", emoji: "👕" },
        { en: "raincoat", zh: "雨衣", emoji: "🧥" },
        { en: "sweater", zh: "毛衣", emoji: "🧶" }
      ],
      listenWordIds: [0, 1, 2, 3, 4, 5, 6, 7],
      pairs: [
        { q: "How's the weather?", qZh: "天气怎么样？", a: "It's sunny.", aZh: "天气晴朗。" },
        { q: "How's the weather today?", qZh: "今天天气怎么样？", a: "It's windy and cold.", aZh: "今天有风又寒冷。" },
        { q: "What do we need?", qZh: "我们需要什么？", a: "We need our raincoats.", aZh: "我们需要雨衣。" },
        { q: "It's snowy. What do we need?", qZh: "下雪了，我们需要什么？", a: "We need our sweaters and coats.", aZh: "我们需要毛衣和外套。" }
      ],
      listenSentence: { en: "It's windy and cold.", zh: "天气有风又寒冷。" },
      trainSentence: { en: "We need our raincoats.", zh: "我们需要雨衣。" },
      stamp: {
        word: "sunny",
        zh: "晴朗的",
        emoji: "☀️",
        chunks: ["sun", "ny"],
        tip: "sun 后面加上 y 的轻音，sun + ny 就是 sunny。"
      },
      roleplay: {
        scene: "窗外下着雨。播报员指着窗外，请你完成今天的天气播报。",
        speaker: "天气播报员",
        speakerEmoji: "☁️",
        prompt: "How's the weather?",
        promptZh: "天气怎么样？",
        model: "It's rainy. We need our raincoats.",
        modelZh: "下雨了，我们需要雨衣。",
        options: [
          { en: "It's rainy. We need our raincoats.", zh: "下雨了，我们需要雨衣。", correct: true },
          { en: "It's sunny. We need our T-shirts.", zh: "晴天，我们需要 T 恤。", correct: false },
          { en: "It's Friday.", zh: "今天星期五。", correct: false }
        ],
        tip: "先说天气 It's rainy.，再说衣服 We need our raincoats.。"
      },
      teach: {
        wrong: "It's rain today.",
        right: "It's rainy today.",
        prompt: "啵啵把天气说成了“雨”，帮它换成描述天气的形容词。",
        reasons: [
          { zh: "描述天气用形容词 rainy。", correct: true },
          { zh: "rain 和 rainy 完全一样。", correct: false }
        ]
      },
      keySentence: { en: "How's the weather? — It's rainy. We need our raincoats.", zh: "天气怎么样？下雨了，我们需要雨衣。" },
      parent: {
        target: "How's the weather? — It's sunny / windy / cloudy / rainy / snowy. / We need ...",
        tonight: "早晨看窗外做一次英文天气播报，再一起选今天要穿的衣服。",
        steps: [
          "家长先问 How's the weather?。",
          "孩子说出一个天气词，能加 and cold 等更棒。",
          "一起看衣柜，说一句 We need our ...。"
        ],
        homeTask: "在窗边画四个天气图标，晴天、有风、下雨、下雪各说一遍。",
        pitfall: "天气词结尾的 y 不是“没意义”，它把名词变成描述天气的形容词，比如 rain → rainy。",
        question: "今天是什么天气？出门需要带什么？",
        microTip: "先让孩子听懂 How's，不要求家长讲缩写来源；说顺了自然明白。"
      },
      stampReward: { emoji: "🌦️", name: "云朵气象台", subtitle: "天气小主播" }
    },
    {
      id: "u9",
      vol: "2B",
      volLabel: "二年级下册",
      number: 9,
      englishTitle: "Hello, Months!",
      titleZh: "苹果树月历",
      station: "十二月小火车",
      badge: "🚂",
      accent: "#6f8be8",
      accentSoft: "#eef2ff",
      summary: "认识十二个月份，观察苹果树随月份变化。",
      story: {
        sender: "苹果树列车长",
        emoji: "🌳",
        need: "十二个月份车厢排错了顺序，苹果树的花和果实也找不到自己的月份。请把月份车厢按顺序接好！"
      },
      words: [
        { en: "January", zh: "一月", emoji: "🎆" },
        { en: "February", zh: "二月", emoji: "💗" },
        { en: "March", zh: "三月", emoji: "🌱" },
        { en: "April", zh: "四月", emoji: "🌧️" },
        { en: "May", zh: "五月", emoji: "🌷" },
        { en: "June", zh: "六月", emoji: "🍉" },
        { en: "July", zh: "七月", emoji: "🏖️" },
        { en: "August", zh: "八月", emoji: "🌻" },
        { en: "September", zh: "九月", emoji: "🍎" },
        { en: "October", zh: "十月", emoji: "🍂" },
        { en: "November", zh: "十一月", emoji: "🍁" },
        { en: "December", zh: "十二月", emoji: "❄️" }
      ],
      listenWordIds: [2, 4, 8, 10, 11],
      pairs: [
        { q: "Which month do you like?", qZh: "你喜欢哪个月份？", a: "I like May.", aZh: "我喜欢五月。" },
        { q: "What month is it?", qZh: "现在是几月？", a: "It is May now.", aZh: "现在是五月。" },
        { q: "What are the flowers doing?", qZh: "花儿在做什么？", a: "The flowers are blooming.", aZh: "花儿正在开放。" },
        { q: "What month comes after October?", qZh: "十月之后是几月？", a: "November.", aZh: "十一月。" }
      ],
      listenSentence: { en: "It is May now.", zh: "现在是五月。" },
      trainSentence: { en: "The flowers are blooming.", zh: "花儿正在开放。" },
      stamp: {
        word: "September",
        zh: "九月",
        emoji: "🍎",
        chunks: ["Sep", "tem", "ber"],
        tip: "Sep-tem-ber 有三个音节，边拍手边拼，九月小火车就接好啦。"
      },
      roleplay: {
        scene: "苹果树列车长指着五月的花海，问你喜欢哪个月份。",
        speaker: "苹果树列车长",
        speakerEmoji: "🌳",
        prompt: "Which month do you like?",
        promptZh: "你喜欢哪个月份？",
        model: "I like May.",
        modelZh: "我喜欢五月。",
        options: [
          { en: "I like May.", zh: "我喜欢五月。", correct: true },
          { en: "I like Monday.", zh: "我喜欢星期一。", correct: false },
          { en: "It is May.", zh: "现在是五月。", correct: false }
        ],
        tip: "问喜欢哪个月，用 I like + 月份 回答；It is May. 是在说“现在是五月”。"
      },
      teach: {
        wrong: "It is may now.",
        right: "It is May now.",
        prompt: "啵啵把五月写成了小写，帮它把月份名写好。",
        reasons: [
          { zh: "月份名是专有名词，首字母要大写。", correct: true },
          { zh: "月份名永远都写小写。", correct: false }
        ]
      },
      keySentence: { en: "Which month do you like? — I like May. It is May now. The flowers are blooming.", zh: "你喜欢哪个月份？我喜欢五月。现在是五月，花儿正在开放。" },
      parent: {
        target: "Which month do you like? — I like ... / It is ... now.",
        tonight: "一起拍手读月份：March、May、September、November 多听几遍，再找找家人的生日月份。",
        steps: [
          "先按顺序听十二个月份，不要求当天背完。",
          "挑三个特别容易混的月份，慢速跟读。",
          "最后问 Which month do you like?，让孩子自由选择。"
        ],
        homeTask: "在日历上圈出三个节日或家人生日，用英语说一次所在月份。",
        pitfall: "月份名较长，先拍手分音节，如 Sep-tem-ber、No-vem-ber、De-cem-ber。",
        question: "你最喜欢的月份是哪一个月？那个月会有什么有趣的事？",
        microTip: "孩子记住顺序比一次读准所有月份更重要；允许指着日历慢慢找。"
      },
      stampReward: { emoji: "🚂", name: "十二月小火车", subtitle: "月份列车长" }
    },
    {
      id: "u10",
      vol: "2B",
      volLabel: "二年级下册",
      number: 10,
      englishTitle: "Happy Birthday!",
      titleZh: "惊喜生日派对",
      station: "生日蛋糕广场",
      badge: "🎂",
      accent: "#e977a7",
      accentSoft: "#fff0f7",
      summary: "询问生日月份，表达喜欢的礼物和颜色。",
      story: {
        sender: "正在筹备派对的蛋糕师",
        emoji: "🧁",
        need: "生日蛋糕广场要办一场惊喜派对！请确认小寿星的生日月份、喜欢的蛋糕、颜色和贺卡，让派对准时开始。"
      },
      words: [
        { en: "birthday", zh: "生日", emoji: "🎂" },
        { en: "cake", zh: "蛋糕", emoji: "🍰" },
        { en: "flower", zh: "花", emoji: "🌷" },
        { en: "card", zh: "贺卡", emoji: "💌" },
        { en: "gift", zh: "礼物", emoji: "🎁" },
        { en: "colour", zh: "颜色", emoji: "🎨" },
        { en: "red", zh: "红色", emoji: "🔴" },
        { en: "February", zh: "二月", emoji: "💗" }
      ],
      listenWordIds: [0, 1, 2, 3, 4, 6, 7],
      pairs: [
        { q: "When is your birthday?", qZh: "你的生日在什么时候？", a: "My birthday is in February.", aZh: "我的生日在二月。" },
        { q: "Do you like cakes?", qZh: "你喜欢蛋糕吗？", a: "Yes, I do. They are yummy.", aZh: "是的，它们很好吃。" },
        { q: "What colour do you like?", qZh: "你喜欢什么颜色？", a: "I like red.", aZh: "我喜欢红色。" },
        { q: "What's this for you?", qZh: "这是给你的什么？", a: "Here is a birthday card for you.", aZh: "这是给你的生日贺卡。" }
      ],
      listenSentence: { en: "My birthday is in February.", zh: "我的生日在二月。" },
      trainSentence: { en: "Here is a birthday card for you.", zh: "这是给你的生日贺卡。" },
      stamp: {
        word: "birthday",
        zh: "生日",
        emoji: "🎂",
        chunks: ["birth", "day"],
        tip: "birth 加上 day，就是属于你的特别日子 birthday。"
      },
      roleplay: {
        scene: "今天你扮演一位生日在二月的小寿星，蛋糕师正在问你。",
        speaker: "蛋糕师",
        speakerEmoji: "🧁",
        prompt: "When is your birthday?",
        promptZh: "你的生日在什么时候？",
        model: "My birthday is in February.",
        modelZh: "我的生日在二月。",
        options: [
          { en: "My birthday is in February.", zh: "我的生日在二月。", correct: true },
          { en: "My birthday is on February.", zh: "我的生日在二月（用词不自然）。", correct: false },
          { en: "I like cakes.", zh: "我喜欢蛋糕。", correct: false }
        ],
        tip: "生日在哪个月，用 in + 月份：in February。"
      },
      teach: {
        wrong: "My birthday is on February.",
        right: "My birthday is in February.",
        prompt: "啵啵把生日月份前面的小词用错了，请帮它修好。",
        reasons: [
          { zh: "月份前用 in，in February。", correct: true },
          { zh: "所有月份前都要用 on。", correct: false }
        ]
      },
      keySentence: { en: "When is your birthday? — My birthday is in February.", zh: "你的生日在什么时候？我的生日在二月。" },
      parent: {
        target: "When is your birthday? — My birthday is in ... / Do you like ...? — Yes, I do.",
        tonight: "做一张家庭生日月历，让孩子先说自己的生日，再问爸爸妈妈的生日。",
        steps: [
          "先问 When is your birthday?，允许孩子看月历回答。",
          "再问 Do you like cakes / flowers?，孩子用 Yes, I do. 或 No, I don't. 回答。",
          "最后一起说一句 Happy birthday!。"
        ],
        homeTask: "给家人画一张生日贺卡，写上月份，并说 Here is a birthday card for you.",
        pitfall: "生日在某个月用 in February，具体日期才用 on；二年级先听熟 in + 月份。",
        question: "你希望怎样过生日？想邀请谁？",
        microTip: "如果孩子说 on February，可以笑着示范 My birthday is in February.，再让他选最喜欢的月份替换。"
      },
      stampReward: { emoji: "🎂", name: "生日蛋糕广场", subtitle: "派对策划师" }
    },
    {
      id: "u11",
      vol: "2B",
      volLabel: "二年级下册",
      number: 11,
      englishTitle: "The Five Magic Words",
      titleZh: "五颗魔法星",
      station: "魔法礼貌镇",
      badge: "✨",
      accent: "#30b7a5",
      accentSoft: "#e8fbf7",
      summary: "在真实情境里使用请、谢谢、对不起和回应。",
      story: {
        sender: "五颗魔法星的信使",
        emoji: "🌟",
        need: "魔法礼貌镇的五颗星星被风吹跑了！请把 Please、Thank you、Excuse me、I'm sorry 和 You are welcome 送回正确的对话里。"
      },
      words: [
        { en: "please", zh: "请", emoji: "🙏" },
        { en: "thank you", zh: "谢谢你", emoji: "💖" },
        { en: "excuse me", zh: "打扰一下", emoji: "🙋" },
        { en: "sorry", zh: "对不起", emoji: "😔" },
        { en: "welcome", zh: "不用谢", emoji: "🤗" },
        { en: "cupcake", zh: "纸杯蛋糕", emoji: "🧁" },
        { en: "banana", zh: "香蕉", emoji: "🍌" },
        { en: "apple", zh: "苹果", emoji: "🍎" }
      ],
      listenWordIds: [5, 6, 7],
      pairs: [
        { q: "Can I have a banana?", qZh: "我可以要一根香蕉吗？", a: "Here you are.", aZh: "给你。" },
        { q: "Thank you!", qZh: "谢谢你！", a: "You are welcome.", aZh: "不用谢。" },
        { q: "I'm sorry.", qZh: "对不起。", a: "That's OK.", aZh: "没关系。" },
        { q: "An apple for me, please.", qZh: "请给我一个苹果。", a: "Sure.", aZh: "当然可以。" }
      ],
      listenSentence: { en: "Here you are.", zh: "给你。" },
      trainSentence: { en: "An apple for me, please.", zh: "请给我一个苹果。" },
      stamp: {
        word: "please",
        zh: "请",
        emoji: "🙏",
        chunks: ["pl", "ease"],
        tip: "pl 连在一起，再接 ease，please 就带着魔法出现了。"
      },
      roleplay: {
        scene: "你是礼貌镇的小店长。小顾客想要一根香蕉，请你回应。",
        speaker: "小顾客",
        speakerEmoji: "🐻",
        prompt: "Can I have a banana?",
        promptZh: "我可以要一根香蕉吗？",
        model: "Here you are.",
        modelZh: "给你。",
        options: [
          { en: "Here you are.", zh: "给你。", correct: true },
          { en: "You are welcome.", zh: "不用谢。", correct: false },
          { en: "I'm sorry.", zh: "对不起。", correct: false }
        ],
        tip: "把东西递给别人时，说 Here you are."
      },
      teach: {
        wrong: "Thank you! — Thank you!",
        right: "Thank you! — You are welcome.",
        prompt: "别人向啵啵道谢，啵啵却一直说谢谢。帮它换一句合适的回应。",
        reasons: [
          { zh: "别人道谢，我们回答 You are welcome。", correct: true },
          { zh: "回应感谢也要说 Thank you。", correct: false }
        ]
      },
      keySentence: { en: "Can I have a banana? — Here you are. / Thank you! — You are welcome.", zh: "我可以要一根香蕉吗？给你。谢谢你！不用谢。" },
      parent: {
        target: "Can I have ...? — Here you are. / Thank you! — You are welcome. / I'm sorry. — That's OK.",
        tonight: "在递水果、借过和不小心碰到别人时，自然用出五个魔法词，不专门“考试”。",
        steps: [
          "家长先做示范，把 Please、Thank you 放进真实动作里。",
          "请孩子递给你一样东西，轮流说请求和回应。",
          "一天只重点练一个情境，避免五个词同时纠正。"
        ],
        homeTask: "吃水果时玩“小小点心店”：孩子说 Can I have an apple, please?，家长答 Here you are.",
        pitfall: "Excuse me 用于打扰或借过，I'm sorry 用于做错事；先让孩子感受情境，再区分两个词。",
        question: "今天你听到谁说谢谢？你是怎么回应的？",
        microTip: "礼貌语的价值在于真实使用，家长主动说、慢慢等，比反复抽问更有效。"
      },
      stampReward: { emoji: "✨", name: "魔法礼貌镇", subtitle: "礼貌魔法师" }
    },
    {
      id: "u12",
      vol: "2B",
      volLabel: "二年级下册",
      number: 12,
      englishTitle: "Ready to Help",
      titleZh: "气球与彩虹桥",
      station: "互助彩虹桥",
      badge: "🤝",
      accent: "#5a78c8",
      accentSoft: "#eef2ff",
      summary: "主动求助和帮忙，礼貌借物，合作完成任务。",
      story: {
        sender: "背着气球的小河狸",
        emoji: "🦫",
        need: "彩虹桥上的水果滚了一地，气球也还没挂好。请用英语求助、借笔、捡水果、挂气球，把大家的力量连成一座桥！"
      },
      words: [
        { en: "help", zh: "帮助", emoji: "🤝" },
        { en: "worry", zh: "担心", emoji: "😟" },
        { en: "kind", zh: "友善的", emoji: "💛" },
        { en: "pen", zh: "钢笔", emoji: "🖊️" },
        { en: "paint", zh: "颜料", emoji: "🎨" },
        { en: "balloons", zh: "气球", emoji: "🎈" },
        { en: "fruit", zh: "水果", emoji: "🍎" },
        { en: "pick up", zh: "捡起", emoji: "🧺" }
      ],
      listenWordIds: [3, 4, 5, 6],
      pairs: [
        { q: "Who can help me, please?", qZh: "请问谁能帮帮我？", a: "I can help you.", aZh: "我可以帮你。" },
        { q: "May I use your pen, please?", qZh: "我可以借用你的钢笔吗？", a: "Sure. Here you are.", aZh: "当然可以，给你。" },
        { q: "I can't hang the balloons.", qZh: "我挂不好气球。", a: "Don't worry. I can help you.", aZh: "别担心，我可以帮你。" },
        { q: "You helped me!", qZh: "你帮了我！", a: "You're so kind.", aZh: "你真友善。" }
      ],
      listenSentence: { en: "Sure. Here you are.", zh: "当然可以，给你。" },
      trainSentence: { en: "May I use your pen, please?", zh: "我可以借用你的钢笔吗？" },
      stamp: {
        word: "balloons",
        zh: "气球",
        emoji: "🎈",
        chunks: ["bal", "loons"],
        tip: "bal + loons 两个音节，边读边想象气球一个个飘起来。"
      },
      roleplay: {
        scene: "小河狸礼貌地向你借钢笔，请你同意并递给他。",
        speaker: "小河狸",
        speakerEmoji: "🦫",
        prompt: "May I use your pen, please?",
        promptZh: "我可以借用你的钢笔吗？",
        model: "Sure. Here you are.",
        modelZh: "当然可以，给你。",
        options: [
          { en: "Sure. Here you are.", zh: "当然可以，给你。", correct: true },
          { en: "You are welcome.", zh: "不用谢。", correct: false },
          { en: "I'm sorry.", zh: "对不起。", correct: false }
        ],
        tip: "同意借东西，回答 Sure. Here you are."
      },
      teach: {
        wrong: "May I use your pen, please? — You are welcome.",
        right: "May I use your pen, please? — Sure. Here you are.",
        prompt: "小河狸是在借东西，不是在道谢。帮啵啵换一个合适回应。",
        reasons: [
          { zh: "同意借东西，回答 Sure. Here you are。", correct: true },
          { zh: "You are welcome 可以回答所有问题。", correct: false }
        ]
      },
      keySentence: { en: "Who can help me, please? — I can help you. / May I use your pen, please? — Sure. Here you are.", zh: "谁能帮帮我？我可以帮你。我可以借你的钢笔吗？当然可以，给你。" },
      parent: {
        target: "Who can help me? — I can help you. / May I use ...? — Sure. Here you are.",
        tonight: "请孩子帮一个小忙：拿纸巾、摆碗筷或捡起玩具，用英文邀请和感谢。",
        steps: [
          "家长说 Who can help me, please?，等孩子主动回应。",
          "孩子完成后，一起说 You're so kind. 或 Thank you.",
          "再模拟借笔，用 May I use your pen, please? 和 Sure. Here you are. 对话。"
        ],
        homeTask: "设立一天“家庭互助小任务”，每完成一次帮忙，就在彩虹桥上贴一颗小星星。",
        pitfall: "help you 后面可以接动作，如 pick them up / clean it up；先理解动作，不要求孩子背语法术语。",
        question: "今天你帮助了谁？别人帮助你时，你说了什么？",
        microTip: "让孩子真实地帮上忙，再配一句英文，语言会连同“我能做到”的感觉一起被记住。"
      },
      stampReward: { emoji: "🤝", name: "互助彩虹桥", subtitle: "温暖小帮手" }
    }
  ];

  const skillOrder = ["listen", "stamp", "train", "speak", "teach"];
  const coreSkills = ["listen", "stamp", "train", "speak"];
  const skillMeta = {
    listen: { name: "听音镜", short: "听", icon: "ear", color: "#4fa7c7" },
    stamp: { name: "拼读邮戳", short: "拼", icon: "stamp", color: "#f09b4a" },
    train: { name: "句子小火车", short: "句", icon: "train", color: "#5bae86" },
    speak: { name: "开口喇叭", short: "说", icon: "mic", color: "#e36d8c" },
    teach: { name: "小老师", short: "教", icon: "spark", color: "#8b70d8" }
  };

  window.SoundPostData = {
    units,
    skillOrder,
    coreSkills,
    skillMeta,
    versionNote:
      "按北京版 2024 年审定、2025—2026 学年启用的二年级上、下册主题与核心语言点原创设计。北京各区、学校教材版本可能不同，请以孩子课本版权页与目录为准。",
    sources: [
      { label: "北京版二年级上册同步内容", url: "https://yyld.51jiaoxi.com/ershang/bjb/" },
      { label: "北京版二年级下册同步内容", url: "https://yyld.51jiaoxi.com/erxia/bjb/" }
    ]
  };
})();
