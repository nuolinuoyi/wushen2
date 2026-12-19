/* 凌虚履（渡虚套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "凌虚履", desc: "一双几乎看不出的薄底白履，鞋尖微微上翘。踩下去时总觉得脚下虚了半分，却偏生站得比谁都稳。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 3000, zj: 2000 };
this.group_name = "渡虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 34, bj_per: 18, mz_per: 20, hp_per: 14 } : (n >= 2 ? { gj: 6800 } : null); };
