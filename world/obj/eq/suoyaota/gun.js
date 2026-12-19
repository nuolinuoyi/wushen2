/* 镇塔棍（镇塔套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "镇塔棍", desc: "锁妖塔里卸下来的一截镇塔锁链，重铸成一根乌沉沉的铁棍，棍身还留着半圈清晰的符文。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 4;
this.prop = { gj: 2140, mz: 1070 };
this.group_name = "镇塔";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, hp_per: 10 } : (n >= 2 ? { fy: 700 } : null); };
