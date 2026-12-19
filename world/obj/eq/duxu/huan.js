/* 归虚坠（渡虚套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "归虚坠", desc: "一枚空心的白玉小坠，中间什么也没嵌，对光看去却觉得那空心深处装着极远的地方。握得紧了，指缝里会透出一点凉。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 2000, bj_per: 16 };
this.group_name = "渡虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 34, bj_per: 18, mz_per: 20, hp_per: 14 } : (n >= 2 ? { gj: 6800 } : null); };
