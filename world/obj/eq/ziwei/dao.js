/* 紫微刀（紫微套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "紫微刀", desc: "一柄刀身泛着淡紫的弯刀，刀背很厚，刀锋却薄得像一层霜。夜里有星时拔出刀来，刀身上会映出天上正中那颗紫星的一点光，握刀的人心会静。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 6;
this.prop = { gj: 5400, mz: 2700 };
this.group_name = "紫微";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 30, mz_per: 22, bj_per: 16, fy_per: 10 } : (n >= 2 ? { gj: 6000 } : null); };
