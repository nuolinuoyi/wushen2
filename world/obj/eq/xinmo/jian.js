/* 道心剑（道心套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "道心剑", desc: "问天崖心魔劫散尽后留在云端的剑影，不知何时化成了实体。剑身澄澈如水，照得见持剑人颤动的睫毛，也照得见心底最深的那点执念。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 5;
this.prop = { gj: 5920, mz: 2960 };
this.group_name = "道心";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, mz_per: 14, bj_per: 8, hp_per: 8 } : (n >= 2 ? { gj: 1500 } : null); };
