/* 问心珠（道心套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "问心珠", desc: "一滴道心凝成的珠子，握在手心冰凉，可看着它时，会生出一股说不清的笃定——你走过的路，都是自己选的。", eq_type: EQUIP_TYPE.RING });
this.grade = 5;
this.prop = { gj: 1776, bj_per: 7 };
this.group_name = "道心";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, mz_per: 14, bj_per: 8, hp_per: 8 } : (n >= 2 ? { gj: 1500 } : null); };
