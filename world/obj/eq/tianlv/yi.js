/* 合道衣（合道套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "合道衣", desc: "一件青白相间的法衣，衣上没有任何纹饰，布面平得像一张尚未落笔的纸。穿久了会发现，衣料并不贴肤，风从何处来，它便从何处微微起伏，像与周身的气机合在了一处，不抗拒，也不迎合。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 19000, max_hp: 152000 };
this.group_name = "合道";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 56, bj_per: 24, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 21000 } : null); };
