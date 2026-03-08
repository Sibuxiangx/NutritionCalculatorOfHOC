// 食材营养数据库 - 基于中国食物成分表 (每100g)
// Sources: 中国CDC营养与健康研究所, 薄荷健康, SnapCalorie CN

export interface NutrientInfo {
  name: string;
  aliases: string[];
  caloriesPer100g: number; // kcal
  protein: number; // g per 100g
  fat: number; // g per 100g
  carbs: number; // g per 100g
  category: 'protein' | 'vegetable' | 'staple' | 'condiment' | 'other';
}

export const nutritionDB: Record<string, NutrientInfo> = {
  // ===== 蛋白质类 (Proteins) =====
  "鸡肉": { name: "鸡肉", aliases: ["鸡", "岭南黄", "鸡块", "老鸡块", "老母鸡"], caloriesPer100g: 167, protein: 19.3, fat: 9.4, carbs: 1.3, category: "protein" },
  "鸡胸肉": { name: "鸡胸肉", aliases: ["鸡排", "雪花鸡排"], caloriesPer100g: 115, protein: 24.6, fat: 1.9, carbs: 0.9, category: "protein" },
  "鸡腿": { name: "鸡腿", aliases: ["鸡全腿", "鸡腿肉", "去骨鸡腿肉", "琵琶腿", "鸡丁"], caloriesPer100g: 181, protein: 16.0, fat: 13.0, carbs: 0, category: "protein" },
  "鸡翅": { name: "鸡翅", aliases: ["鸡翅根", "翅根", "翅尖", "鸡翅尖"], caloriesPer100g: 194, protein: 17.4, fat: 11.8, carbs: 4.6, category: "protein" },
  "鸡爪": { name: "鸡爪", aliases: ["凤爪", "鸡脚"], caloriesPer100g: 254, protein: 23.9, fat: 16.4, carbs: 2.7, category: "protein" },
  "鸡蛋": { name: "鸡蛋", aliases: ["蛋", "鸡蛋液", "蛋液", "蛋皮", "蛋饼", "茶叶蛋", "水煮蛋", "卤蛋", "活珠子"], caloriesPer100g: 144, protein: 13.3, fat: 8.8, carbs: 2.8, category: "protein" },
  "鸡米花": { name: "鸡米花", aliases: ["鸡米花"], caloriesPer100g: 223, protein: 15.0, fat: 12.0, carbs: 14.0, category: "protein" },
  "鸡杂": { name: "鸡杂", aliases: ["鸡杂"], caloriesPer100g: 167, protein: 18.0, fat: 8.0, carbs: 4.0, category: "protein" },
  "猪肉": { name: "猪肉", aliases: ["肉丝", "肉片", "调理肉丝", "后座肉", "前夹肉"], caloriesPer100g: 155, protein: 20.3, fat: 6.2, carbs: 1.5, category: "protein" },
  "五花肉": { name: "五花肉", aliases: ["扣肉", "虎皮扣肉", "卤肉"], caloriesPer100g: 395, protein: 14.0, fat: 37.0, carbs: 1.0, category: "protein" },
  "排骨": { name: "排骨", aliases: ["猪排骨", "猪肋排", "猪小排", "大排"], caloriesPer100g: 278, protein: 17.4, fat: 20.4, carbs: 5.8, category: "protein" },
  "肥肠": { name: "肥肠", aliases: ["猪大肠"], caloriesPer100g: 196, protein: 6.9, fat: 18.7, carbs: 0.0, category: "protein" },
  "牛肉": { name: "牛肉", aliases: ["牛腩", "牛霖", "牛胸肉", "调理牛肉片", "黄牛肉", "风干牛肉"], caloriesPer100g: 125, protein: 19.9, fat: 4.2, carbs: 2.0, category: "protein" },
  "牛杂": { name: "牛杂", aliases: [], caloriesPer100g: 172, protein: 19.0, fat: 8.0, carbs: 5.0, category: "protein" },
  "鱼": { name: "鱼", aliases: ["鱼块", "鱼头", "巴沙鱼片", "鱼片", "片片鱼"], caloriesPer100g: 104, protein: 17.7, fat: 2.5, carbs: 2.0, category: "protein" },
  "虾": { name: "虾", aliases: ["河虾", "虾仁", "开背虾", "棒棒虾"], caloriesPer100g: 87, protein: 18.6, fat: 0.8, carbs: 1.0, category: "protein" },
  "烤鸭": { name: "烤鸭", aliases: ["鸭肉", "鸭"], caloriesPer100g: 240, protein: 16.0, fat: 19.0, carbs: 1.5, category: "protein" },
  "香肠": { name: "香肠", aliases: ["烤肠"], caloriesPer100g: 508, protein: 24.1, fat: 40.7, carbs: 11.2, category: "protein" },
  "鸡血": { name: "鸡血", aliases: ["血旺"], caloriesPer100g: 49, protein: 7.8, fat: 0.2, carbs: 4.1, category: "protein" },

  // ===== 蔬菜类 (Vegetables) =====
  "土豆": { name: "土豆", aliases: ["马铃薯", "土豆丝", "土豆块", "土豆片"], caloriesPer100g: 76, protein: 2.0, fat: 0.2, carbs: 17.0, category: "vegetable" },
  "西红柿": { name: "西红柿", aliases: ["番茄", "西红柿块"], caloriesPer100g: 19, protein: 0.9, fat: 0.2, carbs: 3.9, category: "vegetable" },
  "青椒": { name: "青椒", aliases: ["辣椒丝", "尖椒", "红椒"], caloriesPer100g: 22, protein: 1.0, fat: 0.2, carbs: 4.6, category: "vegetable" },
  "菠菜": { name: "菠菜", aliases: [], caloriesPer100g: 24, protein: 2.6, fat: 0.3, carbs: 3.6, category: "vegetable" },
  "莴笋": { name: "莴笋", aliases: ["莴笋丝", "莴笋片"], caloriesPer100g: 14, protein: 1.0, fat: 0.1, carbs: 2.8, category: "vegetable" },
  "芹菜": { name: "芹菜", aliases: ["西芹", "香芹"], caloriesPer100g: 16, protein: 0.7, fat: 0.1, carbs: 3.4, category: "vegetable" },
  "胡萝卜": { name: "胡萝卜", aliases: ["胡萝卜丝", "胡萝卜丁", "胡萝卜片"], caloriesPer100g: 41, protein: 0.9, fat: 0.2, carbs: 9.6, category: "vegetable" },
  "花菜": { name: "花菜", aliases: ["菜花"], caloriesPer100g: 24, protein: 2.1, fat: 0.2, carbs: 4.6, category: "vegetable" },
  "西兰花": { name: "西兰花", aliases: [], caloriesPer100g: 34, protein: 4.1, fat: 0.6, carbs: 4.3, category: "vegetable" },
  "青菜": { name: "青菜", aliases: ["小白菜", "菜心", "青菜心"], caloriesPer100g: 15, protein: 1.5, fat: 0.3, carbs: 2.2, category: "vegetable" },
  "上海青": { name: "上海青", aliases: [], caloriesPer100g: 15, protein: 1.3, fat: 0.2, carbs: 2.4, category: "vegetable" },
  "春菜": { name: "春菜", aliases: [], caloriesPer100g: 17, protein: 1.2, fat: 0.2, carbs: 3.1, category: "vegetable" },
  "毛白菜": { name: "毛白菜", aliases: [], caloriesPer100g: 14, protein: 1.3, fat: 0.1, carbs: 2.4, category: "vegetable" },
  "白菜": { name: "白菜", aliases: ["大白菜", "娃娃菜"], caloriesPer100g: 14, protein: 1.0, fat: 0.1, carbs: 2.8, category: "vegetable" },
  "木耳": { name: "木耳", aliases: ["黑木耳", "木耳丝", "玉耳"], caloriesPer100g: 27, protein: 1.5, fat: 0.2, carbs: 6.0, category: "vegetable" },
  "豆芽": { name: "豆芽", aliases: ["绿豆芽", "黄豆芽"], caloriesPer100g: 18, protein: 2.1, fat: 0.1, carbs: 2.9, category: "vegetable" },
  "黄瓜": { name: "黄瓜", aliases: [], caloriesPer100g: 15, protein: 0.7, fat: 0.2, carbs: 2.9, category: "vegetable" },
  "笋": { name: "笋", aliases: ["笋子", "笋丝", "竹笋", "清水笋丝", "麻笋"], caloriesPer100g: 21, protein: 2.6, fat: 0.2, carbs: 3.6, category: "vegetable" },
  "油麦菜": { name: "油麦菜", aliases: [], caloriesPer100g: 15, protein: 1.4, fat: 0.4, carbs: 2.1, category: "vegetable" },
  "菜苔": { name: "菜苔", aliases: ["菜薹"], caloriesPer100g: 20, protein: 1.8, fat: 0.3, carbs: 3.2, category: "vegetable" },
  "荠菜": { name: "荠菜", aliases: [], caloriesPer100g: 36, protein: 2.9, fat: 0.4, carbs: 6.2, category: "vegetable" },
  "萝卜": { name: "萝卜", aliases: ["白萝卜", "萝卜丝"], caloriesPer100g: 21, protein: 0.9, fat: 0.1, carbs: 4.2, category: "vegetable" },
  "南瓜": { name: "南瓜", aliases: ["南瓜块"], caloriesPer100g: 22, protein: 0.7, fat: 0.1, carbs: 5.3, category: "vegetable" },
  "茄子": { name: "茄子", aliases: [], caloriesPer100g: 21, protein: 1.1, fat: 0.2, carbs: 4.5, category: "vegetable" },
  "芋头": { name: "芋头", aliases: ["芋儿", "香芋"], caloriesPer100g: 79, protein: 2.2, fat: 0.2, carbs: 18.1, category: "vegetable" },
  "海带": { name: "海带", aliases: ["海带丝"], caloriesPer100g: 12, protein: 1.2, fat: 0.1, carbs: 2.1, category: "vegetable" },
  "蘑菇": { name: "蘑菇", aliases: ["香菇", "鹿茸菇", "竹荪"], caloriesPer100g: 26, protein: 2.7, fat: 0.1, carbs: 5.2, category: "vegetable" },
  "梅干菜": { name: "梅干菜", aliases: ["梅菜"], caloriesPer100g: 62, protein: 3.7, fat: 0.5, carbs: 11.8, category: "vegetable" },
  "酸菜": { name: "酸菜", aliases: ["小叶酸菜"], caloriesPer100g: 22, protein: 2.0, fat: 0.3, carbs: 3.3, category: "vegetable" },
  "洋葱": { name: "洋葱", aliases: ["洋葱圈"], caloriesPer100g: 39, protein: 1.1, fat: 0.2, carbs: 9.0, category: "vegetable" },
  "菠萝": { name: "菠萝", aliases: [], caloriesPer100g: 44, protein: 0.5, fat: 0.1, carbs: 10.8, category: "vegetable" },
  "木瓜": { name: "木瓜", aliases: [], caloriesPer100g: 27, protein: 0.4, fat: 0.1, carbs: 6.2, category: "vegetable" },
  "外婆菜": { name: "外婆菜", aliases: [], caloriesPer100g: 50, protein: 2.0, fat: 2.5, carbs: 5.0, category: "vegetable" },
  "雪菜": { name: "雪菜", aliases: ["雪菜肉丝"], caloriesPer100g: 28, protein: 2.3, fat: 0.4, carbs: 4.5, category: "vegetable" },
  "蚕豆": { name: "蚕豆", aliases: ["豆米"], caloriesPer100g: 104, protein: 8.8, fat: 0.4, carbs: 17.6, category: "vegetable" },
  "毛豆": { name: "毛豆", aliases: [], caloriesPer100g: 131, protein: 13.1, fat: 5.0, carbs: 10.5, category: "vegetable" },
  "香椿": { name: "香椿", aliases: [], caloriesPer100g: 47, protein: 1.7, fat: 0.4, carbs: 10.9, category: "vegetable" },
  "玉米": { name: "玉米", aliases: ["玉米块"], caloriesPer100g: 112, protein: 4.0, fat: 1.2, carbs: 22.8, category: "vegetable" },

  // ===== 豆制品 (Bean Products) =====
  "豆腐": { name: "豆腐", aliases: ["嫩豆腐", "老豆腐"], caloriesPer100g: 73, protein: 8.1, fat: 3.7, carbs: 2.8, category: "protein" },
  "香干": { name: "香干", aliases: ["豆干", "方干", "白干"], caloriesPer100g: 147, protein: 16.2, fat: 7.4, carbs: 4.9, category: "protein" },
  "腐竹": { name: "腐竹", aliases: [], caloriesPer100g: 461, protein: 44.6, fat: 21.7, carbs: 22.3, category: "protein" },
  "千张": { name: "千张", aliases: ["千张丝", "豆腐皮"], caloriesPer100g: 204, protein: 24.5, fat: 8.4, carbs: 8.4, category: "protein" },
  "面筋": { name: "面筋", aliases: [], caloriesPer100g: 141, protein: 23.5, fat: 0.5, carbs: 12.3, category: "protein" },
  "鸡蛋干": { name: "鸡蛋干", aliases: [], caloriesPer100g: 140, protein: 11.0, fat: 8.5, carbs: 5.0, category: "protein" },

  // ===== 主食类 (Staples) =====
  "米饭": { name: "米饭", aliases: ["大米", "白米饭", "杂粮饭"], caloriesPer100g: 116, protein: 2.6, fat: 0.3, carbs: 25.6, category: "staple" },
  "米线": { name: "米线", aliases: [], caloriesPer100g: 107, protein: 2.0, fat: 0.1, carbs: 25.0, category: "staple" },
  "面条": { name: "面条", aliases: ["手擀面", "手工面", "挂面", "拌面", "热干面"], caloriesPer100g: 137, protein: 4.5, fat: 0.6, carbs: 28.5, category: "staple" },
  "馒头": { name: "馒头", aliases: [], caloriesPer100g: 223, protein: 7.0, fat: 1.1, carbs: 47.0, category: "staple" },
  "油条": { name: "油条", aliases: ["大油条"], caloriesPer100g: 386, protein: 6.9, fat: 17.6, carbs: 51.0, category: "staple" },
  "包子": { name: "包子", aliases: ["汤包", "鸡汁汤包", "鸡包", "奶黄鸡包"], caloriesPer100g: 227, protein: 7.2, fat: 4.8, carbs: 39.6, category: "staple" },
  "花卷": { name: "花卷", aliases: [], caloriesPer100g: 211, protein: 6.9, fat: 1.5, carbs: 43.7, category: "staple" },
  "粥": { name: "粥", aliases: ["白米粥", "豆粥", "小米粥", "小米南瓜粥"], caloriesPer100g: 46, protein: 1.1, fat: 0.3, carbs: 9.8, category: "staple" },
  "饭团": { name: "饭团", aliases: ["粢饭糕"], caloriesPer100g: 168, protein: 3.5, fat: 2.5, carbs: 34.0, category: "staple" },
  "烧麦": { name: "烧麦", aliases: ["手工烧麦"], caloriesPer100g: 186, protein: 5.5, fat: 4.3, carbs: 32.0, category: "staple" },
  "蒸饺": { name: "蒸饺", aliases: ["荠菜鲜肉蒸饺"], caloriesPer100g: 198, protein: 8.2, fat: 5.6, carbs: 29.5, category: "staple" },
  "春卷": { name: "春卷", aliases: ["手工春卷"], caloriesPer100g: 262, protein: 5.5, fat: 13.0, carbs: 32.0, category: "staple" },
  "蛋饼": { name: "蛋饼", aliases: [], caloriesPer100g: 244, protein: 8.0, fat: 11.0, carbs: 28.5, category: "staple" },
  "馄饨": { name: "馄饨", aliases: ["鸡汤馄饨", "荠菜馄饨"], caloriesPer100g: 145, protein: 5.5, fat: 3.0, carbs: 24.0, category: "staple" },
  "馅饼": { name: "馅饼", aliases: ["牛肉饼", "萝卜丝馅饼", "牛肉盒"], caloriesPer100g: 252, protein: 7.5, fat: 10.0, carbs: 34.0, category: "staple" },
  "元宵": { name: "元宵", aliases: ["赤豆糊元宵"], caloriesPer100g: 311, protein: 5.3, fat: 8.0, carbs: 55.0, category: "staple" },
  "松糕": { name: "松糕", aliases: [], caloriesPer100g: 238, protein: 4.0, fat: 3.5, carbs: 49.0, category: "staple" },
  "粉丝": { name: "粉丝", aliases: ["龙口粉丝"], caloriesPer100g: 338, protein: 0.5, fat: 0.1, carbs: 83.7, category: "staple" },
  "蒸肉米粉": { name: "蒸肉米粉", aliases: ["米粉"], caloriesPer100g: 340, protein: 7.0, fat: 1.0, carbs: 77.0, category: "staple" },
  "红薯": { name: "红薯", aliases: ["黄心红薯", "地瓜", "红薯块"], caloriesPer100g: 86, protein: 1.6, fat: 0.1, carbs: 20.1, category: "staple" },
  "红枣": { name: "红枣", aliases: [], caloriesPer100g: 264, protein: 3.2, fat: 0.5, carbs: 67.8, category: "staple" },

  // ===== 调味品/油脂类 (Condiments/Oils) =====
  "大豆油": { name: "大豆油", aliases: ["食用油", "起酥油", "植物油"], caloriesPer100g: 884, protein: 0, fat: 99.9, carbs: 0, category: "condiment" },
  "牛油": { name: "牛油", aliases: ["黄油"], caloriesPer100g: 884, protein: 0, fat: 99.8, carbs: 0, category: "condiment" },
  "芝麻香油": { name: "芝麻香油", aliases: ["芝麻油", "香油"], caloriesPer100g: 898, protein: 0, fat: 99.7, carbs: 0, category: "condiment" },
  "鸡油": { name: "鸡油", aliases: ["鸡油料"], caloriesPer100g: 884, protein: 0, fat: 99.0, carbs: 0, category: "condiment" },
  "酱油": { name: "酱油", aliases: ["生抽", "老抽", "味极鲜", "味极鲜酱油", "豉油"], caloriesPer100g: 67, protein: 5.6, fat: 0.1, carbs: 10.5, category: "condiment" },
  "醋": { name: "醋", aliases: ["陈醋", "酿造食醋"], caloriesPer100g: 18, protein: 0.1, fat: 0, carbs: 4.9, category: "condiment" },
  "白砂糖": { name: "白砂糖", aliases: ["糖", "冰糖"], caloriesPer100g: 400, protein: 0, fat: 0, carbs: 99.9, category: "condiment" },
  "盐": { name: "盐", aliases: ["食盐"], caloriesPer100g: 0, protein: 0, fat: 0, carbs: 0, category: "condiment" },
  "淀粉": { name: "淀粉", aliases: ["玉米淀粉", "水淀粉", "生粉"], caloriesPer100g: 345, protein: 0.3, fat: 0.1, carbs: 85.0, category: "condiment" },
  "蚝油": { name: "蚝油", aliases: [], caloriesPer100g: 108, protein: 1.4, fat: 0.2, carbs: 24.0, category: "condiment" },
  "鸡精": { name: "鸡精", aliases: ["鸡粉"], caloriesPer100g: 188, protein: 10.0, fat: 0.5, carbs: 36.6, category: "condiment" },
  "蒜": { name: "蒜", aliases: ["蒜末", "蒜子", "蒜蓉", "蒜花", "蒜蓉酱"], caloriesPer100g: 126, protein: 4.5, fat: 0.2, carbs: 27.6, category: "condiment" },
  "姜": { name: "姜", aliases: ["生姜", "姜片"], caloriesPer100g: 41, protein: 1.3, fat: 0.6, carbs: 7.6, category: "condiment" },
  "葱": { name: "葱", aliases: ["香葱", "大葱", "葱花", "京葱", "青蒜", "蒜花", "青蒜花", "火葱"], caloriesPer100g: 27, protein: 1.7, fat: 0.3, carbs: 5.0, category: "condiment" },
  "辣椒": { name: "辣椒", aliases: ["干红椒", "小米辣", "泡小米辣", "鲜红小米辣", "泡椒", "剁椒"], caloriesPer100g: 32, protein: 1.3, fat: 0.4, carbs: 5.4, category: "condiment" },
  "花椒": { name: "花椒", aliases: ["藤椒油", "藤椒"], caloriesPer100g: 258, protein: 6.7, fat: 8.9, carbs: 36.7, category: "condiment" },
  "番茄酱": { name: "番茄酱", aliases: [], caloriesPer100g: 82, protein: 1.9, fat: 0.2, carbs: 18.4, category: "condiment" },
  "豆瓣酱": { name: "豆瓣酱", aliases: ["郫县豆瓣"], caloriesPer100g: 131, protein: 9.4, fat: 3.4, carbs: 14.6, category: "condiment" },
  "花生米": { name: "花生米", aliases: ["花生"], caloriesPer100g: 567, protein: 24.8, fat: 44.3, carbs: 21.7, category: "condiment" },
  "白芝麻": { name: "白芝麻", aliases: ["芝麻", "熟白芝麻"], caloriesPer100g: 578, protein: 21.2, fat: 52.0, carbs: 11.7, category: "condiment" },
  "红油": { name: "红油", aliases: ["麻辣油", "冒菜红油", "拌菜红油", "糊辣油", "辣椒油"], caloriesPer100g: 700, protein: 0.5, fat: 75.0, carbs: 5.0, category: "condiment" },
  "香菜": { name: "香菜", aliases: ["芫荽"], caloriesPer100g: 31, protein: 1.8, fat: 0.4, carbs: 5.9, category: "condiment" },

  // ===== 其他类 (Others) =====
  "豆浆": { name: "豆浆", aliases: ["豆浆粉"], caloriesPer100g: 31, protein: 1.8, fat: 0.7, carbs: 4.8, category: "other" },
  "牛奶": { name: "牛奶", aliases: ["全脂牛奶"], caloriesPer100g: 54, protein: 3.0, fat: 3.2, carbs: 3.4, category: "other" },
  "椰乳": { name: "椰乳", aliases: ["生椰乳", "椰浆"], caloriesPer100g: 120, protein: 1.0, fat: 10.0, carbs: 6.0, category: "other" },
  "红茶": { name: "红茶", aliases: ["茶包", "红茶包"], caloriesPer100g: 1, protein: 0, fat: 0, carbs: 0.3, category: "other" },
  "红豆": { name: "红豆", aliases: ["赤豆"], caloriesPer100g: 309, protein: 20.2, fat: 0.6, carbs: 55.7, category: "other" },
  "小米": { name: "小米", aliases: [], caloriesPer100g: 361, protein: 9.0, fat: 3.1, carbs: 73.5, category: "other" },
  "黄豆": { name: "黄豆", aliases: ["大豆"], caloriesPer100g: 390, protein: 35.0, fat: 16.0, carbs: 34.2, category: "other" },
  "水": { name: "水", aliases: ["纯净水", "白开水", "农夫山泉水", "直饮水", "温开水", "开水"], caloriesPer100g: 0, protein: 0, fat: 0, carbs: 0, category: "other" },

  // ===== 调味酱料（预制）=====
  "宫保鸡丁调味酱": { name: "宫保鸡丁调味酱", aliases: [], caloriesPer100g: 120, protein: 2.0, fat: 5.0, carbs: 16.0, category: "condiment" },
  "鱼香风味酱": { name: "鱼香风味酱", aliases: [], caloriesPer100g: 130, protein: 2.5, fat: 6.0, carbs: 15.0, category: "condiment" },
  "麻婆豆腐料": { name: "麻婆豆腐料", aliases: [], caloriesPer100g: 145, protein: 3.0, fat: 8.0, carbs: 14.0, category: "condiment" },
  "糖醋汁": { name: "糖醋汁", aliases: [], caloriesPer100g: 78, protein: 1.0, fat: 0.5, carbs: 17.0, category: "condiment" },
  "口水鸡底料": { name: "口水鸡底料", aliases: [], caloriesPer100g: 210, protein: 3.0, fat: 15.0, carbs: 12.0, category: "condiment" },
  "小炒黄牛肉汁": { name: "小炒黄牛肉汁", aliases: [], caloriesPer100g: 95, protein: 2.0, fat: 4.0, carbs: 12.0, category: "condiment" },
  "蒸肉酱": { name: "蒸肉酱", aliases: [], caloriesPer100g: 180, protein: 5.0, fat: 12.0, carbs: 10.0, category: "condiment" },
  "冒烤鸭底料": { name: "冒烤鸭底料", aliases: [], caloriesPer100g: 110, protein: 2.0, fat: 6.0, carbs: 11.0, category: "condiment" },
  "金汤": { name: "金汤", aliases: ["酸菜鱼金汤"], caloriesPer100g: 55, protein: 1.5, fat: 2.5, carbs: 6.5, category: "condiment" },
  "卤料": { name: "卤料", aliases: ["卤油"], caloriesPer100g: 95, protein: 2.0, fat: 5.0, carbs: 10.0, category: "condiment" },
  "调味酱": { name: "调味酱", aliases: ["调味汁", "豉油汁", "葱油", "炒菜基料"], caloriesPer100g: 90, protein: 2.0, fat: 4.0, carbs: 11.0, category: "condiment" },
};

// 烹饪方式热量调整系数
export type CookingMethod = '炒' | '蒸' | '炸' | '炖' | '煮' | '烤' | '卤' | '凉拌' | '烫';

export const cookingMethodAdjustments: Record<CookingMethod, { label: string; multiplier: number; description: string }> = {
  '炒': { label: '炒 (Stir-fry)', multiplier: 1.08, description: '油温炒制，吸油约5-10%' },
  '蒸': { label: '蒸 (Steam)', multiplier: 1.0, description: '蒸制，热量基本不变' },
  '炸': { label: '炸 (Deep-fry)', multiplier: 1.30, description: '油炸，吸油约20-50%' },
  '炖': { label: '炖 (Stew)', multiplier: 1.05, description: '炖煮，少量油脂' },
  '煮': { label: '煮 (Boil)', multiplier: 1.02, description: '水煮，热量基本不变' },
  '烤': { label: '烤 (Grill)', multiplier: 0.95, description: '烤制，脂肪有所流失' },
  '卤': { label: '卤 (Braise)', multiplier: 1.10, description: '卤制，吸收卤汁热量' },
  '凉拌': { label: '凉拌 (Cold)', multiplier: 1.05, description: '凉拌，少量调味油' },
  '烫': { label: '烫 (Blanch)', multiplier: 1.02, description: '汆烫，热量基本不变' },
};
