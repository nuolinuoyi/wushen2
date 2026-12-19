/* 晞履（晞发套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "晞履", desc: "一双用晒硬了的海藻壳编成的软履，鞋面上沾着一层引不掉的细金沙。踩在发烫的枝面上不觉得烫，踩在露水重的夜里却依然暖，仿佛鞋底随时都兜着一小捧晒了一整天的日头。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 4000, zj: 2667 };
this.group_name = "晞发";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 40, bj_per: 18, mz_per: 20, hp_per: 12 } : (n >= 2 ? { gj: 9000 } : null); };
