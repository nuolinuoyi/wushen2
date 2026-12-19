/* 玄都甲（玄都套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "玄都甲", desc: "旧城卫军的制式甲，甲片被墟潮蚀出斑驳的花纹，可内衬的玄色丝帛依然完好如初。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 4;
this.prop = { fy: 2770, max_hp: 22160 };
this.group_name = "玄都";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 15, mz_per: 12, bj_per: 6 } : (n >= 2 ? { gj: 1000 } : null); };
