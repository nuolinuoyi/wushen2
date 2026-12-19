/* 剑冢履（剑冢套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "剑冢履", desc: "靴底极薄，几乎能感觉到墓碑石面上的刻字——老剑客说这样才听得见剑说话。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 3;
this.prop = { ds: 1070, zj: 642 };
this.group_name = "剑冢";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, bj_per: 6, ds_per: 8 } : (n >= 2 ? { gj: 420 } : null); };
