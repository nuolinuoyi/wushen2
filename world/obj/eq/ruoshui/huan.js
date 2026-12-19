/* 涤尘环（涤尘套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "涤尘环", desc: "一枚用弱水底的墨玉磨成的指环，环身黑得发亮，对着光看，环内会映出一圈细细的白线，像水面上的月光。戴久了，会渐渐记不清一些从前耿耿于怀的小事，心里反倒轻快起来。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 3233, bj_per: 21 };
this.group_name = "涤尘";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 45, bj_per: 18, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 10900 } : null); };
