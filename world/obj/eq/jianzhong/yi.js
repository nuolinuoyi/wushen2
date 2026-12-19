/* 剑冢白衣（剑冢套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "剑冢白衣", desc: "不知哪位剑客的旧衣，洗得发白，袖口有剑气割出的细密口子，穿上去意外地合身。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 3;
this.prop = { fy: 1070, max_hp: 8560 };
this.group_name = "剑冢";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, bj_per: 6, ds_per: 8 } : (n >= 2 ? { gj: 420 } : null); };
