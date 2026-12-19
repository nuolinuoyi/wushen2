/* 泛槎篙（泛槎套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "杆", name: "泛槎篙", desc: "一杆用旧星槎舵柄改成的长篙，杆身被虚潮浸成了灰白色，握持的地方磨出一层温润的包浆。篙头没有铁尖，只嵌着一小片槎骨，骨上刻着谁也认不全的旧航路。它本不伤人，只是撑船用的——可在这片没有水的海上，它撑的便不再是船。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.STAFF });
this.grade = 6;
this.prop = { gj: 6600, mz: 3300 };
this.group_name = "泛槎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 36, ds_per: 14, fy_per: 14, hp_per: 12 } : (n >= 2 ? { gj: 7400 } : null); };
