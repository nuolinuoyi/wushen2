/* 登阶履（问天套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "登阶履", desc: "一双绑腿麻鞋，鞋底磨得很薄。穿它踏上石阶，每一级都踩得又稳又实，仿佛这一路上下去的路，你早就走过千百回。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 1650, zj: 1100 };
this.group_name = "问天";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 24, mz_per: 16, bj_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 3600 } : null); };
