/* 天元石（天元套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "天元石", desc: "一枚圆润的黒石棋子，棋子正中不知被谁点了一点极亮的白，像一颗星被钉进了石头里。出手时它轻得听不见风声，落在人身上却像整片夜空跟着沉了一沉。据说棋子本有一对，白的那一枚至今还在天元上转着，黑的那一枚，被执子的人带走了。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 6;
this.prop = { gj: 12000, mz: 6000 };
this.group_name = "天元";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 46, bj_per: 20, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 13400 } : null); };
