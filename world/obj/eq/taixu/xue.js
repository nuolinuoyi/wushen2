/* 太虚履（太虚套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "太虚履", desc: "一双白缎薄履，缎面光洁得没有一点纹，鞋头略尖，鞋口收得刚好，穿上去像没穿，脚底下却比穿了厚底还稳。履底极薄，踩在汉白玉阶上既不响，也不滑，连一点灰都不沾；走在悬镜廊里，镜面照出你的脚，脚下的那双鞋在镜中格外亮，亮得盖过了廊里所有的镜光。穿上它的头一步，人会忽然觉得脚下轻得像踩着云；再多走几步，便分不清是自己走得快，还是路本来就短。阙上的人说，这履是照着一双走过阙门的脚裁的，裁得比原主更合脚。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 29400, zj: 19600 };
this.group_name = "太虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 86, bj_per: 34, mz_per: 28, hp_per: 22 } : (n >= 2 ? { gj: 64800 } : null); };
