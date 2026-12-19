/* 墨魄坠（墨韵套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "墨魄坠", desc: "一小团墨魄被封在玉壳里，挂在胸前，夜里看去像一颗不会眨的眼睛。", eq_type: EQUIP_TYPE.RING });
this.grade = 3;
this.prop = { gj: 858, bj_per: 5 };
this.group_name = "墨韵";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 12 } : (n >= 2 ? { mz: 500 } : null); };
