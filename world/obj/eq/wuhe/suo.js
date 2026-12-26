/* 无何索（无何套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "无何索", desc: "一根看不出颜色的长索，说是白，又透着一点灰；说是灰，迎着光又亮得像没有。索身细而匀，绕在手上不占地方，抖开来却有数丈长，长到末梢总像要消失在风里。最奇的是索上没有结——一根索总该有个端头，可这根索的两头都是浑圆的，找不到线头，也找不到收尾，仿佛它本来就没有起止。挥动起来，索影在眼前晃一晃就淡了，淡得几乎看不见；等你看清楚它在哪儿，它已经缠到了你腕上，索身贴着皮肤，凉得像什么也没碰过。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 6;
this.prop = { gj: 53300, mz: 26650 };
this.group_name = "无何";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 82, bj_per: 32, mz_per: 26, hp_per: 20 } : (n >= 2 ? { gj: 58800 } : null); };
