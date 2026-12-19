/* 踏雾履（梦泽套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "踏雾履", desc: "一双软底云头鞋，鞋面绣着半开的莲瓣。踩在地上几乎没有声息，像是步子还没落下，人已经被雾托着挪到了前头。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 2050, zj: 1350 };
this.group_name = "梦泽";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, mz_per: 20, bj_per: 14, ds_per: 10 } : (n >= 2 ? { gj: 4500 } : null); };
