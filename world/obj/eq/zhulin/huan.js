/* 竹节环（青竹套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "竹节环", desc: "一小截竹节打磨成的指环，内壁被人摩挲得发亮，据说戴着它握剑不容易脱手。", eq_type: EQUIP_TYPE.RING });
this.grade = 1;
this.prop = { gj: 16, bj_per: 3 };
this.group_name = "青竹";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 8, ds_per: 6 } : (n >= 2 ? { gj: 12 } : null); };
