/* 惊蛰靴（司雷套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "惊蛰靴", desc: "一双硬底短靴，靴筒上钉着几枚铜钉。落脚时「咔」的一声脆响，一声未歇第二声已到，快得像春雷滚过池面。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 2250, zj: 1500 };
this.group_name = "司雷";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, bj_per: 16, add_bjsh_per: 10, hp_per: 10 } : (n >= 2 ? { gj: 5000 } : null); };
