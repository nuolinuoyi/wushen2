/* 血莲心（血莲套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "血莲心", desc: "一枚血莲子被掏空，里头嵌了一颗温热的红珠，戴在手上总觉得脉搏跟着它一起跳。", eq_type: EQUIP_TYPE.RING });
this.grade = 4;
this.prop = { gj: 1098, bj_per: 5 };
this.group_name = "血莲";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, hp_per: 10, bj_per: 6 } : (n >= 2 ? { gj: 800 } : null); };
