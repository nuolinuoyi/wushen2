/* 渡虚剑（渡虚套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "渡虚剑", desc: "一柄通体素白的长剑，没有鞘，剑身轻得不像金铁，举在手里像举着一线光。挥动时听不见风声，只觉剑过的半空里，那一线空处迟迟合不拢。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 6;
this.prop = { gj: 6000, mz: 3000 };
this.group_name = "渡虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 34, bj_per: 18, mz_per: 20, hp_per: 14 } : (n >= 2 ? { gj: 6800 } : null); };
