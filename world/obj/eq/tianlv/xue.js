/* 合道履（合道套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "合道履", desc: "一双以玄金薄片嵌底的青履，履底四平八稳，踏出去不偏不倚，每一步都像照着尺子量过。走久了，人便不自觉地挺直了脊背，脚下也再不肯多踏半步、少走一寸。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 9500, zj: 6300 };
this.group_name = "合道";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 56, bj_per: 24, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 21000 } : null); };
