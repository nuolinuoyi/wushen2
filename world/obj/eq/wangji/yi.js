/* 忘机衣（忘机套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "忘机衣", desc: "一件素白的水袖长衫，衣料中织进了极细的芦絮丝，轻软得走路时衣摆会随水面的风自己起伏，像一捧拢不住的白芦花。衣襟处没有任何缀饰，只在袖口内里用淡墨描了一圈水纹，水纹画得极散，像画到一半人便去看了海鸥。穿在身上，暑天不热，寒天不冷，心里烦躁时垂眼看一看袖口那圈水纹，火气便莫名削去几分。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 28100, max_hp: 226400 };
this.group_name = "忘机";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 64, bj_per: 24, ds_per: 18, hp_per: 16 } : (n >= 2 ? { gj: 31100 } : null); };