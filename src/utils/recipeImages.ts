// Fuzzy match: exact → strip parens → strip digits → prefix → reverse prefix
const imageFiles: string[] = [
  '傲椒风味翅尖.png',
  '奥尔良鸡翅（儿童餐版）.jpg',
  '白菜炖豆腐.jpg',
  '白米粥.png',
  '白切鸡.png',
  '棒棒虾.png',
  '包子.png',
  '菠菜蛋皮丝.jpg',
  '菠萝咕咾肉.png',
  '菠萝咕咾肉时蔬饭.jpg',
  '蚕豆炒鸡蛋.jpg',
  '茶叶蛋.png',
  '赤豆糊元宵.png',
  '葱油拌面.png',
  '葱油菜苔.png',
  '葱油菜心.jpg',
  '葱油鸡.png',
  '粗粮盒.png',
  '大大大块牛腩面.png',
  '大排面.png',
  '大盘肥肠鸡手工面.png',
  '蛋饼.png',
  '剁椒木耳炒鸡蛋.jpg',
  '剁椒鱼头（白鲢鱼头版）.png',
  '剁椒鱼头（草鱼头版）.png',
  '番茄鸡蛋面.jpg',
  '饭团.png',
  '饭团2.png',
  '饭团3.png',
  '肥肠鸡.jpg',
  '肥西老母鸡汤.png',
  '肥西老母鸡汤面.png',
  '粉蒸肉.png',
  '风干牛肉蒸白干.jpg',
  '凤凰蛋(活珠子).jpg',
  '凤爪蒸豆米.png',
  '宫保鸡丁.png',
  '贵州风味辣子鸡.png',
  '嗨嗨锅（番茄肥牛锅）.png',
  '嗨嗨锅（泡椒鸡米花米线）.png',
  '嗨嗨锅（酸菜鱼米线）.png',
  '嗨嗨锅（鲜蔬锅）.png',
  '嗨嗨桶（红油串串）.png',
  '嗨嗨桶（炸物桶）.png',
  '红烧茄子.jpg',
  '红烧鱼块.png',
  '胡萝卜炒鸡蛋.jpg',
  '胡萝卜炒木耳.jpg',
  '胡萝卜炒肉片.jpg',
  '胡萝卜牛肉.png',
  '花卷.png',
  '鸡笼香柠檬茶.png',
  '鸡肉洋葱圈.png',
  '鸡汤娃娃菜.jpg',
  '鸡血汤.png',
  '鸡汁辣糊汤.png',
  '鸡汁辣鱼.png',
  '鸡汁汤包.png',
  '荠菜鲜肉蒸饺.png',
  '家常土豆片.jpg',
  '家常小炒.jpg',
  '酱椒蒜香片片鱼.png',
  '酱香小河虾.jpg',
  '酱蒸白干.png',
  '酱蒸豆腐.jpg',
  '浇汁西兰花.jpg',
  '金汤酸菜鱼.png',
  '金汤酸菜鱼（大份）.png',
  '烤肠.png',
  '口水鸡.png',
  '老鸡扬米面.png',
  '老面小笼包.png',
  '凉拌莴笋丝.jpg',
  '卤翅根.png',
  '卤大排.png',
  '卤方干.png',
  '卤鸡腿.png',
  '卤鸡爪.png',
  '麻辣鸡块.jpg',
  '麻婆豆腐.jpg',
  '馒头.png',
  '馒头2.png',
  '馒头3.png',
  '馒头4.png',
  '馒头5.png',
  '毛豆烧土鸡.png',
  '冒烤鸭.png',
  '梅菜扣肉.png',
  '梅干菜凤爪翅.jpg',
  '米饭.png',
  '秘汁卤肉饭.png',
  '蜜汁南瓜.jpg',
  '奶黄鸡包.png',
  '柠檬凤爪.jpg',
  '牛肉盒.png',
  '农家小炒肉(鸡蛋干版本).png',
  '农家小炒肉（玉耳版本）.png',
  '农家蒸蛋.jpg',
  '浓香整块鸡汤面.png',
  '苹果山楂红茶.png',
  '芹菜炒香干.jpg',
  '芹菜香干炒肉丝.jpg',
  '青椒炒豆芽.jpg',
  '青椒炒鸡蛋.jpg',
  '清炒菜心.jpg',
  '清炒春菜.jpg',
  '清炒毛白菜.jpg',
  '清炒青菜.jpg',
  '清炒莴笋片.jpg',
  '清炒西兰花.jpg',
  '清炒油麦菜.jpg',
  '热奶茶.png',
  '肉饼蒸蛋.png',
  '三色虾仁.jpg',
  '砂锅番茄米线.png',
  '砂锅腐竹.png',
  '砂锅荠菜鲜肉馄饨.png',
  '砂锅木瓜.png',
  '砂锅牛杂煲.png',
  '砂锅泡椒鸡米花米线.png',
  '砂锅三鲜豆腐.png',
  '砂锅酸菜鱼.png',
  '砂锅蒜蓉粉丝虾.png',
  '砂锅盐焗鸡.png',
  '砂锅原味鸡汤米线.png',
  '什锦蛋炒饭.png',
  '生炒上海青.jpg',
  '生炸大鸡腿.png',
  '手工春卷.png',
  '手工烧麦.png',
  '手枪大鸡腿.jpg',
  '水煮蛋.png',
  '松糕.png',
  '酥皮萝卜丝馅饼.png',
  '素面.png',
  '酸菜肥肠煲.png',
  '酸辣海带丝.jpg',
  '酸辣土豆丝.jpg',
  '蒜泥菠菜.jpg',
  '蒜蓉粉丝虾.png',
  '蒜蓉娃娃菜.jpg',
  '笋子鸡丁盖饭.png',
  '笋子烧肉.png',
  '糖醋排骨.jpg',
  '糖糕.png',
  '特色鸡汤馄饨.png',
  '特色热干面.png',
  '土豆牛腩.png',
  '外婆菜炒鸡蛋.png',
  '莴笋丝炒鸡蛋.jpg',
  '西红柿炒鸡蛋.jpg',
  '西芹花生米.jpg',
  '虾仁蒸鸡蛋.jpg',
  '现熬豆粥.png',
  '现熬豆粥2.png',
  '现炸大油条.png',
  '香肠蒸豆米.png',
  '香椿炒鸡蛋.jpg',
  '香脆木耳.jpg',
  '香脆薯饼.png',
  '香菇鸡汤面.png',
  '香辣鸡丁拌面.png',
  '香辣鸡杂.jpg',
  '香辣牛肉面.png',
  '香辣血旺.png',
  '香酥鸡米花.png',
  '香酥牛肉饼.png',
  '香芋地瓜丸.png',
  '香芋蒸排骨.png',
  '小炒河虾.png',
  '小炒花菜.jpg',
  '小炒黄牛肉（青蒜段版）.png',
  '小炒黄牛肉（香芹段版）.jpg',
  '小炒鸡丁.jpg',
  '小炒面筋.png',
  '小炒香干.jpg',
  '小米南瓜粥.png',
  '心形鸡排.png',
  '雪菜肉丝面.png',
  '油渣大白菜.jpg',
  '鱼香肉丝.png',
  '鱼香肉丝盖饭.png',
  '芋儿鸡.jpg',
  '原味豆浆（冲调版）.png',
  '原味豆浆（现磨版）.png',
  '杂粮饭.png',
  '炸鸡排.png',
  '炸鸡腿.png',
  '炸鸡腿时蔬面.png',
  '竹荪鹿茸菇鸡汤.png',
  '竹笋蒸鸡翅.jpg',
  '粢饭糕.png',
];

// Strip extension from filename
function stripExt(filename: string): string {
  return filename.replace(/\.(png|jpg|jpeg|gif|webp)$/i, '');
}

// Strip parenthetical suffixes: "小炒黄牛肉（青蒜段版）" → "小炒黄牛肉"
function stripParens(name: string): string {
  return name.replace(/[（(][^）)]*[）)]/g, '').trim();
}

// Strip trailing digits: "馒头2" → "馒头"
function stripTrailingDigits(name: string): string {
  return name.replace(/\d+$/, '').trim();
}

// Build lookup map: recipe name → image path
const imageMap = new Map<string, string>();

// Pre-process: create an index of stripped image names → filename
const imageIndex: Array<{ raw: string; stripped: string; strippedParens: string; strippedDigits: string }> = [];
for (const file of imageFiles) {
  const raw = stripExt(file);
  imageIndex.push({
    raw,
    stripped: raw,
    strippedParens: stripParens(raw),
    strippedDigits: stripTrailingDigits(stripParens(raw)),
  });
}

/**
 * Find the best matching image for a recipe name.
 * Returns the image path (e.g., "/images/西红柿炒鸡蛋.jpg") or undefined.
 */
export function getRecipeImage(recipeName: string): string | undefined {
  // Check cache
  if (imageMap.has(recipeName)) {
    return imageMap.get(recipeName);
  }

  // 1. Exact match
  for (const entry of imageIndex) {
    if (entry.raw === recipeName) {
      const path = `/images/${imageFiles[imageIndex.indexOf(entry)]}`;
      imageMap.set(recipeName, path);
      return path;
    }
  }

  // 2. Image name (with parens stripped) matches recipe name exactly
  for (let i = 0; i < imageIndex.length; i++) {
    if (imageIndex[i].strippedParens === recipeName) {
      const path = `/images/${imageFiles[i]}`;
      imageMap.set(recipeName, path);
      return path;
    }
  }

  // 3. Recipe name matches image name with digits stripped
  for (let i = 0; i < imageIndex.length; i++) {
    if (imageIndex[i].strippedDigits === recipeName) {
      const path = `/images/${imageFiles[i]}`;
      imageMap.set(recipeName, path);
      return path;
    }
  }

  // 4. Image filename starts with recipe name (e.g., recipe "剁椒鱼头" matches "剁椒鱼头（白鲢鱼头版）.png")
  for (let i = 0; i < imageIndex.length; i++) {
    if (imageIndex[i].raw.startsWith(recipeName)) {
      const path = `/images/${imageFiles[i]}`;
      imageMap.set(recipeName, path);
      return path;
    }
  }

  // 5. Recipe name starts with image name (e.g., recipe "清炒莴笋片" matches "清炒莴笋片.jpg")
  for (let i = 0; i < imageIndex.length; i++) {
    if (recipeName.startsWith(imageIndex[i].raw)) {
      const path = `/images/${imageFiles[i]}`;
      imageMap.set(recipeName, path);
      return path;
    }
  }

  // No match
  imageMap.set(recipeName, '');
  return undefined;
}
