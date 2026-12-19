/* 赤心剑（大冶套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "赤心剑", desc: "一柄通体暗红的短剑，剑身不亮，只在吞口处嵌着一点烧透后凝住的翠色。剑刃极薄，薄得几乎透光，对着火光看，剑脊里像有一条还没凉透的细线在缓缓地走。握着它，掌心会慢慢积起一股热气，顺着胳膊一直涌到肩头，叫人忍不住想往前递一剑。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.SWORD });
this.grade = 6;
this.prop = { gj: 13200, mz: 6600 };
this.group_name = "大冶";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 14700 } : null); };
