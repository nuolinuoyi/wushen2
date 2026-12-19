/* 泛槎履（泛槎套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "泛槎履", desc: "一双底子纳了七层旧缆绳的布鞋，鞋面被潮气染成灰白，鞋带上还系着两个早已褪色的平安结。踩在虚海之上不沉不陷，仿佛脚下永远有一块看不见的船板托着。走久了，脚底会生出一种稳稳当当的安心。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 3300, zj: 2200 };
this.group_name = "泛槎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 36, ds_per: 14, fy_per: 14, hp_per: 12 } : (n >= 2 ? { gj: 7400 } : null); };
