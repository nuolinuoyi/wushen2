/* 青竹履（青竹套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "青竹履", desc: "鞋底垫着竹箨编的软垫，踩在落叶上几乎听不见声响。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 1;
this.prop = { ds: 26, zj: 16 };
this.group_name = "青竹";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 8, ds_per: 6 } : (n >= 2 ? { gj: 12 } : null); };
