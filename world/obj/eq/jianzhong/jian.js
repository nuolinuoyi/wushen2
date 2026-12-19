/* 剑冢残锋（剑冢套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "剑冢残锋", desc: "葬剑窟里半截未锈的断剑，剑脊上还留着前人刻的一道剑痕，握在手里时耳畔有极轻的剑鸣。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 3;
this.prop = { gj: 2140, mz: 1070 };
this.group_name = "剑冢";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, bj_per: 6, ds_per: 8 } : (n >= 2 ? { gj: 420 } : null); };
