/* 阙影履（玉阙套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "阙影履", desc: "一双粉底朝靴，靴尖绣着早已认不出纹样的云头。踩在石阶上不响，踩在雪上也不陷，像是这双靴子还记着当年当值的规矩。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 5;
this.prop = { ds: 800, zj: 533 };
this.group_name = "玉阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 19, mz_per: 14, bj_per: 8, fy_per: 10 } : (n >= 2 ? { gj: 1600 } : null); };
