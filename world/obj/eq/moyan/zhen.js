/* 墨羽针（墨韵套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "囊", name: "墨羽针", desc: "一囊漆黑的细针，针尾缀着墨色鸦羽，出自玄丘墨魇里被墨浸透的旧书页间。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 3;
this.prop = { gj: 2860, mz: 1430 };
this.group_name = "墨韵";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 12 } : (n >= 2 ? { mz: 500 } : null); };
