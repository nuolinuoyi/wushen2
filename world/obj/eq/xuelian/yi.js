/* 血莲绛衣（血莲套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "血莲绛衣", desc: "不知用什么染的绛色衣袍，遇水不褪，穿久了连伤口的血都像被它吸走一般。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 4;
this.prop = { fy: 1830, max_hp: 14640 };
this.group_name = "血莲";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, hp_per: 10, bj_per: 6 } : (n >= 2 ? { gj: 800 } : null); };
