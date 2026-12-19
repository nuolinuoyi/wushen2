/* 问天剑（问天套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "问天剑", desc: "古道上那位前人留下的佩剑，剑身极朴素，只在剑格上刻着两个小字：「敢问」。剑锋并不如何锋利，可握着它的人抬头看天时，腰会不自觉地挺直。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 6;
this.prop = { gj: 3300, mz: 1650 };
this.group_name = "问天";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 24, mz_per: 16, bj_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 3600 } : null); };
