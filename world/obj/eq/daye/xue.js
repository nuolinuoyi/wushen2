/* 大冶履（大冶套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "大冶履", desc: "一双用淬过火的薄钢片嵌底的硬履，履面黑沉沉的，边沿被炉火燎出一圈焦黄。踩在炉渣上不打滑，踩在石板上会发出「嗒、嗒」的轻响，像是有人在极远处跟着敲一柄小锤。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 6600, zj: 4400 };
this.group_name = "大冶";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 14700 } : null); };
