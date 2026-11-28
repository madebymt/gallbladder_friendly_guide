/* ============================================================
   CONTENT DATA — meal plan, grocery list, books
   Each text field is { en, zh }.
   ============================================================ */

window.MEAL_PLAN = [
  {
    day: { en: "Day 1", zh: "第 1 天" },
    theme: { en: "Gentle start", zh: "温和开始" },
    meals: {
      breakfast: { en: "Oatmeal with sliced banana & cinnamon", zh: "燕麦粥配香蕉片和肉桂" },
      lunch: { en: "Brown rice, steamed chicken breast & broccoli", zh: "糙米饭、清蒸鸡胸肉、蒸西兰花" },
      dinner: { en: "Tofu & vegetable clear soup with soba noodles", zh: "豆腐蔬菜清汤荞麦面" },
      snack: { en: "Apple slices", zh: "苹果片" }
    }
  },
  {
    day: { en: "Day 2", zh: "第 2 天" },
    theme: { en: "Fiber boost", zh: "补充纤维" },
    meals: {
      breakfast: { en: "Non-fat Greek yogurt with berries & a drizzle of honey", zh: "脱脂希腊酸奶配莓果和少许蜂蜜" },
      lunch: { en: "Red lentil & carrot soup with whole-grain toast", zh: "红扁豆胡萝卜汤配全麦吐司" },
      dinner: { en: "Baked cod, roasted sweet potato & green beans", zh: "烤鳕鱼、烤红薯、四季豆" },
      snack: { en: "A ripe pear", zh: "一个梨" }
    }
  },
  {
    day: { en: "Day 3", zh: "第 3 天" },
    theme: { en: "Comfort bowl", zh: "暖胃日" },
    meals: {
      breakfast: { en: "Rice congee with ginger & scallion", zh: "姜丝葱花白粥" },
      lunch: { en: "Turkey & veggie whole-wheat wrap (mustard, no mayo)", zh: "火鸡肉蔬菜全麦卷（用芥末酱代替蛋黄酱）" },
      dinner: { en: "Steamed shrimp with bok choy over jasmine rice", zh: "清蒸虾配上海青和米饭" },
      snack: { en: "Plain rice cakes", zh: "原味米饼" }
    }
  },
  {
    day: { en: "Day 4", zh: "第 4 天" },
    theme: { en: "Plant power", zh: "植物蛋白日" },
    meals: {
      breakfast: { en: "Oatmeal with diced apple & cinnamon", zh: "燕麦粥配苹果丁和肉桂" },
      lunch: { en: "Quinoa, chickpea, cucumber & tomato salad with lemon", zh: "藜麦鹰嘴豆黄瓜番茄沙拉（柠檬汁调味）" },
      dinner: { en: "Chicken & vegetable noodle soup", zh: "鸡肉蔬菜汤面" },
      snack: { en: "Non-fat yogurt", zh: "脱脂酸奶" }
    }
  },
  {
    day: { en: "Day 5", zh: "第 5 天" },
    theme: { en: "Light & green", zh: "清爽绿色日" },
    meals: {
      breakfast: { en: "Egg-white & spinach scramble with whole-grain toast", zh: "蛋白菠菜炒蛋配全麦吐司" },
      lunch: { en: "Black bean, corn & brown rice bowl with salsa", zh: "黑豆玉米糙米饭（配番茄莎莎酱）" },
      dinner: { en: "Steamed tilapia with ginger, rice & spinach", zh: "姜丝清蒸罗非鱼、米饭、菠菜" },
      snack: { en: "An orange", zh: "一个橙子" }
    }
  },
  {
    day: { en: "Day 6", zh: "第 6 天" },
    theme: { en: "Easy prep", zh: "轻松备餐" },
    meals: {
      breakfast: { en: "Smoothie: banana, spinach, oats & skim or soy milk", zh: "奶昔：香蕉、菠菜、燕麦、脱脂奶或无糖豆浆" },
      lunch: { en: "Tofu & mixed-vegetable brown rice bowl", zh: "豆腐杂蔬糙米饭" },
      dinner: { en: "Baked chicken breast, roasted carrots & zucchini, quinoa", zh: "烤鸡胸肉、烤胡萝卜和西葫芦、藜麦" },
      snack: { en: "Papaya or melon cubes", zh: "木瓜或哈密瓜块" }
    }
  },
  {
    day: { en: "Day 7", zh: "第 7 天" },
    theme: { en: "Reset & rest", zh: "休整日" },
    meals: {
      breakfast: { en: "Millet & pumpkin porridge", zh: "小米南瓜粥" },
      lunch: { en: "Bean & vegetable minestrone with a whole-grain roll", zh: "意式豆子蔬菜汤配全麦面包" },
      dinner: { en: "Steamed cod, sweet potato & bok choy", zh: "清蒸鳕鱼、蒸红薯、上海青" },
      snack: { en: "Berries", zh: "莓果" }
    }
  }
];

window.GROCERY_LIST = [
  {
    id: "produce",
    name: { en: "Fruits & Vegetables", zh: "蔬菜水果" },
    color: "#7A9E7E",
    items: [
      { en: "Bananas", zh: "香蕉", qty: "6" },
      { en: "Apples", zh: "苹果", qty: "4" },
      { en: "Pears", zh: "梨", qty: "2" },
      { en: "Berries (fresh or frozen)", zh: "莓果（新鲜或冷冻）", qty: "2 boxes / 2盒" },
      { en: "Oranges", zh: "橙子", qty: "2" },
      { en: "Papaya or melon", zh: "木瓜或哈密瓜", qty: "1" },
      { en: "Broccoli", zh: "西兰花", qty: "2 heads / 2颗" },
      { en: "Spinach", zh: "菠菜", qty: "2 bags / 2袋" },
      { en: "Bok choy", zh: "上海青", qty: "500 g" },
      { en: "Green beans", zh: "四季豆", qty: "250 g" },
      { en: "Carrots", zh: "胡萝卜", qty: "1 bag / 1袋" },
      { en: "Zucchini", zh: "西葫芦", qty: "2" },
      { en: "Cucumbers", zh: "黄瓜", qty: "2" },
      { en: "Tomatoes", zh: "番茄", qty: "4" },
      { en: "Sweet potatoes", zh: "红薯", qty: "3" },
      { en: "Pumpkin (small wedge)", zh: "南瓜（一小块）", qty: "1" },
      { en: "Fresh ginger", zh: "生姜", qty: "1" },
      { en: "Scallions", zh: "小葱", qty: "1 bunch / 1把" },
      { en: "Lemons", zh: "柠檬", qty: "2" }
    ]
  },
  {
    id: "protein",
    name: { en: "Lean Proteins", zh: "低脂蛋白质" },
    color: "#C9775A",
    items: [
      { en: "Skinless chicken breast", zh: "去皮鸡胸肉", qty: "700 g" },
      { en: "Cod / white fish fillets", zh: "鳕鱼 / 白肉鱼柳", qty: "4" },
      { en: "Tilapia fillets", zh: "罗非鱼柳", qty: "2" },
      { en: "Shrimp (peeled)", zh: "虾仁", qty: "250 g" },
      { en: "Sliced turkey breast (low-sodium)", zh: "低钠火鸡胸肉片", qty: "1 pack / 1包" },
      { en: "Firm tofu", zh: "老豆腐", qty: "2 blocks / 2块" },
      { en: "Eggs (use the whites)", zh: "鸡蛋（取蛋白）", qty: "6" }
    ]
  },
  {
    id: "grains",
    name: { en: "Whole Grains", zh: "全谷物" },
    color: "#B8975A",
    items: [
      { en: "Rolled oats", zh: "燕麦片", qty: "1 bag / 1袋" },
      { en: "Brown rice", zh: "糙米", qty: "1 kg" },
      { en: "Jasmine or white rice", zh: "香米 / 白米", qty: "1 kg" },
      { en: "Quinoa", zh: "藜麦", qty: "1 bag / 1袋" },
      { en: "Millet", zh: "小米", qty: "250 g" },
      { en: "Soba (buckwheat) noodles", zh: "荞麦面", qty: "1 pack / 1包" },
      { en: "Whole-grain bread", zh: "全麦面包", qty: "1 loaf / 1条" },
      { en: "Whole-wheat tortillas", zh: "全麦卷饼皮", qty: "1 pack / 1包" },
      { en: "Plain rice cakes", zh: "原味米饼", qty: "1 pack / 1包" }
    ]
  },
  {
    id: "dairy",
    name: { en: "Dairy & Alternatives", zh: "乳制品及替代品" },
    color: "#8FA7B3",
    items: [
      { en: "Non-fat Greek yogurt", zh: "脱脂希腊酸奶", qty: "1 tub / 1盒" },
      { en: "Skim milk or unsweetened soy milk", zh: "脱脂牛奶或无糖豆浆", qty: "1 L" }
    ]
  },
  {
    id: "pantry",
    name: { en: "Pantry & Legumes", zh: "干货与豆类" },
    color: "#9C8B7A",
    items: [
      { en: "Red lentils", zh: "红扁豆", qty: "1 bag / 1袋" },
      { en: "Canned chickpeas", zh: "罐装鹰嘴豆", qty: "1" },
      { en: "Canned black beans", zh: "罐装黑豆", qty: "1" },
      { en: "Canned corn", zh: "罐装玉米粒", qty: "1" },
      { en: "Canned diced tomatoes", zh: "罐装番茄丁", qty: "1" },
      { en: "Low-sodium broth", zh: "低钠清汤", qty: "2 L" },
      { en: "Low-sodium soy sauce", zh: "低钠酱油", qty: "1" },
      { en: "Mild salsa", zh: "温和番茄莎莎酱", qty: "1 jar / 1罐" },
      { en: "Honey", zh: "蜂蜜", qty: "1" },
      { en: "Ground cinnamon", zh: "肉桂粉", qty: "1" },
      { en: "Oil spray (olive or canola)", zh: "喷雾油（橄榄油或菜籽油）", qty: "1" },
      { en: "Ginger or peppermint tea", zh: "姜茶或薄荷茶", qty: "1 box / 1盒" }
    ]
  }
];

/* Books — real titles. `cover` is an Open Library cover ID saved as images/covers/<id>.jpg
   (or a full image URL). If the image is missing, the colored block is shown instead. Links go to an Amazon search with your affiliate tag
   (set amazonTag in config.js). Swap `query` for an ASIN link if you prefer. */
window.BOOKS = [
  /* ---- Personal picks (shown first, with a caution note) ---- */
  {
    personal: true,
    title: "The Liver and Gallbladder Miracle Cleanse",
    author: "Andreas Moritz",
    query: "The Liver and Gallbladder Miracle Cleanse Andreas Moritz",
    cover: "1912589",
    color: "#C9775A",
    desc: {
      en: "Moritz's well-known guide to an at-home liver and gallbladder cleanse, along with his wider ideas on diet and lifestyle for liver health.",
      zh: "Moritz 广为人知的居家肝胆净化指南，并介绍了他对护肝饮食与生活方式的整体看法。"
    }
  },
  {
    personal: true,
    title: "Medical Medium Liver Rescue",
    author: "Anthony William",
    query: "Medical Medium Liver Rescue Anthony William",
    cover: "8264726",
    color: "#7A9E7E",
    desc: {
      en: "A food-focused plan for supporting the liver, built around fruits, vegetables, herbs and eating less fat.",
      zh: "以食物为核心的护肝方案，强调水果、蔬菜、草本以及减少脂肪摄入。"
    }
  },
  {
    personal: true,
    title: "The Amazing Liver and Gallbladder Flush",
    author: "Andreas Moritz",
    query: "The Amazing Liver and Gallbladder Flush Andreas Moritz",
    cover: "742280",
    color: "#B8975A",
    desc: {
      en: "Moritz's step-by-step book on his flush method, with background on why he believes it helps the body.",
      zh: "Moritz 对其排胆方法的分步讲解，并阐述了他认为这种方法有益身体的原因。"
    }
  },

  /* ---- More reading ---- */
  {
    title: "Mayo Clinic on Digestive Health",
    cover: "15014393",
    author: "Mayo Clinic",
    query: "Mayo Clinic on Digestive Health",
    tag: { en: "Trusted reference", zh: "权威参考" },
    color: "#3F5E4A",
    desc: {
      en: "A plain-language medical guide to the whole digestive system, including the gallbladder, gallstones and when surgery is considered.",
      zh: "通俗易懂的消化系统医学指南，涵盖胆囊、胆结石以及何时需要考虑手术。"
    }
  },
  {
    title: "Gut: The Inside Story of Our Body's Most Underrated Organ",
    cover: "8776107",
    author: "Giulia Enders",
    query: "Gut Inside Story Giulia Enders",
    tag: { en: "Easy read", zh: "轻松易读" },
    color: "#C9775A",
    desc: {
      en: "A warm, illustrated tour of digestion. It's a great way to understand how bile, the liver and the gut work together.",
      zh: "一本温暖有趣、配有插图的消化之旅，帮助你理解胆汁、肝脏与肠道如何协同工作。"
    }
  },
  {
    title: "Fiber Fueled",
    cover: "10156893",
    author: "Will Bulsiewicz, MD",
    query: "Fiber Fueled Will Bulsiewicz",
    tag: { en: "Food & fiber", zh: "膳食纤维" },
    color: "#7A9E7E",
    desc: {
      en: "A gastroenterologist explains why a plant-rich, high-fiber diet supports gut health, plus a practical plan and recipes.",
      zh: "一位胃肠科医生讲解富含植物和膳食纤维的饮食如何支持肠道健康，附实用计划与食谱。"
    }
  },
  {
    title: "The Mind-Gut Connection",
    cover: "7444751",
    author: "Emeran Mayer, MD",
    query: "The Mind-Gut Connection Emeran Mayer",
    tag: { en: "Stress & gut", zh: "压力与肠道" },
    color: "#8FA7B3",
    desc: {
      en: "How stress and emotions affect digestion. Useful if anxiety tends to come with your flare-ups.",
      zh: "探讨压力与情绪如何影响消化。如果你的不适常伴随焦虑，这本书会很有帮助。"
    }
  },
  {
    title: "Eat to Beat Disease",
    cover: "8781071",
    author: "William W. Li, MD",
    query: "Eat to Beat Disease William Li",
    tag: { en: "Food science", zh: "食物科学" },
    color: "#B8975A",
    desc: {
      en: "The science of how everyday foods support the body's natural defenses, with easy food lists.",
      zh: "日常食物如何支持身体天然防御系统的科学解读，附简单易用的食物清单。"
    }
  },
  {
    title: "The Complete Mediterranean Cookbook",
    cover: "12573418",
    author: "America's Test Kitchen",
    query: "The Complete Mediterranean Cookbook America's Test Kitchen",
    tag: { en: "Cookbook", zh: "食谱" },
    color: "#9C8B7A",
    desc: {
      en: "Reliable, tested recipes built on vegetables, legumes, fish and whole grains. Use the oil sparingly to keep meals gallbladder-friendly.",
      zh: "以蔬菜、豆类、鱼类和全谷物为主的可靠食谱。少放油即可变成对胆囊友好的餐食。"
    }
  }
];

/* Herbal & holistic page.
   evidence: "traditional" | "limited" | "some"
   gb (gallbladder caution): "high" | "medium" | "low"
   myNote: your personal experience. Leave en/zh empty ("") to hide it. */
window.HERBS = [
  {
    id: "turmeric", icon: "h-turmeric", evidence: "some", gb: "high",
    name: { en: "Turmeric (curcumin)", zh: "姜黄（姜黄素）" },
    use: {
      en: "Traditionally used for digestion and inflammation. Curcumin, its active compound, has some human research for indigestion and joint pain.",
      zh: "传统上用于助消化和抗炎。其活性成分姜黄素在消化不良和关节疼痛方面有一些人体研究。"
    },
    gbNote: {
      en: "Curcumin makes the gallbladder contract. That can help bile flow, but with gallstones it may trigger pain or push a stone into the duct. Avoid supplements if you have a blocked bile duct. Turmeric used in cooking is generally fine.",
      zh: "姜黄素会促使胆囊收缩。这可能有助于胆汁流动，但若有胆结石，可能诱发疼痛或把结石推入胆管。胆管阻塞者应避免服用补充剂。日常烹饪中使用姜黄一般没有问题。"
    },
    check: [
      { en: "You take blood thinners or diabetes medicine", zh: "正在服用抗凝药或降糖药" },
      { en: "You have liver problems. Rare liver injury has been reported with high-dose supplements, especially those with black-pepper extract (piperine).", zh: "有肝脏问题。高剂量补充剂（尤其添加黑胡椒提取物者）有罕见肝损伤报告" },
      { en: "You're pregnant, or have surgery coming up", zh: "怀孕，或即将手术" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "beet", icon: "h-beet", evidence: "limited", gb: "low",
    name: { en: "Beet root & beet juice", zh: "甜菜根 / 甜菜根汁" },
    use: {
      en: "Beets contain betaine and nitrates. They're popular in \"liver-support\" juices, and the nitrates can modestly lower blood pressure.",
      zh: "甜菜根含甜菜碱和硝酸盐，常见于“护肝”果汁，硝酸盐可略微降低血压。"
    },
    gbNote: {
      en: "There's no direct research on beets and gallstones. As a low-fat food it's a gentler, lower-risk choice. Pink or red urine afterwards is harmless.",
      zh: "目前没有关于甜菜根与胆结石的直接研究。作为低脂食物，它是较温和、风险较低的选择。食用后尿液变粉红色属正常现象。"
    },
    check: [
      { en: "You've had kidney stones (beets are high in oxalate)", zh: "有肾结石史（甜菜根草酸含量高）" },
      { en: "You take blood-pressure medicine", zh: "正在服用降压药" },
      { en: "You're watching blood sugar. Juice is concentrated, so try a small glass or whole beets instead.", zh: "需要控制血糖：果汁糖分集中，建议小杯饮用或直接吃甜菜根" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "milkthistle", icon: "h-thistle", evidence: "limited", gb: "low",
    name: { en: "Milk thistle (silymarin)", zh: "水飞蓟（水飞蓟素）" },
    use: {
      en: "Silymarin from the seeds is widely used for liver support. Studies in liver disease show mixed results.",
      zh: "种子中的水飞蓟素被广泛用于护肝，在肝病研究中结果不一。"
    },
    gbNote: {
      en: "There's little research on the gallbladder itself. It's generally well tolerated, but can cause loose stools or bloating.",
      zh: "针对胆囊本身的研究很少。一般耐受良好，但可能引起稀便或腹胀。"
    },
    check: [
      { en: "You're allergic to ragweed, daisies or marigolds", zh: "对豚草、雏菊或万寿菊过敏" },
      { en: "You take diabetes medicine (it may lower blood sugar)", zh: "正在服用降糖药（可能降低血糖）" },
      { en: "You have a hormone-sensitive condition (it may have mild estrogen-like effects)", zh: "有激素敏感性疾病（可能有轻微类雌激素作用）" },
      { en: "You take other regular medicines. Ask a pharmacist about interactions.", zh: "长期服用其他药物：请向药剂师咨询相互作用" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "dandelion", icon: "h-dandelion", evidence: "traditional", gb: "high",
    name: { en: "Dandelion root", zh: "蒲公英根" },
    use: {
      en: "A traditional \"bitter\" used to stimulate bile flow and digestion. It's also a mild diuretic.",
      zh: "传统“苦味”草本，用于促进胆汁分泌和消化，也有轻度利尿作用。"
    },
    gbNote: {
      en: "Because it's meant to increase bile flow, herbal references advise against it with a blocked bile duct, and say to check with a doctor first if you have gallstones. Very little human research exists.",
      zh: "因其作用是促进胆汁分泌，草药参考资料建议胆管阻塞者不要使用，有胆结石者应先咨询医生。相关人体研究很少。"
    },
    check: [
      { en: "You're allergic to ragweed or daisies", zh: "对豚草或雏菊过敏" },
      { en: "You take diuretics, lithium or blood thinners", zh: "正在服用利尿剂、锂盐或抗凝药" },
      { en: "You take certain antibiotics (quinolones)", zh: "正在服用某些抗生素（喹诺酮类）" },
      { en: "You have kidney problems or take potassium-raising medicines", zh: "有肾脏问题，或服用升高血钾的药物" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "seamoss", icon: "h-seamoss", evidence: "traditional", gb: "medium",
    name: { en: "Sea moss (Irish moss)", zh: "海苔藓（爱尔兰藓）" },
    use: {
      en: "A popular \"mineral\" gel or drink made from red seaweed. There's very little human research on it.",
      zh: "由红藻制成的“矿物质”凝胶或饮品，非常流行，但人体研究很少。"
    },
    gbNote: {
      en: "It isn't known to act on the gallbladder directly, but it's a thick, gel-like fiber. On an empty stomach or in large servings it can cause bloating, nausea or loose stools. The smoothies it's blended into are often rich, too.",
      zh: "目前未知对胆囊有直接作用，但它是浓稠的凝胶状纤维。空腹或大量食用可能引起腹胀、恶心或稀便，搭配的奶昔也常常较油腻。"
    },
    check: [
      { en: "You have a thyroid condition or take thyroid medicine (iodine content varies a lot)", zh: "有甲状腺疾病或服用甲状腺药物（碘含量差异很大）" },
      { en: "You're pregnant or breastfeeding", zh: "怀孕或哺乳期" },
      { en: "You're unsure of the source. Seaweed can carry heavy metals, so choose third-party tested brands.", zh: "来源不明：海藻可能含重金属，请选择经第三方检测的品牌" }
    ],
    myNote: {
      en: "I used to have a sea moss drink in the morning, and I often felt unwell soon after. Writing it down in a food diary is what helped me spot the pattern.",
      zh: "我以前早上会喝海苔藓饮品，喝完后常常不太舒服。是把它记在饮食日记里，才让我发现了这个规律。"
    }
  },
  {
    id: "artichoke", icon: "h-artichoke", evidence: "some", gb: "high",
    name: { en: "Artichoke leaf extract", zh: "洋蓟叶提取物" },
    use: {
      en: "Used for indigestion and fullness, with some supporting studies. It increases bile flow.",
      zh: "用于缓解消化不良和饱胀感，有一些研究支持，会增加胆汁分泌。"
    },
    gbNote: {
      en: "Because it boosts bile flow, it's not advised with gallstones or a blocked bile duct unless your doctor agrees.",
      zh: "因其会增加胆汁分泌，有胆结石或胆管阻塞者，除非医生同意，否则不建议使用。"
    },
    check: [
      { en: "You're allergic to ragweed, daisies or marigolds", zh: "对豚草、雏菊或万寿菊过敏" },
      { en: "You have gallstones. Talk to your doctor first.", zh: "有胆结石：请先咨询医生" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "peppermint", icon: "h-mint", evidence: "some", gb: "low",
    name: { en: "Peppermint (tea or oil)", zh: "薄荷（茶或精油胶囊）" },
    use: {
      en: "Relaxes the smooth muscle of the gut. Enteric-coated peppermint oil has good evidence for IBS bloating and cramps.",
      zh: "能放松肠道平滑肌。肠溶薄荷油胶囊在缓解肠易激综合征的腹胀和痉挛方面有较好证据。"
    },
    gbNote: {
      en: "Peppermint tea is a gentle option for bloating. If you have gallstones, check with a doctor before taking high-dose oil capsules.",
      zh: "薄荷茶是缓解腹胀的温和选择。若有胆结石，使用高剂量薄荷油胶囊前最好咨询医生。"
    },
    check: [
      { en: "You have reflux or heartburn (it can make it worse)", zh: "有胃反流或烧心（可能加重）" },
      { en: "You take antacids alongside enteric-coated capsules", zh: "同时服用抑酸药和肠溶胶囊" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "ginger", icon: "r-ginger", evidence: "some", gb: "low",
    name: { en: "Ginger", zh: "生姜" },
    use: {
      en: "There's some good evidence that it eases nausea, including morning sickness and motion sickness.",
      zh: "在缓解恶心（包括孕吐和晕动病）方面有一定证据。"
    },
    gbNote: {
      en: "Food and tea amounts are generally fine. Some herbal references suggest checking with a doctor before taking high-dose ginger if you have gallstones.",
      zh: "食物和茶饮用量一般没问题。部分草药参考资料建议，有胆结石者服用高剂量生姜前先咨询医生。"
    },
    check: [
      { en: "You take blood thinners (high doses)", zh: "正在服用抗凝药（高剂量时）" },
      { en: "You get heartburn easily", zh: "容易烧心" }
    ],
    myNote: { en: "", zh: "" }
  },
  {
    id: "psyllium", icon: "h-psyllium", evidence: "some", gb: "low",
    name: { en: "Psyllium husk (soluble fiber)", zh: "车前子壳（可溶性纤维）" },
    use: {
      en: "Supports regular digestion and can help lower LDL cholesterol. Diets higher in fiber are linked to fewer gallstones.",
      zh: "有助于规律排便并降低低密度胆固醇。高纤维饮食与较少胆结石相关。"
    },
    gbNote: {
      en: "A low-risk way to add fiber when food alone isn't enough. Start small, since it can cause gas at first.",
      zh: "如果仅靠饮食摄入纤维不足，这是低风险的补充方式。从小剂量开始，初期可能产生胀气。"
    },
    check: [
      { en: "Always take it with a full glass of water", zh: "务必搭配一大杯水服用" },
      { en: "Take it 2 hours apart from medicines", zh: "与药物间隔 2 小时服用" },
      { en: "You have trouble swallowing or a narrowed bowel", zh: "吞咽困难或有肠道狭窄" }
    ],
    myNote: { en: "", zh: "" }
  }
];

/* Food guide page + downloadable pocket card.
   icon = SVG symbol id in index.html. Keep item names short; they go on the card. */
window.FOOD_GUIDE = {
  avoid: [
    {
      icon: "fg-fried", name: { en: "Fried & greasy food", zh: "油炸油腻食物" },
      why: { en: "Large amounts of fat make the gallbladder squeeze hard. This is the most common attack trigger.", zh: "大量脂肪会让胆囊强烈收缩，是最常见的发作诱因。" },
      items: [
        { en: "Fried chicken", zh: "炸鸡" }, { en: "French fries", zh: "薯条" }, { en: "Chips & crisps", zh: "薯片" },
        { en: "Doughnuts", zh: "甜甜圈" }, { en: "Tempura", zh: "天妇罗" }, { en: "Fried dough sticks", zh: "油条" }, { en: "Fried spring rolls", zh: "炸春卷" }
      ]
    },
    {
      icon: "fg-meat", name: { en: "Fatty & processed meats", zh: "肥肉与加工肉" },
      why: { en: "High in saturated fat. Processed meats add salt and additives too.", zh: "饱和脂肪含量高，加工肉还含较多盐和添加剂。" },
      items: [
        { en: "Bacon", zh: "培根" }, { en: "Sausages & hot dogs", zh: "香肠、热狗" }, { en: "Salami & pepperoni", zh: "萨拉米、意式辣香肠" },
        { en: "Pork belly", zh: "五花肉" }, { en: "Spare ribs", zh: "排骨（肥）" }, { en: "Chicken & duck skin", zh: "鸡皮、鸭皮" }, { en: "Fatty beef or lamb", zh: "肥牛、肥羊" }
      ]
    },
    {
      icon: "fg-dairy", name: { en: "Full-fat dairy", zh: "全脂乳制品" },
      why: { en: "Cream, butter and cheese are concentrated fat, even in small servings.", zh: "奶油、黄油和奶酪是高度浓缩的脂肪，少量也不少。" },
      items: [
        { en: "Cream & cream sauces", zh: "奶油及奶油酱" }, { en: "Butter", zh: "黄油" }, { en: "Cheese & cream cheese", zh: "奶酪、奶油奶酪" },
        { en: "Ice cream", zh: "冰淇淋" }, { en: "Whole milk", zh: "全脂牛奶" }, { en: "Cheesecake", zh: "芝士蛋糕" }
      ]
    },
    {
      icon: "fg-sweets", name: { en: "Rich baked goods & sweets", zh: "高油高糖烘焙甜点" },
      why: { en: "Butter-rich pastry plus refined sugar. Diets high in refined carbs and sugar are linked to more gallstones.", zh: "高黄油酥皮加精制糖。高精制碳水和高糖饮食与胆结石增多有关。" },
      items: [
        { en: "Croissants & pastries", zh: "可颂、酥皮点心" }, { en: "Cakes & cookies", zh: "蛋糕、饼干" }, { en: "Pie crust", zh: "派皮" },
        { en: "Mooncakes", zh: "月饼" }, { en: "Chocolate bars", zh: "巧克力棒" }
      ]
    },
    {
      icon: "fg-takeout", name: { en: "Heavy takeaway meals", zh: "重油外卖" },
      why: { en: "Large portions with hidden oil, cream and fatty broths.", zh: "分量大，暗藏大量油脂、奶油和油腻汤底。" },
      items: [
        { en: "Burgers", zh: "汉堡" }, { en: "Pizza", zh: "披萨" }, { en: "Creamy pasta (Alfredo)", zh: "奶油意面" },
        { en: "Fatty hot pot broth", zh: "油腻火锅汤底" }, { en: "Coconut-cream curry", zh: "椰浆咖喱" }, { en: "Oily stir-fries", zh: "重油爆炒" }
      ]
    },
    {
      icon: "fg-drinks", name: { en: "Drinks & habits", zh: "饮品与习惯" },
      why: { en: "Binge drinking, sugary drinks and big late meals strain the liver and gallbladder.", zh: "酗酒、含糖饮料和深夜大餐会加重肝胆负担。" },
      items: [
        { en: "Binge drinking", zh: "酗酒" }, { en: "Sugary sodas", zh: "含糖汽水" }, { en: "Creamy coffee & bubble tea", zh: "奶油咖啡、奶茶" },
        { en: "Large late-night meals", zh: "深夜大餐" }, { en: "Skipping meals, then overeating", zh: "饿一顿再暴食" }, { en: "Crash diets & long fasts", zh: "节食与长时间禁食" }
      ]
    }
  ],
  enjoy: [
    {
      icon: "fg-veg", name: { en: "Vegetables & leafy greens", zh: "蔬菜与绿叶菜" },
      why: { en: "Fiber and antioxidants. Plant-rich diets are linked to fewer gallstones.", zh: "富含纤维和抗氧化物，以植物为主的饮食与较少胆结石相关。" },
      items: [
        { en: "Spinach & kale", zh: "菠菜、羽衣甘蓝" }, { en: "Broccoli & cabbage", zh: "西兰花、卷心菜" }, { en: "Bok choy", zh: "上海青" },
        { en: "Carrots & beets", zh: "胡萝卜、甜菜根" }, { en: "Artichoke & asparagus", zh: "洋蓟、芦笋" }, { en: "Bell peppers", zh: "彩椒" }, { en: "Zucchini & cucumber", zh: "西葫芦、黄瓜" }
      ]
    },
    {
      icon: "fg-fruit", name: { en: "Fruits", zh: "水果" },
      why: { en: "Vitamin C and fiber. Higher vitamin C intake is linked with lower gallstone risk.", zh: "富含维生素C和纤维，维生素C摄入较多与胆结石风险较低相关。" },
      items: [
        { en: "Oranges & lemons", zh: "橙子、柠檬" }, { en: "Berries", zh: "莓果" }, { en: "Apples & pears", zh: "苹果、梨" },
        { en: "Kiwi", zh: "猕猴桃" }, { en: "Papaya", zh: "木瓜" }, { en: "Melon", zh: "甜瓜" }
      ]
    },
    {
      icon: "fg-grain", name: { en: "Whole grains", zh: "全谷物" },
      why: { en: "Soluble fiber helps bind cholesterol and keeps digestion regular.", zh: "可溶性纤维有助于结合胆固醇，保持消化规律。" },
      items: [
        { en: "Oats", zh: "燕麦" }, { en: "Brown rice", zh: "糙米" }, { en: "Quinoa", zh: "藜麦" },
        { en: "Barley", zh: "大麦" }, { en: "Millet", zh: "小米" }, { en: "Whole-wheat bread", zh: "全麦面包" }
      ]
    },
    {
      icon: "fg-protein", name: { en: "Lean & plant protein", zh: "低脂蛋白与植物蛋白" },
      why: { en: "Satisfying without heavy fat. Steam, bake or poach instead of frying.", zh: "饱腹又不油腻。多蒸、烤、煮，少油炸。" },
      items: [
        { en: "White fish (cod, tilapia)", zh: "白肉鱼（鳕鱼、罗非鱼）" }, { en: "Skinless chicken & turkey", zh: "去皮鸡肉、火鸡肉" }, { en: "Shrimp", zh: "虾" },
        { en: "Egg whites", zh: "蛋白" }, { en: "Tofu & edamame", zh: "豆腐、毛豆" }, { en: "Lentils, chickpeas & beans", zh: "扁豆、鹰嘴豆、各类豆子" }, { en: "Non-fat yogurt", zh: "脱脂酸奶" }
      ]
    },
    {
      icon: "fg-fat", name: { en: "Healthy fats, in small amounts", zh: "少量健康脂肪" },
      why: { en: "A little fat at each meal helps the gallbladder empty regularly. Nuts and olive oil are linked to lower gallstone risk.", zh: "每餐少量脂肪有助于胆囊规律排空。坚果和橄榄油与较低的胆结石风险相关。" },
      items: [
        { en: "Olive oil (1 tsp per meal)", zh: "橄榄油（每餐 1 茶匙）" }, { en: "Avocado (¼)", zh: "牛油果（¼ 个）" }, { en: "Nuts (small handful)", zh: "坚果（一小把）" },
        { en: "Ground flax & chia", zh: "亚麻籽粉、奇亚籽" }, { en: "Salmon (small portion)", zh: "三文鱼（小份）" }
      ]
    },
    {
      icon: "fg-tea", name: { en: "Drinks & seasonings", zh: "饮品与调味" },
      why: { en: "Stay hydrated and flavor food with herbs, not fat. Moderate coffee is linked to fewer gallstones, if it agrees with you.", zh: "多喝水，用香草代替油脂调味。适量咖啡与较少胆结石相关（如身体耐受）。" },
      items: [
        { en: "Water", zh: "白开水" }, { en: "Ginger & chamomile tea", zh: "姜茶、洋甘菊茶" }, { en: "Coffee (moderate, if tolerated)", zh: "咖啡（适量，耐受者）" },
        { en: "Lemon & vinegar", zh: "柠檬、醋" }, { en: "Fresh herbs & garlic", zh: "新鲜香草、大蒜" }, { en: "Turmeric in cooking", zh: "烹饪用姜黄" }
      ]
    }
  ],
  swaps: [
    { from: { en: "Fried chicken", zh: "炸鸡" }, to: { en: "Baked or steamed chicken", zh: "烤鸡或蒸鸡" } },
    { from: { en: "French fries", zh: "薯条" }, to: { en: "Oven-roasted sweet potato", zh: "烤红薯块" } },
    { from: { en: "Cream-sauce pasta", zh: "奶油酱意面" }, to: { en: "Tomato or broth-based sauce", zh: "番茄或清汤底酱汁" } },
    { from: { en: "Ice cream", zh: "冰淇淋" }, to: { en: "Sorbet or frozen non-fat yogurt", zh: "雪葩或冷冻脱脂酸奶" } },
    { from: { en: "Chips", zh: "薯片" }, to: { en: "Air-popped popcorn or rice crackers", zh: "无油爆米花或米饼" } },
    { from: { en: "Butter on toast", zh: "吐司抹黄油" }, to: { en: "Mashed banana or a thin layer of hummus", zh: "香蕉泥或薄抹鹰嘴豆泥" } },
    { from: { en: "Whole-milk latte", zh: "全脂拿铁" }, to: { en: "Skim, oat or soy milk latte", zh: "脱脂奶、燕麦奶或豆浆拿铁" } },
    { from: { en: "Pork belly or ribs", zh: "五花肉或肥排骨" }, to: { en: "Lean pork loin or chicken breast", zh: "猪里脊或鸡胸肉" } },
    { from: { en: "Fatty hot pot broth", zh: "油腻火锅汤底" }, to: { en: "Clear or tomato broth", zh: "清汤或番茄锅底" } },
    { from: { en: "Bacon & eggs", zh: "培根煎蛋" }, to: { en: "Egg-white & veggie omelette", zh: "蔬菜蛋白蛋卷" } }
  ]
};
