/* 道心衣（道心套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "道心衣", desc: "素白无纹的一件长衣，穿上之后心里那些翻涌的念头竟会慢慢静下来，像是有人替你压住了一角心湖。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 5;
this.prop = { fy: 2960, max_hp: 23680 };
this.group_name = "道心";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, mz_per: 14, bj_per: 8, hp_per: 8 } : (n >= 2 ? { gj: 1500 } : null); };
