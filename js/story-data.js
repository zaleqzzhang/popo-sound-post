(function () {
  const voiceCast = {
    narrator: {
      name: "旁白",
      voice: "en-US-AndrewNeural",
      rate: "-4%",
      pitch: "-1Hz",
      color: "#315f66",
      emoji: "🎙️",
      note: "温暖、清晰的美国男声旁白"
    },
    bobo: {
      name: "啵啵",
      voice: "en-US-AvaMultilingualNeural",
      rate: "-3%",
      pitch: "+10Hz",
      color: "#229c84",
      emoji: "🫧",
      note: "友好、有表现力的多语神经声音搭档"
    },
    mia: {
      name: "米娅",
      voice: "en-US-EmmaMultilingualNeural",
      rate: "-2%",
      pitch: "+6Hz",
      color: "#df627c",
      emoji: "🌷",
      note: "开朗、清晰、口语化的多语神经童声"
    },
    leo: {
      name: "利奥",
      voice: "en-US-BrianMultilingualNeural",
      rate: "-1%",
      pitch: "+7Hz",
      color: "#d98d25",
      emoji: "⚽",
      note: "自然、亲切的多语神经童声"
    },
    anan: {
      name: "安安",
      voice: "en-US-AnaNeural",
      rate: "-1%",
      pitch: "+0Hz",
      color: "#755fc5",
      emoji: "🎭",
      note: "可爱、有童声质感的小演员"
    },
    teacher: {
      name: "林老师",
      voice: "en-US-JennyNeural",
      rate: "-3%",
      pitch: "+0Hz",
      color: "#3f8575",
      emoji: "🍎",
      note: "耐心、体贴的课堂老师"
    },
    announcer: {
      name: "天气主播",
      voice: "en-US-AriaNeural",
      rate: "-2%",
      pitch: "+2Hz",
      color: "#3a8eac",
      emoji: "☁️",
      note: "自信、明亮的播报员"
    },
    doctor: {
      name: "陈医生",
      voice: "en-US-AriaNeural",
      rate: "-3%",
      pitch: "-2Hz",
      color: "#3d97b3",
      emoji: "🩺",
      note: "沉稳、亲切的医生"
    },
    driver: {
      name: "王师傅",
      voice: "en-US-GuyNeural",
      rate: "-2%",
      pitch: "-1Hz",
      color: "#d38a29",
      emoji: "🚌",
      note: "有感染力的公交司机"
    },
    farmer: {
      name: "周爷爷",
      voice: "en-US-ChristopherNeural",
      rate: "-5%",
      pitch: "-4Hz",
      color: "#548e58",
      emoji: "🧑‍🌾",
      note: "可靠、从容的农场爷爷"
    },
    grandma: {
      name: "风车奶奶",
      voice: "en-US-JennyNeural",
      rate: "-7%",
      pitch: "-5Hz",
      color: "#c5647d",
      emoji: "👵",
      note: "温柔、从容的奶奶"
    },
    clerk: {
      name: "小助手",
      voice: "en-US-AvaMultilingualNeural",
      rate: "-3%",
      pitch: "+3Hz",
      color: "#4f9270",
      emoji: "📦",
      note: "友好、乐于助人的多语神经小助手"
    },
    coach: {
      name: "示范老师",
      voice: "en-US-AvaMultilingualNeural",
      rate: "-5%",
      pitch: "+1Hz",
      color: "#247f74",
      emoji: "🎧",
      note: "清晰、舒适、适合跟读的多语神经示范声"
    }
  };

  const units = {
    u1: {
      episode: 1,
      storyTitle: "忘词的小演员",
      storyEn: "The Missing Line",
      setting: "小星星剧场 · 开演前十分钟",
      ambience: "theater",
      ambienceLabel: "暖场剧场",
      cast: ["narrator", "anan", "mia", "leo", "bobo"],
      hook: "开演前十分钟，主角安安突然想不起台词。她的手、肚子和墙上的钟，藏着三条重要线索。",
      goal: "听懂情绪线索，用 He / She is ... 说清心情，并试着用 because 说明原因。",
      lines: [
        {
          speaker: "narrator",
          en: "It's six o'clock at the Little Star Theater. The show starts in ten minutes.",
          zh: "小星星剧场里，现在六点。演出十分钟后开始。"
        },
        {
          speaker: "anan",
          en: "Oh no! I can't remember my line. I feel... I feel...",
          zh: "哎呀！我想不起台词了。我觉得……我觉得……"
        },
        {
          speaker: "mia",
          en: "Look at her hands. They are shaking. How is she?",
          zh: "看她的手，在发抖。她感觉怎么样？"
        },
        {
          speaker: "leo",
          en: "She is nervous. That's okay. Everyone feels nervous sometimes.",
          zh: "她很紧张。没关系，每个人有时都会紧张。"
        },
        {
          speaker: "anan",
          en: "And I'm hungry. I didn't eat dinner.",
          zh: "而且我饿了。我还没吃晚饭。"
        },
        {
          speaker: "bobo",
          en: "Look at the clock! It's six o'clock. It's time for dinner. Here is an apple.",
          zh: "看墙上的钟！六点了，该吃晚饭了。给你一个苹果。"
        },
        {
          speaker: "mia",
          en: "Let's make a happy face mask for you. Take a deep breath. You can do it!",
          zh: "我们给你做一个开心表情面具。深呼吸，你可以的！"
        },
        {
          speaker: "anan",
          en: "Thank you! I remember my line now. I am happy! Let's begin the show!",
          zh: "谢谢你们！我想起台词了。我很开心！演出开始吧！"
        },
        {
          speaker: "narrator",
          en: "It's a nice show! Everyone is happy.",
          zh: "真是一场精彩的演出！每个人都很开心。"
        }
      ],
      detective: {
        quick: {
          question: "安安说 “I feel... I feel...” 时，米娅没有催她，而是先看她的手。米娅发现了什么？",
          options: [
            {
              text: "安安的手在发抖，再加上演出快开始，她可能很紧张。",
              correct: true,
              why: "hands are shaking 是身体线索，show starts in ten minutes 是情境线索，两条合起来就能推断 nervous。"
            },
            {
              text: "安安的手很冷，所以她想穿外套。",
              correct: false,
              why: "故事没有提到冷或外套。推断要抓住已经出现的线索。"
            },
            {
              text: "安安的手很脏，所以她想洗手。",
              correct: false,
              why: "shaking 是“发抖”，不是“脏”。先听清动作词。"
            }
          ],
          hint: "把 hands are shaking 和 The show starts in ten minutes 连起来看。",
          success: "你抓到了身体线索和情境线索：手在发抖 + 快开演 → 她很紧张。"
        },
        evidence: {
          question: "啵啵没有问安安想吃什么，就直接递给她一个苹果。为什么这个选择说得通？选出所有能支持你想法的线索。",
          options: [
            { text: "墙上的钟显示现在六点。", correct: true, why: "六点是故事给出的时间线索。" },
            { text: "安安说她还没有吃晚饭。", correct: true, why: "没吃晚饭直接说明她可能饿了。" },
            { text: "六点是吃晚饭的时间。", correct: true, why: "时间 + 生活常识，让“给苹果”成为合理帮助。" },
            { text: "安安想不起台词。", correct: false, why: "这条线索解释她为什么紧张，不能解释为什么给苹果。" },
            { text: "剧场里正在下雨。", correct: false, why: "故事里没有这个信息。好侦探不凭空补剧情。" }
          ],
          hint: "问自己：哪几条线索能连成“安安饿了 → 苹果能帮她”？",
          success: "完整因果链找到了：六点 + 没吃晚饭 → 安安饿了 → 苹果正好能帮她。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "情绪问答：is 不能丢",
          lead: "问“她/他感觉怎么样”，回答不能只丢出一个情绪词，而要说完整的句子。",
          focus: { en: "How is she? — She is nervous.", zh: "她感觉怎么样？她很紧张。" },
          body: "How is she? 问女生，How is he? 问男生。回答用 She is / He is + 情绪形容词。is 像一座小桥，把“谁”和“怎么样”连起来。",
          formula: [
            { en: "How is she? — She is happy.", zh: "她感觉怎么样？她很开心。" },
            { en: "How is he? — He is tired.", zh: "他感觉怎么样？他很累。" }
          ],
          contrast: {
            wrong: "She happy.",
            right: "She is nervous.",
            note: "中文可以说“她很紧张”，英文不能省掉 is。"
          },
          tip: "先找“谁”，再想 is：She is、He is，一个都不能少。",
          practice: {
            type: "sequence",
            title: "补好这座小桥",
            prompt: "点词块，把句子排完整。",
            tokens: ["She", "is", "happy.", "are", "nervous"],
            answer: ["She", "is", "happy."],
            say: "She is happy.",
            hint: "She 后面要先放 is，再放情绪词。",
            success: "She + is + happy. 小桥搭好了！"
          }
        },
        {
          id: "k2",
          tag: "易混词",
          title: "hungry 是形容词，hunger 是名词",
          lead: "说“我饿了”，要用形容词 hungry，不是名词 hunger。",
          focus: { en: "I am hungry. I didn't eat dinner.", zh: "我饿了。我还没吃晚饭。" },
          body: "hungry 描述“饿的”状态，常放在 am / is / are 后面；hunger 是“饥饿”这件事的名词。故事里安安说 I'm hungry，啵啵才给她苹果。",
          formula: [
            { en: "I am hungry.", zh: "我饿了。" },
            { en: "She is hungry.", zh: "她饿了。" },
            { en: "He is tired.", zh: "他很累。" }
          ],
          contrast: {
            wrong: "I am hunger.",
            right: "I am hungry.",
            note: "am 后面要接形容词 hungry，才能说“我饿了”。"
          },
          tip: "说状态用 hungry / tired / happy / nervous；它们都能站在 am / is / are 后面。",
          practice: {
            type: "classify",
            title: "给主语找到搭档",
            prompt: "先看空格前面的主语，再决定放 am、is 还是 are。",
            categories: [
              { id: "am", label: "I am", sub: "第一人称单数", emoji: "🙋" },
              { id: "is", label: "He / She is", sub: "第三人称单数", emoji: "🧍" },
              { id: "are", label: "We / You are", sub: "复数或 you", emoji: "👫" }
            ],
            items: [
              { text: "I ___ nervous.", zh: "我很紧张。", category: "am", why: "I 后面用 am：I am nervous." },
              { text: "She ___ tired.", zh: "她很累。", category: "is", why: "She 后面用 is：She is tired." },
              { text: "He ___ hungry.", zh: "他很饿。", category: "is", why: "He 后面用 is：He is hungry." },
              { text: "We ___ happy.", zh: "我们很开心。", category: "are", why: "We 是复数主语，后面用 are：We are happy." },
              { text: "You ___ nervous.", zh: "你很紧张。", category: "are", why: "You 后面用 are：You are nervous." }
            ],
            say: "I am nervous. She is tired. He is hungry. We are happy.",
            hint: "先圈出主语：I 找 am，He / She 找 is，We / You 找 are。",
            success: "主语和 be 动词全部配对成功！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "用 because 把原因接上",
          lead: "只说 She is nervous 还不够具体。用 because 可以接着说“为什么”。",
          focus: {
            en: "She is nervous because the show starts soon.",
            zh: "她很紧张，因为演出很快就要开始了。"
          },
          body: "because 后面接一个完整的句子，说明原因。把“状态”和“原因”连成一条因果句，听的人马上就懂了。",
          formula: [
            {
              en: "She is nervous because the show starts soon.",
              zh: "她很紧张，因为演出很快就要开始了。"
            },
            {
              en: "He is happy because it's time for dinner.",
              zh: "他很开心，因为该吃晚饭了。"
            }
          ],
          contrast: {
            wrong: "She is nervous. Because the show starts soon.",
            right: "She is nervous because the show starts soon.",
            note: "because 引出的原因常和主句连在一起；句号放在整句末尾。"
          },
          tip: "先说你看到的状态，再用 because + 原因。写完检查 because 后面有没有“谁 + 做什么”。",
          practice: {
            type: "sequence",
            title: "把原因接上去",
            prompt: "排出一句完整的因果句。",
            tokens: ["She", "is", "nervous", "because", "the", "show", "starts", "soon.", "happy", "are"],
            answer: ["She", "is", "nervous", "because", "the", "show", "starts", "soon."],
            say: "She is nervous because the show starts soon.",
            hint: "先说状态 She is nervous，再用 because 引出原因。",
            success: "状态 + because + 原因，信息一下就完整了。"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "anan",
          scene: "开演前十分钟，安安握着剧本，手在发抖。",
          prompt: {
            en: "Oh no! I can't remember my line. I feel... I feel...",
            zh: "哎呀！我想不起台词了。我觉得……我觉得……"
          },
          hint: "安安现在最需要的是被安慰，不是被评价。",
          options: [
            {
              en: "Don't worry. Take a deep breath. We can help.",
              zh: "别担心，深呼吸。我们可以帮你。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "You're right. I feel a little better now.",
                zh: "你说得对，我现在感觉好一点了。"
              },
              why: "先安慰，再给一个能做到的小动作，朋友才有力气继续。"
            },
            {
              en: "That's too bad. Bye-bye.",
              zh: "那太糟了。再见。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "Oh... I feel sad now.",
                zh: "唉……我现在更难过了。"
              },
              why: "朋友遇到困难时，转身离开会让她更难过。可以先问 Can I help?"
            },
            {
              en: "You are a bad actor.",
              zh: "你是个糟糕的演员。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "That makes me feel worse.",
                zh: "你这样说让我感觉更糟了。"
              },
              why: "评价“人”会伤人。你可以说自己能帮什么，而不是贴标签。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "anan",
          scene: "六点的钟声响起，安安摸了摸肚子。",
          prompt: {
            en: "And I'm hungry. I didn't eat dinner.",
            zh: "而且我饿了。我还没吃晚饭。"
          },
          hint: "安安说 hungry。什么能真正解决 hungry？",
          options: [
            {
              en: "It's six o'clock. It's time for dinner. Have an apple.",
              zh: "六点了，该吃晚饭了。吃个苹果吧。",
              correct: true,
              reaction: {
                speaker: "anan",
                en: "Yum! Thank you. I feel better now.",
                zh: "真好吃！谢谢，我现在感觉好多了。"
              },
              why: "钟表 + 没吃晚饭 + 苹果，你的建议正好对上线索。"
            },
            {
              en: "Here is a coat.",
              zh: "给你一件外套。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "But I'm hungry, not cold!",
                zh: "可我饿，不是冷呀！"
              },
              why: "饥饿需要食物，不是外套。先判断对方需要什么。"
            },
            {
              en: "She is happy.",
              zh: "她很开心。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "No, I'm hungry.",
                zh: "不对，我饿了。"
              },
              why: "安安说的是 I'm hungry。回应既要接住意思，也要接住情绪。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "mia",
          scene: "钟表指向六点，离演出只剩十分钟。",
          prompt: {
            en: "The show starts in ten minutes. What should we do first?",
            zh: "演出十分钟后开始，我们先做什么？"
          },
          hint: "把“饿、紧张、还有十分钟”三件事排个先后。",
          options: [
            {
              en: "Let's eat the apple, take a deep breath, and make a happy mask.",
              zh: "我们先吃苹果、深呼吸，再做一个开心面具吧。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Then she can remember her line. Great plan!",
                zh: "这样她就能想起台词了。好计划！"
              },
              why: "先补充能量，再稳定情绪，最后准备道具，顺序合理，也照顾到所有线索。"
            },
            {
              en: "Let's begin the show now.",
              zh: "我们现在就开始演出吧。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "Wait! I'm not ready yet!",
                zh: "等等！我还没准备好！"
              },
              why: "时间线索是“还有十分钟”，先准备再开演更稳妥。"
            },
            {
              en: "Let's run away.",
              zh: "我们逃跑吧。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "No, we can help her. Running away doesn't solve the problem.",
                zh: "不，我们可以帮她。逃跑并不能解决问题。"
              },
              why: "问题可以拆成小步骤解决；离开并不能帮安安想起台词。"
            }
          ]
        }
      ],
      final: {
        role: "后台小帮手",
        mission: "安安就要上台了。用 2–3 句话帮她稳住情绪，再说说她的状态和原因。",
        promptZh: "先听示范，再大声说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "Take a deep breath. You can do it!",
            zh: "深呼吸，你可以的！",
            tip: "把重音放在 do it，声音温柔而坚定。"
          },
          {
            en: "How is she? She is nervous because the show starts soon.",
            zh: "她感觉怎么样？她很紧张，因为演出快开始了。",
            tip: "nervous 和 because 之间稍停一下，听的人更容易跟上。"
          },
          {
            en: "It's six o'clock. She is hungry. Let's share an apple!",
            zh: "六点了，她饿了。我们分一个苹果吧！",
            tip: "三个短句用轻快的节奏连起来。"
          }
        ]
      },
      phrases: [
        { en: "How is she? — She is nervous.", zh: "她感觉怎么样？她很紧张。" },
        { en: "I am hungry. I didn't eat dinner.", zh: "我饿了，我还没吃晚饭。" },
        { en: "She is nervous because the show starts soon.", zh: "她很紧张，因为演出快开始了。" }
      ],
      parent: {
        focus: { en: "How is she? — She is nervous.", zh: "她感觉怎么样？她很紧张。" },
        explain: "先让孩子看您做表情，再问 How is she?。回答时先守住 She is 这个整体，熟练后加 because 说原因。",
        ask: "今晚吃饭前，问孩子：How do you feel? Are you hungry or tired?",
        practice: "做 3 张表情卡（happy / tired / nervous），轮流抽卡问答；抽到 nervous 时，再补一句 because。",
        pitfall: "不要只说 She happy；也别把 hungry 说成 hunger。先听完整词块，再练替换。",
        praise: "夸具体：“你把 is 找回来了”“你用 because 说出了原因，我听得很明白”。"
      }
    },

    u2: {
      episode: 2,
      storyTitle: "湖边野餐大作战",
      storyEn: "Sweet or Smart?",
      setting: "蓝湖草坪 · 阳光野餐时间",
      ambience: "lake",
      ambienceLabel: "湖边微风",
      cast: ["narrator", "mia", "leo", "bobo"],
      hook: "利奥带了一整篮甜食，米娅却带来了水果、面包和牛奶。好吃和吃好，能不能同时做到？",
      goal: "分清可数食物复数与不可数食物，用 I like / love / don't like 表达喜好，并给出均衡的野餐建议。",
      lines: [
        {
          speaker: "narrator",
          en: "It's a sunny day by Blue Lake. Mia and Leo are having a picnic.",
          zh: "蓝湖边阳光正好。米娅和利奥正在野餐。"
        },
        {
          speaker: "leo",
          en: "Look! I have cake, ice cream, and three bananas. Yummy!",
          zh: "看！我带了蛋糕、冰激凌和三根香蕉。真好吃！"
        },
        {
          speaker: "mia",
          en: "Great! I have apples, bread, and milk. Let's put everything on the blanket.",
          zh: "太棒了！我带了苹果、面包和牛奶。我们把食物都放到野餐垫上吧。"
        },
        {
          speaker: "leo",
          en: "I don't like apples. I love cake and ice cream. Let's eat them first!",
          zh: "我不喜欢苹果。我超爱蛋糕和冰激凌。我们先吃这些吧！"
        },
        {
          speaker: "bobo",
          en: "Sweet food is yummy, but we need good food, too. What do you like, Leo?",
          zh: "甜食很好吃，但我们也需要好好吃饭。利奥，你喜欢什么？"
        },
        {
          speaker: "leo",
          en: "Hmm... I like bananas and milk. Do you like milk, Mia?",
          zh: "嗯……我喜欢香蕉和牛奶。米娅，你喜欢牛奶吗？"
        },
        {
          speaker: "mia",
          en: "Yes, I do! And I love apples. One apple, two apples... Let's share!",
          zh: "是的，我喜欢！而且我超爱苹果。一个苹果，两个苹果……我们分享吧！"
        },
        {
          speaker: "narrator",
          en: "They eat apples, bananas, and bread, and drink milk. Then they share a little cake for dessert.",
          zh: "他们吃了苹果、香蕉和面包，喝了牛奶，然后分了一小块蛋糕当甜点。"
        }
      ],
      detective: {
        quick: {
          question: "啵啵说 “we need good food, too”。利奥的篮子里少了什么，才会让啵啵这样说？",
          options: [
            {
              text: "利奥只带了甜食，没有水果、面包或牛奶这样的好食物。",
              correct: true,
              why: "cake、ice cream 都是甜食；米娅带来的 apples、bread、milk 才是啵啵说的 good food。"
            },
            {
              text: "利奥忘了带野餐垫，所以不能坐下。",
              correct: false,
              why: "故事没有说利奥忘了野餐垫。要找和 food 直接相关的线索。"
            },
            {
              text: "利奥不喜欢香蕉，所以他不开心。",
              correct: false,
              why: "利奥后来说 I like bananas and milk，他并不是不喜欢香蕉。"
            }
          ],
          hint: "把利奥的清单和米娅的清单并排看：哪一类食物一边多、一边少？",
          success: "你对比了两份清单：甜食很多，水果、面包和牛奶却来自米娅，所以需要均衡搭配。"
        },
        evidence: {
          question: "为什么最后“一小块蛋糕当甜点”仍然是不错的选择？选出所有合理的理由。",
          options: [
            { text: "他们先吃了苹果、香蕉、面包，也喝了牛奶。", correct: true, why: "先吃好正餐，再吃甜点，搭配更均衡。" },
            { text: "蛋糕是“一小块”，不是只吃很多蛋糕。", correct: true, why: "份量合适也是健康饮食的一部分。" },
            { text: "甜食完全不能吃。", correct: false, why: "均衡饮食不是永久禁止甜食，而是搭配和适量。" },
            { text: "利奥很喜欢蛋糕。", correct: true, why: "喜欢可以成为偶尔吃一点甜点的理由，但需要前两条做前提。" }
          ],
          hint: "注意“先吃什么、吃多少、喜不喜欢”这三条线索。",
          success: "健康不是“永远不吃”，而是先吃好、吃得适量，也保留一点喜欢的甜点。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "名词秘密",
          title: "说一类食物：什么时候加 s？",
          lead: "表达“我喜欢某一类食物”时，可数名词常用复数；不可数名词不加 s。",
          focus: { en: "I like apples and bananas.", zh: "我喜欢苹果和香蕉。" },
          body: "apple、banana、noodle 可以一个一个数，说喜欢这一类时常用 apples / bananas / noodles。milk、bread、rice 通常装一杯、一块、一碗来量，不说 milks / breads。",
          formula: [
            { en: "I like apples and bananas.", zh: "我喜欢苹果和香蕉。" },
            { en: "I like milk and bread.", zh: "我喜欢牛奶和面包。" }
          ],
          contrast: {
            wrong: "I like banana and milks.",
            right: "I like bananas and milk.",
            note: "banana 是一根一根数的，成类说加 s；milk 不可数，不加 s。"
          },
          tip: "先问：能不能一根一根、一个一个数？能数，成类常加 s；不能数，不加 s。",
          practice: {
            type: "classify",
            title: "食物篮分一分",
            prompt: "把食物放进“成类说加 s”或“不可数不加 s”的篮子里。",
            categories: [
              { id: "plural", label: "加 s", sub: "可数名词成类说", emoji: "🍎" },
              { id: "uncountable", label: "不加 s", sub: "不可数名词", emoji: "🥛" }
            ],
            items: [
              { text: "apples", zh: "苹果", category: "plural", why: "一个 apple，两个 apples；喜欢一类用 apples。" },
              { text: "bananas", zh: "香蕉", category: "plural", why: "banana 可数，成类说 bananas。" },
              { text: "noodles", zh: "面条", category: "plural", why: "noodles 通常用复数形式出现。" },
              { text: "milk", zh: "牛奶", category: "uncountable", why: "milk 不可数，不加 s。" },
              { text: "rice", zh: "米饭", category: "uncountable", why: "rice 不可数，不加 s。" },
              { text: "bread", zh: "面包", category: "uncountable", why: "bread 作为食物材料不可数，不加 s。" }
            ],
            say: "I like apples, bananas, and noodles. I like milk, rice, and bread.",
            hint: "想一想：能不能直接说 one ___？能数出来，多半去“加 s”篮。",
            success: "可数成类加 s，不可数不加 s，食物篮分得清清楚楚！"
          }
        },
        {
          id: "k2",
          tag: "问答搭档",
          title: "Do you like...? 的完整回答",
          lead: "回答喜好问题，不要只说 Yes 或 No，要把 I do / I don't 说完整。",
          focus: { en: "Do you like milk? — Yes, I do.", zh: "你喜欢牛奶吗？是的，我喜欢。" },
          body: "Do you like...? 用 do 开头，回答也用 do：Yes, I do. / No, I don't. 问 What do you like? 时，才用 I like + 食物来回答。",
          formula: [
            { en: "Do you like milk? — Yes, I do.", zh: "你喜欢牛奶吗？是的，我喜欢。" },
            { en: "Do you like cake? — No, I don't.", zh: "你喜欢蛋糕吗？不，我不喜欢。" },
            { en: "What do you like? — I like bananas.", zh: "你喜欢什么？我喜欢香蕉。" }
          ],
          contrast: {
            wrong: "Do you like milk? — Yes, I like.",
            right: "Do you like milk? — Yes, I do.",
            note: "Do 问句用 do 回答，不能把 like 单独留在句尾。"
          },
          tip: "看问句开头：Do you...? 就用 Yes, I do. / No, I don't.；What do you...? 就用 I like...",
          practice: {
            type: "match",
            title: "找到对的答句",
            prompt: "先读问句，再选出最合适的回答。",
            pairs: [
              {
                left: "Do you like milk?",
                right: "Yes, I do.",
                zh: "你喜欢牛奶吗？——是的，我喜欢。",
                why: "Do you...? 用 Yes, I do. 回答。"
              },
              {
                left: "Do you like cake?",
                right: "No, I don't.",
                zh: "你喜欢蛋糕吗？——不，我不喜欢。",
                why: "Do you...? 的否定回答是 No, I don't."
              },
              {
                left: "What do you like?",
                right: "I like bananas.",
                zh: "你喜欢什么？——我喜欢香蕉。",
                why: "What do you like? 问具体喜欢什么，用 I like + 食物。"
              },
              {
                left: "Let's share our food!",
                right: "Good idea!",
                zh: "我们分享食物吧！——好主意！",
                why: "Let's... 是邀请，Good idea! 是自然的回应。"
              }
            ],
            say: "Do you like milk? Yes, I do. What do you like? I like bananas.",
            hint: "先看问句的第一个词：Do 还是 What？问法不同，答法也不同。",
            success: "问法和答法全部对上号了！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "用 but 说出你的真实选择",
          lead: "既喜欢 A、又不喜欢 B 时，用 but 把两面连起来，表达会更完整。",
          focus: { en: "I like cake, but I don't like apples.", zh: "我喜欢蛋糕，但我不喜欢苹果。" },
          body: "but 表示转折。前半句说喜欢什么，后半句说不喜欢什么；也可以先说“要好好吃饭”，再用 but 保留一点喜欢的甜点。注意 don't 后面用动词原形 like。",
          formula: [
            { en: "I like cake, but I don't like apples.", zh: "我喜欢蛋糕，但我不喜欢苹果。" },
            { en: "I don't like apples, but I can try one.", zh: "我不喜欢苹果，但我可以尝一个。" }
          ],
          contrast: {
            wrong: "I don't likes apples.",
            right: "I don't like apples.",
            note: "don't 后面的动词用原形 like，不加 s。"
          },
          tip: "想表达“一方面……另一方面……”时，把 but 放在两部分中间，前后各说清楚。",
          practice: {
            type: "sequence",
            title: "把两面都说清楚",
            prompt: "排出带 but 的完整句子。",
            tokens: ["I", "like", "cake,", "but", "I", "don't", "like", "apples.", "likes"],
            answer: ["I", "like", "cake,", "but", "I", "don't", "like", "apples."],
            say: "I like cake, but I don't like apples.",
            hint: "but 放在喜欢和不喜欢的中间；don't 后面用 like。",
            success: "喜欢什么、不喜欢什么，一句话说得明明白白。"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "leo",
          scene: "利奥把蛋糕和冰激凌摆到野餐垫最中间。",
          prompt: {
            en: "I don't like apples. I love cake and ice cream. Let's eat them first!",
            zh: "我不喜欢苹果。我超爱蛋糕和冰激凌。我们先吃这些吧！"
          },
          hint: "健康饮食不是“永远禁止”，而是先吃好、再适量。",
          options: [
            {
              en: "Cake is yummy! Let's have some cake after lunch. Have an apple first.",
              zh: "蛋糕很好吃！我们午饭后再吃一点蛋糕。先吃个苹果吧。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Hmm... crunchy and sweet! OK, one apple first.",
                zh: "嗯……又脆又甜！好吧，先吃一个苹果。"
              },
              why: "没有否定利奥的喜好，而是安排了“先好后甜、适量甜点”的均衡顺序。"
            },
            {
              en: "OK. Let's eat cake, cake, and more cake!",
              zh: "好呀。我们吃蛋糕、吃蛋糕、再吃更多蛋糕！",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Yay! ... Wait, I feel sleepy. I want some good food, too.",
                zh: "耶！……等等，我有点困，我还想吃点真正的食物。"
              },
              why: "只吃甜食不均衡。可以同意吃一点，也要记得水果、面包和牛奶。"
            },
            {
              en: "No! You must never eat cake.",
              zh: "不行！你以后永远不能吃蛋糕。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Oh... but I love cake. Never?",
                zh: "啊……可是我很喜欢蛋糕。永远都不能吃吗？"
              },
              why: "均衡饮食不是完全禁止，而是搭配和适量。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "mia",
          scene: "米娅举起一杯牛奶，笑着问利奥。",
          prompt: {
            en: "Do you like milk, Leo?",
            zh: "利奥，你喜欢牛奶吗？"
          },
          hint: "Do you...? 的答句要用 do，不要说 Yes, I like.。",
          options: [
            {
              en: "Yes, I do. And I love banana milk.",
              zh: "是的，我喜欢。而且我超爱香蕉牛奶。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Banana milk? That sounds yummy! Let's make some after the picnic.",
                zh: "香蕉牛奶？听起来很好喝！野餐后我们做一些吧。"
              },
              why: "Yes, I do. 是 Do you...? 的完整回答，后面再补充喜好也很自然。"
            },
            {
              en: "Yes, I like.",
              zh: "是的，我喜欢。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Almost! We say “Yes, I do.”",
                zh: "差不多啦！我们会说 “Yes, I do.”"
              },
              why: "Do 问句用 do 回答，like 不能单独留在句尾。"
            },
            {
              en: "Yes, I am.",
              zh: "是的，我是。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Are you milk? No! Try “Yes, I do.”",
                zh: "你是牛奶吗？不是啦！试试 “Yes, I do.”"
              },
              why: "am 用来回答 Are you...?；Do you...? 要用 do 回答。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "bobo",
          scene: "野餐垫上摆着水果、面包、牛奶和一小块蛋糕。",
          prompt: {
            en: "How can we make this picnic both yummy and good for us?",
            zh: "怎样让这次野餐既好吃又健康呢？"
          },
          hint: "想一想“先吃什么、喝什么、甜点吃多少”。",
          options: [
            {
              en: "Let's eat fruit, bread, and milk first. Then share a small cake.",
              zh: "我们先吃水果、面包，喝牛奶。然后分一小块蛋糕。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Perfect! Good food first, and a little sweet treat after.",
                zh: "太棒了！先吃好食物，再来一点甜点。"
              },
              why: "你把顺序和份量都说清楚了，这就是可执行的均衡方案。"
            },
            {
              en: "Let's eat only cake. It has fruit on top!",
              zh: "我们只吃蛋糕吧。上面有水果呢！",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "A little fruit on cake is not enough. We need good food, too.",
                zh: "蛋糕上的一点水果还不够，我们也需要好好吃饭。"
              },
              why: "装饰用的水果不能代替完整的一餐；要看食物的整体搭配。"
            },
            {
              en: "Let's eat nothing. Food is bad.",
              zh: "我们什么都别吃。食物不好。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Nothing? But we need food for energy!",
                zh: "什么都不吃？可我们需要食物补充能量呀！"
              },
              why: "均衡不是不吃，而是选对种类、安排好顺序和份量。"
            }
          ]
        }
      ],
      final: {
        role: "野餐小主人",
        mission: "为你和利奥安排一次野餐。说出喜欢的食物，问一个问题，再邀请他分享。",
        promptZh: "先听示范，再大声说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "I like apples and bread. I don't like cake.",
            zh: "我喜欢苹果和面包。我不喜欢蛋糕。",
            tip: "apples 和 cake 的重音读清楚；don't 后面接原形 like。"
          },
          {
            en: "Do you like milk? Yes, I do.",
            zh: "你喜欢牛奶吗？是的，我喜欢。",
            tip: "问句尾音轻轻上扬，答句用降调。"
          },
          {
            en: "Let's share our food. Good food first, then a little cake!",
            zh: "我们分享食物吧。先吃好食物，再来一点蛋糕！",
            tip: "Good food first 连读自然，then 后面稍微停顿。"
          }
        ]
      },
      phrases: [
        { en: "I like apples and bananas.", zh: "我喜欢苹果和香蕉。" },
        { en: "Do you like milk? — Yes, I do.", zh: "你喜欢牛奶吗？是的，我喜欢。" },
        { en: "I like cake, but I don't like apples.", zh: "我喜欢蛋糕，但我不喜欢苹果。" }
      ],
      parent: {
        focus: { en: "Do you like milk? — Yes, I do.", zh: "你喜欢牛奶吗？是的，我喜欢。" },
        explain: "指着家里的水果和饮品问 Do you like...?。先守住完整回答 Yes, I do. / No, I don't.，再聊可数与不可数。",
        ask: "打开冰箱，问孩子：What do you like? 再请孩子反问您一句。",
        practice: "摆一次迷你野餐：选 2 样水果、1 样主食、1 杯饮品，再加一小份甜点，用英语说顺序。",
        pitfall: "成类说可数食物常用复数：I like apples / bananas；milk / bread / rice 不加 s。",
        praise: "夸具体：“你把 Yes, I do. 说完整了”“你安排了先吃好、再吃甜点的顺序”。"
      }
    },

    u3: {
      episode: 3,
      storyTitle: "天气直播的乌龙",
      storyEn: "Live from the Clouds",
      setting: "云朵气象站 · 早间直播",
      ambience: "weather",
      ambienceLabel: "气象站与窗外雨声",
      cast: ["narrator", "announcer", "anan", "teacher", "bobo"],
      hook: "早间天气直播开始了：北京晴朗，上海又下雨又刮风。没带伞的林老师还能去看外滩吗？",
      goal: "听懂城市天气，正确区分 rain / rainy，用 in + 城市 播报天气，并根据天气给出合理建议。",
      lines: [
        {
          speaker: "narrator",
          en: "Good morning! Welcome to the Cloud Weather Station.",
          zh: "早上好！欢迎来到云朵气象站。"
        },
        {
          speaker: "announcer",
          en: "What's the weather like in Beijing? In Beijing, it's sunny and warm.",
          zh: "北京天气怎么样？北京晴朗又温暖。"
        },
        {
          speaker: "anan",
          en: "Now let's call Shanghai. Hello, Ms. Lin! What's the weather like in Shanghai?",
          zh: "现在我们连线上海。林老师您好！上海天气怎么样？"
        },
        {
          speaker: "teacher",
          en: "It's rainy and windy in Shanghai. Oh! I want to visit the Bund today.",
          zh: "上海又下雨又刮风。哎呀！我今天想去外滩。"
        },
        {
          speaker: "anan",
          en: "Hmm... It's rainy in Shanghai. Do you have an umbrella?",
          zh: "嗯……上海在下雨。您有雨伞吗？"
        },
        {
          speaker: "teacher",
          en: "No, I don't. I have a raincoat and boots. Is that OK?",
          zh: "没有。我有一件雨衣和一双雨靴。这样可以吗？"
        },
        {
          speaker: "bobo",
          en: "Yes! A raincoat and boots are good for rainy, windy days. You can still go.",
          zh: "可以！雨衣和雨靴很适合下雨、刮风的日子。您还是可以去的。"
        },
        {
          speaker: "announcer",
          en: "And in Beijing, it's sunny. Don't forget your hat and water. That's today's weather. See you next time!",
          zh: "北京则是晴天。别忘了帽子和水。以上就是今天的天气，下次见！"
        }
      ],
      detective: {
        quick: {
          question: "林老师没有雨伞，啵啵却说 “You can still go”。啵啵为什么这么判断？",
          options: [
            {
              text: "上海虽然下雨又刮风，但林老师有雨衣和雨靴。",
              correct: true,
              why: "rainy and windy 是天气线索，a raincoat and boots 是装备线索，合起来说明她可以出门。"
            },
            {
              text: "上海其实是大晴天，不需要雨伞。",
              correct: false,
              why: "安安刚说 It's rainy in Shanghai，上海并不是晴天。"
            },
            {
              text: "外滩今天不开门，所以不用去。",
              correct: false,
              why: "故事没有提到外滩关门。这个信息是凭空加的。"
            }
          ],
          hint: "没有雨伞不等于没有办法。再看林老师带了什么。",
          success: "你找到了替代装备：雨衣 + 雨靴，足够应对下雨刮风的天气。"
        },
        evidence: {
          question: "为什么气象主播提醒北京的听众带帽子和水？选出所有合理的线索。",
          options: [
            { text: "北京是晴天。", correct: true, why: "晴天户外活动时，帽子和水都很实用。" },
            { text: "北京温暖。", correct: true, why: "温暖又晴朗，更要注意补水和遮阳。" },
            { text: "上海在下雨。", correct: false, why: "上海下雨不能解释北京听众要带什么。" },
            { text: "林老师想去外滩。", correct: false, why: "这是上海的情况，不是北京天气建议的依据。" }
          ],
          hint: "只选和北京天气直接有关的线索。",
          success: "好建议来自当地天气：北京 sunny and warm → 帽子和水。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "问天气：the 和 like 都要在",
          lead: "问天气怎么样，最稳妥的公式是 What's the weather like?",
          focus: { en: "What's the weather like? — It's sunny.", zh: "天气怎么样？天气晴朗。" },
          body: "What's = What is。the weather 是“天气”这个整体，like 在这里表示“怎么样”。回答用 It's + 天气形容词：It's sunny / rainy / windy / snowy.",
          formula: [
            { en: "What's the weather like? — It's sunny.", zh: "天气怎么样？天气晴朗。" },
            { en: "What's the weather like in Shanghai? — It's rainy.", zh: "上海天气怎么样？下雨。" }
          ],
          contrast: {
            wrong: "What's weather like?",
            right: "What's the weather like?",
            note: "weather 前要有 the；like 放在问句末尾。"
          },
          tip: "把问句当成一个整体来记：What's the weather like? 一个词都不漏。",
          practice: {
            type: "sequence",
            title: "拼好天气问句",
            prompt: "把词块排成正确的问句。",
            tokens: ["What's", "the", "weather", "like?", "a", "is"],
            answer: ["What's", "the", "weather", "like?"],
            say: "What's the weather like?",
            hint: "从 What's 开始，the weather 放在中间，like 放末尾。",
            success: "What's + the weather + like? 问句完整又自然。"
          }
        },
        {
          id: "k2",
          tag: "构词规律",
          title: "rain 是雨，rainy 是下雨的",
          lead: "描述天气状态，要用形容词 rainy / windy / sunny / snowy。",
          focus: { en: "It's rainy in Shanghai.", zh: "上海在下雨。" },
          body: "rain、wind、sun、snow 可以表示天气现象；在词尾加 -y，常变成描述天气的形容词：rainy、windy、sunny、snowy。注意 sunny 要双写 n。",
          formula: [
            { en: "It's rainy in Shanghai.", zh: "上海在下雨。" },
            { en: "It's windy and rainy today.", zh: "今天又刮风又下雨。" },
            { en: "It's sunny and warm in Beijing.", zh: "北京晴朗又温暖。" }
          ],
          contrast: {
            wrong: "It's rain in Shanghai.",
            right: "It's rainy in Shanghai.",
            note: "It's 后面描述天气状态，用形容词 rainy；rain 是“雨”这个词。"
          },
          tip: "看到 It's ___ today，多半要放天气形容词：sunny / rainy / windy / snowy。",
          practice: {
            type: "classify",
            title: "天气词变装",
            prompt: "读单词，判断它是天气现象还是天气形容词。",
            categories: [
              { id: "noun", label: "现象词", sub: "rain / wind / sun / snow", emoji: "🌧️" },
              { id: "adj", label: "天气形容词", sub: "描述天气怎么样", emoji: "🌦️" }
            ],
            items: [
              { text: "rain", zh: "雨", category: "noun", why: "rain 是“雨”；描述下雨要用 rainy。" },
              { text: "rainy", zh: "下雨的", category: "adj", why: "rain + y → rainy，描述天气状态。" },
              { text: "wind", zh: "风", category: "noun", why: "wind 是“风”；描述刮风要用 windy。" },
              { text: "windy", zh: "刮风的", category: "adj", why: "wind + y → windy。" },
              { text: "sun", zh: "太阳", category: "noun", why: "sun 是“太阳”；sunny 要双写 n。" },
              { text: "snowy", zh: "下雪的", category: "adj", why: "snow + y → snowy，描述下雪的状态。" }
            ],
            say: "It's rainy. It's windy. It's sunny. It's snowy.",
            hint: "问自己：这个词能直接回答 It's ___ today. 吗？能，就是天气形容词。",
            success: "现象词和天气形容词全部认清了，sunny 的双写 n 也没漏！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "in + 城市：两种自然语序",
          lead: "说某座城市的天气，地点可以放句尾，也可以放句首。",
          focus: { en: "It's rainy in Shanghai.", zh: "上海在下雨。" },
          body: "It's rainy in Shanghai. 和 In Shanghai, it's rainy. 意思一样。第一种先说天气，第二种先点明城市。城市前用 in，不用 on。",
          formula: [
            { en: "It's rainy in Shanghai.", zh: "上海在下雨。" },
            { en: "In Beijing, it's sunny and warm.", zh: "北京晴朗又温暖。" }
          ],
          contrast: {
            wrong: "It's rainy on Shanghai.",
            right: "It's rainy in Shanghai.",
            note: "城市是一个地方范围，前面用 in；星期才常用 on。"
          },
          tip: "先说地点时，别忘了城市后面的逗号：In Beijing, it's sunny.",
          practice: {
            type: "sequence",
            title: "切换播报语序",
            prompt: "排出以地点开头的天气播报句。",
            tokens: ["In", "Beijing,", "it's", "sunny", "and", "warm.", "on"],
            answer: ["In", "Beijing,", "it's", "sunny", "and", "warm."],
            say: "In Beijing, it's sunny and warm.",
            hint: "先点明 In Beijing，再用逗号停一下，接着播报天气。",
            success: "In Beijing, it's sunny and warm. 听起来就像真正的小主播！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "teacher",
          scene: "直播连线里，林老师站在窗边，窗外雨点斜斜地打在玻璃上。",
          prompt: {
            en: "It's rainy and windy in Shanghai. What should I take?",
            zh: "上海又下雨又刮风。我应该带什么？"
          },
          hint: "两条天气线索：rainy 要防雨，windy 要防风。",
          options: [
            {
              en: "Take a raincoat and boots. You can take an umbrella, too.",
              zh: "带雨衣和雨靴吧。也可以带把雨伞。",
              correct: true,
              reaction: {
                speaker: "teacher",
                en: "Great! I have a raincoat and boots. I can go now.",
                zh: "太好了！我有雨衣和雨靴。现在可以出发了。"
              },
              why: "雨衣、雨靴和雨伞都能应对 rainy and windy，建议和天气线索完全匹配。"
            },
            {
              en: "Take a sun hat.",
              zh: "带一顶遮阳帽吧。",
              correct: false,
              reaction: {
                speaker: "teacher",
                en: "A sun hat? The wind will blow it away!",
                zh: "遮阳帽？风会把它吹跑的！"
              },
              why: "sun hat 适合晴天，不适合 rainy and windy 的天气。"
            },
            {
              en: "Take nothing. Rain is fun.",
              zh: "什么都别带。淋雨很好玩。",
              correct: false,
              reaction: {
                speaker: "teacher",
                en: "But I will get wet!",
                zh: "可是我会淋湿的！"
              },
              why: "觉得雨好玩，不等于不需要保护。给建议还要考虑安全和舒适。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "announcer",
          scene: "主播把话筒递给你，镜头切到北京晴朗的街景。",
          prompt: {
            en: "What's the weather like in Beijing?",
            zh: "北京天气怎么样？"
          },
          hint: "北京是 sunny and warm；用完整句回答，别把 rain 当形容词。",
          options: [
            {
              en: "In Beijing, it's sunny and warm.",
              zh: "北京晴朗又温暖。",
              correct: true,
              reaction: {
                speaker: "announcer",
                en: "Perfect for a walk! Thank you, junior reporter.",
                zh: "很适合散步！谢谢你，小记者。"
              },
              why: "地点 + 逗号 + It's + 天气形容词，播报自然又完整。"
            },
            {
              en: "It's rain and wind in Beijing.",
              zh: "北京在下雨和刮风。",
              correct: false,
              reaction: {
                speaker: "announcer",
                en: "Hmm, do you mean rainy and windy? And Beijing is sunny today!",
                zh: "嗯，你是想说 rainy and windy 吗？而且北京今天是晴天！"
              },
              why: "描述天气状态要用 rainy / windy；同时别忘了故事里的北京是 sunny and warm。"
            },
            {
              en: "Beijing is sunny.",
              zh: "北京是晴朗的。",
              correct: false,
              reaction: {
                speaker: "announcer",
                en: "Almost! For a weather report, say “In Beijing, it's sunny and warm.”",
                zh: "差不多！天气播报可以说 “In Beijing, it's sunny and warm.”"
              },
              why: "Beijing is sunny 语法没错，但天气播报更自然的是 In Beijing, it's sunny and warm."
            }
          ]
        },
        {
          id: "b3",
          speaker: "bobo",
          scene: "直播快结束了，啵啵要你给两座城市各加一句贴心提醒。",
          prompt: {
            en: "Give one tip for Shanghai and one tip for Beijing.",
            zh: "给上海和北京各说一条提醒吧。"
          },
          hint: "先看天气，再选物品：rainy/windy → 雨具；sunny/warm → 帽子和水。",
          options: [
            {
              en: "In Shanghai, take a raincoat. In Beijing, take a hat and water.",
              zh: "在上海带雨衣；在北京带帽子和水。",
              correct: true,
              reaction: {
                speaker: "announcer",
                en: "Helpful and accurate! That's a great weather report.",
                zh: "实用又准确！这是一次很棒的天气播报。"
              },
              why: "提醒分别对上了 rainy/windy 和 sunny/warm，地点也清楚。"
            },
            {
              en: "In Shanghai, take a hat and water. In Beijing, take boots.",
              zh: "在上海带帽子和水；在北京带雨靴。",
              correct: false,
              reaction: {
                speaker: "announcer",
                en: "Wait, the tips are swapped! Shanghai is rainy, and Beijing is sunny.",
                zh: "等等，提醒放反了！上海在下雨，北京才是晴天。"
              },
              why: "物品和城市对应反了。播报时先核对地点，再给建议。"
            },
            {
              en: "Take an umbrella in both cities. It's rainy everywhere.",
              zh: "两座城市都带伞。到处都在下雨。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "Not everywhere! Beijing is sunny today.",
                zh: "不是到处都在下雨！北京今天是晴天。"
              },
              why: "不能把一座城市的天气套到所有地方。要分别读取线索。"
            }
          ]
        }
      ],
      final: {
        role: "云朵气象站小主播",
        mission: "做一次 3 句话的早间天气播报：两座城市 + 一条实用提醒。",
        promptZh: "先听示范，再像真正的主播一样播报。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "Good morning! In Beijing, it's sunny and warm.",
            zh: "早上好！北京晴朗又温暖。",
            tip: "Good morning 明亮开场；In Beijing 后面停半拍。"
          },
          {
            en: "It's rainy and windy in Shanghai. Take a raincoat.",
            zh: "上海又下雨又刮风。记得带雨衣。",
            tip: "rainy 和 windy 的重音读清楚，句子尾音自然下降。"
          },
          {
            en: "What's the weather like in your city? Don't forget your hat and water!",
            zh: "你所在的城市天气怎么样？别忘了帽子和水！",
            tip: "问句结尾轻轻上扬，提醒句带着微笑说。"
          }
        ]
      },
      phrases: [
        { en: "What's the weather like? — It's sunny.", zh: "天气怎么样？天气晴朗。" },
        { en: "It's rainy and windy in Shanghai.", zh: "上海又下雨又刮风。" },
        { en: "In Beijing, it's sunny and warm.", zh: "北京晴朗又温暖。" }
      ],
      parent: {
        focus: { en: "What's the weather like? — It's sunny.", zh: "天气怎么样？天气晴朗。" },
        explain: "早晨一起看窗外，先由您完整问一次 What's the weather like?，再让孩子用 It's... 播报，最后加上城市或季节。",
        ask: "打开天气应用，找两座城市，问孩子：What's the weather like in ___?",
        practice: "做一次家庭早间播报：孩子说两座城市天气，再给每位家人一条出门提醒。",
        pitfall: "问句别漏 the；描述天气用 rainy / windy / sunny / snowy，不说 It's rain。",
        praise: "夸具体：“你把 the weather 说完整了”“你的建议和天气线索完全对得上”。"
      }
    },

    u4: {
      episode: 4,
      storyTitle: "风车奶奶的四季窗",
      storyEn: "The Four-Season Window",
      setting: "四季风车坡 · 山顶小屋",
      ambience: "windmill",
      ambienceLabel: "风车坡与风铃",
      cast: ["narrator", "grandma", "mia", "leo", "bobo"],
      hook: "风车奶奶有一扇会变季节的窗。米娅想挑一个最喜欢的季节寄明信片，可窗里的线索一会儿是雪，一会儿又是冰激凌。",
      goal: "区分询问季节与询问喜好，正确使用 in + 季节，并能用 because 说出喜欢某个季节的理由。",
      lines: [
        {
          speaker: "narrator",
          en: "On Windmill Hill, Grandma Wind has a magic window. Look! What season is it?",
          zh: "在风车坡上，风车奶奶有一扇神奇的窗。看！现在是什么季节？"
        },
        {
          speaker: "grandma",
          en: "It's spring. The flowers are beautiful, and we can fly kites.",
          zh: "是春天。花儿很美，我们还可以放风筝。"
        },
        {
          speaker: "mia",
          en: "I like spring. But what's your favorite season, Grandma?",
          zh: "我喜欢春天。奶奶，您最喜欢什么季节？"
        },
        {
          speaker: "grandma",
          en: "I like autumn best. It's cool, and the leaves are yellow and red. What about you, Mia?",
          zh: "我最喜欢秋天。天气凉爽，树叶有黄有红。米娅，你呢？"
        },
        {
          speaker: "mia",
          en: "Hmm... It's cold. I can make a snowman and play in the snow. So I like winter best!",
          zh: "嗯……天气很冷。我可以堆雪人、在雪里玩。所以我最喜欢冬天！"
        },
        {
          speaker: "leo",
          en: "I like summer! It's hot, but I can swim and eat ice cream.",
          zh: "我喜欢夏天！虽然很热，但我可以游泳、吃冰激凌。"
        },
        {
          speaker: "bobo",
          en: "Four seasons, four kinds of fun! Look at the window. What season is it now?",
          zh: "四个季节，四种快乐！看窗户，现在又是什么季节？"
        },
        {
          speaker: "grandma",
          en: "It's summer! What season do you like? Tell me three things about it.",
          zh: "是夏天！你喜欢什么季节？说三件关于它的事吧。"
        }
      ],
      detective: {
        quick: {
          question: "窗户里出现了游泳圈和冰激凌，没有雪人。现在是什么季节？",
          options: [
            {
              text: "夏天。因为游泳和吃冰激凌通常发生在炎热的夏天。",
              correct: true,
              why: "swim + ice cream 都指向 hot weather，也就是 summer。"
            },
            {
              text: "冬天。因为冬天很冷，可以吃冰激凌。",
              correct: false,
              why: "冬天可以吃冰激凌，但游泳圈和“热”的线索更直接指向夏天。"
            },
            {
              text: "秋天。因为树叶是黄色的。",
              correct: false,
              why: "故事里提到黄叶是在说 autumn，但窗里的游泳圈和冰激凌并不是秋天的典型线索。"
            }
          ],
          hint: "别只看一样东西，要把游泳圈、冰激凌和“热”连在一起。",
          success: "你没有被单一线索带偏：swim + ice cream + hot → summer。"
        },
        evidence: {
          question: "米娅为什么最喜欢冬天？选出能支持她选择的线索。",
          options: [
            { text: "冬天很冷。", correct: true, why: "这是季节特点，也是堆雪人的条件。" },
            { text: "她可以堆雪人。", correct: true, why: "这是她喜欢冬天的直接活动理由。" },
            { text: "她可以在雪里玩。", correct: true, why: "这是第二条活动理由，和 snowman 一起支持 winter。" },
            { text: "她可以在海里游泳。", correct: false, why: "米娅把游泳留给了夏天，没有说冬天游泳。" },
            { text: "秋天很凉爽。", correct: false, why: "那是奶奶喜欢秋天的理由，不是米娅的理由。" }
          ],
          hint: "只选米娅自己说的冬天线索，别把奶奶和利奥的理由混进来。",
          success: "你把人物和理由准确配对：米娅 → winter → cold / snowman / play in the snow。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "问“现在是什么季节”还是“你喜欢什么季节”？",
          lead: "两个问句只差几个词，回答方式却完全不同。",
          focus: { en: "What season is it? — It's spring.", zh: "现在是什么季节？是春天。" },
          body: "What season is it? 问现在或某个情境里的季节，用 It's + 季节回答。What season do you like? 问喜好，用 I like + 季节 (+ best) 回答。",
          formula: [
            { en: "What season is it? — It's winter.", zh: "现在是什么季节？是冬天。" },
            { en: "What season do you like? — I like autumn best.", zh: "你喜欢什么季节？我最喜欢秋天。" }
          ],
          contrast: {
            wrong: "What season do you like? — It's spring.",
            right: "What season do you like? — I like spring.",
            note: "问 you like，就要回答 I like；答非所问，语法再对也不合拍。"
          },
          tip: "先听问句有没有 do you like：有，就回答 I like；没有，就用 It's 说现在的季节。",
          practice: {
            type: "match",
            title: "问法和答法配对",
            prompt: "读问句，选出最合拍的答句。",
            pairs: [
              {
                left: "What season is it?",
                right: "It's spring.",
                zh: "现在是什么季节？——是春天。",
                why: "问现在的季节，用 It's + 季节。"
              },
              {
                left: "What season do you like?",
                right: "I like winter best.",
                zh: "你喜欢什么季节？——我最喜欢冬天。",
                why: "问喜好，用 I like + 季节 (+ best)。"
              },
              {
                left: "Do you like summer?",
                right: "Yes, I do.",
                zh: "你喜欢夏天吗？——是的，我喜欢。",
                why: "Do you...? 用 Yes, I do. / No, I don't. 回答。"
              },
              {
                left: "What's your favorite season?",
                right: "I like autumn best.",
                zh: "你最喜欢什么季节？——我最喜欢秋天。",
                why: "favorite season 问最喜欢的季节，I like ... best 很自然。"
              }
            ],
            say: "What season is it? It's spring. What season do you like? I like winter best.",
            hint: "圈出问句里的 is it、do you like、favorite，它们决定答句怎么开头。",
            success: "四个季节问句，你都找到了合拍的答法！"
          }
        },
        {
          id: "k2",
          tag: "介词搭配",
          title: "季节前用 in：in winter",
          lead: "说“在某个季节”，用 in + 季节，不用 on。",
          focus: { en: "It's cold in winter.", zh: "冬天很冷。" },
          body: "in winter / in spring / in summer / in autumn 表示“在……季节”。如果句子里还有具体天气或活动，也可以说 It's cold in winter. / I swim in summer.",
          formula: [
            { en: "It's cold in winter.", zh: "冬天很冷。" },
            { en: "It's hot in summer.", zh: "夏天很热。" },
            { en: "We fly kites in spring.", zh: "我们在春天放风筝。" }
          ],
          contrast: {
            wrong: "It's cold on winter.",
            right: "It's cold in winter.",
            note: "季节是一段较长的时间范围，用 in；on 常和具体星期、日期搭配。"
          },
          tip: "记一组对比：in winter（在冬天），on Friday（在星期五）。",
          practice: {
            type: "sequence",
            title: "排好季节天气句",
            prompt: "排出完整句子，注意 in 的位置。",
            tokens: ["It's", "cold", "in", "winter.", "on"],
            answer: ["It's", "cold", "in", "winter."],
            say: "It's cold in winter.",
            hint: "先说天气 It's cold，再说季节 in winter。",
            success: "It's cold in winter. 天气和季节搭配得很准确。"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "I like ... best because ...",
          lead: "说出最喜欢的季节，再加一个 because 理由，表达就从“一个词”升级成“一段话”。",
          focus: {
            en: "I like winter best because I can make a snowman.",
            zh: "我最喜欢冬天，因为我可以堆雪人。"
          },
          body: "best 表示“最”；because 后面接完整句子说明原因。理由可以是天气（It's cool.），也可以是活动（I can swim.）。注意理由要和季节匹配。",
          formula: [
            {
              en: "I like winter best because I can make a snowman.",
              zh: "我最喜欢冬天，因为我可以堆雪人。"
            },
            {
              en: "I like autumn best because it's cool.",
              zh: "我最喜欢秋天，因为天气凉爽。"
            }
          ],
          contrast: {
            wrong: "I like winter best because I can swim in the sea.",
            right: "I like summer best because I can swim in the sea.",
            note: "句子语法没问题，但理由和季节不匹配。表达还要讲逻辑。"
          },
          tip: "说完 I like ... best，先停一秒，再想一个真正属于这个季节的活动或天气。",
          practice: {
            type: "sequence",
            title: "把季节和理由连成一句",
            prompt: "排出一句有季节、有理由的话。",
            tokens: ["I", "like", "winter", "best", "because", "I", "can", "make", "a", "snowman.", "summer"],
            answer: ["I", "like", "winter", "best", "because", "I", "can", "make", "a", "snowman."],
            say: "I like winter best because I can make a snowman.",
            hint: "I like + 季节 + best + because + 完整原因。",
            success: "最喜欢的季节 + 具体理由，你的表达已经升级了！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "grandma",
          scene: "窗户上结着冰花，院子里立着一个刚堆好的雪人。",
          prompt: {
            en: "It's cold outside, and there is snow. What season is it? What can you do?",
            zh: "外面很冷，还有雪。现在是什么季节？你可以做什么？"
          },
          hint: "抓住 cold 和 snow 两条线索，再说一件和雪有关的活动。",
          options: [
            {
              en: "It's winter. I can make a snowman.",
              zh: "现在是冬天。我可以堆雪人。",
              correct: true,
              reaction: {
                speaker: "grandma",
                en: "Wonderful! Put on your coat, and let's go outside.",
                zh: "太棒了！穿上外套，我们出去吧。"
              },
              why: "cold + snow → winter；make a snowman 与冬天完全匹配。"
            },
            {
              en: "It's summer. I can swim in the sea.",
              zh: "现在是夏天。我可以在海里游泳。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "Swimming in the snow? Brrr! That's too cold!",
                zh: "在雪里游泳？嘶——太冷了！"
              },
              why: "游泳和海更适合夏天；窗外的 cold 和 snow 指向冬天。"
            },
            {
              en: "It's winter. I can eat ice cream on the beach.",
              zh: "现在是冬天。我可以在海滩上吃冰激凌。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "Ice cream is fine, but the beach is for warm days!",
                zh: "吃冰激凌没问题，但海滩更适合暖和的日子！"
              },
              why: "季节说对了，活动却和场景不匹配。表达时两部分都要合理。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "grandma",
          scene: "米娅把四季明信片摊在桌上，想选一张寄给朋友。",
          prompt: {
            en: "What season do you like, Mia? Tell me why.",
            zh: "米娅，你喜欢什么季节？告诉我为什么。"
          },
          hint: "季节和 because 后面的理由必须对得上。",
          options: [
            {
              en: "I like autumn best because it's cool and I can play with leaves.",
              zh: "我最喜欢秋天，因为天气凉爽，还可以玩落叶。",
              correct: true,
              reaction: {
                speaker: "grandma",
                en: "Lovely! We can watch the yellow leaves together.",
                zh: "真好！我们可以一起看黄叶。"
              },
              why: "cool + leaves 都是秋天的典型线索，句子结构也完整。"
            },
            {
              en: "I like autumn because I can swim in the sea.",
              zh: "我喜欢秋天，因为我可以在海里游泳。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "In autumn? It's usually cool. Maybe you mean summer!",
                zh: "秋天？天气通常已经凉爽了。也许你想说的是夏天！"
              },
              why: "秋天通常凉爽，海里游泳更像夏天的理由。"
            },
            {
              en: "I like spring best because I can make a snowman.",
              zh: "我最喜欢春天，因为我可以堆雪人。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "A snowman in spring? The snow will melt!",
                zh: "春天堆雪人？雪会融化的！"
              },
              why: "堆雪人是冬天的理由；because 后面不能随便配一个活动。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "bobo",
          scene: "利奥一边擦汗，一边举着游泳镜和冰激凌。",
          prompt: {
            en: "It's hot, and Leo wants to swim. Which season is it? How do you know?",
            zh: "天气很热，利奥想游泳。现在是什么季节？你怎么知道？"
          },
          hint: "把 hot、swim 和冰激凌三条线索一起用上。",
          options: [
            {
              en: "It's summer because it's hot and he can swim.",
              zh: "是夏天，因为天气很热，而且他可以游泳。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Yes! Summer is hot, but swimming is so much fun!",
                zh: "对！夏天很热，但游泳太好玩了！"
              },
              why: "用 because 把结论和两条证据连在一起，推断更清楚。"
            },
            {
              en: "It's summer. Because cold and snow.",
              zh: "是夏天。因为冷和雪。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "Summer is right, but cold and snow don't match!",
                zh: "夏天说对了，但 cold 和 snow 对不上呀！"
              },
              why: "结论对，证据却相反。好解释要让证据真的支持结论。"
            },
            {
              en: "It's winter because he wants to swim.",
              zh: "是冬天，因为他想游泳。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Winter? I like snow, but I want to swim when it's hot!",
                zh: "冬天？我喜欢雪，但我想在热的时候游泳！"
              },
              why: "hot 和 swim 指向夏天，不是冬天。"
            }
          ]
        }
      ],
      final: {
        role: "四季明信片推荐官",
        mission: "用 3 句话介绍你最喜欢的季节：季节名 + 天气 + 能做的事和感受。",
        promptZh: "先听示范，再慢慢说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "I like autumn best.",
            zh: "我最喜欢秋天。",
            tip: "best 稍微加重，表达“最喜欢”。"
          },
          {
            en: "It's cool in autumn, and the leaves are yellow.",
            zh: "秋天很凉爽，树叶是黄色的。",
            tip: "cool 和 leaves 读清楚，in autumn 连成一个意群。"
          },
          {
            en: "I can fly a kite. It's so much fun!",
            zh: "我可以放风筝。太好玩了！",
            tip: "so much fun 带着笑意说，结尾自然下降。"
          }
        ]
      },
      phrases: [
        { en: "What season is it? — It's spring.", zh: "现在是什么季节？是春天。" },
        { en: "It's cold in winter.", zh: "冬天很冷。" },
        { en: "I like winter best because I can make a snowman.", zh: "我最喜欢冬天，因为我可以堆雪人。" }
      ],
      parent: {
        focus: { en: "What season do you like? — I like winter best.", zh: "你喜欢什么季节？我最喜欢冬天。" },
        explain: "先分清问“现在”的 What season is it? 和问“喜好”的 What season do you like?，再一起加天气和活动。",
        ask: "看窗外或四季照片，问：What season is it? What season do you like best? Why?",
        practice: "做 4 张季节卡，每张写一个天气词和一个活动，轮流抽卡说两句：It's ... in ... / I can ...",
        pitfall: "季节前用 in（in winter）；理由要和季节匹配，不说 I like winter because I can swim in the sea。",
        praise: "夸具体：“你把 is it 和 do you like 分清了”“你的 because 理由和季节完全匹配”。"
      }
    },

    u5: {
      episode: 5,
      storyTitle: "蓝外套藏哪儿了？",
      storyEn: "The Missing Blue Coat",
      setting: "阳光衣帽间 · 起风的早晨",
      ambience: "clothesline",
      ambienceLabel: "清晨风铃与衣角",
      cast: ["narrator", "mia", "leo", "bobo"],
      hook: "起风的早晨，利奥嫌黑外套太大，却怎么也找不到心爱的蓝外套。出门前，他还要先找到一只“躲起来”的鞋。",
      goal: "用 Put on your ... 给出穿衣指令，区分单数 a + 衣物与成对复数 shoes，并学会描述大小和冷暖。",
      lines: [
        {
          speaker: "narrator",
          en: "It's a cold, windy morning. Mia and Leo are going to the park.",
          zh: "这是一个寒冷、刮风的早晨。米娅和利奥准备去公园。"
        },
        {
          speaker: "mia",
          en: "Brr! It's windy. Put on your coat, Leo.",
          zh: "嘶！风好大。利奥，穿上外套吧。"
        },
        {
          speaker: "leo",
          en: "I don't like this black coat. It's too big!",
          zh: "我不喜欢这件黑外套。它太大了！"
        },
        {
          speaker: "mia",
          en: "Look in the blue box. Is this your blue coat?",
          zh: "看看那个蓝箱子。这是你的蓝外套吗？"
        },
        {
          speaker: "leo",
          en: "Yes, it is! I like blue. It's warm and just right.",
          zh: "对，就是它！我喜欢蓝色。它又暖和又合身。"
        },
        {
          speaker: "mia",
          en: "Great! Now put on your shoes and your hat. It's windy outside.",
          zh: "太好了！现在穿上鞋、戴上帽子。外面风很大。"
        },
        {
          speaker: "leo",
          en: "Wait! One shoe is under the sofa!",
          zh: "等等！有一只鞋在沙发底下！"
        },
        {
          speaker: "bobo",
          en: "Ha ha! Put on your shoes, and let's go! A windy day is fun when we are warm.",
          zh: "哈哈！穿好鞋，我们出发吧！穿得暖和，刮风天也很有趣。"
        }
      ],
      detective: {
        quick: {
          question: "利奥已经穿上了蓝外套，为什么米娅还提醒他穿鞋、戴帽子？",
          options: [
            {
              text: "外面又冷又刮风，他们还要去公园，头和脚也需要保暖。",
              correct: true,
              why: "cold、windy、going to the park 是情境线索；coat 只保护身体，帽子和鞋也重要。"
            },
            {
              text: "因为蓝外套太大了，会掉下来。",
              correct: false,
              why: "蓝外套是 warm and just right，并不大；太大的那件是黑外套。"
            },
            {
              text: "因为公园规定必须穿两只不一样的鞋。",
              correct: false,
              why: "故事没有这条规定。推断要依据文本和生活常识。"
            }
          ],
          hint: "把天气、目的地和已经穿好的衣物放在一起想。",
          success: "你看出了“保暖要全套”：coat 之外，windy and cold 的户外还需要 shoes 和 hat。"
        },
        evidence: {
          question: "为什么利奥一开始不想穿黑外套？选出所有文本中明确出现的理由。",
          options: [
            { text: "他不喜欢黑色。", correct: true, why: "I don't like this black coat. 直接给出了颜色喜好。" },
            { text: "黑外套太大了。", correct: true, why: "It's too big! 直接给出了尺寸原因。" },
            { text: "黑外套不够暖和。", correct: false, why: "故事没有说黑外套不暖；warm 是利奥对蓝外套的评价。" },
            { text: "黑外套在沙发底下。", correct: false, why: "在沙发底下的是他的一只鞋，不是黑外套。" }
          ],
          hint: "只选利奥亲口说出的两条理由，别把后面的蓝外套信息混进来。",
          success: "两条明确理由都找到了：不喜欢黑色 + 太大。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "Put on your ...：穿上、戴上",
          lead: "给穿衣指令，用 Put on your + 衣物；shoes 常以复数出现。",
          focus: { en: "Put on your coat and shoes.", zh: "穿上你的外套和鞋。" },
          body: "coat、hat、shirt 是单数衣物；shoes、socks、trousers 常成对或成双出现，通常用复数。Put on your shoes. 比 Put on your shoe. 更自然。",
          formula: [
            { en: "Put on your coat.", zh: "穿上你的外套。" },
            { en: "Put on your hat.", zh: "戴上你的帽子。" },
            { en: "Put on your shoes.", zh: "穿上你的鞋。" }
          ],
          contrast: {
            wrong: "Put on your shoe.",
            right: "Put on your shoes.",
            note: "出门穿的鞋通常两只一起说，所以用复数 shoes。"
          },
          tip: "Put on 后接衣物；your 后面单数或复数由衣物本身决定。",
          practice: {
            type: "sequence",
            title: "发出出门指令",
            prompt: "排出完整的穿衣指令。",
            tokens: ["Put", "on", "your", "coat", "and", "shoes.", "off"],
            answer: ["Put", "on", "your", "coat", "and", "shoes."],
            say: "Put on your coat and shoes.",
            hint: "从 Put on 开始；外套 coat 和鞋 shoes 用 and 连起来。",
            success: "Put on your coat and shoes. 出门前的完整指令说对了！"
          }
        },
        {
          id: "k2",
          tag: "名词与冠词",
          title: "a blue coat：先说数量，再说颜色",
          lead: "单数衣物前常用 a，词序是 a + 颜色 + 衣物；成对复数不加 a。",
          focus: { en: "It's a blue coat.", zh: "它是一件蓝色外套。" },
          body: "英语里冠词和形容词都放在名词前：a blue coat（一件蓝外套）、a warm hat（一顶暖和的帽子）。shoes、socks、trousers 是复数，不能直接说 a shoes。",
          formula: [
            { en: "It's a blue coat.", zh: "它是一件蓝色外套。" },
            { en: "It's a warm hat.", zh: "它是一顶暖和的帽子。" },
            { en: "Put on your shoes and socks.", zh: "穿上你的鞋和袜子。" }
          ],
          contrast: {
            wrong: "It's blue a coat.",
            right: "It's a blue coat.",
            note: "a 放在颜色词前面：a + blue + coat。"
          },
          tip: "先看能不能说“一件/一顶”：能，用 a + 颜色 + 单数衣物；成对出现的鞋袜用复数。",
          practice: {
            type: "classify",
            title: "衣帽间分拣",
            prompt: "把衣物卡片放进“a / an + 单数”或“成对复数”的格子里。",
            categories: [
              { id: "single", label: "a + 单数", sub: "一件 / 一顶", emoji: "🧥" },
              { id: "plural", label: "成对复数", sub: "不加 a", emoji: "👟" }
            ],
            items: [
              { text: "a blue coat", zh: "一件蓝外套", category: "single", why: "一件外套，单数，用 a blue coat。" },
              { text: "a warm hat", zh: "一顶暖和的帽子", category: "single", why: "一顶帽子，单数，用 a warm hat。" },
              { text: "a red shirt", zh: "一件红衬衫", category: "single", why: "一件衬衫，单数，用 a red shirt。" },
              { text: "shoes", zh: "鞋", category: "plural", why: "鞋通常成对出现，用 shoes，不加 a。" },
              { text: "socks", zh: "袜子", category: "plural", why: "袜子通常成对出现，用 socks，不加 a。" },
              { text: "trousers", zh: "长裤", category: "plural", why: "trousers 自带复数形式，不能说 a trousers。" }
            ],
            say: "It's a blue coat. It's a warm hat. Put on your shoes and socks.",
            hint: "问自己：能说“一件/一顶”吗？能，就选 a + 单数；成对出现，就选复数。",
            success: "单数加 a，成对用复数，衣帽间整理得井井有条！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "too big 还是 just right？",
          lead: "描述衣物大小，用 too + 形容词；合身就说 just right。",
          focus: { en: "It's too big. This blue coat is just right.", zh: "它太大了。这件蓝外套刚刚好。" },
          body: "too 表示“太……”，放在形容词前：too big / too small。just right 表示“刚刚好”。单数衣物用 It's，复数衣物用 They're。",
          formula: [
            { en: "It's too big.", zh: "它太大了。" },
            { en: "It's too small.", zh: "它太小了。" },
            { en: "This blue coat is just right.", zh: "这件蓝外套刚刚好。" }
          ],
          contrast: {
            wrong: "It's too much big.",
            right: "It's too big.",
            note: "too 直接放在形容词前，不说 too much big。"
          },
          tip: "描述大小只留一个“太”：too + big / small / warm；合适就是 just right。",
          practice: {
            type: "sequence",
            title: "找到刚刚好的外套",
            prompt: "排出完整的描述句。",
            tokens: ["This", "blue", "coat", "is", "just", "right.", "too"],
            answer: ["This", "blue", "coat", "is", "just", "right."],
            say: "This blue coat is just right.",
            hint: "This blue coat 是主语，后面接 is just right。",
            success: "This blue coat is just right. 颜色、大小都刚刚好！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "leo",
          scene: "利奥扯了扯身上的黑外套，袖子长出一大截。",
          prompt: {
            en: "I don't like this black coat. It's too big!",
            zh: "我不喜欢这件黑外套。它太大了！"
          },
          hint: "不喜欢一件衣服，不等于可以不穿。找一件又喜欢又合适的。",
          options: [
            {
              en: "Look in the blue box. Is this your blue coat?",
              zh: "看看那个蓝箱子。这是你的蓝外套吗？",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Yes! It's warm and just right. Thank you!",
                zh: "对！它又暖和又合身。谢谢你！"
              },
              why: "你接住了两个问题：不喜欢黑色、太大。蓝外套同时解决喜好和尺寸。"
            },
            {
              en: "Then wear no coat. It's not cold.",
              zh: "那就别穿外套。天又不冷。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "But it's windy! Now I'm cold. Achoo!",
                zh: "可是风很大！我现在好冷。阿嚏！"
              },
              why: "故事开头就是 cold, windy morning。可以换衣服，但不能忽略天气。"
            },
            {
              en: "Black is bad. You are strange.",
              zh: "黑色不好。你真奇怪。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "That makes me feel sad. I just don't like black.",
                zh: "你这样说让我很难过。我只是不喜欢黑色而已。"
              },
              why: "表达喜好用 I don't like...，不要评价别人“奇怪”。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "mia",
          scene: "利奥穿好蓝外套，米娅指了指门边的鞋架和挂钩。",
          prompt: {
            en: "It's windy outside. What else does Leo need?",
            zh: "外面风很大。利奥还需要什么？"
          },
          hint: "风会吹到头，也会从脚边钻进来。",
          options: [
            {
              en: "Put on your shoes and your hat.",
              zh: "穿上鞋，戴上帽子。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Good idea! I have one shoe... oh, here is the other one!",
                zh: "好主意！我找到一只鞋……哦，另一只也在这儿！"
              },
              why: "帽子和鞋都能应对 windy；shoes 用复数也准确。"
            },
            {
              en: "Put on your ice cream.",
              zh: "把你的冰激凌穿上。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "My ice cream? That's silly! It will melt!",
                zh: "我的冰激凌？太傻了！它会化的！"
              },
              why: "put on 后面要接衣物，而且冰激凌不是穿戴用品。"
            },
            {
              en: "Put off your shoes and hat.",
              zh: "脱下你的鞋和帽子。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Put off? You mean take off! But it's cold outside.",
                zh: "Put off？你是想说 take off 吧！可外面很冷。"
              },
              why: "“穿上”是 put on，“脱下”是 take off；寒冷的大风天也不该脱掉。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "bobo",
          scene: "窗外飘起了雪，啵啵要你给利奥一套完整建议。",
          prompt: {
            en: "Now it's snowy and cold. Give Leo three tips.",
            zh: "现在又下雪又冷。给利奥三条建议吧。"
          },
          hint: "从身体到脚，再到头和手，想一遍保暖清单。",
          options: [
            {
              en: "Put on your coat. Put on your hat and shoes. Put on your gloves, too.",
              zh: "穿上外套，戴上帽子和鞋，再戴上手套。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Now I'm warm from head to toe! Let's go!",
                zh: "现在我从头暖到脚！出发吧！"
              },
              why: "三条建议都符合 snowy and cold，也都用了 put on + 衣物。"
            },
            {
              en: "Put on your coat. Take off your hat. Put on your ice cream.",
              zh: "穿上外套，脱下帽子，穿上冰激凌。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Take off my hat in the snow? And wear ice cream? No way!",
                zh: "下雪天脱帽子？还要穿冰激凌？才不要呢！"
              },
              why: "雪天不该脱帽子，冰激凌也不是衣物。建议要同时符合天气和动作搭配。"
            },
            {
              en: "Put on your coat, hat, shoes, and gloves.",
              zh: "穿上外套、鞋，戴上帽子和手套。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Perfect! You remembered all four!",
                zh: "太棒了！四样全记住了！"
              },
              why: "简洁但完整，四个词都和 put on 自然搭配。"
            }
          ]
        }
      ],
      final: {
        role: "衣帽间小管家",
        mission: "帮利奥准备一个雪天出门包。说 3 句清楚的穿衣指令。",
        promptZh: "先听示范，再像小管家一样提醒。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "Put on your coat. It's cold outside.",
            zh: "穿上外套。外面很冷。",
            tip: "Put on 连读自然，It's cold 读得清楚。"
          },
          {
            en: "Put on your hat and shoes.",
            zh: "戴上帽子，穿上鞋。",
            tip: "shoes 结尾的 /z/ 轻轻带出来，不要吞掉。"
          },
          {
            en: "Now you are warm. Let's go!",
            zh: "现在你暖和了。我们出发吧！",
            tip: "Let's go 轻快有力，带着出发的好心情。"
          }
        ]
      },
      phrases: [
        { en: "Put on your coat and shoes.", zh: "穿上你的外套和鞋。" },
        { en: "It's a blue coat.", zh: "它是一件蓝色外套。" },
        { en: "It's too big. This blue coat is just right.", zh: "它太大了。这件蓝外套刚刚好。" }
      ],
      parent: {
        focus: { en: "Put on your coat and shoes.", zh: "穿上你的外套和鞋。" },
        explain: "出门前把穿衣变成英语指令：家长说 Put on your...，孩子边做边回应 OK。再一起找一找哪些衣物总是成对出现。",
        ask: "拉开衣柜问：What do you want to wear today? Is it too big or just right?",
        practice: "玩“雪天打包”：给玩偶或孩子准备 coat / hat / shoes / gloves，每拿一样说一句 Put on your...。",
        pitfall: "shoes、socks、trousers 常以复数出现；大小用 too big / too small，不说 too much big。",
        praise: "夸具体：“你把 shoes 的复数说对了”“你的三条建议从头暖到脚，很有条理”。"
      }
    },

    u6: {
      episode: 6,
      storyTitle: "窗花飞上街",
      storyEn: "The Paper-Cut Parade",
      setting: "新春喜乐街 · 红灯笼亮起来",
      ambience: "festival",
      ambienceLabel: "新春街市暖场",
      cast: ["narrator", "anan", "mia", "leo", "grandma"],
      hook: "春节到了，大家要剪窗花、贴窗花、吃饺子。可利奥把“贴窗花”说成了“穿窗花”，热腾腾的饺子也差点被一口吞下。",
      goal: "掌握 Let's + 动词原形，分清 put up 与 put on，并用 First / Then / After that 安排准备步骤。",
      lines: [
        {
          speaker: "narrator",
          en: "Happy Chinese New Year! The New Year Street is red and bright.",
          zh: "春节快乐！新春街上红红火火、亮亮堂堂。"
        },
        {
          speaker: "anan",
          en: "Look at the paper-cuts! Let's make some for Grandma's window.",
          zh: "看这些窗花！我们给奶奶的窗户做一些吧。"
        },
        {
          speaker: "mia",
          en: "Good idea! We need red paper and scissors. Let's cut a fish and a flower.",
          zh: "好主意！我们需要红纸和剪刀。我们剪一条鱼和一朵花吧。"
        },
        {
          speaker: "leo",
          en: "I can cut a star! Now let's put on the paper-cuts.",
          zh: "我会剪星星！现在我们把窗花穿上吧。"
        },
        {
          speaker: "grandma",
          en: "Wait, Leo! We put up paper-cuts on the window. We put on our coats.",
          zh: "等等，利奥！窗花是贴在窗户上的。我们才会把外套穿上。"
        },
        {
          speaker: "leo",
          en: "Oh, yes! Let's put up the paper-cuts. Then let's eat jiaozi!",
          zh: "哦，对！我们把窗花贴起来。然后吃饺子！"
        },
        {
          speaker: "grandma",
          en: "Good idea! The jiaozi are hot. Blow on them first!",
          zh: "好主意！饺子很烫。先吹一吹！"
        },
        {
          speaker: "narrator",
          en: "The window looks beautiful. Happy Chinese New Year to everyone!",
          zh: "窗户变得真漂亮。祝大家春节快乐！"
        }
      ],
      detective: {
        quick: {
          question: "利奥说 “put on the paper-cuts” 时，奶奶为什么马上叫停？",
          options: [
            {
              text: "窗花要贴到窗户上，用 put up；put on 是穿戴衣物。",
              correct: true,
              why: "奶奶直接给出了对比：put up paper-cuts on the window；put on our coats。"
            },
            {
              text: "因为窗花还没有剪完。",
              correct: false,
              why: "利奥已经剪好了星星，问题不在有没有剪完，而在动作搭配用错了。"
            },
            {
              text: "因为奶奶不喜欢红色的窗花。",
              correct: false,
              why: "故事最后说窗户 looks beautiful，奶奶很喜欢；问题只是用词。"
            }
          ],
          hint: "看奶奶把哪两个短语放在一起对比。",
          success: "你抓住了 put up（贴/挂）和 put on（穿戴）的关键区别。"
        },
        evidence: {
          question: "为什么奶奶提醒“先吹一吹饺子”？选出所有合理理由。",
          options: [
            { text: "奶奶说 The jiaozi are hot。", correct: true, why: "hot 是直接文本线索，说明饺子刚出锅很烫。" },
            { text: "先吹一吹可以避免烫到嘴。", correct: true, why: "这是生活常识，也是对大家安全的照顾。" },
            { text: "吹一吹会让饺子变甜。", correct: false, why: "故事没有说，也不符合常识。" },
            { text: "因为饺子需要 put on。", correct: false, why: "饺子是吃的，用 eat；put on 是穿戴或把东西贴/挂起来。" }
          ],
          hint: "一条来自故事原文，一条来自生活常识。",
          success: "文本线索 + 生活常识，让“先吹再吃”的建议特别有说服力。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "Let's + 动词原形：一起做吧",
          lead: "发出“我们一起……吧”的邀请，Let's 后面永远用动词原形。",
          focus: { en: "Let's put up the paper-cuts.", zh: "我们把窗花贴起来吧。" },
          body: "Let's = Let us。后面直接跟动词原形：Let's make / Let's cut / Let's eat / Let's put up。不要说 Let's makes。回应邀请可以用 Good idea! / OK! / Great!",
          formula: [
            { en: "Let's make paper-cuts!", zh: "我们来做窗花吧！" },
            { en: "Let's eat jiaozi!", zh: "我们吃饺子吧！" },
            { en: "Let's put up the paper-cuts.", zh: "我们把窗花贴起来吧。" }
          ],
          contrast: {
            wrong: "Let's makes paper-cuts!",
            right: "Let's make paper-cuts!",
            note: "Let's 后面用动词原形 make，不加 s。"
          },
          tip: "听到 Let's，脑子里马上接“动词原形”；回应邀请先说 Good idea!",
          practice: {
            type: "sequence",
            title: "发出春节邀请",
            prompt: "排出一句贴窗花的邀请。",
            tokens: ["Let's", "put", "up", "the", "paper-cuts.", "on", "puts"],
            answer: ["Let's", "put", "up", "the", "paper-cuts."],
            say: "Let's put up the paper-cuts.",
            hint: "贴窗花是 put up；Let's 后面用原形 put。",
            success: "Let's put up the paper-cuts. 邀请完整，短语也用对了！"
          }
        },
        {
          id: "k2",
          tag: "易混短语",
          title: "put up 还是 put on？",
          lead: "两个短语只差一个小词，意思完全不同。",
          focus: { en: "We put up paper-cuts. We put on our coats.", zh: "我们贴窗花。我们穿外套。" },
          body: "put up 表示“张贴、挂起”：put up paper-cuts / put up lanterns。put on 表示“穿戴”：put on a coat / put on your hat。记住“on 在身上，up 到墙上/高处”。",
          formula: [
            { en: "Let's put up the paper-cuts.", zh: "我们把窗花贴起来吧。" },
            { en: "Let's put up the lanterns.", zh: "我们把灯笼挂起来吧。" },
            { en: "Put on your coat.", zh: "穿上你的外套。" }
          ],
          contrast: {
            wrong: "Put on the paper-cuts on the window.",
            right: "Put up the paper-cuts on the window.",
            note: "窗花不是穿在身上的，是贴到窗户上的，用 put up。"
          },
          tip: "做动作想一想：穿在身上 → put on；贴/挂到墙面、窗户、高处 → put up。",
          practice: {
            type: "classify",
            title: "春节动作分类",
            prompt: "读短语，判断它是“穿戴”还是“张贴 / 挂起”。",
            categories: [
              { id: "wear", label: "put on", sub: "穿戴在身上", emoji: "🧥" },
              { id: "display", label: "put up", sub: "贴 / 挂起来", emoji: "🏮" }
            ],
            items: [
              { text: "put up the paper-cuts", zh: "贴窗花", category: "display", why: "窗花贴在窗户上，用 put up。" },
              { text: "put up the lanterns", zh: "挂灯笼", category: "display", why: "灯笼挂到高处，用 put up。" },
              { text: "put on your coat", zh: "穿外套", category: "wear", why: "外套穿在身上，用 put on。" },
              { text: "put on your hat", zh: "戴帽子", category: "wear", why: "帽子戴在身上，用 put on。" },
              { text: "put up the red posters", zh: "贴红色海报", category: "display", why: "海报贴到墙上，用 put up。" },
              { text: "put on your gloves", zh: "戴手套", category: "wear", why: "手套戴在手上，用 put on。" }
            ],
            say: "Let's put up the paper-cuts. Put on your coat and gloves.",
            hint: "问自己：这个东西是穿在身上的，还是贴/挂到墙面和高处的？",
            success: "on 在身上，up 到墙面高处——put up 和 put on 分清了！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "用 First / Then / After that 排好步骤",
          lead: "做一件事有好几步时，用顺序词把先后说清楚。",
          focus: {
            en: "First, cut the paper. Then, put up the paper-cuts. After that, eat jiaozi.",
            zh: "先剪纸，再贴窗花，然后吃饺子。"
          },
          body: "First 开启第一步，Then 接下一步，After that 表示“在那之后”。热食前还要加一条安全步骤：The jiaozi are hot. Blow on them first!",
          formula: [
            { en: "First, make the paper-cuts.", zh: "首先，做窗花。" },
            { en: "Then, put up the paper-cuts.", zh: "然后，贴窗花。" },
            { en: "After that, blow on the hot jiaozi.", zh: "之后，吹一吹热饺子。" }
          ],
          contrast: {
            wrong: "Then, put up the paper-cuts. First, cut the paper.",
            right: "First, cut the paper. Then, put up the paper-cuts.",
            note: "先剪好才能贴。顺序词必须和真实步骤一致。"
          },
          tip: "说步骤前先在脑子里排一排：材料 → 制作 → 张贴 → 安全处理 → 享用。",
          practice: {
            type: "order",
            title: "春节准备四步走",
            prompt: "按事情发生的合理顺序，依次点四张卡。",
            items: [
              { id: "make", text: "First, make the paper-cuts.", zh: "先做窗花。" },
              { id: "putup", text: "Then, put up the paper-cuts.", zh: "再贴窗花。" },
              { id: "blow", text: "After that, blow on the hot jiaozi.", zh: "然后吹一吹热饺子。" },
              { id: "eat", text: "Finally, eat the jiaozi.", zh: "最后吃饺子。" }
            ],
            answer: ["make", "putup", "blow", "eat"],
            say: "First, make the paper-cuts. Then, put up the paper-cuts. After that, blow on the hot jiaozi. Finally, eat the jiaozi.",
            hint: "先有窗花，才能贴；饺子很烫，要先吹再吃。",
            success: "制作 → 张贴 → 吹凉 → 享用，顺序词和步骤完全一致！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "leo",
          scene: "桌上摆着刚剪好的鱼、花和星星窗花，利奥拿起一张就往身上比。",
          prompt: {
            en: "I can cut a star! Now let's put on the paper-cuts.",
            zh: "我会剪星星！现在我们把窗花穿上吧。"
          },
          hint: "窗花是贴在窗户上的，不是穿在身上的。",
          options: [
            {
              en: "We put up paper-cuts. We put on our coats.",
              zh: "窗花是贴起来的。我们才会把外套穿上。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Oh, right! Let's put up the paper-cuts on the window.",
                zh: "哦，对！我们把窗花贴到窗户上吧。"
              },
              why: "用对比直接讲清 put up 与 put on，既礼貌又准确。"
            },
            {
              en: "Good idea. Put on the paper-cuts and wear them.",
              zh: "好主意。把窗花穿上，戴着它们。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "Paper on his coat? Oh, Leo! That looks funny!",
                zh: "外套上贴纸？哎呀利奥！看起来太滑稽了！"
              },
              why: "跟着错误重复，会让误解更深。窗花要贴到窗户上。"
            },
            {
              en: "No, paper-cuts are bad.",
              zh: "不，窗花不好。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "But I like paper-cuts! They are beautiful.",
                zh: "可我喜欢窗花呀！它们很漂亮。"
              },
              why: "提醒用词时，不需要否定朋友的喜好。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "grandma",
          scene: "窗花贴好了，热气腾腾的饺子端上桌，利奥伸手就要拿。",
          prompt: {
            en: "The jiaozi are hot. Let's eat!",
            zh: "饺子很烫。我们吃吧！"
          },
          hint: "hot 说明刚出锅，先做一件保护嘴巴的小事。",
          options: [
            {
              en: "Wait! Blow on them first.",
              zh: "等等！先吹一吹。",
              correct: true,
              reaction: {
                speaker: "grandma",
                en: "Smart! Now they are cool. Let's eat!",
                zh: "真机灵！现在凉一点了。我们吃吧！"
              },
              why: "你注意到了 hot 这条安全线索，并给出了合理动作。"
            },
            {
              en: "Great! Eat ten at once!",
              zh: "太棒了！一口吃十个！",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Ouch! Too hot!",
                zh: "哎哟！太烫了！"
              },
              why: "吃得太急会烫到。看到 hot 要先吹一吹、慢慢吃。"
            },
            {
              en: "Let's put on the jiaozi.",
              zh: "我们把饺子穿上吧。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "Put on? Jiaozi are for eating!",
                zh: "Put on？饺子是用来吃的呀！"
              },
              why: "吃饺子用 eat；put on 是穿戴，不能和 jiaozi 搭配。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "anan",
          scene: "红纸、剪刀、窗花和热饺子摆了一桌，安安想请你排一张任务卡。",
          prompt: {
            en: "Let's get ready for the New Year. What should we do first, then, and after that?",
            zh: "我们为春节做准备吧。先做什么，再做什么，之后做什么？"
          },
          hint: "先有窗花才能贴；先吹凉才能安全地吃。",
          options: [
            {
              en: "First, make paper-cuts. Then, put them up. After that, blow on the hot jiaozi.",
              zh: "先做窗花，再贴起来，之后吹一吹热饺子。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Great plan! Then we can eat. Happy Chinese New Year!",
                zh: "好计划！然后我们就可以吃了。春节快乐！"
              },
              why: "三个顺序词分别接上制作、张贴和安全步骤，逻辑完整。"
            },
            {
              en: "First, eat the hot jiaozi. Then, make paper-cuts. After that, put them up.",
              zh: "先吃热饺子，再做窗花，之后贴起来。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "Ouch! Hot first? Let's blow on the jiaozi before eating!",
                zh: "哎哟！先吃烫的？吃之前要先吹一吹呀！"
              },
              why: "热饺子不能直接吃；而且先剪好窗花，才谈得上贴窗花。"
            },
            {
              en: "First, put up the paper. Then, cut it. After that, put on the jiaozi.",
              zh: "先贴纸，再剪纸，之后穿饺子。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Wait! We need to cut the paper before we put it up. And we eat jiaozi!",
                zh: "等等！要先剪再贴；而且饺子是吃的！"
              },
              why: "步骤顺序反了，eat 也被换成了 put on。"
            }
          ]
        }
      ],
      final: {
        role: "春节小主持",
        mission: "邀请朋友一起准备春节。用 3 句话安排：邀请、步骤、贴心提醒。",
        promptZh: "先听示范，再带着过年的喜气说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "Happy Chinese New Year! Let's make paper-cuts.",
            zh: "春节快乐！我们来做窗花吧。",
            tip: "Happy 和 Chinese 的重音读清楚，Let's 后面轻快接 make。"
          },
          {
            en: "First, cut the red paper. Then, put up the paper-cuts.",
            zh: "先剪红纸，再把窗花贴起来。",
            tip: "First 和 Then 后面各停半拍，步骤更清楚。"
          },
          {
            en: "The jiaozi are hot. Blow on them first!",
            zh: "饺子很烫。先吹一吹！",
            tip: "hot 稍微加重，提醒的语气自然又亲切。"
          }
        ]
      },
      phrases: [
        { en: "Let's put up the paper-cuts.", zh: "我们把窗花贴起来吧。" },
        { en: "We put up paper-cuts. We put on our coats.", zh: "我们贴窗花。我们穿外套。" },
        { en: "First, cut the paper. Then, put up the paper-cuts.", zh: "先剪纸，再贴窗花。" }
      ],
      parent: {
        focus: { en: "Let's put up the paper-cuts.", zh: "我们把窗花贴起来吧。" },
        explain: "把 Let's 当成邀请按钮：后面永远接动词原形。再拿外套和窗花做两个动作，让孩子感受 put on 和 put up 的区别。",
        ask: "准备春节装饰时问：Let's put up the paper-cuts! What do we need first?",
        practice: "剪一张简单窗花，边做边说三步：First, cut... Then, put up... After that, blow on the hot jiaozi.",
        pitfall: "Let's 后接动词原形；put on 是穿戴，put up 是张贴/挂起。",
        praise: "夸具体：“你听到 Let's 就用了动词原形”“你把 put up 和 put on 分得很清楚”。"
      }
    },

    u7: {
      episode: 7,
      storyTitle: "去奶奶家的三条路线",
      storyEn: "Three Ways to Grandma's",
      setting: "环游车站 · 假期出发日",
      ambience: "station",
      ambienceLabel: "车站大厅与远处列车",
      cast: ["narrator", "mia", "leo", "bobo"],
      hook: "假期到了：利奥步行上学，米娅坐公交上学、坐飞机去三亚，利奥坐火车去农场。可到了奶奶家附近，到底走路、坐车，还是坐飞机？",
      goal: "用 by + 交通工具 说出行方式，掌握 walk to + 地点，并能根据远近、天气和快慢选择路线、说明理由。",
      lines: [
        {
          speaker: "narrator",
          en: "The holiday is here! Mia and Leo are going to different places.",
          zh: "假期到了！米娅和利奥要去不同的地方。"
        },
        {
          speaker: "mia",
          en: "How do you go to school, Leo?",
          zh: "利奥，你怎么去上学？"
        },
        {
          speaker: "leo",
          en: "I walk to school. It's near my home. What about you?",
          zh: "我走路去上学。学校离我家很近。你呢？"
        },
        {
          speaker: "mia",
          en: "I go to school by bus. On holidays, I go to Sanya by plane.",
          zh: "我坐公交车去上学。假期里，我坐飞机去三亚。"
        },
        {
          speaker: "leo",
          en: "Wow! I go to my grandpa's farm by train. It's far, but the train is fast.",
          zh: "哇！我坐火车去爷爷的农场。那里很远，但火车很快。"
        },
        {
          speaker: "bobo",
          en: "Look! Here is Grandma's house. It's near the park. How can we go?",
          zh: "看！奶奶家到了。就在公园旁边。我们怎么去？"
        },
        {
          speaker: "mia",
          en: "Let's walk to Grandma's house. It's near, and it's a sunny day!",
          zh: "我们走路去奶奶家吧。那里很近，而且今天是晴天！"
        },
        {
          speaker: "narrator",
          en: "Walk, bus, train, plane — many ways to go around!",
          zh: "步行、公交、火车、飞机——环游的方式真不少！"
        }
      ],
      detective: {
        quick: {
          question: "米娅为什么选择走路去奶奶家，而不是坐公交或坐飞机？",
          options: [
            {
              text: "奶奶家离公园很近，而且那天是晴天，走路方便又舒服。",
              correct: true,
              why: "near 和 sunny day 是米娅给出的两条直接理由。"
            },
            {
              text: "因为米娅从来不喜欢任何交通工具。",
              correct: false,
              why: "米娅明明会坐公交上学、坐飞机去三亚，她并不是讨厌交通工具。"
            },
            {
              text: "因为奶奶家在三亚，只能走路去。",
              correct: false,
              why: "去三亚的是米娅假期旅行；奶奶家只是 near the park。"
            }
          ],
          hint: "米娅说完选择后，马上补了两条理由。把这两条找出来。",
          success: "路线选择要同时看距离和天气：near + sunny → walk。"
        },
        evidence: {
          question: "从每个人的话里，你能推断出哪些路线特点？选出所有正确的。",
          options: [
            { text: "利奥去学校很近，所以走路。", correct: true, why: "It's near my home. 直接支持 walk to school。" },
            { text: "三亚很远，所以米娅坐飞机。", correct: true, why: "虽然故事没直接说 far，但跨城去三亚 + by plane 符合距离和速度常识。" },
            { text: "爷爷的农场很远，但火车很快。", correct: true, why: "It's far, but the train is fast. 是利奥的原话。" },
            { text: "奶奶家很远，所以必须坐飞机。", correct: false, why: "奶奶家 near the park，米娅选择步行，和这条相反。" },
            { text: "米娅走路去三亚。", correct: false, why: "米娅说 I go to Sanya by plane。" }
          ],
          hint: "把每个人和地点、距离、交通方式连成一张表，再逐条核对。",
          success: "你把四个人物/地点的线索连成了完整路线图！"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "by + 交通工具：中间不加 a",
          lead: "说“乘坐某种交通工具”，用 by + 交通工具，中间不加 a / the。",
          focus: { en: "I go to school by bus.", zh: "我坐公交车去上学。" },
          body: "by bus / by train / by plane / by car 是固定搭配。问出行方式用 How do you go to...? 回答可以说 I go to + 地点 + by + 交通工具。",
          formula: [
            { en: "I go to school by bus.", zh: "我坐公交车去上学。" },
            { en: "I go to Sanya by plane.", zh: "我坐飞机去三亚。" },
            { en: "I go to my grandpa's farm by train.", zh: "我坐火车去爷爷的农场。" }
          ],
          contrast: {
            wrong: "I go to Sanya by a plane.",
            right: "I go to Sanya by plane.",
            note: "by + 交通工具是固定搭配，plane 前不加 a。"
          },
          tip: "把 by bus / by train / by plane 当成三块整体记住，不要在中间塞 a。",
          practice: {
            type: "sequence",
            title: "补好上学路线",
            prompt: "排出完整句子，小心不要多放 a。",
            tokens: ["I", "go", "to", "school", "by", "a", "bus."],
            answer: ["I", "go", "to", "school", "by", "bus."],
            say: "I go to school by bus.",
            hint: "by 后面直接跟 bus，中间没有 a。",
            success: "by bus 中间没有 a，路线说得准确又自然！"
          }
        },
        {
          id: "k2",
          tag: "路线选择",
          title: "walk to + 地点：走路也能说清楚",
          lead: "表达“走路去某地”，最简洁的结构是 walk to + 地点。",
          focus: { en: "I walk to school.", zh: "我走路去上学。" },
          body: "walk 本身已经是“走路”，所以说 I walk to school. 就完整了。也可以说 I go to school on foot.，但不要说 I walk to school by foot. 或 I go to school by walk.",
          formula: [
            { en: "I walk to school.", zh: "我走路去上学。" },
            { en: "Let's walk to Grandma's house.", zh: "我们走路去奶奶家吧。" },
            { en: "I go to school on foot.", zh: "我步行去上学。" }
          ],
          contrast: {
            wrong: "I go to school by walk.",
            right: "I walk to school.",
            note: "walk 是动词，不说 by walk；by 后面接 bus / train / plane 等交通工具名词。"
          },
          tip: "先看句子里有没有动作 walk：有 walk 就直接接 to + 地点；用 by 就接交通工具。",
          practice: {
            type: "match",
            title: "给路线找理由",
            prompt: "先读情境，再选出最合适的出行句。",
            pairs: [
              {
                left: "My home is near the school. It's sunny.",
                right: "I walk to school.",
                zh: "我家离学校很近，天气晴朗。——我走路去上学。",
                why: "near + sunny 很适合 walk to school。"
              },
              {
                left: "Sanya is very far from Beijing.",
                right: "I go to Sanya by plane.",
                zh: "三亚离北京很远。——我坐飞机去三亚。",
                why: "far 的远途旅行，by plane 最节省时间。"
              },
              {
                left: "Grandpa's farm is far, and the train is fast.",
                right: "I go there by train.",
                zh: "爷爷的农场很远，火车很快。——我坐火车去。",
                why: "far + train is fast，正好对应 by train。"
              },
              {
                left: "Grandma's house is near the park.",
                right: "Let's walk to Grandma's house.",
                zh: "奶奶家就在公园旁边。——我们走路去奶奶家吧。",
                why: "near 支持步行，Let's walk to... 是自然的邀请。"
              }
            ],
            say: "I walk to school. I go to Sanya by plane. I go there by train.",
            hint: "圈出 near / far / fast / sunny，再决定 walk 还是 by + 交通工具。",
            success: "远近、天气、快慢都和交通方式配上了！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "It's near, so let's walk.",
          lead: "先说原因，再用 so 接出结果，路线选择会更有说服力。",
          focus: { en: "It's near, so let's walk to the park.", zh: "那里很近，所以我们走路去公园吧。" },
          body: "so 表示“所以”，前面是原因，后面是结果。It's near → so walk；It's far → so go by train / plane。注意 so 前后各是一个完整意思。",
          formula: [
            { en: "It's near, so let's walk to the park.", zh: "那里很近，所以我们走路去公园吧。" },
            { en: "It's far, so I go there by train.", zh: "那里很远，所以我坐火车去。" },
            { en: "It's sunny, so let's walk to Grandma's house.", zh: "天气晴朗，所以我们走路去奶奶家吧。" }
          ],
          contrast: {
            wrong: "It's far, so let's walk there.",
            right: "It's far, so let's go there by train.",
            note: "so 后面的结果要和前面的原因匹配。很远却走路，逻辑就不顺。"
          },
          tip: "说 so 前先检查：前面的原因，真的能推出后面的路线吗？",
          practice: {
            type: "sequence",
            title: "把原因和路线连起来",
            prompt: "排出一句完整的路线建议。",
            tokens: ["It's", "near,", "so", "let's", "walk", "to", "the", "park.", "far"],
            answer: ["It's", "near,", "so", "let's", "walk", "to", "the", "park."],
            say: "It's near, so let's walk to the park.",
            hint: "It's near 是原因，so 后面接 let's walk to the park。",
            success: "原因 + so + 建议，路线选择有理有据！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "leo",
          scene: "车站大屏显示：爷爷的农场很远，窗外还飘着雪。",
          prompt: {
            en: "It's snowy and far. How can I go to Grandpa's farm?",
            zh: "天气下雪，路又很远。我怎么去爷爷的农场？"
          },
          hint: "先看 far，再看 snowy。远 + 冷，需要快又暖的交通方式。",
          options: [
            {
              en: "It's far and snowy. Let's go by train.",
              zh: "又远又下雪，我们坐火车去吧。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Good idea! The train is warm and fast.",
                zh: "好主意！火车又暖和又快。"
              },
              why: "far 和 snowy 都支持坐火车：远途、快速、能避风雪。"
            },
            {
              en: "Let's walk there. It's fun in the snow.",
              zh: "我们走路去吧。雪里走路很好玩。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Walk? It's ten kilometers away! I'm too tired!",
                zh: "走路？有十公里远呢！我太累了！"
              },
              why: "雪里玩一会儿很有趣，但很远的路不适合全程步行。"
            },
            {
              en: "Let's go by a plane.",
              zh: "我们坐一架飞机去吧。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "By a plane? Take out “a” — by plane. But a train is easier for the farm.",
                zh: "By a plane？去掉 a，是 by plane。不过去农场坐火车更方便。"
              },
              why: "by + 交通工具 不加 a；而且路程虽远，火车更贴合故事里的路线。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "grandma",
          scene: "奶奶坐在公园长椅上，笑眯眯地问你每天怎么上学。",
          prompt: {
            en: "How do you go to school?",
            zh: "你怎么去上学？"
          },
          hint: "选一种交通方式，再用 because 或 near / far 补一个理由。",
          options: [
            {
              en: "I walk to school because it's near.",
              zh: "我走路去上学，因为学校很近。",
              correct: true,
              reaction: {
                speaker: "grandma",
                en: "Lucky you! A short walk is nice and healthy.",
                zh: "真不错！短短一段路，既舒服又健康。"
              },
              why: "walk to + 地点，because 说明距离理由，完整又自然。"
            },
            {
              en: "I go to school by foot.",
              zh: "我步行去上学。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "Almost! We say “I walk to school” or “on foot.”",
                zh: "差不多！我们会说 “I walk to school” 或 “on foot.”"
              },
              why: "walk to + 地点 / on foot 都可以；by foot 不是这里的自然搭配。"
            },
            {
              en: "I go to school by a bus.",
              zh: "我坐一辆公交车去上学。",
              correct: false,
              reaction: {
                speaker: "grandma",
                en: "By a bus? Take out “a”: by bus!",
                zh: "By a bus？把 a 去掉，就是 by bus！"
              },
              why: "by + 交通工具中间不加 a。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "bobo",
          scene: "站台上有三块路牌：学校 300 米、农场 80 公里、三亚 2500 公里。",
          prompt: {
            en: "Which way is fastest for Sanya, and why?",
            zh: "去三亚哪种方式最快？为什么？"
          },
          hint: "把距离和速度放在一起比较。",
          options: [
            {
              en: "By plane, because Sanya is very far and a plane is fast.",
              zh: "坐飞机，因为三亚很远，飞机很快。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Yes! Far away + fast plane — that's the best choice.",
                zh: "对！距离远 + 飞机快，这是最好的选择。"
              },
              why: "你用距离和速度两条依据比较路线，结论合理。"
            },
            {
              en: "On foot, because walking is always fastest.",
              zh: "步行，因为走路总是最快。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "Always fastest? Not for 2,500 kilometers!",
                zh: "总是最快？走 2500 公里可绝对不是！"
              },
              why: "短距离步行方便，但超远距离要比较速度。"
            },
            {
              en: "By bus, because 2,500 kilometers is near.",
              zh: "坐公交，因为 2500 公里很近。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "2,500 kilometers is near? No way!",
                zh: "2500 公里算近？怎么可能！"
              },
              why: "结论和事实相反：2500 公里非常远，不是 near。"
            }
          ]
        }
      ],
      final: {
        role: "环游车站小向导",
        mission: "介绍你去两个地方的交通方式，并选一个说明理由。",
        promptZh: "先听示范，再像小向导一样介绍路线。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "I go to school by bus.",
            zh: "我坐公交车去上学。",
            tip: "by bus 连成一个意群，不要在中间加 a。"
          },
          {
            en: "I go to Sanya by plane. It's far.",
            zh: "我坐飞机去三亚。那里很远。",
            tip: "Sanya 和 plane 的重音读清楚，It's far 收尾自然。"
          },
          {
            en: "I walk to the park because it's near.",
            zh: "我走路去公园，因为那里很近。",
            tip: "walk to 连读顺畅，because 后面稍停再给理由。"
          }
        ]
      },
      phrases: [
        { en: "I go to school by bus.", zh: "我坐公交车去上学。" },
        { en: "I walk to school.", zh: "我走路去上学。" },
        { en: "It's near, so let's walk to the park.", zh: "那里很近，所以我们走路去公园吧。" }
      ],
      parent: {
        focus: { en: "How do you go to school? — I go to school by bus.", zh: "你怎么去上学？我坐公交车去上学。" },
        explain: "把上学、回老家、旅行三种真实路线拿出来聊。先守住 by bus / by plane 不加 a，再比较 walk to 与 by + 交通工具。",
        ask: "看地图或公交站牌问：How do you go to school? Why do you choose that way?",
        practice: "画三张路线卡（300 米、20 公里、2000 公里），给每张选交通方式，并说一句 because 或 so。",
        pitfall: "by + 交通工具 中间不加 a；走路说 walk to + 地点 或 on foot，不说 by walk。",
        praise: "夸具体：“by bus 中间没有多放 a”“你用远近和天气两个理由选了路线”。"
      }
    },

    u8: {
      episode: 8,
      storyTitle: "职业小镇的采访日",
      storyEn: "Interview Day in Job Town",
      setting: "职业小镇 · 小记者采访日",
      ambience: "town",
      ambienceLabel: "小镇街角与自行车铃",
      cast: ["narrator", "mia", "doctor", "leo", "farmer", "anan", "driver"],
      hook: "小记者米娅带着三个问题走进职业小镇。她刚采访完医生、护士、农民和公交司机，就遇到一个找不到妈妈的小朋友。",
      goal: "掌握职业问答、第三人称 is a + 职业、家人所有格 's，并能用 want to be ... because ... 说出未来职业和理由。",
      lines: [
        {
          speaker: "narrator",
          en: "Welcome to Job Town! Mia has a notebook and three questions.",
          zh: "欢迎来到职业小镇！米娅带着笔记本和三个问题来了。"
        },
        {
          speaker: "mia",
          en: "Excuse me, Dr. Chen. What's your job?",
          zh: "打扰一下，陈医生。您的工作是什么？"
        },
        {
          speaker: "doctor",
          en: "I'm a doctor. I help sick people. My sister is a nurse, too.",
          zh: "我是一名医生。我帮助生病的人。我妹妹也是一名护士。"
        },
        {
          speaker: "mia",
          en: "What about your grandpa, Leo? What's his job?",
          zh: "利奥，你爷爷呢？他的工作是什么？"
        },
        {
          speaker: "leo",
          en: "My grandpa is a farmer. He grows rice and feeds cows.",
          zh: "我爷爷是一名农民。他种水稻，还喂牛。"
        },
        {
          speaker: "mia",
          en: "Cool! And who drives the yellow bus? Oh, look! That's Mr. Wang.",
          zh: "真酷！那谁开那辆黄色公交车呢？哦，看！是王师傅。"
        },
        {
          speaker: "driver",
          en: "Hello! I'm a bus driver. I take children to school every day.",
          zh: "你们好！我是一名公交司机。我每天送孩子们去上学。"
        },
        {
          speaker: "anan",
          en: "Excuse me! I can't find my mom. Can you help me?",
          zh: "打扰一下！我找不到妈妈了。您能帮帮我吗？"
        },
        {
          speaker: "driver",
          en: "Don't worry. Your mom is near the bus stop. Let's call her.",
          zh: "别担心。你妈妈就在公交站附近。我们给她打电话吧。"
        },
        {
          speaker: "narrator",
          en: "Doctor, nurse, driver, farmer — every job helps us in a different way.",
          zh: "医生、护士、司机、农民——每一份工作都在用不同的方式帮助大家。"
        }
      ],
      detective: {
        quick: {
          question: "安安找不到妈妈时，为什么找公交司机王师傅帮忙最合适？",
          options: [
            {
              text: "王师傅每天开车送孩子上学，熟悉公交站和这条街。",
              correct: true,
              why: "He takes children to school every day. 既说明他认识孩子，也说明他熟悉站点和街道。"
            },
            {
              text: "因为所有公交司机都会治病。",
              correct: false,
              why: "治病是医生的工作；不同职业有不同本领。"
            },
            {
              text: "因为王师傅是安安的爸爸。",
              correct: false,
              why: "故事没有说他们是父女。帮忙来自职业经验，不是亲属关系。"
            }
          ],
          hint: "看王师傅每天做什么，以及他最后在哪里找到了妈妈。",
          success: "你根据职业经验做出了合理推断：司机熟悉站点和街道，所以能帮忙。"
        },
        evidence: {
          question: "根据采访笔记，哪些“职业—工作内容”配对是正确的？选出所有正确的。",
          options: [
            { text: "医生 — 帮助生病的人", correct: true, why: "Dr. Chen: I help sick people." },
            { text: "农民 — 种水稻、喂牛", correct: true, why: "Leo's grandpa grows rice and feeds cows." },
            { text: "公交司机 — 每天送孩子上学", correct: true, why: "Mr. Wang: I take children to school every day." },
            { text: "护士 — 开黄色公交车", correct: false, why: "开公交车的是 bus driver，不是 nurse。" },
            { text: "医生 — 种水稻", correct: false, why: "种水稻的是 farmer。" }
          ],
          hint: "把人物原话和职业逐项对上，别把几个职业的工作混在一起。",
          success: "四份职业的工作内容，你已经能准确配对！"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "What's your mother's job?",
          lead: "问家人的职业，用“你的 + 家人 + 's + job”；回答用 He / She is a + 职业。",
          focus: { en: "What's your mother's job? — She is a doctor.", zh: "你妈妈的工作是什么？她是一名医生。" },
          body: "mother's job = 妈妈的工作，'s 表示“的”。回答时根据家人性别选 He is 或 She is，单数职业前要加 a。",
          formula: [
            { en: "What's your mother's job? — She is a doctor.", zh: "你妈妈的工作是什么？她是一名医生。" },
            { en: "What's your father's job? — He is a driver.", zh: "你爸爸的工作是什么？他是一名司机。" },
            { en: "What's his job? — He is a farmer.", zh: "他的工作是什么？他是一名农民。" }
          ],
          contrast: {
            wrong: "What's your mother job? — She is doctor.",
            right: "What's your mother's job? — She is a doctor.",
            note: "“妈妈的”要加 's；单数职业前要加 a。"
          },
          tip: "先问清“谁的工作”，再用 He / She is a + 职业；'s 和 a 是两个小检查点。",
          practice: {
            type: "sequence",
            title: "拼好采访问题",
            prompt: "排出问妈妈职业的完整问句。",
            tokens: ["What's", "your", "mother's", "job?", "mother", "is"],
            answer: ["What's", "your", "mother's", "job?"],
            say: "What's your mother's job?",
            hint: "“妈妈的”是 mother's，放在 job 前面。",
            success: "What's your mother's job? 's 没有漏，问题问得准确！"
          }
        },
        {
          id: "k2",
          tag: "人称与 be 动词",
          title: "I am / He is / She is a + 职业",
          lead: "介绍自己用 I am，介绍别人用 He is / She is；职业前加 a。",
          focus: { en: "I'm a bus driver. He is a farmer.", zh: "我是一名公交司机。他是一名农民。" },
          body: "I 配 am，He / She 配 is。说“一名……”时，单数职业前用 a：a doctor / a nurse / a driver / a farmer / a teacher。",
          formula: [
            { en: "I'm a doctor.", zh: "我是一名医生。" },
            { en: "She is a nurse.", zh: "她是一名护士。" },
            { en: "He is a farmer.", zh: "他是一名农民。" }
          ],
          contrast: {
            wrong: "I is a doctor.",
            right: "I am a doctor.",
            note: "I 只和 am 搭配：I am；He / She 才用 is。"
          },
          tip: "说之前先看主语：I → am；He / She → is；别忘了职业前的 a。",
          practice: {
            type: "sequence",
            title: "介绍利奥的爷爷",
            prompt: "排出一句介绍职业的完整句。",
            tokens: ["My", "grandpa", "is", "a", "farmer.", "are", "an"],
            answer: ["My", "grandpa", "is", "a", "farmer."],
            say: "My grandpa is a farmer.",
            hint: "My grandpa 是单数第三人称，用 is a farmer。",
            success: "My grandpa is a farmer. 主语、be 动词和 a 都用对了！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "I want to be ... because ...",
          lead: "聊未来职业，用 want to be + a + 职业，再接 because 说理由。",
          focus: { en: "I want to be a doctor because I want to help people.", zh: "我想成为一名医生，因为我想帮助别人。" },
          body: "want to be 表示“想成为”，to 不能丢；职业前用 a。because 后面接完整句子，说明你为什么想做这份工作。",
          formula: [
            { en: "I want to be a doctor because I want to help people.", zh: "我想成为医生，因为我想帮助别人。" },
            { en: "I want to be a teacher because I love books.", zh: "我想成为老师，因为我喜欢书。" },
            { en: "I want to be a farmer because I like animals.", zh: "我想成为农民，因为我喜欢动物。" }
          ],
          contrast: {
            wrong: "I want a doctor because help people.",
            right: "I want to be a doctor because I want to help people.",
            note: "“想成为”是 want to be；because 后面要有完整的主语和动词。"
          },
          tip: "公式：I want to be + a + 职业 + because + I want to / I like + 理由。",
          practice: {
            type: "match",
            title: "职业和理由配对",
            prompt: "读一读愿望，选出最合适的未来职业。",
            pairs: [
              {
                left: "I want to help sick people.",
                right: "I want to be a doctor.",
                zh: "我想帮助生病的人。——我想成为医生。",
                why: "医生的工作是帮助生病的人。"
              },
              {
                left: "I want to take children to school.",
                right: "I want to be a bus driver.",
                zh: "我想送孩子们去上学。——我想成为公交司机。",
                why: "公交司机每天送孩子上学。"
              },
              {
                left: "I want to grow rice and feed cows.",
                right: "I want to be a farmer.",
                zh: "我想种水稻、喂牛。——我想成为农民。",
                why: "种水稻、喂牛都是农民的工作。"
              },
              {
                left: "I want to help the doctor.",
                right: "I want to be a nurse.",
                zh: "我想协助医生。——我想成为护士。",
                why: "故事里医生和护士一起帮助病人。"
              }
            ],
            say: "I want to be a doctor because I want to help people.",
            hint: "先找愿望里的动作，再想哪种职业每天做这件事。",
            success: "每份愿望都和职业合理对应，want to be 也用得准确！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "anan",
          scene: "公交站旁，安安急得快哭了，四处张望。",
          prompt: {
            en: "Excuse me! I can't find my mom. Can you help me?",
            zh: "打扰一下！我找不到妈妈了。您能帮帮我吗？"
          },
          hint: "先安慰，再找熟悉这个地点、能提供真实帮助的人。",
          options: [
            {
              en: "Don't worry. Let's ask the bus driver. He knows the bus stop.",
              zh: "别担心。我们去问公交司机吧。他熟悉这个公交站。",
              correct: true,
              reaction: {
                speaker: "driver",
                en: "Hello, 安安! Your mom is waiting at the bus stop. Follow me.",
                zh: "你好，安安！你妈妈正在公交站等呢。跟我来。"
              },
              why: "先安慰 + 找可靠且熟悉地点的司机，和故事里的解决方式完全一致。"
            },
            {
              en: "Maybe the farmer has your mom. Let's go to the farm.",
              zh: "也许农民带走了你妈妈。我们去农场吧。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "My mom is not on a farm! We're at the bus stop!",
                zh: "我妈妈不在农场呀！我们在公交站呢！"
              },
              why: "求助要看地点线索。公交站里最熟悉情况的是司机，不是远处的农民。"
            },
            {
              en: "Wait here alone. I'm busy.",
              zh: "你一个人在这儿等吧。我很忙。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "Oh... I feel scared.",
                zh: "唉……我好害怕。"
              },
              why: "小朋友走失时，应该陪着并一起找可靠的大人，不能让她独自等待。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "doctor",
          scene: "陈医生放下听诊器，微笑着问你未来的愿望。",
          prompt: {
            en: "What do you want to be?",
            zh: "你长大后想做什么？"
          },
          hint: "用 I want to be a + 职业 + because + 完整理由。",
          options: [
            {
              en: "I want to be a doctor because I want to help people.",
              zh: "我想成为一名医生，因为我想帮助别人。",
              correct: true,
              reaction: {
                speaker: "doctor",
                en: "That's a wonderful reason! We need kind doctors.",
                zh: "这个理由太棒了！我们需要有爱心的医生。"
              },
              why: "want to be 完整，职业前有 a，because 后是完整句，理由也合理。"
            },
            {
              en: "I want to be doctor because help people.",
              zh: "我想成为医生因为帮助别人。",
              correct: false,
              reaction: {
                speaker: "doctor",
                en: "Almost! Say “a doctor” and “because I want to help people.”",
                zh: "差不多！要说 a doctor，还有 because I want to help people。"
              },
              why: "职业前少了 a；because 后面少了主语和动词。"
            },
            {
              en: "I want a doctor.",
              zh: "我想要一名医生。",
              correct: false,
              reaction: {
                speaker: "doctor",
                en: "You want to be a doctor! Don't forget “to be.”",
                zh: "你是想成为医生！别忘了 to be。"
              },
              why: "I want a doctor 是“我想要一名医生”，不是“我想成为医生”。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "mia",
          scene: "采访本上还空着“家人的工作”这一栏。",
          prompt: {
            en: "Tell me about a job in your family.",
            zh: "跟我说说你家人的一份工作吧。"
          },
          hint: "注意 's、He / She is 和职业前的 a 三个检查点。",
          options: [
            {
              en: "My father is a driver. He takes people to many places.",
              zh: "我爸爸是一名司机。他送人们去很多地方。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Great! Now I know his job and what he does.",
                zh: "太棒了！现在我知道他的工作和每天做什么了。"
              },
              why: "He is a driver 准确；第二句还补充了工作内容，采访更完整。"
            },
            {
              en: "My mother is teacher. She helps children learn.",
              zh: "我妈妈是老师。她帮助孩子学习。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Almost! Add “a”: My mother is a teacher.",
                zh: "差不多！加上 a：My mother is a teacher。"
              },
              why: "单数职业 teacher 前要加 a。"
            },
            {
              en: "My grandpa are a farmer.",
              zh: "我爷爷是一名农民。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Grandpa is one person, so use “is”: My grandpa is a farmer.",
                zh: "爷爷是一个人，要用 is：My grandpa is a farmer。"
              },
              why: "My grandpa 是第三人称单数，用 is，不用 are。"
            }
          ]
        }
      ],
      final: {
        role: "职业小镇小记者",
        mission: "介绍一位家人的工作，再说出你的未来职业和理由。",
        promptZh: "先听示范，再带着自己的真实想法说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "My mother is a teacher. She helps children learn.",
            zh: "我妈妈是一名老师。她帮助孩子们学习。",
            tip: "a teacher 连读自然，She helps 的 /s/ 轻轻带出。"
          },
          {
            en: "I want to be a doctor because I want to help people.",
            zh: "我想成为一名医生，因为我想帮助别人。",
            tip: "want to 连读成 /wɑːnə/ 更自然，because 前稍停。"
          },
          {
            en: "What's your father's job? He is a driver.",
            zh: "你爸爸的工作是什么？他是一名司机。",
            tip: "father's 的 's 要读出来，问句上扬、答句下降。"
          }
        ]
      },
      phrases: [
        { en: "What's your mother's job? — She is a doctor.", zh: "你妈妈的工作是什么？她是一名医生。" },
        { en: "I'm a bus driver. He is a farmer.", zh: "我是一名公交司机。他是一名农民。" },
        { en: "I want to be a doctor because I want to help people.", zh: "我想成为一名医生，因为我想帮助别人。" }
      ],
      parent: {
        focus: { en: "What's your mother's job? — She is a doctor.", zh: "你妈妈的工作是什么？她是一名医生。" },
        explain: "拿家人的照片或职业卡来问答。先守住 's、He/She is 和 a 职业三个小检查点，再聊“为什么想做这份工作”。",
        ask: "晚饭时问：What's your ___'s job? What do they do every day?",
        practice: "做 4 张家庭职业卡，每人说两句：He / She is a... / He / She + 工作内容；最后说自己的 dream job。",
        pitfall: "单数职业前要加 a；I 用 am，He / She 用 is；“想成为”是 want to be。",
        praise: "夸具体：“你记得给 doctor 加 a 了”“你的 because 理由完整，还和职业很匹配”。"
      }
    },

    u9: {
      episode: 9,
      storyTitle: "跑出羊圈的小羊",
      storyEn: "The Runaway Sheep",
      setting: "青青农场 · 苹果树下的午后",
      ambience: "farm",
      ambienceLabel: "农场微风与远处动物",
      cast: ["narrator", "farmer", "mia", "leo"],
      hook: "爷爷的农场里有牛、鸭子和十只羊。栅栏门没关好，一只小羊跑了出去！追着它跑，还是用别的方法让它自己回来？",
      goal: "掌握 There is / There are、have / has、sheep 的单复数同形，并能用 Can you help me? 寻求帮助、提出合理办法。",
      lines: [
        {
          speaker: "narrator",
          en: "Welcome to Green Farm! Grandpa Zhou has a big farm.",
          zh: "欢迎来到青青农场！周爷爷有一个大农场。"
        },
        {
          speaker: "farmer",
          en: "We have cows, ducks, and ten sheep. Look! There is a little sheep near the gate.",
          zh: "我们养了牛、鸭子和十只羊。看！栅栏门边有一只小羊。"
        },
        {
          speaker: "mia",
          en: "Oh no! The gate is open. The little sheep is running away!",
          zh: "哎呀！栅栏门开着。小羊跑出去了！"
        },
        {
          speaker: "leo",
          en: "I can see it under the apple tree. Can you help me?",
          zh: "我看见它在苹果树下。你能帮我吗？"
        },
        {
          speaker: "mia",
          en: "Yes, I can! Let's put some grass near the fence. Sheep love grass.",
          zh: "当然能！我们在栅栏边放一些草吧。羊喜欢草。"
        },
        {
          speaker: "farmer",
          en: "Good idea! There are some apples here, too. Wait... apples are for us!",
          zh: "好主意！这里还有一些苹果。等等……苹果是给我们吃的！"
        },
        {
          speaker: "narrator",
          en: "Slowly, slowly, the little sheep comes back. Now there are eleven sheep on the farm!",
          zh: "慢慢地、慢慢地，小羊自己回来了。现在农场里有十一只羊！"
        },
        {
          speaker: "farmer",
          en: "Thank you! There is a lot of work on the farm, but we can do it together.",
          zh: "谢谢你们！农场里有很多活儿，但我们可以一起完成。"
        }
      ],
      detective: {
        quick: {
          question: "小羊已经跑出去了，米娅为什么不追，而是把草放到栅栏边？",
          options: [
            {
              text: "羊喜欢草。把草放在栅栏边，小羊会被吸引，自己慢慢回来。",
              correct: true,
              why: "Sheep love grass. 是文本线索；用羊喜欢的东西引导它，比追着跑更温和有效。"
            },
            {
              text: "因为米娅跑不动，只能站在原地。",
              correct: false,
              why: "故事没有说她跑不动；她是在主动想办法。"
            },
            {
              text: "因为苹果树下没有小羊。",
              correct: false,
              why: "利奥明明说 I can see it under the apple tree；地点判断错了。"
            }
          ],
          hint: "看米娅说完办法后补的那句 Sheep love grass。",
          success: "你读懂了行为背后的原因：用羊喜欢的草做引导，而不是追着它跑。"
        },
        evidence: {
          question: "为什么周爷爷说“现在有十一只羊了”？选出所有正确线索。",
          options: [
            { text: "农场原来有十只羊。", correct: true, why: "Grandpa 一开始说 ten sheep。" },
            { text: "跑出去的小羊又回来了。", correct: true, why: "The little sheep comes back. 是数量变化的直接原因。" },
            { text: "10 + 1 = 11。", correct: true, why: "十只原来的羊加上回来的小羊，一共十一只。" },
            { text: "小羊生了一只更小的羊。", correct: false, why: "故事没有说小羊生宝宝，不要把数学变化想成新事件。" },
            { text: "sheep 的复数是 sheeps。", correct: false, why: "sheep 单复数同形：one sheep, eleven sheep，不加 s。" }
          ],
          hint: "把“原来的数量、回来的小羊、最后数量”三件事连起来。",
          success: "数量、事件和 sheep 的复数形式，你都看清了！"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "There is 一只，There are 多只",
          lead: "表示“某处有……”，单数用 There is，复数用 There are。",
          focus: { en: "There is a sheep near the gate.", zh: "栅栏门边有一只羊。" },
          body: "There is + 单数名词：a sheep / some grass（grass 不可数，也当单数）。There are + 复数名词：ten sheep / three cows / some apples。特别注意：sheep 单复数同形，不说 sheeps。",
          formula: [
            { en: "There is a sheep near the gate.", zh: "栅栏门边有一只羊。" },
            { en: "There are ten sheep on the farm.", zh: "农场里有十只羊。" },
            { en: "There is some grass by the fence.", zh: "栅栏边有一些草。" }
          ],
          contrast: {
            wrong: "There are a sheep and ten sheeps.",
            right: "There is a sheep. There are ten sheep.",
            note: "一只用 There is；多只用 There are；sheep 的复数还是 sheep。"
          },
          tip: "先看后面的名词：一个 / 不可数 → is；两个以上 → are。再看 sheep 有没有偷偷加 s。",
          practice: {
            type: "classify",
            title: "农场里的 is 和 are",
            prompt: "读句子，判断空格里该放 is 还是 are。注意 grass 不可数，sheep 单复数同形。",
            categories: [
              { id: "is", label: "There is", sub: "单数 / 不可数", emoji: "🐑" },
              { id: "are", label: "There are", sub: "复数", emoji: "🐄" }
            ],
            items: [
              { text: "There ___ a sheep near the gate.", zh: "栅栏门边有一只羊。", category: "is", why: "a sheep 是一只，用 There is。" },
              { text: "There ___ ten sheep on the farm.", zh: "农场里有十只羊。", category: "are", why: "ten sheep 是多只，用 There are。" },
              { text: "There ___ some grass by the fence.", zh: "栅栏边有一些草。", category: "is", why: "grass 不可数，视为单数，用 There is。" },
              { text: "There ___ three cows under the tree.", zh: "树下有三头牛。", category: "are", why: "three cows 是复数，用 There are。" },
              { text: "There ___ some apples in the box.", zh: "盒子里有一些苹果。", category: "are", why: "apples 可数复数，用 There are。" },
              { text: "There ___ a lot of work on the farm.", zh: "农场里有很多活儿。", category: "is", why: "work 在此不可数，用 There is a lot of work。" }
            ],
            say: "There is a sheep. There are ten sheep. There is some grass.",
            hint: "先找空格后面的名词：单数或不可数用 is，可数复数用 are。",
            success: "is 和 are 全部选对，grass 不可数和 sheep 同形也记住了！"
          }
        },
        {
          id: "k2",
          tag: "动词搭配",
          title: "have 还是 has？看主语",
          lead: "I / We / You / They 用 have；He / She / 单个人名或称呼用 has。",
          focus: { en: "My grandpa has a big farm.", zh: "我爷爷有一个大农场。" },
          body: "My grandpa 是第三人称单数，所以用 has。We have some grass. 中 We 是复数主语，用 have。说“某人有某物”时，别忘了根据主语换 have / has。",
          formula: [
            { en: "My grandpa has a big farm.", zh: "我爷爷有一个大农场。" },
            { en: "We have some grass.", zh: "我们有一些草。" },
            { en: "The farm has ten sheep.", zh: "农场里有十只羊。" }
          ],
          contrast: {
            wrong: "My grandpa have a farm.",
            right: "My grandpa has a farm.",
            note: "My grandpa = he，第三人称单数，用 has。"
          },
          tip: "把主语换成 he / she / it 试试：能换，就用 has；换成 I / we / you / they，就用 have。",
          practice: {
            type: "sequence",
            title: "介绍爷爷的农场",
            prompt: "排出完整句子，注意 has 的小尾巴。",
            tokens: ["My", "grandpa", "has", "a", "big", "farm.", "have"],
            answer: ["My", "grandpa", "has", "a", "big", "farm."],
            say: "My grandpa has a big farm.",
            hint: "My grandpa 是第三人称单数，用 has。",
            success: "My grandpa has a big farm. have 变成 has，主语和动词配对了！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "Can you help me? 不只是说 Yes",
          lead: "回答求助时，可以在 Yes, I can. 后补一句具体办法，让帮助真正落地。",
          focus: { en: "Can you help me? — Yes, I can. Let's put some grass near the fence.", zh: "你能帮我吗？当然能。我们在栅栏边放些草吧。" },
          body: "Can you...? 用 Yes, I can. / No, I can't. 回答。Can 后面永远接动词原形：Can you help / Can you see。加上具体行动，回应会更有用。",
          formula: [
            { en: "Can you help me? — Yes, I can.", zh: "你能帮我吗？当然能。" },
            { en: "Can you see the sheep? — Yes, I can. It's under the tree.", zh: "你能看见羊吗？能，它在树下。" },
            { en: "Let's put some grass near the fence.", zh: "我们在栅栏边放些草吧。" }
          ],
          contrast: {
            wrong: "Can you helps me?",
            right: "Can you help me?",
            note: "Can 后面的动词用原形 help，不加 s。"
          },
          tip: "听到 Can you...?，先答 Yes, I can.，再想一个“下一步做什么”的具体动作。",
          practice: {
            type: "match",
            title: "农场求助搭档",
            prompt: "读一读对方的话，选出最合拍、最具体的回应。",
            pairs: [
              {
                left: "Can you help me?",
                right: "Yes, I can. Let's put some grass near the fence.",
                zh: "你能帮我吗？——当然能。我们在栅栏边放些草吧。",
                why: "先回答 Can you...?，再给出具体办法，回应完整。"
              },
              {
                left: "Can you see the little sheep?",
                right: "Yes, I can. It's under the apple tree.",
                zh: "你能看见小羊吗？——能，它在苹果树下。",
                why: "用 Yes, I can. 回答，并补充位置信息。"
              },
              {
                left: "How many sheep are there now?",
                right: "There are eleven sheep.",
                zh: "现在有几只羊？——有十一只羊。",
                why: "How many 问数量，用 There are + 数字 + sheep 回答。"
              },
              {
                left: "Where is the little sheep?",
                right: "It's near the fence.",
                zh: "小羊在哪里？——它在栅栏附近。",
                why: "Where 问地点，用 It's + 地点回答。"
              }
            ],
            say: "Can you help me? Yes, I can. Let's put some grass near the fence.",
            hint: "先看问句问的是能力、数量还是地点，再选对应的具体回答。",
            success: "求助、数量、位置，每一种回应都既准确又具体！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "leo",
          scene: "小羊跑到了苹果树旁，栅栏门还敞着，米娅和利奥没有急着追。",
          prompt: {
            en: "The sheep is running away! Can you help me?",
            zh: "小羊跑出去了！你能帮我吗？"
          },
          hint: "先观察羊喜欢什么，再选一个温和、能把它引回来的办法。",
          options: [
            {
              en: "Yes, I can. Let's put some grass near the fence.",
              zh: "当然能。我们在栅栏边放些草吧。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Great idea! Sheep love grass. It's coming back!",
                zh: "好主意！羊喜欢草。它正在回来！"
              },
              why: "你利用 Sheep love grass 这条线索，用引导代替追赶，办法温和有效。"
            },
            {
              en: "No, I can't. Sheep are scary.",
              zh: "不，我帮不了。羊太可怕了。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Oh... then the sheep will run far away.",
                zh: "唉……那小羊会跑得更远的。"
              },
              why: "可以表达担心，但先试着想办法。Can you help me? 在这里是在请求一起行动。"
            },
            {
              en: "Yes, I can. Let's run and catch it!",
              zh: "当然能。我们跑着去抓它！",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Wait! Running makes it run faster! Let's try grass.",
                zh: "等等！我们追，它会跑得更快！还是试试草吧。"
              },
              why: "有行动意愿很好，但还要判断办法是否有效。受惊的小羊会更想逃。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "farmer",
          scene: "小羊回到了栅栏边，周爷爷指着羊群笑眯眯地问。",
          prompt: {
            en: "Look! How many sheep are there now?",
            zh: "看！现在有几只羊？"
          },
          hint: "十只原来的羊 + 一只回来的小羊；sheep 单复数同形。",
          options: [
            {
              en: "There are eleven sheep.",
              zh: "有十一只羊。",
              correct: true,
              reaction: {
                speaker: "farmer",
                en: "Right! Ten sheep and one little sheep!",
                zh: "对！十只羊，再加一只小羊！"
              },
              why: "数量 10 + 1 = 11，复数用 There are，sheep 不加 s，三处都准确。"
            },
            {
              en: "There are eleven sheeps.",
              zh: "有十一只羊。",
              correct: false,
              reaction: {
                speaker: "farmer",
                en: "Almost! One sheep, ten sheep — no s!",
                zh: "差不多！一只 sheep，十只 sheep——不加 s！"
              },
              why: "sheep 的单数和复数长得一样，不能加 s。"
            },
            {
              en: "There is eleven sheep.",
              zh: "有十一只羊。",
              correct: false,
              reaction: {
                speaker: "farmer",
                en: "Good count! But with eleven, say “There are.”",
                zh: "数得对！不过 eleven 是多只，要说 There are。"
              },
              why: "数量是复数 eleven，要用 There are。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "mia",
          scene: "周爷爷要带客人参观农场，请你当小导游。",
          prompt: {
            en: "Welcome to our farm! What can you show the visitors?",
            zh: "欢迎来我们的农场！你能带客人看什么？"
          },
          hint: "用 There is / There are 介绍，再补一个位置或数量。",
          options: [
            {
              en: "There is a big barn. There are ten sheep and three cows.",
              zh: "这里有一个大谷仓。这里有十只羊和三头牛。",
              correct: true,
              reaction: {
                speaker: "farmer",
                en: "Excellent tour! You used is and are correctly.",
                zh: "导览太棒了！你把 is 和 are 都用对了。"
              },
              why: "a big barn 单数用 is；ten sheep and three cows 复数用 are，介绍完整。"
            },
            {
              en: "There are a big barn. There is ten sheep.",
              zh: "这里有一个大谷仓。这里有十只羊。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Wait, the verbs are swapped! One barn uses is; ten sheep use are.",
                zh: "等等，动词放反了！一个谷仓用 is，十只羊用 are。"
              },
              why: "There is / There are 要和后面的名词单复数一致。"
            },
            {
              en: "There is three cows and ten sheeps.",
              zh: "这里有三头牛和十只羊。",
              correct: false,
              reaction: {
                speaker: "farmer",
                en: "Almost! Say “There are three cows and ten sheep.”",
                zh: "差不多！要说 There are three cows and ten sheep。"
              },
              why: "三头牛是复数用 are；sheep 复数不加 s。"
            }
          ]
        }
      ],
      final: {
        role: "青青农场小导游",
        mission: "带客人参观农场：用 There is / There are 介绍动物和地点，再邀请客人一起帮忙。",
        promptZh: "先听示范，再像真正的小导游一样介绍。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "Welcome to the farm! There is a big barn.",
            zh: "欢迎来到农场！这里有一个大谷仓。",
            tip: "There is 连读自然，big barn 的重音读清楚。"
          },
          {
            en: "There are ten sheep and three cows.",
            zh: "这里有十只羊和三头牛。",
            tip: "There are 后面接复数，sheep 结尾不要加 s。"
          },
          {
            en: "Can you see the little sheep? It's under the tree!",
            zh: "你能看见那只小羊吗？它在树下！",
            tip: "问句结尾上扬，It's under the tree 用轻快降调。"
          }
        ]
      },
      phrases: [
        { en: "There is a sheep near the gate.", zh: "栅栏门边有一只羊。" },
        { en: "My grandpa has a big farm.", zh: "我爷爷有一个大农场。" },
        { en: "Can you help me? — Yes, I can.", zh: "你能帮我吗？当然能。" }
      ],
      parent: {
        focus: { en: "There is a sheep. / There are ten sheep.", zh: "有一只羊。/ 有十只羊。" },
        explain: "用积木、玩偶或水果摆一个小农场，每放一个说 There is...，放多个说 There are...。特别提醒 sheep 单复数同形。",
        ask: "指着桌上的东西问：How many ___ are there? What can you see?",
        practice: "画一张农场图，写 3 句 There is / There are，再用 Can you help me? 演一次求助。",
        pitfall: "grass 不可数用 There is；sheep 复数不加 s；My grandpa 用 has，We 用 have。",
        praise: "夸具体：“你根据后面的名词选了 is / are”“你记得 sheep 不加 s，观察很仔细”。"
      }
    },

    u10: {
      episode: 10,
      storyTitle: "体育课没那么可怕",
      storyEn: "One More Try in PE",
      setting: "魔法教室 · 周二上午",
      ambience: "classroom",
      ambienceLabel: "教室钟声与窗外鸟鸣",
      cast: ["narrator", "teacher", "anan", "leo"],
      hook: "安安喜欢美术和音乐，却一听体育课就皱眉。林老师没有逼她跑一整圈，只递给她一个球和一个小任务。",
      goal: "用 What classes do you have? 聊课表，正确使用 don't + 动词原形，并学会用 Let me show you! / Can I try? 在课堂上尝试新挑战。",
      lines: [
        {
          speaker: "narrator",
          en: "It's Tuesday morning in the Magic Classroom.",
          zh: "星期二上午，魔法教室里。"
        },
        {
          speaker: "teacher",
          en: "Good morning! What classes do you have today?",
          zh: "早上好！你们今天有什么课？"
        },
        {
          speaker: "anan",
          en: "I have art, music, maths, English, and PE. I love art and music.",
          zh: "我有美术、音乐、数学、英语和体育课。我喜欢美术和音乐。"
        },
        {
          speaker: "leo",
          en: "I love PE! We can run and play football.",
          zh: "我喜欢体育课！我们可以跑步、踢足球。"
        },
        {
          speaker: "anan",
          en: "I don't like PE. I'm not good at running.",
          zh: "我不喜欢体育课。我不擅长跑步。"
        },
        {
          speaker: "teacher",
          en: "That's okay. Let me show you a fun game. You only need to pass the ball.",
          zh: "没关系。我给你展示一个好玩的游戏。你只需要传球。"
        },
        {
          speaker: "anan",
          en: "Hmm... Can I try? ... Wow, I can do it! Great! I like PE now.",
          zh: "嗯……我可以试试吗？……哇，我做到了！太棒了！我现在喜欢体育课了。"
        },
        {
          speaker: "narrator",
          en: "Everyone can learn something new when they try one small step.",
          zh: "只要愿意尝试一小步，每个人都能学会新东西。"
        }
      ],
      detective: {
        quick: {
          question: "安安一开始说 “I don't like PE”，后来却说 “I like PE now”。发生了什么变化？",
          options: [
            {
              text: "林老师把任务变成只传球的小游戏，安安发现自己能做到，就愿意再试了。",
              correct: true,
              why: "fun game + only pass the ball + I can do it，把“变化的原因”完整连起来了。"
            },
            {
              text: "体育课被取消了，所以安安很开心。",
              correct: false,
              why: "故事里体育课没有取消；她是在尝试传球后改变了想法。"
            },
            {
              text: "利奥替安安跑了步，所以她喜欢体育课了。",
              correct: false,
              why: "故事没有说利奥替她跑；她亲自尝试了传球。"
            }
          ],
          hint: "找出林老师把任务改成了什么，以及安安做到了什么。",
          success: "你抓住了变化的关键：任务变小、难度合适、亲自做到 → 愿意尝试。"
        },
        evidence: {
          question: "为什么“只传球”的小游戏能帮到安安？选出所有合理的解释。",
          options: [
            { text: "她担心自己不擅长跑步。", correct: true, why: "I'm not good at running. 说明跑步让她有压力。" },
            { text: "传球不需要像跑步那样一直跑。", correct: true, why: "You only need to pass the ball. 降低了动作难度。" },
            { text: "小游戏让她先体验到“我能做到”。", correct: true, why: "Wow, I can do it! 是改变想法的直接转折。" },
            { text: "体育课只要不跑步就没有任何挑战。", correct: false, why: "传球仍然需要学习和练习，只是挑战变小了，不是完全没有挑战。" },
            { text: "她突然跑得比谁都快。", correct: false, why: "故事没有说她突然跑快，她改变的是对尝试的态度。" }
          ],
          hint: "从“原本的担心、降低后的难度、成功体验”三步想。",
          success: "你读懂了心理变化：不是突然什么都擅长，而是先获得一次能做到的体验。"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "What classes do you have?",
          lead: "问今天有什么课，用 What classes do you have?；回答用 I have + 科目。",
          focus: { en: "What classes do you have? — I have art and music.", zh: "你有什么课？我有美术课和音乐课。" },
          body: "classes 是复数，因为一天通常不止一节课。回答时把科目并列即可：I have art, music, maths, English, and PE. 科目名称通常不大写，但 English 和 PE 例外。",
          formula: [
            { en: "What classes do you have? — I have art and music.", zh: "你有什么课？我有美术课和音乐课。" },
            { en: "I have maths and English today.", zh: "我今天有数学课和英语课。" },
            { en: "We have PE on Tuesday.", zh: "我们星期二有体育课。" }
          ],
          contrast: {
            wrong: "What class do you have? — I have an art.",
            right: "What classes do you have? — I have art.",
            note: "问多门课程常用复数 classes；科目 art 前不加 an。"
          },
          tip: "把科目名当成“课程名字”整体记：art / music / maths / English / PE，前面不加 a / an。",
          practice: {
            type: "sequence",
            title: "拼好课程表问句",
            prompt: "排出完整的问句。",
            tokens: ["What", "classes", "do", "you", "have?", "class", "does"],
            answer: ["What", "classes", "do", "you", "have?"],
            say: "What classes do you have?",
            hint: "classes 用复数，you 前面配 do。",
            success: "What classes do you have? 问课程表既完整又自然！"
          }
        },
        {
          id: "k2",
          tag: "核心句式",
          title: "I don't like... but I can try!",
          lead: "表达不喜欢，用 don't + 动词原形；还可以用 but 说说愿意尝试的态度。",
          focus: { en: "I don't like PE, but I can try.", zh: "我不喜欢体育课，但我可以试试。" },
          body: "don't = do not，后面永远接动词原形：I don't like / I don't play。不要写成 don't likes。喜欢某科目用 I like / love；不喜欢就用 I don't like，再加上 but I can try 会更积极。",
          formula: [
            { en: "I like art. I love music.", zh: "我喜欢美术。我很喜欢音乐。" },
            { en: "I don't like PE.", zh: "我不喜欢体育课。" },
            { en: "I don't like PE, but I can try.", zh: "我不喜欢体育课，但我可以试试。" }
          ],
          contrast: {
            wrong: "I don't likes PE.",
            right: "I don't like PE.",
            note: "don't 后面的动词用原形 like，不加 s。"
          },
          tip: "看到 don't，立刻把后面的动词恢复原形；想表达积极态度，再加 but I can try。",
          practice: {
            type: "sequence",
            title: "说出真实又有勇气的想法",
            prompt: "排出带 but 的完整句。",
            tokens: ["I", "don't", "like", "PE,", "but", "I", "can", "try.", "likes"],
            answer: ["I", "don't", "like", "PE,", "but", "I", "can", "try."],
            say: "I don't like PE, but I can try.",
            hint: "don't 和 can 后面都用动词原形：like、try。",
            success: "I don't like PE, but I can try. 真实感受和尝试勇气都表达出来了！"
          }
        },
        {
          id: "k3",
          tag: "课堂表达",
          title: "Let me show you! / Can I try?",
          lead: "课堂上想展示或想尝试，这两句既礼貌又自然。",
          focus: { en: "Let me show you! — Great! Can I try?", zh: "让我给你展示一下！——太好了！我可以试试吗？" },
          body: "Let me + 动词原形 表示“让我来……”，用来主动展示或帮忙。Can I + 动词原形? 表示“我可以……吗？”，用来礼貌请求尝试。注意 Let me 后面不加 s。",
          formula: [
            { en: "Let me show you!", zh: "让我给你展示一下！" },
            { en: "Can I try?", zh: "我可以试试吗？" },
            { en: "Let me pass the ball to you.", zh: "让我把球传给你。" }
          ],
          contrast: {
            wrong: "Let me shows you!",
            right: "Let me show you!",
            note: "Let me 后面接动词原形 show，不加 s。"
          },
          tip: "主动帮忙：Let me + 动词原形；礼貌请求：Can I + 动词原形?",
          practice: {
            type: "match",
            title: "课堂对话接龙",
            prompt: "读一读上一句，选出最自然、最合拍的回应。",
            pairs: [
              {
                left: "Let me show you a fun game.",
                right: "Great! Can I try?",
                zh: "让我给你展示一个好玩的游戏。——太好了！我可以试试吗？",
                why: "别人主动展示，先用 Great! 回应，再礼貌请求尝试。"
              },
              {
                left: "Can I try?",
                right: "Sure! Pass the ball to me.",
                zh: "我可以试试吗？——当然！把球传给我。",
                why: "Can I...? 是礼貌请求，Sure! 后接具体下一步很自然。"
              },
              {
                left: "You can do it!",
                right: "Thank you! I'll try one small step.",
                zh: "你能做到的！——谢谢！我会先试一小步。",
                why: "面对鼓励，先道谢，再表达愿意尝试的态度。"
              },
              {
                left: "I'm not good at running.",
                right: "That's okay. Let's try a smaller game.",
                zh: "我不擅长跑步。——没关系。我们试试小一点的活动。",
                why: "先接纳感受，再降低难度，正是故事里林老师的做法。"
              }
            ],
            say: "Let me show you! Great! Can I try?",
            hint: "看上一句是在展示、请求、鼓励还是表达担心，再选相应的回应。",
            success: "展示、请求、鼓励和安慰，你都能接得自然又礼貌！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "anan",
          scene: "操场边，安安看着远处的跑道，往后退了一小步。",
          prompt: {
            en: "I don't like PE. I'm not good at running.",
            zh: "我不喜欢体育课。我不擅长跑步。"
          },
          hint: "先理解她的担心，再给一个难度更小、能马上尝试的办法。",
          options: [
            {
              en: "That's okay. Let me show you a fun game. You only need to pass the ball.",
              zh: "没关系。我给你展示一个好玩的游戏。你只需要传球。",
              correct: true,
              reaction: {
                speaker: "anan",
                en: "Pass the ball? That sounds easy. Can I try?",
                zh: "传球？听起来不难。我可以试试吗？"
              },
              why: "先接纳，再降低难度，还把第一步说得很具体，所以她愿意尝试。"
            },
            {
              en: "You must love PE! Running is easy for everyone.",
              zh: "你必须喜欢体育课！跑步对每个人都很容易。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "But running isn't easy for me... I feel sad.",
                zh: "可跑步对我来说不容易……我有点难过。"
              },
              why: "“对每个人都容易”忽略了她的真实困难。先理解，再给合适的小步骤。"
            },
            {
              en: "Then sit here and do nothing.",
              zh: "那你坐这儿什么都别做吧。",
              correct: false,
              reaction: {
                speaker: "anan",
                en: "I don't like PE, but I don't want to sit alone.",
                zh: "我虽然不喜欢体育课，但也不想一个人坐着。"
              },
              why: "不喜欢不等于要退出。可以换一个难度合适的版本，保留参与感。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "teacher",
          scene: "安安成功传出了第一个球，林老师蹲下来问她。",
          prompt: {
            en: "How do you feel now, 安安?",
            zh: "安安，你现在感觉怎么样？"
          },
          hint: "既说出真实感受，也说清自己能做到的一小步。",
          options: [
            {
              en: "I don't like running, but I can try. Let me pass the ball!",
              zh: "我还是不喜欢跑步，但我可以试试。让我来传球！",
              correct: true,
              reaction: {
                speaker: "teacher",
                en: "Yes! One small try at a time. I'll help you.",
                zh: "对！一次尝试一小步。我会帮助你。"
              },
              why: "没有假装喜欢，也没有否定自己；用 but 表达了愿意继续尝试。"
            },
            {
              en: "I don't likes PE.",
              zh: "我不喜欢体育课。",
              correct: false,
              reaction: {
                speaker: "teacher",
                en: "Remember: don't + like. “I don't like PE.”",
                zh: "记住：don't 后面用 like，是 I don't like PE。"
              },
              why: "don't 后要用动词原形 like；而且这个回答没有接住“现在感觉怎么样”。"
            },
            {
              en: "I like PE now because I can do everything.",
              zh: "我现在喜欢体育课了，因为我什么都会做。",
              correct: false,
              reaction: {
                speaker: "teacher",
                en: "You can pass the ball well! You don't need to do everything yet.",
                zh: "你已经能传好球了！不需要一下子什么都会。"
              },
              why: "成长不是突然什么都会。肯定具体进步，比夸大“everything”更真实。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "leo",
          scene: "下课铃响了，利奥抱着球跑过来。",
          prompt: {
            en: "PE was fun! What classes do you have tomorrow?",
            zh: "体育课真好玩！你明天有什么课？"
          },
          hint: "科目并列说；最后还可以说说自己最期待哪一节。",
          options: [
            {
              en: "I have art, music, maths, English, and PE. I want to try PE again!",
              zh: "我有美术、音乐、数学、英语和体育课。我还想再试试体育课！",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Great! Tomorrow we can practice passing again.",
                zh: "太好了！明天我们可以再练传球。"
              },
              why: "课程清单完整，最后一句话还把今天的变化延续到了明天。"
            },
            {
              en: "I have an art, a music, and a PE.",
              zh: "我有一节美术、一节音乐和一节体育。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Almost! Subject names don't take a or an: I have art, music, and PE.",
                zh: "差不多！科目名前面不加 a 或 an：I have art, music, and PE。"
              },
              why: "art / music / PE 是课程名称，不需要 a / an。"
            },
            {
              en: "I have art and music. I don't likes PE.",
              zh: "我有美术和音乐。我不喜欢体育课。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Don't likes? Use like! And didn't you just pass the ball well?",
                zh: "Don't likes？要用 like！而且你刚才不是传球传得很好吗？"
              },
              why: "don't 后面用 like；回答也和刚才的积极变化不一致。"
            }
          ]
        }
      ],
      final: {
        role: "魔法教室小主播",
        mission: "介绍你的课表，再说一门你愿意继续尝试的课，以及能做到的一小步。",
        promptZh: "先听示范，再带着自己的真实课表说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "I have art, music, maths, English, and PE.",
            zh: "我有美术、音乐、数学、英语和体育课。",
            tip: "并列科目之间稍停半拍，最后两项用 and 连起来。"
          },
          {
            en: "I don't like PE, but I can try.",
            zh: "我不喜欢体育课，但我可以试试。",
            tip: "don't like 连读自然，but 后面语气变得积极。"
          },
          {
            en: "Let me show you what I can do!",
            zh: "让我给你展示一下我能做什么！",
            tip: "Let me 后接动词原形 show，句尾带着自信的降调。"
          }
        ]
      },
      phrases: [
        { en: "What classes do you have? — I have art and music.", zh: "你有什么课？我有美术课和音乐课。" },
        { en: "I don't like PE, but I can try.", zh: "我不喜欢体育课，但我可以试试。" },
        { en: "Let me show you!", zh: "让我给你展示一下！" }
      ],
      parent: {
        focus: { en: "What classes do you have? — I have art and music.", zh: "你有什么课？我有美术课和音乐课。" },
        explain: "拿孩子的课程表做一次小主播采访。允许孩子说 I don't like...，再一起把大挑战拆成一个小步骤。",
        ask: "放学后问：What classes did you have today? Which class do you want to try one small step in?",
        practice: "让孩子当小老师：Let me show you! 教您今天学到的一个小本领，您认真跟着试一次。",
        pitfall: "don't 后动词用原形；科目名通常不加 a / an；English 和 PE 要大写。",
        praise: "夸具体：“你把五门课说得很流利”“你没有假装喜欢，却愿意试一小步，这很真实也很有勇气”。"
      }
    },

    u11: {
      episode: 11,
      storyTitle: "球场上的新招式",
      storyEn: "One More Practice",
      setting: "才艺游乐场 · 迷你足球场",
      ambience: "stage",
      ambienceLabel: "游乐场舞台与轻快节拍",
      cast: ["narrator", "leo", "mia", "bobo"],
      hook: "利奥抱着新足球宣布自己“踢得超好，不用练”。结果第一脚就踢空了。天赋、练习和朋友的点拨，哪一个才是进球的关键？",
      goal: "掌握 can / can't + 动词原形，区分 well 与 be good at，并能用 but 说清优势、不足和下一步练习计划。",
      lines: [
        {
          speaker: "narrator",
          en: "Welcome to the Fun Time Playground! Leo has a new football.",
          zh: "欢迎来到才艺游乐场！利奥有一个新足球。"
        },
        {
          speaker: "leo",
          en: "Watch me! I can play football well. I don't need to practice.",
          zh: "看我！我足球踢得很好。我不需要练习。"
        },
        {
          speaker: "mia",
          en: "Really? Can you score a goal?",
          zh: "真的吗？你能射门得分吗？"
        },
        {
          speaker: "leo",
          en: "Of course! ... Oh no! I missed again.",
          zh: "当然能！……哎呀！我又没踢中。"
        },
        {
          speaker: "bobo",
          en: "Everyone can miss. What can you do well?",
          zh: "每个人都会失误。你擅长做什么？"
        },
        {
          speaker: "leo",
          en: "I can run fast, but I can't kick the ball well. Maybe I need to practice.",
          zh: "我跑得很快，但球踢不好。也许我需要练习。"
        },
        {
          speaker: "mia",
          en: "Let's practice together! You can run, and I can pass. One, two, three... Goal!",
          zh: "我们一起练吧！你负责跑，我负责传球。一、二、三……进球！"
        },
        {
          speaker: "leo",
          en: "Yes! I can play football well now. Practice makes progress!",
          zh: "太好了！我现在能踢好球了。练习带来进步！"
        }
      ],
      detective: {
        quick: {
          question: "利奥一开始说自己“不需要练”，最后却进球了。是什么让他的表现发生变化？",
          options: [
            {
              text: "他发现自己擅长跑、不擅长踢，于是和米娅一起练习跑步配合与传球射门。",
              correct: true,
              why: "run fast 是已有优势；practice together + run/pass/kick 是进步的行动线索。"
            },
            {
              text: "他换了一双有魔法的球鞋，所以突然会踢了。",
              correct: false,
              why: "故事只提到新足球，没有魔法球鞋。推断不能添加不存在的道具。"
            },
            {
              text: "他不再需要跑步，只站着看米娅踢球。",
              correct: false,
              why: "米娅说 You can run, and I can pass；利奥参与了跑步和射门，不是只站着看。"
            }
          ],
          hint: "把“利奥原来会什么、不会什么、后来一起做了什么”三件事连起来。",
          success: "进步不是魔法：发现优势 + 找到短板 + 一起练习 → 进球。"
        },
        evidence: {
          question: "如果利奥明天还想继续进步，哪些做法符合故事给出的启示？选出所有合理的。",
          options: [
            { text: "继续练习他不擅长的 kick the ball。", correct: true, why: "知道短板后持续练习，才会越来越稳。" },
            { text: "发挥自己 run fast 的优势，和队友配合。", correct: true, why: "故事里正是跑步 + 传球的配合带来了进球。" },
            { text: "再试几次，允许自己一开始没踢中。", correct: true, why: "Everyone can miss. 失误是学习过程的一部分。" },
            { text: "说自己已经什么都最厉害，不用再练。", correct: false, why: "这和故事“Practice makes progress”的启示相反。" },
            { text: "只买新足球，不改变练习方法。", correct: false, why: "新足球只是道具，真正带来变化的是练习和合作。" }
          ],
          hint: "从“练短板、用优势、允许失误、持续练习”四个角度判断。",
          success: "你把故事启示变成了明天就能执行的练习计划！"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "What can you do? — I can...",
          lead: "问能力用 What can you do? 或 Can you...?；can / can't 后面永远接动词原形。",
          focus: { en: "What can you do? — I can sing.", zh: "你会做什么？我会唱歌。" },
          body: "can 表示“会、能”。肯定句 I can sing.，否定句 I can't dance.，问句 Can you draw? 回答 Yes, I can. / No, I can't. 不管主语是谁，can 后面的动词都不加 s。",
          formula: [
            { en: "What can you do? — I can sing.", zh: "你会做什么？我会唱歌。" },
            { en: "Can you draw? — Yes, I can.", zh: "你会画画吗？是的，我会。" },
            { en: "Can she dance? — No, she can't.", zh: "她会跳舞吗？不，她不会。" }
          ],
          contrast: {
            wrong: "I can sings and dances.",
            right: "I can sing and dance.",
            note: "can 后面的动词用原形，不加 s。"
          },
          tip: "把 can 当成“原形保护罩”：can / can't 后面，动词永远恢复原形。",
          practice: {
            type: "sequence",
            title: "问一问对方会不会",
            prompt: "排出完整的 Can you...? 问句。",
            tokens: ["Can", "you", "play", "football?", "do", "plays"],
            answer: ["Can", "you", "play", "football?"],
            say: "Can you play football?",
            hint: "Can 放句首，后面用动词原形 play。",
            success: "Can you play football? can 后面用原形，问句准确！"
          }
        },
        {
          id: "k2",
          tag: "易混表达",
          title: "play football well 还是 be good at football？",
          lead: "说“做得好”常用 well；说“擅长某事”用 be good at + 名词 / 动词-ing。",
          focus: { en: "I can play football well.", zh: "我足球踢得很好。" },
          body: "well 是副词，放在动作后：sing well / dance well / play football well。good 是形容词，常见结构是 be good at：I am good at football. / She is good at singing. 两个结构都对，但不能混成 I can play football good.",
          formula: [
            { en: "I can play football well.", zh: "我足球踢得很好。" },
            { en: "I am good at football.", zh: "我擅长足球。" },
            { en: "She can sing well. She is good at singing.", zh: "她唱歌很好。她擅长唱歌。" }
          ],
          contrast: {
            wrong: "I can play football good.",
            right: "I can play football well.",
            note: "修饰 play football 这个动作，要用副词 well。"
          },
          tip: "看到 can + 动作，句尾用 well；看到 am / is / are good at，后面接名词或动词-ing。",
          practice: {
            type: "classify",
            title: "well 和 good at 分一分",
            prompt: "读句子，判断它用的是“can + 动作 + well”还是“be good at + 名词 / -ing”。",
            categories: [
              { id: "well", label: "can ... well", sub: "动作做得好", emoji: "🎤" },
              { id: "goodat", label: "be good at ...", sub: "擅长某事", emoji: "⭐" }
            ],
            items: [
              { text: "I can sing well.", zh: "我唱歌很好。", category: "well", why: "can + sing，动作后接副词 well。" },
              { text: "I am good at singing.", zh: "我擅长唱歌。", category: "goodat", why: "am good at 后面接动词-ing singing。" },
              { text: "He can play football well.", zh: "他足球踢得很好。", category: "well", why: "can + play football，动作后接 well。" },
              { text: "She is good at art.", zh: "她擅长美术。", category: "goodat", why: "is good at 后面接名词 art。" },
              { text: "Can you dance well?", zh: "你舞跳得好吗？", category: "well", why: "Can + dance，问动作做得好不好，用 well。" },
              { text: "They are good at football.", zh: "他们擅长足球。", category: "goodat", why: "are good at 后面接名词 football。" }
            ],
            say: "I can sing well. I am good at singing.",
            hint: "先找标志：句中有 can + 动作，找 well；句中有 be good at，找 good at。",
            success: "两种“擅长”表达分得清清楚楚，再也不会说出 play football good！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "优势 + but + 下一步练习",
          lead: "用 but 把“我会的”和“我还要练的”连起来，表达真实又有成长感。",
          focus: { en: "I can run fast, but I can't kick the ball well.", zh: "我跑得很快，但球踢不好。" },
          body: "but 前后形成对比。先说自己能做到的优势，再诚实说出暂时做不好的地方，最后加一句 Maybe I need to practice. 或 I can practice every day. 注意 need to 后接动词原形。",
          formula: [
            { en: "I can run fast, but I can't kick the ball well.", zh: "我跑得很快，但球踢不好。" },
            { en: "I can sing, but I can't dance well.", zh: "我会唱歌，但舞跳得不好。" },
            { en: "I can't play football well yet, but I can practice every day.", zh: "我还踢不好足球，但我可以每天练习。" }
          ],
          contrast: {
            wrong: "I need practice to kick the ball.",
            right: "I need to practice kicking the ball.",
            note: "need to 后接动词原形 practice；practice 后可接动词-ing。"
          },
          tip: "成长句式：I can... but I can't... yet. / I need to practice...",
          practice: {
            type: "sequence",
            title: "把优势和短板连起来",
            prompt: "排出一句真实的成长表达。",
            tokens: ["I", "can", "run", "fast,", "but", "I", "can't", "kick", "the", "ball", "well.", "good"],
            answer: ["I", "can", "run", "fast,", "but", "I", "can't", "kick", "the", "ball", "well."],
            say: "I can run fast, but I can't kick the ball well.",
            hint: "先说 I can run fast，再用 but 接 I can't kick the ball well。",
            success: "优势 + but + 暂时不足，你已经有成长型表达力了！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "leo",
          scene: "利奥又一次把球踢偏，足球滚到场边，他低下头。",
          prompt: {
            en: "I can't kick the ball well. Maybe I'm not good at football.",
            zh: "我踢不好球。也许我不擅长足球。"
          },
          hint: "不要否定他整个人。先找他已经会的事，再提出一个小练习。",
          options: [
            {
              en: "You can run fast! Let's practice passing and kicking together.",
              zh: "你跑得很快呀！我们一起练传球和踢球吧。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "OK! You pass, and I kick. One more try... Goal!",
                zh: "好！你传球，我来踢。再试一次……进球啦！"
              },
              why: "先看见优势，再给具体练习，既保护信心又解决问题。"
            },
            {
              en: "Yes, you are bad at football. Stop playing.",
              zh: "对，你足球很差。别踢了。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "Oh... I feel like giving up.",
                zh: "唉……我好想放弃。"
              },
              why: "把“暂时不会”说成“永远不行”，会让人失去尝试的勇气。"
            },
            {
              en: "Don't practice. Just watch me.",
              zh: "别练了，就看着我吧。",
              correct: false,
              reaction: {
                speaker: "leo",
                en: "I can watch, but my feet still can't learn!",
                zh: "我可以看，但我的脚还是学不会呀！"
              },
              why: "观察有帮助，但自己的能力需要亲自练习才能长出来。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "mia",
          scene: "利奥终于把球送进球门，米娅跑过来和他击掌。",
          prompt: {
            en: "Can you play football well now?",
            zh: "你现在足球踢得好吗？"
          },
          hint: "回答 Can you...? 用 can / can't；说“做得好”用 well。",
          options: [
            {
              en: "Yes, I can! I can run fast and kick the ball well now.",
              zh: "是的，我会！我现在跑得快，也能把球踢好。",
              correct: true,
              reaction: {
                speaker: "mia",
                en: "Goal! You practiced, and it worked!",
                zh: "进球！你练习了，真的有效！"
              },
              why: "Yes, I can. 接住了 Can you...?；well 正确修饰 kick the ball。"
            },
            {
              en: "Yes, I can play football good.",
              zh: "是的，我足球踢得好。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Almost! Say “well”: I can play football well.",
                zh: "差不多！要用 well：I can play football well。"
              },
              why: "动作 play football 后面用副词 well，不用形容词 good。"
            },
            {
              en: "No, I can't. I'm still bad.",
              zh: "不，我不会。我还是很差。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "You missed before, but now you can kick! Don't forget your progress.",
                zh: "你之前没踢中，但现在会踢了！别忘了自己的进步。"
              },
              why: "表达要基于现在的证据。他已经进球，不该被过去的失误定义。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "bobo",
          scene: "夕阳下，利奥的球鞋沾了点草，脸上却笑得很亮。",
          prompt: {
            en: "What helped Leo most today?",
            zh: "今天对利奥帮助最大的是什么？"
          },
          hint: "找故事里真正发生过的两件事，而不是没有出现的道具。",
          options: [
            {
              en: "He found his strengths and practiced with a friend.",
              zh: "他发现了自己的优势，还和朋友一起练习。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Yes! I can run fast, and practice makes progress!",
                zh: "对！我跑得快，而且练习带来进步！"
              },
              why: "优势 + 合作 + 练习，正是故事里带来进球的关键。"
            },
            {
              en: "He had a magic new football.",
              zh: "他有一个有魔力的新足球。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "A new ball is nice, but it isn't magic. Practice helped!",
                zh: "新球很好，但它没有魔法。是练习帮了他！"
              },
              why: "故事里的新足球只是普通道具，没有魔法。"
            },
            {
              en: "He never missed again after the first try.",
              zh: "第一次尝试之后，他再也没有失误。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "He practiced and tried again. Learning takes more than one try!",
                zh: "他练了，也再试了。学习可不只靠一次尝试！"
              },
              why: "故事没有说他从此零失误；进步来自一次次练习，而不是完美无错。"
            }
          ]
        }
      ],
      final: {
        role: "才艺游乐场小教练",
        mission: "展示两件你会做的事，再说一件正在练习的事和下一步计划。",
        promptZh: "先听示范，再带着自己的真实本领说。录音完全可选。",
        shortLines: [0, 1],
        lines: [
          {
            en: "I can sing, but I can't dance well.",
            zh: "我会唱歌，但舞跳得不好。",
            tip: "can 和 can't 的重音对比读清楚，well 放在句尾。"
          },
          {
            en: "I can run fast. What can you do?",
            zh: "我跑得很快。你会做什么？",
            tip: "问句 What can you do? 的 do 轻读，结尾上扬。"
          },
          {
            en: "I can't play football well yet, but I can practice every day!",
            zh: "我还踢不好足球，但我可以每天练习！",
            tip: "yet 表示“还”，but 后面语气坚定，practice 重读。"
          }
        ]
      },
      phrases: [
        { en: "What can you do? — I can sing.", zh: "你会做什么？我会唱歌。" },
        { en: "I can play football well.", zh: "我足球踢得很好。" },
        { en: "I can run fast, but I can't kick the ball well.", zh: "我跑得很快，但球踢不好。" }
      ],
      parent: {
        focus: { en: "What can you do? — I can sing.", zh: "你会做什么？我会唱歌。" },
        explain: "先玩“家庭才艺 30 秒”，每人展示一件会做的事。再一起把“不会”改写成“还在练”，让 can / can't 后永远接动词原形。",
        ask: "晚饭后问：What can you do well? What can't you do well yet? What's your next small step?",
        practice: "选一件孩子正在学的事，连续练 3 天，每天只说一句成长句：I can't... well yet, but I can practice...",
        pitfall: "can / can't 后动词用原形；动作后用 well，be good at 后接名词或 -ing。",
        praise: "夸具体：“你把 can 和 can't 的重音读得很清楚”“你没有说自己差，而是说出了下一步怎么练”。"
      }
    },

    u12: {
      episode: 12,
      storyTitle: "奶奶的生日惊喜",
      storyEn: "Grandma's Birthday Plan",
      setting: "七日计划站 · 周一日历前",
      ambience: "planning",
      ambienceLabel: "计划站与暖色钟声",
      cast: ["narrator", "bobo", "mia", "leo", "teacher"],
      hook: "周一是奶奶生日的前三天，周四却正好撞上米娅的足球训练。她既想做一张大生日卡，又想踢球——还差盒子、彩纸和一个好计划。",
      goal: "掌握星期问答与 on + 星期，用 Can I have some...? 礼貌请求物品，并用 so 调整一周计划、说明理由。",
      lines: [
        {
          speaker: "narrator",
          en: "It's Monday. Mia is looking at the calendar. Thursday is Grandma's birthday!",
          zh: "今天是星期一。米娅正在看日历。星期四是奶奶的生日！"
        },
        {
          speaker: "bobo",
          en: "What day is it today? It's Monday. Grandma's birthday is on Thursday.",
          zh: "今天星期几？星期一。奶奶的生日在星期四。"
        },
        {
          speaker: "mia",
          en: "I want to make a big birthday card. Let me check my plan. Oh no! I have football on Thursday.",
          zh: "我想做一张大大的生日卡。让我看看计划。哎呀！我星期四要踢足球。"
        },
        {
          speaker: "leo",
          en: "Can you play football on Friday? Then you can make the card on Thursday.",
          zh: "你能把足球改到星期五吗？这样星期四就能做卡了。"
        },
        {
          speaker: "mia",
          en: "Good idea! But I need a box and some colored paper. Can I have some boxes?",
          zh: "好主意！但我需要一个盒子和一些彩纸。我可以要一些盒子吗？"
        },
        {
          speaker: "teacher",
          en: "Yes, you can. Here you are. What do you need the box for?",
          zh: "当然可以。给你。你要盒子做什么呢？"
        },
        {
          speaker: "mia",
          en: "I can put the card and some photos in it. It's a birthday surprise!",
          zh: "我可以把生日卡和一些照片放进去。这是一份生日惊喜！"
        },
        {
          speaker: "narrator",
          en: "On Thursday, Mia makes the card. On Friday, she plays football. What a happy week!",
          zh: "星期四，米娅做生日卡。星期五，她去踢足球。多么快乐的一周！"
        }
      ],
      detective: {
        quick: {
          question: "米娅为什么把足球从星期四改到星期五？",
          options: [
            {
              text: "星期四是奶奶的生日，她想在那天专心做生日卡。",
              correct: true,
              why: "Thursday is Grandma's birthday + I want to make a big birthday card，两条线索支持调整计划。"
            },
            {
              text: "因为星期五足球场不开门，星期四才开。",
              correct: false,
              why: "故事没有说球场开门时间。真正冲突是生日卡和足球都在星期四。"
            },
            {
              text: "因为米娅不喜欢星期四，只喜欢星期五。",
              correct: false,
              why: "故事没有表达星期喜好；她调整的是两件重要事情的时间冲突。"
            }
          ],
          hint: "找出星期四同时发生了哪两件重要的事。",
          success: "你看清了时间冲突：奶奶生日（做卡）和足球都在星期四，所以把足球移到星期五。"
        },
        evidence: {
          question: "为什么米娅需要“一个盒子”来做生日惊喜？选出所有文本支持的理由。",
          options: [
            { text: "她想把生日卡放进盒子里。", correct: true, why: "I can put the card... in it. 直接说明用途。" },
            { text: "她想把一些照片也放进盒子里。", correct: true, why: "and some photos in it，是盒子的第二项用途。" },
            { text: "她想把盒子做成一份 birthday surprise。", correct: true, why: "It's a birthday surprise! 把用途和目的连起来。" },
            { text: "她星期四要去踢足球，所以需要盒子装足球。", correct: false, why: "足球改到了星期五；盒子装的是卡和照片。" },
            { text: "老师要求每个人必须买盒子。", correct: false, why: "老师只问 What do you need the box for?，并没有提出这个要求。" }
          ],
          hint: "看米娅回答老师的那一句：I can put... in it。",
          success: "卡 + 照片 + 惊喜目的，盒子的用途完全说清楚了！"
        }
      },
      knowledge: [
        {
          id: "k1",
          tag: "核心句式",
          title: "What day is it today? — It's Monday.",
          lead: "问今天星期几，用 What day is it today?；说“在星期几”，用 on + 星期。",
          focus: { en: "What day is it today? — It's Monday.", zh: "今天星期几？星期一。" },
          body: "星期词首字母要大写：Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday。回答用 It's + 星期。说具体某天发生什么，用 on：on Thursday / on Friday。",
          formula: [
            { en: "What day is it today? — It's Thursday.", zh: "今天星期几？星期四。" },
            { en: "Grandma's birthday is on Thursday.", zh: "奶奶的生日在星期四。" },
            { en: "Let's play football on Friday!", zh: "我们星期五踢足球吧！" }
          ],
          contrast: {
            wrong: "Grandma's birthday is in Thursday.",
            right: "Grandma's birthday is on Thursday.",
            note: "具体星期前用 on，不用 in；星期词首字母大写。"
          },
          tip: "记一组介词：on + 星期 / 日期；in + 季节 / 月份。看到 Thursday 就想 on。",
          practice: {
            type: "sequence",
            title: "拼好周五邀请",
            prompt: "排出完整句子，注意星期前的介词。",
            tokens: ["Let's", "play", "football", "on", "Friday!", "in", "plays"],
            answer: ["Let's", "play", "football", "on", "Friday!"],
            say: "Let's play football on Friday!",
            hint: "Let's 后用原形 play；具体星期前用 on。",
            success: "Let's play football on Friday! Let's + 原形、on + 星期，全对！"
          }
        },
        {
          id: "k2",
          tag: "礼貌请求",
          title: "Can I have some...? — Yes, you can. Here you are.",
          lead: "礼貌请求物品，用 Can I have + 物品?；some 后面接可数复数或不可数名词。",
          focus: { en: "Can I have some colored paper? — Yes, you can. Here you are.", zh: "我可以要一些彩纸吗？当然可以。给你。" },
          body: "some boxes（一些盒子，可数复数）、some colored paper（一些彩纸，不可数）都用 some。单数物品用 a / an：a box / a card / an apple。请求时加上 please 更礼貌。",
          formula: [
            { en: "Can I have some boxes, please?", zh: "我可以要一些盒子吗？" },
            { en: "Can I have some colored paper?", zh: "我可以要一些彩纸吗？" },
            { en: "Yes, you can. Here you are.", zh: "当然可以。给你。" }
          ],
          contrast: {
            wrong: "Can I have a colored paper?",
            right: "Can I have some colored paper?",
            note: "彩纸作为材料不可数，用 some colored paper；要说一张，用 a piece of paper。"
          },
          tip: "some 后面可以是“复数盒子”或“不可数彩纸”；a / an 只接单数可数名词。",
          practice: {
            type: "classify",
            title: "请求物品分一分",
            prompt: "把短语放进“some 后面”或“a / an 后面”。",
            categories: [
              { id: "some", label: "some ...", sub: "复数 / 不可数", emoji: "📦" },
              { id: "a", label: "a / an ...", sub: "单数可数", emoji: "🎴" }
            ],
            items: [
              { text: "some boxes", zh: "一些盒子", category: "some", why: "boxes 是可数复数，用 some。" },
              { text: "some colored paper", zh: "一些彩纸", category: "some", why: "paper 作为材料不可数，用 some colored paper。" },
              { text: "some photos", zh: "一些照片", category: "some", why: "photos 是可数复数，用 some。" },
              { text: "a box", zh: "一个盒子", category: "a", why: "一个盒子，单数可数，用 a box。" },
              { text: "a birthday card", zh: "一张生日卡", category: "a", why: "一张卡，单数可数，用 a birthday card。" },
              { text: "an apple", zh: "一个苹果", category: "a", why: "apple 以元音音素开头，单数用 an apple。" }
            ],
            say: "Can I have some boxes and some colored paper? Yes, you can. Here you are.",
            hint: "问自己：这个短语能说“一个/一张”吗？能，就选 a / an；否则选 some。",
            success: "some + 复数/不可数、a/an + 单数，请求物品全部说对了！"
          }
        },
        {
          id: "k3",
          tag: "进阶表达",
          title: "用 so 调整计划：原因 → 结果",
          lead: "当两件事撞在同一天，用 so 把冲突和调整方案连起来。",
          focus: { en: "I have football on Thursday, so let's play on Friday.", zh: "我星期四要踢足球，所以我们改到星期五踢吧。" },
          body: "so 表示“所以”。前面说清冲突原因：I have football on Thursday. 后面给出调整结果：so let's play on Friday. 同样可以反过来：Thursday is Grandma's birthday, so I make the card on Thursday.",
          formula: [
            { en: "I have football on Thursday, so let's play on Friday.", zh: "我星期四要踢足球，所以我们改到星期五踢吧。" },
            { en: "Thursday is Grandma's birthday, so I make the card on Thursday.", zh: "星期四是奶奶的生日，所以我星期四做卡。" },
            { en: "Friday is free, so let's play football then.", zh: "星期五有空，所以我们到时踢足球吧。" }
          ],
          contrast: {
            wrong: "I have football on Thursday, so let's play on Thursday.",
            right: "I have football on Thursday, so let's play on Friday.",
            note: "调整计划要避开冲突日。so 后面的结果必须解决前面的冲突。"
          },
          tip: "排计划三步：找冲突 → 用 so 说调整 → 再确认星期前的 on。",
          practice: {
            type: "sequence",
            title: "排好调整后的计划",
            prompt: "排出一句完整的计划调整句。",
            tokens: ["I", "have", "football", "on", "Thursday,", "so", "let's", "play", "on", "Friday.", "in"],
            answer: ["I", "have", "football", "on", "Thursday,", "so", "let's", "play", "on", "Friday."],
            say: "I have football on Thursday, so let's play on Friday.",
            hint: "先说星期四的冲突，再用 so 接星期五的新安排。",
            success: "冲突原因 + so + 调整结果，一周计划说得清清楚楚！"
          }
        }
      ],
      branches: [
        {
          id: "b1",
          speaker: "bobo",
          scene: "周一的日历翻到新的一页，星期四被红笔圈了起来。",
          prompt: {
            en: "What day is it today? And when is Grandma's birthday?",
            zh: "今天星期几？奶奶的生日在星期几？"
          },
          hint: "先看今天，再找圈起来的生日；具体星期前用 on。",
          options: [
            {
              en: "It's Monday. Grandma's birthday is on Thursday.",
              zh: "今天星期一。奶奶的生日在星期四。",
              correct: true,
              reaction: {
                speaker: "bobo",
                en: "Right! You have three days to get ready.",
                zh: "对！你还有三天时间准备。"
              },
              why: "两个问题都接住了，It's + 星期、on + 星期都用得准确。"
            },
            {
              en: "It's Thursday. Grandma's birthday is on Monday.",
              zh: "今天星期四。奶奶的生日在星期一。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "Wait, check the calendar! Today is Monday, and Thursday is circled.",
                zh: "等等，看看日历！今天是星期一，星期四才是圈起来的日子。"
              },
              why: "把今天和生日日期看反了。先读日历标题，再找标记。"
            },
            {
              en: "It's Monday. Grandma's birthday is in Thursday.",
              zh: "今天星期一。奶奶的生日在星期四。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "Almost! Say on Thursday — days take on.",
                zh: "差不多！要说 on Thursday——具体星期用 on。"
              },
              why: "日期判断对了，但具体星期前要用 on，不用 in。"
            }
          ]
        },
        {
          id: "b2",
          speaker: "teacher",
          scene: "林老师抱来一个空盒子和一卷彩纸，笑眯眯地看着米娅。",
          prompt: {
            en: "You need boxes and colored paper. What do you say?",
            zh: "你需要盒子和彩纸。你会怎么说？"
          },
          hint: "礼貌请求用 Can I have...?，再加上 please。",
          options: [
            {
              en: "Can I have some colored paper and boxes, please?",
              zh: "我可以要一些彩纸和盒子吗？谢谢您。",
              correct: true,
              reaction: {
                speaker: "teacher",
                en: "Yes, you can. Here you are. What do you need the box for?",
                zh: "当然可以。给你。你要盒子做什么呢？"
              },
              why: "Can I have...? 是礼貌请求；some 接不可数 paper 和复数 boxes；please 让语气更礼貌。"
            },
            {
              en: "Give me boxes and paper.",
              zh: "给我盒子和纸。",
              correct: false,
              reaction: {
                speaker: "teacher",
                en: "Hmm, that sounds a little bossy. Try “Can I have...?”",
                zh: "嗯，这听起来有点命令人。试试 Can I have...?"
              },
              why: "语法能听懂，但语气像命令。向别人请求物品，用 Can I have...? 更合适。"
            },
            {
              en: "Can I have a colored paper?",
              zh: "我可以要一张彩纸吗？",
              correct: false,
              reaction: {
                speaker: "teacher",
                en: "Paper is uncountable here. Say “some colored paper” or “a piece of colored paper.”",
                zh: "这里 paper 是不可数名词。要说 some colored paper 或 a piece of colored paper。"
              },
              why: "彩纸作为材料不可数，不能直接用 a colored paper；要说 some colored paper 或 a piece of paper。"
            }
          ]
        },
        {
          id: "b3",
          speaker: "mia",
          scene: "计划本上，星期四的格子里同时画着生日蛋糕和足球。",
          prompt: {
            en: "I have football on Thursday, but Grandma's birthday is on Thursday. What should I do?",
            zh: "我星期四要踢足球，可奶奶的生日也在星期四。我该怎么办？"
          },
          hint: "生日只有这一天，足球训练可以换到另一天；用 so 说调整。",
          options: [
            {
              en: "Make the birthday card on Thursday, so let's play football on Friday.",
              zh: "星期四做生日卡，所以我们改到星期五踢足球吧。",
              correct: true,
              reaction: {
                speaker: "leo",
                en: "Great plan! Thursday for Grandma, Friday for football!",
                zh: "好计划！星期四陪奶奶，星期五踢足球！"
              },
              why: "保住了不可替代的生日，也给足球找到新时间，so 连接合理。"
            },
            {
              en: "Play football on Thursday and forget Grandma's birthday.",
              zh: "星期四照常踢足球，忘掉奶奶的生日。",
              correct: false,
              reaction: {
                speaker: "bobo",
                en: "Forget Grandma's birthday? That would make her sad!",
                zh: "忘掉奶奶的生日？那会让她很伤心的！"
              },
              why: "计划调整要兼顾重要关系，不能简单放弃生日。"
            },
            {
              en: "Make the card on Friday and play football on Thursday, so Grandma can wait.",
              zh: "星期五做卡，星期四踢球，让奶奶等着吧。",
              correct: false,
              reaction: {
                speaker: "mia",
                en: "Grandma can wait? Her birthday is on Thursday! I want to celebrate on the day.",
                zh: "让奶奶等？她的生日就在星期四！我想当天给她庆祝。"
              },
              why: "语法完整，但价值判断不合适：生日当天更有意义，足球可以改期。"
            }
          ]
        }
      ],
      final: {
        role: "七日计划站小管家",
        mission: "说出今天的星期、你的一个计划，再用礼貌请求借一样材料。",
        promptZh: "先听示范，再排一张自己的快乐一周计划。录音完全可选。",
        shortLines: [0, 2],
        lines: [
          {
            en: "Today is Monday. On Thursday, I make a birthday card.",
            zh: "今天是星期一。星期四，我做一张生日卡。",
            tip: "Monday 和 Thursday 的首字母清楚，On Thursday 后面稍停。"
          },
          {
            en: "Let's play football on Friday!",
            zh: "我们星期五踢足球吧！",
            tip: "Let's 轻快，Friday 前用 on，句尾自然下降。"
          },
          {
            en: "Can I have some colored paper, please?",
            zh: "我可以要一些彩纸吗？",
            tip: "问句礼貌上扬，colored paper 连读自然，please 温柔收尾。"
          }
        ]
      },
      phrases: [
        { en: "What day is it today? — It's Monday.", zh: "今天星期几？星期一。" },
        { en: "Can I have some colored paper? — Yes, you can. Here you are.", zh: "我可以要一些彩纸吗？当然可以。给你。" },
        { en: "I have football on Thursday, so let's play on Friday.", zh: "我星期四要踢足球，所以我们改到星期五踢吧。" }
      ],
      parent: {
        focus: { en: "What day is it today? — It's Monday.", zh: "今天星期几？星期一。" },
        explain: "把真实家庭日历变成剧本：先问今天星期几，再找一件三天内要做的事，用 on + 星期说清楚，最后练一次礼貌请求。",
        ask: "指着日历问：What day is it today? When is ___? What do you want to do on Saturday?",
        practice: "做一张只有三件事的快乐周计划；遇到时间冲突时，用 so 说出一个新安排。",
        pitfall: "具体星期前用 on；星期词首字母大写；some 后接复数或不可数名词，不说 a colored paper。",
        praise: "夸具体：“你用 so 把冲突和新计划连起来了”“你的 Can I have...? 说得特别礼貌”。"
      }
    }
  };

  window.SoundPostStoryData = {
    version: 1,
    voiceCast,
    units,
    modes: {
      short: {
        id: "short",
        label: "5 分钟 · 微剧场",
        minutes: 5,
        tagline: "听完整故事 + 1 个知识锦囊 + 1 次回应 + 2 句开口"
      },
      long: {
        id: "long",
        label: "15 分钟 · 完整场",
        minutes: 15,
        tagline: "剧情推断 + 3 个知识锦囊 + 多轮分支 + 3 句迁移表达"
      }
    }
  };
})();
