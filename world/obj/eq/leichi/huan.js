/* 引雷环（司雷套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "引雷环", desc: "一枚紫钢指环，环内嵌着一线银丝，银丝偶尔会自己轻轻一跳。戴着它出手，常觉得指间发麻，像有什么东西正抢在招式之前先落了下去。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 1500, bj_per: 14 };
this.group_name = "司雷";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, bj_per: 16, add_bjsh_per: 10, hp_per: 10 } : (n >= 2 ? { gj: 5000 } : null); };
