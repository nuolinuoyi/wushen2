/* 狐步履（狐火套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "狐步履", desc: "鞋尖微微上翘，走起路来轻飘飘的，像是踩在狐火的光里。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 2;
this.prop = { ds: 203, zj: 122 };
this.group_name = "狐火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, mz_per: 8, bj_per: 4 } : (n >= 2 ? { mz: 80 } : null); };
