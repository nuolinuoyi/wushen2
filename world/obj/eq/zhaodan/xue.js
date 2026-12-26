/* 照胆履（照胆套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "照胆履", desc: "一双素面薄底的布履，履面灰白，履底软而韧，踩上去轻得几乎没有声响。走在水边不湿，踩在镜台那斑驳的铜面上却不会打滑。鞋尖处各嵌着一小片磨薄的铜镜片，走路时看不见，只有抬脚的工夫，那一点镜片会反出一道极短的亮光，像在时时提醒你自己脚下踩的是什么。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 13100, zj: 8700 };
this.group_name = "照胆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 62, bj_per: 24, mz_per: 20, hp_per: 15 } : (n >= 2 ? { gj: 28900 } : null); };