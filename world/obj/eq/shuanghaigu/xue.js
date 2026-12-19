/* 霜骸靴（霜骸套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "霜骸靴", desc: "靴筒里絮着霜兽的绒，踩在没膝的雪里也不觉冷，靴底印着一个镇北军的旧徽。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 4;
this.prop = { ds: 2270, zj: 1362 };
this.group_name = "霜骸";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, bj_per: 6 } : (n >= 2 ? { fy: 900 } : null); };
