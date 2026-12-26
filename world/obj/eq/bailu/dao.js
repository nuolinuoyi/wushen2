/* 白露薄刀（白露套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "白露薄刀", desc: "一柄狭长如芦叶的薄刀，刀身只有一指宽，薄得透光，迎着晨光看，刀面上像凝着一层永远不化的霜花。刀柄是拿一截老芦根削的，轻得几乎没有分量，缠着细细的铜丝，握久了，铜丝上沁出一层水光。这刀不讲劈砍，只讲「裁」：贴着人半寸滑过去，刀不沾肉，只断护身——用过的人都说，刀出的时候慢得像在数露珠，收回来的时候，对手的护身劲气已经薄了一层。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.BLADE });
this.grade = 6;
this.prop = { gj: 43800, mz: 21900 };
this.group_name = "白露";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 76, bj_per: 30, mz_per: 24, hp_per: 18 } : (n >= 2 ? { gj: 48300 } : null); };
