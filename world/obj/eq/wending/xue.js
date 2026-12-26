/* 问鼎履（问鼎套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "问鼎履", desc: "一双厚底登阶麻鞋，鞋底纳着三层旧布，最里一层掺了捣碎的铜屑，踩在石阶上会发出极轻的「沙沙」声。鞋面朴素，只在前头各缀着一枚磨圆的小铜珠，走路时两珠偶尔相碰，「叮」的一声，清脆得让人心里一静。鞋后帮磨得最薄，是常年拾级而上磨出来的样子；鞋底却一点没破，踏过的都是最难走的路。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 16250, zj: 10750 };
this.group_name = "问鼎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 70, bj_per: 26, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 36000 } : null); };