/* 归真履（归真套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "归真履", desc: "一双以倒悬川沉船木刨成的木履，履底已被水磨得溜光，却不打滑。踩在虚空上，每一步都踏得实实在在，像脚下自有一条看不见的路，是归墟替人铺的。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 5400, zj: 3600 };
this.group_name = "归真";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 20, mz_per: 22, hp_per: 15 } : (n >= 2 ? { gj: 12200 } : null); };
