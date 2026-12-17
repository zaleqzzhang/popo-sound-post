(function () {
  const units = [
    {
      id: "u1",
      vol: "2A",
      volLabel: "二年级上册",
      number: 1,
      englishTitle: "Feelings",
      titleZh: "我的表情会说话",
      station: "心情小剧场",
      badge: "🎭",
      accent: "#ff8062",
      accentSoft: "#fff0e9",
      summary: "认识常见情绪，用 He / She is ... 说出心情。",
      story: {
        sender: "戴表情面具的小演员",
        emoji: "🎭",
        need: "心情小剧场开演啦！演员们一会儿开心、一会儿生气，请你听清表情，把正确的心情台词送进信里。"
      },
      words: [
        { en: "happy", zh: "高兴的", emoji: "😄" },
        { en: "sad", zh: "伤心的", emoji: "😢" },
        { en: "angry", zh: "生气的", emoji: "😠" },
        { en: "tired", zh: "疲倦的", emoji: "😴" },
        { en: "hungry", zh: "饥饿的", emoji: "🤤" },
        { en: "fun", zh: "有趣的", emoji: "🎉" },
        { en: "show", zh: "演出", emoji: "🎪" },
        { en: "dinner", zh: "正餐；晚饭", emoji: "🍽️" }
      ],
      listenWordIds: [0, 1, 2, 3, 4],
      pairs: [
        { q: "How is she?", qZh: "她感觉怎么样？", a: "She is happy.", aZh: "她很开心。" },
        { q: "How is he?", qZh: "他感觉怎么样？", a: "He is tired.", aZh: "他很累。" },
        { q: "It's a nice show!", qZh: "这是一场精彩的演出！", a: "Yes, it's fun!", aZh: "是的，它很有趣！" },
        { q: "It's six o'clock.", qZh: "六点了。", a: "It's time for dinner. I want an apple.", aZh: "该吃晚饭了。我想吃一个苹果。" }
      ],
      listenSentence: { en: "She is happy.", zh: "她很开心。" },
      trainSentence: { en: "It's time for dinner.", zh: "该吃晚饭了。" },
      stamp: {
        word: "happy",
        zh: "高兴的",
        emoji: "😄",
        chunks: ["hap", "py"],
        tip: "hap 加上 py，两个声音连起来就是 happy。"
      },
      roleplay: {
        scene: "心情剧场里，小演员戴上了开心的表情面具。她感觉怎么样？",
        speaker: "小演员",
        speakerEmoji: "🎭",
        prompt: "How is she?",
        promptZh: "她感觉怎么样？",
        model: "She is happy.",
        modelZh: "她很开心。",
        options: [
          { en: "She is happy.", zh: "她很开心。", correct: true },
          { en: "He is hungry.", zh: "他很饿。", correct: false },
          { en: "She is angry.", zh: "她很生气。", correct: false }
        ],
        tip: "问 she 的心情，用 She is + 情绪词来回答。"
      },
      teach: {
        wrong: "She happy.",
        right: "She is happy.",
        prompt: "啵啵把开心这句话说少了一个小词，帮它补回来。",
        reasons: [
          { zh: "She 后面要用 is，不能省略 be 动词。", correct: true },
          { zh: "She happy 已经是完整句子。", correct: false }
        ]
      },
      keySentence: { en: "How is she? — She is happy. It's a nice show!", zh: "她感觉怎么样？她很开心。这是一场精彩的演出！" },
      parent: {
        target: "How is she / he? — She / He is happy / sad / angry / tired / hungry.",
        tonight: "一起做几个表情脸，轮流指一张问 How is she / he?，孩子用 She / He is ... 回答。",
        steps: [
          "先一起做开心、难过、生气、疲倦、饥饿的表情。",
          "家长指一张脸问 How is she / he?，等孩子 5 秒。",
          "孩子说出情绪词后，再一起补成 She / He is ...。"
        ],
        homeTask: "制作一个表情转盘，转到哪个表情就用英语说一句完整的话。",
        pitfall: "不要说 She happy；先让孩子听熟 She is、He is 这些整体词块。",
        question: "今天什么时候你觉得自己很开心？",
        microTip: "孩子说出 happy 时，先肯定，再自然示范 She is happy.，不要求立刻重复。"
      },
      stampReward: { emoji: "🎭", name: "心情小剧场", subtitle: "表情小演员" }
    },
    {
      id: "u2",
      vol: "2A",
      volLabel: "二年级上册",
      number: 2,
      englishTitle: "Yummy, yummy food!",
      titleZh: "湖边野餐开始啦",
      station: "美味野餐湾",
      badge: "🧺",
      accent: "#ff9b55",
      accentSoft: "#fff2e6",
      summary: "认识常见食物，用 I like ... 表达喜好。",
      story: {
        sender: "准备湖边野餐的小松鼠",
        emoji: "🐿️",
        need: "湖边野餐要开始啦！可食物篮里少了苹果、面包和香蕉牛奶。请把食物名称和喜好准确送进信里。"
      },
      words: [
        { en: "apple", zh: "苹果", emoji: "🍎" },
        { en: "banana", zh: "香蕉", emoji: "🍌" },
        { en: "rice", zh: "米饭", emoji: "🍚" },
        { en: "noodles", zh: "面条", emoji: "🍜" },
        { en: "milk", zh: "牛奶", emoji: "🥛" },
        { en: "bread", zh: "面包", emoji: "🍞" },
        { en: "cake", zh: "蛋糕", emoji: "🍰" },
        { en: "ice cream", zh: "冰激凌", emoji: "🍦" }
      ],
      listenWordIds: [0, 1, 2, 3, 4, 5, 6, 7],
      pairs: [
        { q: "What do you like?", qZh: "你喜欢什么？", a: "I like bananas.", aZh: "我喜欢香蕉。" },
        { q: "Do you like milk?", qZh: "你喜欢牛奶吗？", a: "No, I don't. I love banana milk.", aZh: "不，我不喜欢。我爱香蕉牛奶。" },
        { q: "What's this?", qZh: "这是什么？", a: "It's my banana.", aZh: "这是我的香蕉。" },
        { q: "Let's eat our picnic by the lake!", qZh: "我们去湖边吃野餐吧！", a: "Yummy, yummy food!", aZh: "美味的食物！" }
      ],
      listenSentence: { en: "I like apples and bananas.", zh: "我喜欢苹果和香蕉。" },
      trainSentence: { en: "Let's eat our picnic by the lake!", zh: "我们去湖边吃野餐吧！" },
      stamp: {
        word: "milk",
        zh: "牛奶",
        emoji: "🥛",
        chunks: ["m", "ilk"],
        tip: "m 的轻音加上 ilk，牛奶的声音就出来啦。"
      },
      roleplay: {
        scene: "小松鼠捧着水果篮问你最喜欢什么食物。",
        speaker: "小松鼠",
        speakerEmoji: "🐿️",
        prompt: "What do you like?",
        promptZh: "你喜欢什么？",
        model: "I like bananas.",
        modelZh: "我喜欢香蕉。",
        options: [
          { en: "I like bananas.", zh: "我喜欢香蕉。", correct: true },
          { en: "I like milk.", zh: "我喜欢牛奶。", correct: false },
          { en: "I like rice.", zh: "我喜欢米饭。", correct: false }
        ],
        tip: "问喜欢什么食物，用 I like + 食物回答。"
      },
      teach: {
        wrong: "I likes bananas.",
        right: "I like bananas.",
        prompt: "啵啵说它喜欢香蕉，可动词多了一个小尾巴。",
        reasons: [
          { zh: "I 后面的动词用原形 like。", correct: true },
          { zh: "I 后面的动词都要加 s。", correct: false }
        ]
      },
      keySentence: { en: "What do you like? — I like bananas. Let's eat our picnic by the lake!", zh: "你喜欢什么？我喜欢香蕉。我们去湖边野餐吧！" },
      parent: {
        target: "What do you like? — I like ... / Do you like ...? — Yes, I do. / No, I don't.",
        tonight: "打开冰箱或水果篮，让孩子挑两样食物，用 I like ... 和 Do you like ...? 和你对话。",
        steps: [
          "先指食物说一遍英文，不急着纠正。",
          "问 Do you like ...?，等孩子点头或摇头后再选 Yes / No。",
          "孩子答对后，请他完整说 Yes, I do. 或 No, I don't."
        ],
        homeTask: "摆一次迷你野餐，让孩子给三样食物贴英文小标签。",
        pitfall: "表达喜欢一类可数食物时，常用复数：I like apples / bananas / noodles。",
        question: "如果去野餐，你最想带哪三样食物？",
        microTip: "孩子只说 Yes / No 时，可以笑着接一句 Yes, I do.，再邀请他说完整。"
      },
      stampReward: { emoji: "🧺", name: "美味野餐湾", subtitle: "野餐小主人" }
    },
    {
      id: "u3",
      vol: "2A",
      volLabel: "二年级上册",
      number: 3,
      englishTitle: "Weather",
      titleZh: "今天天气我来播",
      station: "云朵气象站",
      badge: "🌦️",
      accent: "#43aac5",
      accentSoft: "#e9f8fc",
      summary: "询问并描述天气，观察不同城市的天气。",
      story: {
        sender: "戴云朵帽的天气播报员",
        emoji: "☁️",
        need: "今天的天气直播快开始啦！上海下雨、北京晴天，可天气卡片却混在一起。请把正确天气送进播报站。"
      },
      words: [
        { en: "weather", zh: "天气", emoji: "🌦️" },
        { en: "sunny", zh: "阳光充足的", emoji: "☀️" },
        { en: "rainy", zh: "多雨的", emoji: "🌧️" },
        { en: "windy", zh: "多风的", emoji: "🌬️" },
        { en: "snowy", zh: "多雪的", emoji: "🌨️" },
        { en: "worry", zh: "担心", emoji: "😟" },
        { en: "wait", zh: "等待", emoji: "⏳" },
        { en: "later", zh: "之后", emoji: "🕒" }
      ],
      listenWordIds: [0, 1, 2, 3, 4],
      pairs: [
        { q: "What's the weather like?", qZh: "天气怎么样？", a: "It's sunny.", aZh: "天气晴朗。" },
        { q: "What's the weather like in Shanghai?", qZh: "上海天气怎么样？", a: "It's rainy in Shanghai.", aZh: "上海下雨。" },
        { q: "What's the weather like in Beijing?", qZh: "北京天气怎么样？", a: "In Beijing, it's sunny.", aZh: "北京天气晴朗。" },
        { q: "Don't worry.", qZh: "别担心。", a: "OK. Let's wait.", aZh: "好的，我们等一等吧。" }
      ],
      listenSentence: { en: "It's rainy in Shanghai.", zh: "上海下雨。" },
      trainSentence: { en: "In Beijing, it's sunny.", zh: "北京天气晴朗。" },
      stamp: {
        word: "sunny",
        zh: "阳光充足的",
        emoji: "☀️",
        chunks: ["sun", "ny"],
        tip: "sun 后面加上 y 的轻音，sun + ny 就是 sunny。"
      },
      roleplay: {
        scene: "播报员指着窗外的大太阳，想请你播报今天的天气。",
        speaker: "天气播报员",
        speakerEmoji: "☁️",
        prompt: "What's the weather like?",
        promptZh: "天气怎么样？",
        model: "It's sunny.",
        modelZh: "天气晴朗。",
        options: [
          { en: "It's sunny.", zh: "天气晴朗。", correct: true },
          { en: "It's snowy.", zh: "正在下雪。", correct: false },
          { en: "I like apples.", zh: "我喜欢苹果。", correct: false }
        ],
        tip: "描述天气用 It's + 天气词。"
      },
      teach: {
        wrong: "What's weather like?",
        right: "What's the weather like?",
        prompt: "啵啵把天气问句漏掉了一个小词，帮它补回来。",
        reasons: [
          { zh: "weather 前面要加 the。", correct: true },
          { zh: "weather 前面不能加 the。", correct: false }
        ]
      },
      keySentence: { en: "What's the weather like? — It's sunny. / It's rainy in Shanghai.", zh: "天气怎么样？天气晴朗。上海下雨。" },
      parent: {
        target: "What's the weather like? — It's sunny / rainy / windy / snowy. / In ..., it's ...",
        tonight: "早晨一起看窗外，问 What's the weather like?，孩子用 It's ... 播报天气。",
        steps: [
          "先一起看看天空、树木和地面。",
          "家长问 What's the weather like?，等孩子说出天气词。",
          "再一起补成 It's sunny / rainy / windy / snowy."
        ],
        homeTask: "做一张一周天气海报，每天画一个天气图标并说一句。",
        pitfall: "问天气不能漏掉 the 和 like；回答用 It's，不要只说 sunny。",
        question: "今天适合出去玩吗？为什么？",
        microTip: "把 What's the weather like? 当成完整问句来听，不必逐词翻译。"
      },
      stampReward: { emoji: "🌦️", name: "云朵气象站", subtitle: "天气小主播" }
    },
    {
      id: "u4",
      vol: "2A",
      volLabel: "二年级上册",
      number: 4,
      englishTitle: "Seasons",
      titleZh: "风车奶奶的四季画",
      station: "四季风车坡",
      badge: "🌈",
      accent: "#ef7e9c",
      accentSoft: "#fff0f4",
      summary: "认识四季，描述季节并表达喜欢的季节。",
      story: {
        sender: "转不停的风车奶奶",
        emoji: "🧚",
        need: "四季风车转呀转，春花、夏阳、秋叶、冬帽被风吹散了。请听清季节，把四季重新送回风车坡。"
      },
      words: [
        { en: "season", zh: "季节", emoji: "🍃" },
        { en: "spring", zh: "春天", emoji: "🌸" },
        { en: "summer", zh: "夏天", emoji: "🏖️" },
        { en: "autumn", zh: "秋天", emoji: "🍂" },
        { en: "winter", zh: "冬天", emoji: "❄️" },
        { en: "year", zh: "年", emoji: "📆" },
        { en: "make", zh: "制作", emoji: "🛠️" },
        { en: "hat", zh: "帽子", emoji: "🧢" }
      ],
      listenWordIds: [1, 2, 3, 4],
      pairs: [
        { q: "What season is it?", qZh: "现在是什么季节？", a: "It's spring.", aZh: "现在是春天。" },
        { q: "Do you like winter?", qZh: "你喜欢冬天吗？", a: "Yes, I do.", aZh: "是的，我喜欢。" },
        { q: "What season do you like?", qZh: "你喜欢哪个季节？", a: "I like autumn.", aZh: "我喜欢秋天。" },
        { q: "Let's make some pictures!", qZh: "我们来做几张画吧！", a: "OK!", aZh: "好的！" }
      ],
      listenSentence: { en: "It's autumn.", zh: "现在是秋天。" },
      trainSentence: { en: "Let's make some pictures!", zh: "我们来做几张画吧！" },
      stamp: {
        word: "spring",
        zh: "春天",
        emoji: "🌸",
        chunks: ["spr", "ing"],
        tip: "把 spr 轻轻连在一起，再接 ing，春天的声音就冒芽了。"
      },
      roleplay: {
        scene: "风车奶奶指着飘着雪花的窗外，问你喜欢冬天吗。",
        speaker: "风车奶奶",
        speakerEmoji: "🧚",
        prompt: "Do you like winter?",
        promptZh: "你喜欢冬天吗？",
        model: "Yes, I do.",
        modelZh: "是的，我喜欢。",
        options: [
          { en: "Yes, I do.", zh: "是的，我喜欢。", correct: true },
          { en: "It's winter.", zh: "现在是冬天。", correct: false },
          { en: "I like spring.", zh: "我喜欢春天。", correct: false }
        ],
        tip: "Do you like ...? 的肯定回答是 Yes, I do."
      },
      teach: {
        wrong: "It spring.",
        right: "It's spring.",
        prompt: "啵啵把春天的句子少说了一个小声音，帮它补完整。",
        reasons: [
          { zh: "It's 不能省略 is。", correct: true },
          { zh: "季节前面不用 It's。", correct: false }
        ]
      },
      keySentence: { en: "It's spring. I like spring. Do you like winter? — Yes, I do.", zh: "现在是春天，我喜欢春天。你喜欢冬天吗？是的，我喜欢。" },
      parent: {
        target: "What season is it? — It's spring / summer / autumn / winter. / I like ... / Do you like ...? — Yes, I do.",
        tonight: "看窗外或四季照片，轮流问 What season is it? 和 Do you like ...?。",
        steps: [
          "先看花、太阳、落叶或雪花，猜一猜季节。",
          "家长问 What season is it?，孩子用 It's ... 回答。",
          "再问 Do you like ...?，鼓励孩子说 Yes, I do. 或 No, I don't."
        ],
        homeTask: "做一个四季小窗，给四个季节画上代表物，再用英文说名称。",
        pitfall: "注意区分 It's spring.（现在是什么季节）和 I like spring.（我喜欢春天）。",
        question: "你最喜欢哪个季节？那个季节可以做什么？",
        microTip: "四季词较短，可以配合手指或季节卡快速指认，不要求一次背完。"
      },
      stampReward: { emoji: "🌈", name: "四季风车坡", subtitle: "四季收藏家" }
    },
    {
      id: "u5",
      vol: "2A",
      volLabel: "二年级上册",
      number: 5,
      englishTitle: "Clothes",
      titleZh: "今天穿什么",
      station: "阳光衣帽间",
      badge: "👕",
      accent: "#f0ad3d",
      accentSoft: "#fff7df",
      summary: "认识衣物，听懂穿衣指令并表达喜好。",
      story: {
        sender: "爱晒衣服的衣帽店长",
        emoji: "🧺",
        need: "一阵大风吹过，阳光衣帽间的衣服都飞到了草地上！请听清天气和穿衣指令，帮店长把衣服送回衣架。"
      },
      words: [
        { en: "clothes", zh: "衣服；衣物", emoji: "👕" },
        { en: "shirt", zh: "衬衫", emoji: "👔" },
        { en: "skirt", zh: "半身裙", emoji: "👗" },
        { en: "coat", zh: "外套", emoji: "🧥" },
        { en: "shoes", zh: "鞋", emoji: "👟" },
        { en: "hat", zh: "帽子", emoji: "🧢" },
        { en: "put on", zh: "穿上；戴上", emoji: "🪄" },
        { en: "favourite", zh: "最喜欢的", emoji: "⭐" }
      ],
      listenWordIds: [0, 1, 2, 3, 4, 5],
      pairs: [
        { q: "Put on your coat.", qZh: "穿上你的外套。", a: "OK.", aZh: "好的。" },
        { q: "Put on your shoes, Jeff.", qZh: "Jeff，穿上你的鞋。", a: "OK, Mum.", aZh: "好的，妈妈。" },
        { q: "What's this?", qZh: "这是什么？", a: "It's a blue shirt.", aZh: "这是一件蓝色的衬衫。" },
        { q: "Do you like this coat?", qZh: "你喜欢这件外套吗？", a: "No, I don't. I don't like black.", aZh: "不，我不喜欢。我不喜欢黑色。" }
      ],
      listenSentence: { en: "It's a blue shirt.", zh: "这是一件蓝色的衬衫。" },
      trainSentence: { en: "Put on your shoes, Jeff.", zh: "Jeff，穿上你的鞋。" },
      stamp: {
        word: "shirt",
        zh: "衬衫",
        emoji: "👔",
        chunks: ["sh", "irt"],
        tip: "先把 sh 连在一起，再接 irt，shirt 就拼好啦。"
      },
      roleplay: {
        scene: "妈妈指着刮风的窗外，提醒你穿上外套。",
        speaker: "妈妈",
        speakerEmoji: "👩",
        prompt: "Put on your coat.",
        promptZh: "穿上你的外套。",
        model: "OK.",
        modelZh: "好的。",
        options: [
          { en: "OK.", zh: "好的。", correct: true },
          { en: "It's a blue shirt.", zh: "这是一件蓝衬衫。", correct: false },
          { en: "I like apples.", zh: "我喜欢苹果。", correct: false }
        ],
        tip: "听到 Put on your ... 的穿衣指令，可以回答 OK. 或 OK, Mum."
      },
      teach: {
        wrong: "It's blue shirt.",
        right: "It's a blue shirt.",
        prompt: "啵啵介绍衬衫时漏掉了一个小词，帮它补上。",
        reasons: [
          { zh: "单数衣物前要加上 a：a blue shirt。", correct: true },
          { zh: "blue shirt 前面不需要 a。", correct: false }
        ]
      },
      keySentence: { en: "Put on your coat. — OK. What's this? — It's a blue shirt.", zh: "穿上你的外套。好的。这是什么？这是一件蓝色的衬衫。" },
      parent: {
        target: "Put on your ... / It's a ... shirt / I don't like ...",
        tonight: "出门前玩穿衣指令：家长说 Put on your coat / shoes / hat，孩子边做边说 OK.",
        steps: [
          "先把 coat、shoes、hat 和实物对应起来。",
          "家长发指令 Put on your ...，等孩子完成动作。",
          "孩子完成后再一起说一句 It's a ... 或 OK."
        ],
        homeTask: "给玩偶或家人画三件衣服，用 It's a ... shirt / coat / skirt 说一句。",
        pitfall: "单数衣物前用 a / an；shoes 常用复数，不说 a shoes。",
        question: "今天你想穿哪件衣服？为什么？",
        microTip: "孩子指错衣服没关系，先让他完成动作，再自然重复一遍衣物名称。"
      },
      stampReward: { emoji: "👕", name: "阳光衣帽间", subtitle: "穿衣小达人" }
    },
    {
      id: "u6",
      vol: "2A",
      volLabel: "二年级上册",
      number: 6,
      englishTitle: "Happy holiday!",
      titleZh: "把春节祝福送回家",
      station: "新春喜乐街",
      badge: "🧧",
      accent: "#e15f65",
      accentSoft: "#fff0f0",
      summary: "了解春节活动，用 Let's ... 发出邀请并送出祝福。",
      story: {
        sender: "挂着红灯笼的小福娃",
        emoji: "🏮",
        need: "春节庙会就要开场啦！剪纸、饺子和红衣服都准备好了，请把节日祝福和邀请准确送到喜乐街。"
      },
      words: [
        { en: "holiday", zh: "假期", emoji: "🎊" },
        { en: "paper-cut", zh: "剪纸", emoji: "✂️" },
        { en: "jiaozi", zh: "饺子", emoji: "🥟" },
        { en: "put up", zh: "张贴", emoji: "🎐" },
        { en: "lucky", zh: "幸运的", emoji: "🍀" },
        { en: "kite", zh: "风筝", emoji: "🪁" },
        { en: "card", zh: "贺卡", emoji: "💌" },
        { en: "Chinese New Year", zh: "春节", emoji: "🧧" }
      ],
      listenWordIds: [0, 1, 2, 4, 5, 6, 7],
      pairs: [
        { q: "Happy Chinese New Year!", qZh: "新春快乐！", a: "Happy Chinese New Year!", aZh: "新春快乐！" },
        { q: "Let's make paper-cuts!", qZh: "我们一起做剪纸吧！", a: "Good idea!", aZh: "好主意！" },
        { q: "Let's eat jiaozi!", qZh: "我们一起吃饺子吧！", a: "Yummy!", aZh: "真好吃！" },
        { q: "Let's put on red coats!", qZh: "我们一起穿红外套吧！", a: "OK!", aZh: "好的！" }
      ],
      listenSentence: { en: "Let's make paper-cuts!", zh: "我们一起做剪纸吧！" },
      trainSentence: { en: "Let's put on red coats!", zh: "我们一起穿红外套吧！" },
      stamp: {
        word: "lucky",
        zh: "幸运的",
        emoji: "🍀",
        chunks: ["luck", "y"],
        tip: "luck 后面接上 y 的轻音，lucky 就出现啦。"
      },
      roleplay: {
        scene: "小福娃举着红纸和剪刀，邀请你一起做剪纸。",
        speaker: "小福娃",
        speakerEmoji: "🏮",
        prompt: "Let's make paper-cuts!",
        promptZh: "我们一起做剪纸吧！",
        model: "Good idea!",
        modelZh: "好主意！",
        options: [
          { en: "Good idea!", zh: "好主意！", correct: true },
          { en: "I'm hungry.", zh: "我饿了。", correct: false },
          { en: "It's rainy.", zh: "下雨了。", correct: false }
        ],
        tip: "别人发出 Let's ... 邀请，可以用 Good idea! 或 OK! 回应。"
      },
      teach: {
        wrong: "Let's makes paper-cuts!",
        right: "Let's make paper-cuts!",
        prompt: "啵啵邀请大家做剪纸，可动词多了一个小尾巴。",
        reasons: [
          { zh: "Let's 后面的动词用原形 make。", correct: true },
          { zh: "Let's 后面的动词要加 s。", correct: false }
        ]
      },
      keySentence: { en: "Happy Chinese New Year! Let's make paper-cuts! — Good idea!", zh: "新春快乐！我们一起做剪纸吧！好主意！" },
      parent: {
        target: "Happy Chinese New Year! / Let's make paper-cuts / eat jiaozi / put on red coats. — Good idea! / OK!",
        tonight: "一起做一张小剪纸或写一张祝福卡，边做边说 Let's make paper-cuts! 和 Happy Chinese New Year!。",
        steps: [
          "先听一遍节日祝福，再说说春节会做什么。",
          "家长用 Let's ... 发出邀请，孩子用 Good idea! / OK! 回应。",
          "最后一起做一个小手工，把英语放进动作里。"
        ],
        homeTask: "把家里的一件春节装饰指给孩子看，说一次 paper-cut / kite / card 或 jiaozi。",
        pitfall: "Let's 后接动词原形：Let's make，不是 Let's makes。",
        question: "春节时你最喜欢和家人一起做什么？",
        microTip: "节日词可以放进真实动作里：包饺子时说 jiaozi，贴装饰时说 put up。"
      },
      stampReward: { emoji: "🧧", name: "新春喜乐街", subtitle: "春节小福娃" }
    },
    {
      id: "u7",
      vol: "2B",
      volLabel: "二年级下册",
      number: 1,
      englishTitle: "Go around",
      titleZh: "今天去哪儿",
      station: "环游车站",
      badge: "🚆",
      accent: "#5fb4e8",
      accentSoft: "#eaf7ff",
      summary: "认识交通方式，用 by bus / by train 说出怎么去某地。",
      story: {
        sender: "背着旅行包的小熊",
        emoji: "🐻",
        need: "春天到啦！小熊一家要过春节、去三亚、逛动物园，可是车票全混在一起。请听清目的地和交通方式，把车票送到环游车站。"
      },
      words: [
        { en: "bus", zh: "公交车", emoji: "🚌" },
        { en: "car", zh: "汽车", emoji: "🚗" },
        { en: "train", zh: "火车", emoji: "🚆" },
        { en: "plane", zh: "飞机", emoji: "✈️" },
        { en: "farm", zh: "农场", emoji: "🚜" },
        { en: "by", zh: "乘坐；通过", emoji: "🎫" },
        { en: "Chinese", zh: "中国的", emoji: "🇨🇳" },
        { en: "new", zh: "新的", emoji: "✨" },
        { en: "see", zh: "看见；看望", emoji: "👀" }
      ],
      listenWordIds: [0, 1, 2, 3, 4],
      pairs: [
        { q: "How do you go to school?", qZh: "你怎么去上学？", a: "I go to school by bus.", aZh: "我坐公交车去上学。" },
        { q: "I go to Sanya.", qZh: "我去三亚。", a: "I go by plane.", aZh: "我坐飞机去。" },
        { q: "It's Chinese New Year.", qZh: "春节到了。", a: "We go to my grandma's home by train.", aZh: "我们坐火车去奶奶家。" },
        { q: "Let's go to the zoo.", qZh: "我们去动物园吧。", a: "Great! Let's see the animals.", aZh: "太好了！我们去看动物吧。" }
      ],
      listenSentence: { en: "It's Chinese New Year.", zh: "春节到了。" },
      trainSentence: { en: "I go to school by bus.", zh: "我坐公交车去上学。" },
      stamp: {
        word: "train",
        zh: "火车",
        emoji: "🚆",
        chunks: ["tr", "ain"],
        tip: "tr 连在一起，再接上 ain，火车就出发啦。"
      },
      roleplay: {
        scene: "小熊站在车站地图前，想知道你怎么去上学。",
        speaker: "小熊",
        speakerEmoji: "🐻",
        prompt: "How do you go to school?",
        promptZh: "你怎么去上学？",
        model: "I go to school by bus.",
        modelZh: "我坐公交车去上学。",
        options: [
          { en: "I go to school by bus.", zh: "我坐公交车去上学。", correct: true },
          { en: "I go to school by plane.", zh: "我坐飞机去上学。", correct: false },
          { en: "It's spring.", zh: "现在是春天。", correct: false }
        ],
        tip: "说清交通方式：go to + 地点 + by + 交通工具。"
      },
      teach: {
        wrong: "I go to Sanya by a plane.",
        right: "I go to Sanya by plane.",
        prompt: "啵啵说坐飞机去三亚，可 by 后面多了一个小词。",
        reasons: [
          { zh: "by + 交通工具，中间不加 a / the。", correct: true },
          { zh: "by plane 中间一定要加 a。", correct: false }
        ]
      },
      keySentence: { en: "How do you go to school? — I go to school by bus. I go to Sanya by plane.", zh: "你怎么去上学？我坐公交车去上学。我去三亚坐飞机。" },
      parent: {
        target: "How do you go to ...? — I go to ... by bus / car / train / plane.",
        tonight: "出门时指认公交车、小汽车、火车和飞机，用 I go by ... 说一句。",
        steps: [
          "先一起指认四种交通工具，不急着背。",
          "家长说一个地点，孩子选择怎么去。",
          "一起说完整句：I go to ... by ..."
        ],
        homeTask: "画一张环游地图，给动物园、三亚和奶奶家各选一种交通工具。",
        pitfall: "by 后面直接接交通工具：by bus / by plane，中间不加 a / the。",
        question: "如果可以去一个地方旅行，你想怎么去？",
        microTip: "让孩子先听熟 by bus / by train 这些词块，再替换地点。"
      },
      stampReward: { emoji: "🚆", name: "环游车站", subtitle: "旅行小达人" }
    },
    {
      id: "u8",
      vol: "2B",
      volLabel: "二年级下册",
      number: 2,
      englishTitle: "Jobs",
      titleZh: "长大想做什么",
      station: "职业小镇",
      badge: "👩‍⚕️",
      accent: "#47b781",
      accentSoft: "#e9f9f0",
      summary: "认识职业，用 He / She is a ... 介绍家人和自己的工作。",
      story: {
        sender: "职业体验馆的兔馆长",
        emoji: "🐇",
        need: "职业小镇今天开放体验！司机、农民、医生和护士都缺一位小帮手，请听清职业名称，把工作卡送到正确的小镇居民手里。"
      },
      words: [
        { en: "job", zh: "工作；职业", emoji: "💼" },
        { en: "driver", zh: "司机", emoji: "🚌" },
        { en: "farmer", zh: "农民", emoji: "🧑‍🌾" },
        { en: "worker", zh: "工人", emoji: "👷" },
        { en: "doctor", zh: "医生", emoji: "🩺" },
        { en: "nurse", zh: "护士", emoji: "👩‍⚕️" },
        { en: "teacher", zh: "老师", emoji: "👩‍🏫" },
        { en: "our", zh: "我们的", emoji: "👨‍👩‍👧" }
      ],
      listenWordIds: [1, 2, 3, 4, 5, 6],
      pairs: [
        { q: "What's your mother's job?", qZh: "你妈妈做什么工作？", a: "She is a doctor.", aZh: "她是一名医生。" },
        { q: "Who is that man?", qZh: "那位男士是谁？", a: "He is my father. He is a driver.", aZh: "他是我的爸爸。他是一名司机。" },
        { q: "Is your father a teacher?", qZh: "你爸爸是老师吗？", a: "No, he isn't. He is a worker.", aZh: "不，他不是。他是一名工人。" },
        { q: "Do you want to be a nurse?", qZh: "你想成为一名护士吗？", a: "Yes, I do.", aZh: "是的，我想。" }
      ],
      listenSentence: { en: "She is a nurse.", zh: "她是一名护士。" },
      trainSentence: { en: "My dad is a driver.", zh: "我爸爸是一名司机。" },
      stamp: {
        word: "nurse",
        zh: "护士",
        emoji: "👩‍⚕️",
        chunks: ["nur", "se"],
        tip: "nur 加上 se 的轻音，nurse 就出现啦。"
      },
      roleplay: {
        scene: "兔馆长指着戴听诊器的妈妈，问她的工作是什么。",
        speaker: "兔馆长",
        speakerEmoji: "🐇",
        prompt: "What's your mother's job?",
        promptZh: "你妈妈做什么工作？",
        model: "She is a doctor.",
        modelZh: "她是一名医生。",
        options: [
          { en: "She is a doctor.", zh: "她是一名医生。", correct: true },
          { en: "He is a doctor.", zh: "他是一名医生。", correct: false },
          { en: "She is a driver.", zh: "她是一名司机。", correct: false }
        ],
        tip: "介绍妈妈的职业，用 She is a + 职业。"
      },
      teach: {
        wrong: "She is doctor.",
        right: "She is a doctor.",
        prompt: "啵啵介绍医生时漏掉了一个小词，帮它补上。",
        reasons: [
          { zh: "单数职业名称前要加 a：a doctor。", correct: true },
          { zh: "doctor 前面不需要 a。", correct: false }
        ]
      },
      keySentence: { en: "What's your mother's job? — She is a doctor. He is my father. He is a driver.", zh: "你妈妈做什么工作？她是一名医生。他是我爸爸，他是一名司机。" },
      parent: {
        target: "What's your ...'s job? — He / She is a ... / Is he / she a ...? — Yes, he / she is.",
        tonight: "做一张家庭职业卡，给每位家人配一句 He / She is a ...",
        steps: [
          "先看照片或职业图，说出 job / doctor / nurse / driver / farmer / worker。",
          "家长问 What's your mother's job?，孩子用 She is a ... 回答。",
          "再问 Do you want to be a ...?，孩子自由选择 Yes 或 No。"
        ],
        homeTask: "画出三种职业，并用 I want to be a ... 说一句自己的小愿望。",
        pitfall: "不要漏掉 a：She is a nurse；he / she 要跟人物一致。",
        question: "你长大以后想做什么？为什么？",
        microTip: "用 -er 规律帮助记忆：drive → driver、farm → farmer、work → worker。"
      },
      stampReward: { emoji: "💼", name: "职业小镇", subtitle: "职业体验官" }
    },
    {
      id: "u9",
      vol: "2B",
      volLabel: "二年级下册",
      number: 3,
      englishTitle: "On the farm",
      titleZh: "农场里的新朋友",
      station: "青青农场",
      badge: "🐄",
      accent: "#52b77d",
      accentSoft: "#eaf9ef",
      summary: "认识农场动物与植物，描述农场里能看到和能做的事。",
      story: {
        sender: "戴草帽的农场爷爷",
        emoji: "👨‍🌾",
        need: "爷爷的农场里，奶牛、小鸡和绵羊都在等早餐！可草料卡和农场画作被风吹乱了，请帮忙把农场里的声音送回去。"
      },
      words: [
        { en: "cow", zh: "奶牛", emoji: "🐄" },
        { en: "chicken", zh: "鸡", emoji: "🐔" },
        { en: "sheep", zh: "绵羊", emoji: "🐑" },
        { en: "flower", zh: "花", emoji: "🌼" },
        { en: "grass", zh: "草", emoji: "🌿" },
        { en: "child", zh: "孩子", emoji: "🧒" },
        { en: "feed", zh: "喂养", emoji: "🌾" },
        { en: "painting", zh: "绘画作品", emoji: "🖼️" }
      ],
      listenWordIds: [0, 1, 2, 3, 4],
      pairs: [
        { q: "Whose farm is it?", qZh: "这是谁的农场？", a: "My grandpa has a farm.", aZh: "我爷爷有一个农场。" },
        { q: "What do you have?", qZh: "你们有什么？", a: "We have some grass.", aZh: "我们有一些草。" },
        { q: "Look at the cow.", qZh: "看那头奶牛。", a: "Let's feed it.", aZh: "我们去喂它吧。" },
        { q: "Can you help me?", qZh: "你能帮帮我吗？", a: "Yes, I can.", aZh: "是的，我能。" }
      ],
      listenSentence: { en: "My grandpa has a farm.", zh: "我爷爷有一个农场。" },
      trainSentence: { en: "My grandpa has a farm.", zh: "我爷爷有一个农场。" },
      stamp: {
        word: "sheep",
        zh: "绵羊",
        emoji: "🐑",
        chunks: ["sh", "eep"],
        tip: "sh 连在一起，再接 eep，绵羊就跳出来啦。"
      },
      roleplay: {
        scene: "农场爷爷提着草料桶，想请小朋友帮忙喂牛。",
        speaker: "农场爷爷",
        speakerEmoji: "👨‍🌾",
        prompt: "Can you help me?",
        promptZh: "你能帮帮我吗？",
        model: "Yes, I can.",
        modelZh: "是的，我能。",
        options: [
          { en: "Yes, I can.", zh: "是的，我能。", correct: true },
          { en: "It's a kite.", zh: "它是一只风筝。", correct: false },
          { en: "I'm a doctor.", zh: "我是一名医生。", correct: false }
        ],
        tip: "别人请你帮忙，用 Yes, I can. 回应。"
      },
      teach: {
        wrong: "My grandpa have a farm.",
        right: "My grandpa has a farm.",
        prompt: "啵啵介绍爷爷的农场时用错了“有”，帮它改一改。",
        reasons: [
          { zh: "my grandpa 是第三人称单数，用 has。", correct: true },
          { zh: "grandpa 后面要用 have。", correct: false }
        ]
      },
      keySentence: { en: "My grandpa has a farm. We have some grass. Look at the cow!", zh: "我爷爷有一个农场。我们有一些草。看那头奶牛！" },
      parent: {
        target: "My grandpa has a farm. / We have some grass. / Can you help me? — Yes, I can.",
        tonight: "玩农场指认：家长说 cow / chicken / sheep / flower / grass，孩子指图并说 Look at the ...。",
        steps: [
          "先一起指认农场里的动物和植物。",
          "家长说 Look at the ...，孩子找出对应图片。",
          "最后请孩子帮忙做一件小事，用 Can you help me? 提问。"
        ],
        homeTask: "画一幅农场画，至少画出三种动物，并说一句 Look at the ...。",
        pitfall: "grandpa 是第三人称单数，用 has，不用 have。",
        question: "农场里你最喜欢哪一种动物？",
        microTip: "sheep 单复数同形，二年级先认识 sheep 这个词，不急着讲语法。"
      },
      stampReward: { emoji: "🐄", name: "青青农场", subtitle: "小小饲养员" }
    },
    {
      id: "u10",
      vol: "2B",
      volLabel: "二年级下册",
      number: 4,
      englishTitle: "In class",
      titleZh: "今天上什么课",
      station: "魔法教室",
      badge: "🎒",
      accent: "#8b70d8",
      accentSoft: "#f2edff",
      summary: "认识学校课程，表达自己喜欢和不喜欢的课。",
      story: {
        sender: "会变魔法的小课表",
        emoji: "📚",
        need: "魔法教室的课表全乱了！美术、音乐、英语和体育都找不到自己的位置，请听清课程名称，把今天的课表送回教室。"
      },
      words: [
        { en: "class", zh: "课；班级", emoji: "🏫" },
        { en: "English", zh: "英语", emoji: "🔤" },
        { en: "maths", zh: "数学", emoji: "➗" },
        { en: "music", zh: "音乐", emoji: "🎵" },
        { en: "PE", zh: "体育课", emoji: "🏃" },
        { en: "art", zh: "美术", emoji: "🎨" },
        { en: "paper", zh: "纸", emoji: "📄" },
        { en: "box", zh: "盒子", emoji: "📦" }
      ],
      listenWordIds: [1, 2, 3, 4, 5],
      pairs: [
        { q: "What classes do you have?", qZh: "你有什么课？", a: "I have art and music.", aZh: "我有美术课和音乐课。" },
        { q: "Do you like PE?", qZh: "你喜欢体育课吗？", a: "No, I don't. But I can try!", aZh: "不，我不喜欢。但我可以试试！" },
        { q: "Let me show you!", qZh: "让我给你展示一下！", a: "Great! I like PE now.", aZh: "太棒了！我现在喜欢体育课了。" },
        { q: "What's in the box?", qZh: "盒子里有什么？", a: "Paper and an umbrella.", aZh: "纸和一把雨伞。" }
      ],
      listenSentence: { en: "I have art and music.", zh: "我有美术课和音乐课。" },
      trainSentence: { en: "I have art and music.", zh: "我有美术课和音乐课。" },
      stamp: {
        word: "music",
        zh: "音乐",
        emoji: "🎵",
        chunks: ["mu", "sic"],
        tip: "mu 加上 sic 的轻音，music 就唱起来啦。"
      },
      roleplay: {
        scene: "同桌问你今天有什么课，请你看看魔法课表回答。",
        speaker: "同桌",
        speakerEmoji: "🧒",
        prompt: "What classes do you have?",
        promptZh: "你有什么课？",
        model: "I have art and music.",
        modelZh: "我有美术课和音乐课。",
        options: [
          { en: "I have art and music.", zh: "我有美术课和音乐课。", correct: true },
          { en: "I have a cow.", zh: "我有一头奶牛。", correct: false },
          { en: "It's snowy.", zh: "正在下雪。", correct: false }
        ],
        tip: "回答有什么课，用 I have + 课程。"
      },
      teach: {
        wrong: "I don't likes PE.",
        right: "I don't like PE.",
        prompt: "啵啵说它不喜欢体育课，可动词多了一个小尾巴。",
        reasons: [
          { zh: "don't 后面的动词用原形 like。", correct: true },
          { zh: "don't 后面的动词要加 s。", correct: false }
        ]
      },
      keySentence: { en: "What classes do you have? — I have art and music. / I don't like PE.", zh: "你有什么课？我有美术课和音乐课。我不喜欢体育课。" },
      parent: {
        target: "What classes do you have? — I have ... / I like ... / I don't like ...",
        tonight: "翻看孩子的课程表，用 What classes do you have? 问今天有什么课，再聊最喜欢哪一科。",
        steps: [
          "先看课程表，找出 English、maths、music、PE、art。",
          "家长问 What classes do you have?，孩子用 I have ... 回答。",
          "再问 Do you like ...?，鼓励孩子说真实感受。"
        ],
        homeTask: "画一张最喜欢的课程表，给 English、maths、music、PE、art 各配一个小图标。",
        pitfall: "I like 和 I don't like 后面接课程名；don't 后动词用原形。",
        question: "今天哪一节课最有趣？为什么？",
        microTip: "孩子说 I don't like PE 时，允许真实表达，再邀请他说 But I can try!。"
      },
      stampReward: { emoji: "🎒", name: "魔法教室", subtitle: "课表小管家" }
    },
    {
      id: "u11",
      vol: "2B",
      volLabel: "二年级下册",
      number: 5,
      englishTitle: "Fun time",
      titleZh: "我的拿手好戏",
      station: "才艺游乐场",
      badge: "🎤",
      accent: "#f0789a",
      accentSoft: "#fff0f5",
      summary: "谈论会做的事情，询问和展示自己的才艺。",
      story: {
        sender: "拿着小话筒的才艺主持人",
        emoji: "🎙️",
        need: "才艺游乐场的舞台灯光亮啦！唱歌、跳舞、画画和足球小将都在等上场，请听清大家会做什么，把节目单送对。"
      },
      words: [
        { en: "sing", zh: "唱歌", emoji: "🎤" },
        { en: "dance", zh: "跳舞", emoji: "💃" },
        { en: "draw", zh: "画画", emoji: "🖌️" },
        { en: "football", zh: "足球", emoji: "⚽" },
        { en: "play football", zh: "踢足球", emoji: "🥅" },
        { en: "kick", zh: "踢", emoji: "🦵" },
        { en: "can", zh: "能；会", emoji: "✅" },
        { en: "well", zh: "好地", emoji: "🌟" }
      ],
      listenWordIds: [0, 1, 2, 3, 5],
      pairs: [
        { q: "What can you do?", qZh: "你会做什么？", a: "I can sing.", aZh: "我会唱歌。" },
        { q: "What can she do?", qZh: "她会做什么？", a: "She can dance.", aZh: "她会跳舞。" },
        { q: "Let's play football.", qZh: "我们踢足球吧。", a: "OK! I can play football well!", aZh: "好的！我足球踢得很好！" },
        { q: "Can you draw?", qZh: "你会画画吗？", a: "Yes, I can.", aZh: "是的，我会。" }
      ],
      listenSentence: { en: "She can dance.", zh: "她会跳舞。" },
      trainSentence: { en: "I can play football well!", zh: "我足球踢得很好！" },
      stamp: {
        word: "dance",
        zh: "跳舞",
        emoji: "💃",
        chunks: ["d", "ance"],
        tip: "d 的轻音加上 ance，dance 就转起圈来啦。"
      },
      roleplay: {
        scene: "才艺主持人把话筒递给你，问你会做什么。",
        speaker: "才艺主持人",
        speakerEmoji: "🎙️",
        prompt: "What can you do?",
        promptZh: "你会做什么？",
        model: "I can sing.",
        modelZh: "我会唱歌。",
        options: [
          { en: "I can sing.", zh: "我会唱歌。", correct: true },
          { en: "She can dance.", zh: "她会跳舞。", correct: false },
          { en: "I'm a nurse.", zh: "我是一名护士。", correct: false }
        ],
        tip: "问你会做什么，用 I can + 动作原形回答。"
      },
      teach: {
        wrong: "She can dances.",
        right: "She can dance.",
        prompt: "啵啵夸她会跳舞，可动词多了一个小尾巴。",
        reasons: [
          { zh: "can 后面的动词保持原形 dance。", correct: true },
          { zh: "she 后面的动词都要加 s。", correct: false }
        ]
      },
      keySentence: { en: "What can you do? — I can sing. / She can dance. / I can play football well!", zh: "你会做什么？我会唱歌。她会跳舞。我足球踢得很好！" },
      parent: {
        target: "What can you do? — I can sing / dance / draw / play football. / Can you ...? — Yes, I can.",
        tonight: "家庭才艺 1 分钟：轮流表演唱歌、跳舞、画画或踢球动作，用 I can ... 介绍自己。",
        steps: [
          "家长先示范一个动作并说 I can ...",
          "换孩子表演，家长问 What can you do?",
          "孩子说完整句后，再一起夸一句 Well done!"
        ],
        homeTask: "制作一张才艺卡，画出自己最擅长的一件事，并说 I can ... well!",
        pitfall: "can 后面永远接动词原形：I can sing，不是 I can sings。",
        question: "你最想学会哪一项新本领？",
        microTip: "孩子做动作时别急着打断，等动作完成后一起说整句。"
      },
      stampReward: { emoji: "🎤", name: "才艺游乐场", subtitle: "舞台小明星" }
    },
    {
      id: "u12",
      vol: "2B",
      volLabel: "二年级下册",
      number: 6,
      englishTitle: "My happy week",
      titleZh: "把一周安排好",
      station: "七日计划站",
      badge: "📅",
      accent: "#f0ad3d",
      accentSoft: "#fff7df",
      summary: "认识一周七天，制定每天的小计划并礼貌请求物品。",
      story: {
        sender: "戴星期帽的小闹钟",
        emoji: "⏰",
        need: "新的一周开始啦！星期车厢排错了顺序，周五的足球和周四的画画也找不到位置。请把七天和计划准确送进计划站。"
      },
      words: [
        { en: "week", zh: "星期；周", emoji: "🗓️" },
        { en: "Monday", zh: "星期一", emoji: "1️⃣" },
        { en: "Tuesday", zh: "星期二", emoji: "2️⃣" },
        { en: "Wednesday", zh: "星期三", emoji: "3️⃣" },
        { en: "Thursday", zh: "星期四", emoji: "4️⃣" },
        { en: "Friday", zh: "星期五", emoji: "5️⃣" },
        { en: "Saturday", zh: "星期六", emoji: "6️⃣" },
        { en: "Sunday", zh: "星期日", emoji: "7️⃣" },
        { en: "every day", zh: "每天", emoji: "🔁" }
      ],
      listenWordIds: [1, 2, 3, 4, 5, 6, 7],
      pairs: [
        { q: "What day is it today?", qZh: "今天星期几？", a: "It's Thursday.", aZh: "今天星期四。" },
        { q: "Let's play football on Friday!", qZh: "我们星期五踢足球吧！", a: "OK!", aZh: "好的！" },
        { q: "Let's draw pictures on Thursday!", qZh: "我们星期四画画吧！", a: "Great!", aZh: "太棒了！" },
        { q: "Can I have some boxes?", qZh: "我可以要一些盒子吗？", a: "Yes, you can.", aZh: "是的，你可以。" }
      ],
      listenSentence: { en: "I go to school every day.", zh: "我每天去上学。" },
      trainSentence: { en: "Let's play football on Friday!", zh: "我们星期五踢足球吧！" },
      stamp: {
        word: "Friday",
        zh: "星期五",
        emoji: "5️⃣",
        chunks: ["Fri", "day"],
        tip: "很多星期词都以 day 结尾，Fri + day 就是 Friday。"
      },
      roleplay: {
        scene: "小闹钟指着日历上的星期三，问今天星期几。",
        speaker: "小闹钟",
        speakerEmoji: "⏰",
        prompt: "What day is it today?",
        promptZh: "今天星期几？",
        model: "It's Wednesday.",
        modelZh: "今天星期三。",
        options: [
          { en: "It's Wednesday.", zh: "今天星期三。", correct: true },
          { en: "It's seven o'clock.", zh: "七点了。", correct: false },
          { en: "It's sunny.", zh: "天气晴朗。", correct: false }
        ],
        tip: "问今天星期几，回答 It's + 星期。"
      },
      teach: {
        wrong: "Let's draws pictures on Thursday!",
        right: "Let's draw pictures on Thursday!",
        prompt: "啵啵邀请大家画画，可动词多了一个小尾巴。",
        reasons: [
          { zh: "Let's 后面的动词用原形 draw。", correct: true },
          { zh: "Let's 后面的动词要加 s。", correct: false }
        ]
      },
      keySentence: { en: "What day is it today? — It's Thursday. Let's play football on Friday! — OK!", zh: "今天星期几？今天星期四。我们星期五踢足球吧！好的！" },
      parent: {
        target: "What day is it today? — It's ... / Let's ... on ... — OK! / Can I have ...? — Yes, you can.",
        tonight: "一起看家庭日历，圈出今天，再选一天做一件小事：Let's ... on ...!",
        steps: [
          "先按顺序拍手念一周七天。",
          "家长指日历问 What day is it today?，孩子用 It's ... 回答。",
          "一起选一天发出邀请：Let's ... on ...!"
        ],
        homeTask: "做一张七日小计划，只安排三件事，并用英语说 Let's ... on ...。",
        pitfall: "星期前用 on：on Friday；Let's 后接动词原形。",
        question: "这一周你最期待哪一天？那天想做什么？",
        microTip: "Tuesday 和 Thursday、Wednesday 容易混，先按顺序拍手念一遍，再看日历指认。"
      },
      stampReward: { emoji: "📅", name: "七日计划站", subtitle: "一周小管家" }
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
      "按外研新交际英语（2024）二年级上、下册 12 个单元主题与核心语言点原创设计。外研社另有一年级起点《新标准英语》、外研新启航等版本，请以孩子课本版权页与目录为准。",
    sources: [
      { label: "外研新交际二年级上册单词表", url: "https://yyld.51jiaoxi.com/ershang/wyxjj_danci.html" },
      { label: "外研新交际二年级下册单词表", url: "https://yyld.51jiaoxi.com/erxia/wyxjj_danci.html" },
      { label: "外研新交际二年级上册同步目录", url: "https://yyld.51jiaoxi.com/ershang/wyxjj/" },
      { label: "外研新交际二年级下册同步目录", url: "https://yyld.51jiaoxi.com/erxia/wyxjj/" }
    ]
  };
})();
