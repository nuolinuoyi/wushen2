/* 长明佩（玉阙套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "长明佩", desc: "一枚暖玉雕成的宫灯坠子，玉心里封着一粒豆大的灯火。无论夜多深，凑近了总能看见那点火苗轻轻晃一下。", eq_type: EQUIP_TYPE.RING });
this.grade = 5;
this.prop = { gj: 533, bj_per: 8 };
this.group_name = "玉阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 19, mz_per: 14, bj_per: 8, fy_per: 10 } : (n >= 2 ? { gj: 1600 } : null); };
