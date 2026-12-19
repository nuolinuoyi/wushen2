/* 开炉锤（开炉套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "开炉锤", desc: "一柄玄铁混着昆吾铜打成的短锤，锤头一面平一面圆，平的那面留着千百次锻打的凹坑。锤柄缠着烧熔又重新凝住的铜丝，握在手里，掌心会慢慢攒起一股想砸点什么的热劲。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 6;
this.prop = { gj: 7300, mz: 3650 };
this.group_name = "开炉";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 38, bj_per: 16, add_bjsh_per: 10, hp_per: 12 } : (n >= 2 ? { gj: 8200 } : null); };
