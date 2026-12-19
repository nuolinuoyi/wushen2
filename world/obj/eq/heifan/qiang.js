/* 黑帆枪（黑帆套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "杆", name: "黑帆枪", desc: "船桅改制的长枪，枪杆被海风吹得乌黑发亮，枪头淬过海沉铁，一枪刺出带着咸腥海风。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.STAFF });
this.grade = 3;
this.prop = { gj: 1396, mz: 698 };
this.group_name = "黑帆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 10, hp_per: 8 } : (n >= 2 ? { gj: 300 } : null); };
