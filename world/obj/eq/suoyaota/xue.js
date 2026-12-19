/* 镇塔靴（镇塔套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "镇塔靴", desc: "踏遍塔内一千级石阶的靴子，靴底磨得极薄，走在上头每一步都踏得很实。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 4;
this.prop = { ds: 1070, zj: 642 };
this.group_name = "镇塔";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, hp_per: 10 } : (n >= 2 ? { fy: 700 } : null); };
