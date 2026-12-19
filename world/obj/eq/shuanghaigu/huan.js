/* 镇霜符（霜骸套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "镇霜符", desc: "一枚护心镜大小的铜符，上面錾着镇北军将的印，符面凝着一层化不开的霜。", eq_type: EQUIP_TYPE.RING });
this.grade = 4;
this.prop = { gj: 1362, bj_per: 6 };
this.group_name = "霜骸";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, bj_per: 6 } : (n >= 2 ? { fy: 900 } : null); };
