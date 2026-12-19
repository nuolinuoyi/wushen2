/* 待旦衣（待旦套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "待旦衣", desc: "一件深灰近黑的长衣，衣里衬着一层极细的絮，竟像裹着一点未散尽的炭火，夜里穿上也不觉得冷。衣角上绣着一弯极淡的月牙，月牙边上，是一道几乎看不见的、将明未明的天光。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 15900, max_hp: 127200 };
this.group_name = "待旦";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 52, bj_per: 20, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 17500 } : null); };
