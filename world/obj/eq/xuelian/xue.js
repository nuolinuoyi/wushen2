/* 血莲履（血莲套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "血莲履", desc: "鞋踝处绣着一朵倒生的血莲，踏在血池栈道上竟不沾半点淤泥。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 4;
this.prop = { ds: 1830, zj: 1098 };
this.group_name = "血莲";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, hp_per: 10, bj_per: 6 } : (n >= 2 ? { gj: 800 } : null); };
