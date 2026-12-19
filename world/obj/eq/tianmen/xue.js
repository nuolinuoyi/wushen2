/* 踏浪履（渡津套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "踏浪履", desc: "一双草编的渡鞋，鞋底加厚了三层，踩在湿石板上一点也不打滑。走起路来脚底有极轻的「咯吱」声，仿佛还踩着渡口那截会晃的栈桥。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 1850, zj: 1250 };
this.group_name = "渡津";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, ds_per: 12, fy_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 4000 } : null); };
