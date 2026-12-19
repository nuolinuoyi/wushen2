/* 剑心玉（剑冢套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "剑心玉", desc: "一枚缺了角的旧玉佩，内里封印着一缕残剑意，出剑时会自己发烫。", eq_type: EQUIP_TYPE.RING });
this.grade = 3;
this.prop = { gj: 642, bj_per: 5 };
this.group_name = "剑冢";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, bj_per: 6, ds_per: 8 } : (n >= 2 ? { gj: 420 } : null); };
