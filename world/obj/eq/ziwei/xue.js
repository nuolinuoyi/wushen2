/* 步垣靴（紫微套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "步垣靴", desc: "一双黑缎厚底靴，靴面上暗绣着星官的轮廓。抬脚时靴底仿佛踩在星轨上，落脚极稳，落地极轻。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 2700, zj: 1800 };
this.group_name = "紫微";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 30, mz_per: 22, bj_per: 16, fy_per: 10 } : (n >= 2 ? { gj: 6000 } : null); };
