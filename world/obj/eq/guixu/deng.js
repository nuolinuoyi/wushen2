/* 归墟灯（归真套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "盏", name: "归墟灯", desc: "一盏拳头大的旧铜灯，灯座铸成一朵将开未开的莲，灯罩上蒙着一层擦不掉的暗，里面却终年亮着一点豆大的火。把它托在掌上，那点火苗会自己朝人心口的方向偏一偏，像是认得路，知道该往哪儿照。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 6;
this.prop = { gj: 10800, mz: 5400 };
this.group_name = "归真";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 20, mz_per: 22, hp_per: 15 } : (n >= 2 ? { gj: 12200 } : null); };
