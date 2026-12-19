/* 镇雷锤（司雷套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "镇雷锤", desc: "一柄乌黑的长柄锤，锤头上布着细密的焦纹，像被雷火一遍遍舔过。举锤时耳边会嗡地一响，仿佛整片雷池的水都在锤底等着被砸响。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 6;
this.prop = { gj: 4500, mz: 2250 };
this.group_name = "司雷";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, bj_per: 16, add_bjsh_per: 10, hp_per: 10 } : (n >= 2 ? { gj: 5000 } : null); };
