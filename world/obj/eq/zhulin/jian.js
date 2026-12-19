/* 青竹剑（青竹套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "青竹剑", desc: "取雾吞竹林百年老竹削成的剑，竹节处缠着细麻，剑身轻得出奇，挥起来带着竹叶清香。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 1;
this.prop = { gj: 53, mz: 26 };
this.group_name = "青竹";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 8, ds_per: 6 } : (n >= 2 ? { gj: 12 } : null); };
