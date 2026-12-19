/* 墨韵履（墨韵套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "墨韵履", desc: "鞋面像泼了墨一样黑，走在藏书阁的地板上连一点声音都没有。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 3;
this.prop = { ds: 1430, zj: 858 };
this.group_name = "墨韵";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 12 } : (n >= 2 ? { mz: 500 } : null); };
