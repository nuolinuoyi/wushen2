/* 试炼皮甲（试炼套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "试炼皮甲", desc: "熔炉边烤硬的火鼠皮缝成的护甲，内衬浸过火油，刀砍上去只留下一道白痕。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 2;
this.prop = { fy: 406, max_hp: 3248 };
this.group_name = "试炼";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, fy_per: 8 } : (n >= 2 ? { gj: 160 } : null); };
