/* 黑帆靴（黑帆套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "黑帆靴", desc: "鲸皮缝的软靴，靴帮上缀着几粒海盐不知多少年都没化。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 3;
this.prop = { ds: 698, zj: 419 };
this.group_name = "黑帆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 10, hp_per: 8 } : (n >= 2 ? { gj: 300 } : null); };
