/* 泛槎环（泛槎套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "泛槎环", desc: "一枚用旧船钉弯成的指环，环身斑驳，却被打磨得极圆润。套在指上，会听见很远的地方传来铃铛的轻响——那声音不在耳边，倒像是从自己骨头里响起来的，叫人听了便想往更远处走。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 2200, bj_per: 17 };
this.group_name = "泛槎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 36, ds_per: 14, fy_per: 14, hp_per: 12 } : (n >= 2 ? { gj: 7400 } : null); };
