/* 烛龙杖（待旦套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "烛龙杖", desc: "一根以千年旧烛身削成的长杖，杖身灰白温润，上面一道道横纹细密如年轮；杖头一点焦黑的烛芯还在，点了火，那火便不摇不晃，直直地立着。握杖在手，四下的夜色仿佛都退开了半步，连风过杖头时都轻了几分。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.STAFF });
this.grade = 6;
this.prop = { gj: 15900, mz: 7950 };
this.group_name = "待旦";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 52, bj_per: 20, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 17500 } : null); };
