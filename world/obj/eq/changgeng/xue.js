/* 乘星履（乘星套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "乘星履", desc: "一双以星屑细沙掺进软底的短履，履面是寻常的黑布，鞋底却布着极密的银点，踩在夜里像踩着一小片落下来的星空。走路时脚步轻得听不见，只有踩过湿处，才会留下几点极淡的银光，走远了便自己暗下去。老渡客说，鞋底越磨越薄，不是鞋不耐穿，是将那点银光一点点渡给你脚下。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 11350, zj: 7550 };
this.group_name = "乘星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 58, bj_per: 22, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 25000 } : null); };