/* 涉水履（沉钟套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "涉水履", desc: "一双高帮油靴，靴底刻着细密的流线。踩进齐膝深的水里也不灌水，脚下一蹬，人便贴着水面滑出去一截。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 5;
this.prop = { ds: 1100, zj: 733 };
this.group_name = "沉钟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, fy_per: 14, hp_per: 10, zj_per: 8 } : (n >= 2 ? { fy: 2100 } : null); };
