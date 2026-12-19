/* 道心履（道心套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "道心履", desc: "据说从天劫云顶上走下来的人，脚上就是这样一双鞋——看起来朴素至极，踩在云上却一步不陷。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 5;
this.prop = { ds: 2960, zj: 1776 };
this.group_name = "道心";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, mz_per: 14, bj_per: 8, hp_per: 8 } : (n >= 2 ? { gj: 1500 } : null); };
