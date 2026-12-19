/* 晞发衣（晞发套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "晞发衣", desc: "一件用赤鸟落羽和树皮纤维捻成的薄衣，颜色淡金，轻得几乎没有分量。穿上它，天光落在身上竟不再晃眼，反而觉着一寸一寸暖进骨缝里，像是在替人把身上从前攒下的潮气慢慢烘出来。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 8000, max_hp: 64000 };
this.group_name = "晞发";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 40, bj_per: 18, mz_per: 20, hp_per: 12 } : (n >= 2 ? { gj: 9000 } : null); };
