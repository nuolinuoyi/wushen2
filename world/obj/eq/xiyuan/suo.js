/* 落英索（西苑套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "落英索", desc: "一条以荒圃老藤心编成的软索，索上每隔三寸嵌着一片干枯的花瓣。甩出去时花瓣不落，只在索尾旋成一圈浅粉的残影。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 5;
this.prop = { gj: 1900, mz: 950 };
this.group_name = "西苑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, ds_per: 12, hp_per: 10, mz_per: 10 } : (n >= 2 ? { gj: 2000 } : null); };
