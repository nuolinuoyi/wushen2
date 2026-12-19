/* 船钉戒（沉舟套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "船钉戒", desc: "一枚沉船的旧船钉弯成了指环，钉帽上还留着当年船匠打的编号。", eq_type: EQUIP_TYPE.RING });
this.grade = 1;
this.prop = { gj: 49, bj_per: 3 };
this.group_name = "沉舟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, hp_per: 6 } : (n >= 2 ? { fy: 30 } : null); };
