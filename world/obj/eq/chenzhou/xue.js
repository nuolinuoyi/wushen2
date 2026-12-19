/* 渡水靴（沉舟套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "渡水靴", desc: "靴筒高过膝盖，皮面涂了三层鱼胶，在浅滩里踩得稳、走得快。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 1;
this.prop = { ds: 82, zj: 49 };
this.group_name = "沉舟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, hp_per: 6 } : (n >= 2 ? { fy: 30 } : null); };
