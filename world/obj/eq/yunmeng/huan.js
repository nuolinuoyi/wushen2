/* 莲心坠（梦泽套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "莲心坠", desc: "一粒干透了也不曾萎去的青莲心，用银线穿着，凑近了能闻到一丝极淡的苦香。心神散乱时捏一捏它，眼前那些扰人的影子便淡下去。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 1400, bj_per: 12 };
this.group_name = "梦泽";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, mz_per: 20, bj_per: 14, ds_per: 10 } : (n >= 2 ? { gj: 4500 } : null); };
