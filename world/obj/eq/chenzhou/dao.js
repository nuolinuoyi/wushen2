/* 沉舟刀（沉舟套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "沉舟刀", desc: "用湫水底捞起的沉木做刀柄、船铁做刀身，整把刀沉得压手，一刀劈下去水雾都要分开。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 1;
this.prop = { gj: 164, mz: 82 };
this.group_name = "沉舟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, hp_per: 6 } : (n >= 2 ? { fy: 30 } : null); };
