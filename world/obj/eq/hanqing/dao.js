/* 史笔刀（汗青套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "史笔刀", desc: "一柄窄长的直刃刀，刀身薄得像一片竹简，刀脊上刻着一溜极小极密的字，从刀柄一直刻到刀尖，字太小，凑到眼前也认不全。挥出去的时候，刀风口像翻过一页书，轻、直、不留转圜，仿佛这一刀落下，便是把什么东西一笔勾去。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 6;
this.prop = { gj: 14500, mz: 7250 };
this.group_name = "汗青";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 50, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 16000 } : null); };
