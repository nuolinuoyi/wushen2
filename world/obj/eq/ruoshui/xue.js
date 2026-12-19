/* 涤尘履（涤尘套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "涤尘履", desc: "一双用沉水木片与灰白浮沫压成的软履，鞋面常年是潮的，踩在地上却从不留下一滴水迹。走起路来寂然无声，像是整个人已经沉进了水底，连这一路的风声都追不上。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 4850, zj: 3233 };
this.group_name = "涤尘";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 45, bj_per: 18, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 10900 } : null); };
