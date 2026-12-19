/* 晞发环（晞发套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "晞发环", desc: "一枚用日光的壳磨成的指环，半透明，里面封着一线细如发丝的金光，会随着心跳的节奏明灭。戴得久了，会觉得这枚环替自己记住了一天里最好的那段光。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 2667, bj_per: 19 };
this.group_name = "晞发";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 40, bj_per: 18, mz_per: 20, hp_per: 12 } : (n >= 2 ? { gj: 9000 } : null); };
