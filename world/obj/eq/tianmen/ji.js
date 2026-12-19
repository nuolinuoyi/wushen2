/* 渡津戟（渡津套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "渡津戟", desc: "一柄半人高的旧戟，戟枝上缠着一圈褪色的渡口号绳，绳结打得极死，像是系它的人没打算再解开。握在手里，戟杆凉而沉，掌心会慢慢生出一股「这一趟必得渡过去」的笃定。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.STAFF });
this.grade = 6;
this.prop = { gj: 3700, mz: 1850 };
this.group_name = "渡津";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, ds_per: 12, fy_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 4000 } : null); };
