/* 悬圃藤鞭（悬圃套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "悬圃藤鞭", desc: "一条活得比人还久的古藤，皮色苍青，节上生着细小的新芽。握在手里温温的，甩出去时藤梢会自己拐一个弯——它是活的，也还认得自家园子。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 6;
this.prop = { gj: 4900, mz: 2450 };
this.group_name = "悬圃";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, hp_per: 14, fy_per: 14, ds_per: 10 } : (n >= 2 ? { fy: 5200 } : null); };
