/* 当头棒（忘言套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "当头棒", desc: "一根不起眼的旧木棒，棒身被手汗浸得发黑，一端略粗，粗处刻着两个字，字迹被磨去一半，只勉强认得出一个「醒」。握在手里不轻不重，恰好举起来顺手；真要挥下去的时候，心里那些乱糟糟的念头，竟先自己静了一静。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 6;
this.prop = { gj: 17400, mz: 8700 };
this.group_name = "忘言";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 54, bj_per: 22, mz_per: 18, hp_per: 15 } : (n >= 2 ? { gj: 19000 } : null); };
