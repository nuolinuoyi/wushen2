/* 听潮衣（沉钟套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "听潮衣", desc: "一件深灰的油布长衣，水火难侵。领口处缝着一枚小小的铜铃，不响；据说那是被钟吃掉了声音的铃。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 5;
this.prop = { fy: 1100, max_hp: 8800 };
this.group_name = "沉钟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, fy_per: 14, hp_per: 10, zj_per: 8 } : (n >= 2 ? { fy: 2100 } : null); };
