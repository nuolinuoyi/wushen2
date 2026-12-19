/* 狐尾索（狐火套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "狐尾索", desc: "一条雪白的软索，不知是什么兽尾所制，抖开来有一层淡淡的狐火缠在索身上。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 2;
this.prop = { gj: 406, mz: 203 };
this.group_name = "狐火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, mz_per: 8, bj_per: 4 } : (n >= 2 ? { mz: 80 } : null); };
