/* 玄都剑（玄都套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "玄都剑", desc: "玄都外城墟井里打捞上来的古剑，剑身上刻着早已无人认得的城徽，握在手里沉得沉稳，仿佛压着一段旧城的余晖。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 4;
this.prop = { gj: 5540, mz: 2770 };
this.group_name = "玄都";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 15, mz_per: 12, bj_per: 6 } : (n >= 2 ? { gj: 1000 } : null); };
