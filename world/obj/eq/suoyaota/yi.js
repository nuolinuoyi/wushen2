/* 镇塔甲（镇塔套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "镇塔甲", desc: "塔中守塔人留下的旧甲，胸前有一道深可及骨的爪痕，却被人用银线细细缝补过。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 4;
this.prop = { fy: 1070, max_hp: 8560 };
this.group_name = "镇塔";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, hp_per: 10 } : (n >= 2 ? { fy: 700 } : null); };
