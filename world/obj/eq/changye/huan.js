/* 待旦环（待旦套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "待旦环", desc: "一枚以更鼓旧钉磨成的铁环，环身粗拙，磨得光滑的地方透出暗金。戴在指上，心里那点等不到头的焦躁会一点点沉下去，像更长的一声鼓，落下去，便稳了。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 5300, bj_per: 26 };
this.group_name = "待旦";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 52, bj_per: 20, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 17500 } : null); };
