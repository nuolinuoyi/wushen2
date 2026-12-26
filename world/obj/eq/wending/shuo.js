/* 问鼎槊（问鼎套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "问鼎槊", desc: "一杆沉重到近乎不讲理的长槊，槊杆有婴儿手臂粗，是拿整根沉水铜木削成，杆身沉得发乌，一节节缠着浸过桐油的粗麻。槊头不是寻常的尖刃，而是一尊巴掌大的三足小鼎，鼎腹实心，鼎足朝前分作三叉，看着钝，分量却全在鼎腹那一点上。挥动起来风声极闷，不像兵刃破风，倒像有人抬着一口小鼎，一步一步走在半空里。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 6;
this.prop = { gj: 32500, mz: 16250 };
this.group_name = "问鼎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 70, bj_per: 26, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 36000 } : null); };