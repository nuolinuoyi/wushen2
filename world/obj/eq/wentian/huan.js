/* 问心珠（问天套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "问心珠", desc: "一颗温润的白玉珠，珠里有一缕极淡的灰在缓缓游动，像一小缕没散尽的烟。握住它时，那些说不出口的话会先在掌心里安静下来。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 1100, bj_per: 10 };
this.group_name = "问天";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 24, mz_per: 16, bj_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 3600 } : null); };
