/* 忘机履（忘机套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "忘机履", desc: "一双素白的软底布履，履底纳着密密一层芦絮，踩下去柔软无声，落在沙滩上连印子都留得极浅。履面极素，只在鞋口系着一根细细的苇绳，绳头垂着两粒磨圆的水磨石，走路时轻轻相碰，声音小得像水滴。穿着它走过浅滩，连歇在滩上的白鸥都懒得抬眼——这鞋走起来，实在太轻了。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 14050, zj: 9300 };
this.group_name = "忘机";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 64, bj_per: 24, ds_per: 18, hp_per: 16 } : (n >= 2 ? { gj: 31100 } : null); };