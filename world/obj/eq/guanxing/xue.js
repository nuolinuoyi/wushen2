/* 步斗履（观星套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "步斗履", desc: "一双薄底黑靴，靴底踏着七颗浅银色的星点。走路时步子落在哪里，星点便跟着亮到哪里。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 5;
this.prop = { ds: 1250, zj: 833 };
this.group_name = "观星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 20, mz_per: 16, bj_per: 10, ds_per: 8 } : (n >= 2 ? { gj: 2400 } : null); };
