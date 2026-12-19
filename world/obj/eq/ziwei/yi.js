/* 紫微袍（紫微套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "紫微袍", desc: "一件玄紫色的重绸长袍，袍角用金线绣着七颗星，呈勺状排开。走动时七点金线依次亮起，像有一只无形的手在天幕上拨弄它们。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 2700, max_hp: 21600 };
this.group_name = "紫微";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 30, mz_per: 22, bj_per: 16, fy_per: 10 } : (n >= 2 ? { gj: 6000 } : null); };
