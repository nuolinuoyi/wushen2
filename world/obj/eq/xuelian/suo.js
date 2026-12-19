/* 血莲索（血莲套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "血莲索", desc: "以血莲的莲茎老丝搓成的软索，通体暗红，甩动时有血珠在索尖凝而不落。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 4;
this.prop = { gj: 3660, mz: 1830 };
this.group_name = "血莲";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, hp_per: 10, bj_per: 6 } : (n >= 2 ? { gj: 800 } : null); };
