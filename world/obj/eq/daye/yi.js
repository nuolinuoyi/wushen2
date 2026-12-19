/* 大冶衣（大冶套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "大冶衣", desc: "一件以炉渣里拣出的细铁鳞缀成的短甲，甲片只有指甲盖大，一片压着一片，密得连火星都钻不进去。穿上它，人像被一层温热的炉壁裹住，明明站在风里，背上却始终是暖的。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 13200, max_hp: 105600 };
this.group_name = "大冶";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 14700 } : null); };
