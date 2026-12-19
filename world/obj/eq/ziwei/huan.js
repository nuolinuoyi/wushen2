/* 帝星坠（紫微套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "帝星坠", desc: "一颗拇指大的暗紫色珠子，珠中有一点极亮的白光缓缓游动。它似乎一直在朝北方指着，戴久了，连持有者出手的方向也带上了几分不必回头的笃定。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 1800, bj_per: 14 };
this.group_name = "紫微";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 30, mz_per: 22, bj_per: 16, fy_per: 10 } : (n >= 2 ? { gj: 6000 } : null); };
