/* 开炉履（开炉套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "开炉履", desc: "一双用炉渣和牛皮一层层压成的硬底靴，靴底厚得像两块铜砖，踩在落满铜屑的地上竟不打滑。每走一步，靴跟便发出「铛」的一声清响，像有人在替你的路敲更。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 3650, zj: 2433 };
this.group_name = "开炉";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 38, bj_per: 16, add_bjsh_per: 10, hp_per: 12 } : (n >= 2 ? { gj: 8200 } : null); };
