/* 霜骸刀（霜骸套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "霜骸刀", desc: "以将军冢出土的寒铁锻成的弯刀，刀背嵌着一段霜骨，出鞘时刀身上会凝出薄薄一层白霜。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 4;
this.prop = { gj: 4540, mz: 2270 };
this.group_name = "霜骸";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, bj_per: 6 } : (n >= 2 ? { fy: 900 } : null); };
