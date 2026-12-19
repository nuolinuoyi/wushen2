/* 试炼踏靴（试炼套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "试炼踏靴", desc: "靴底钉着赤铜钉，踩在熔岩窟的铁砂上不打滑。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 2;
this.prop = { ds: 406, zj: 244 };
this.group_name = "试炼";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, fy_per: 8 } : (n >= 2 ? { gj: 160 } : null); };
