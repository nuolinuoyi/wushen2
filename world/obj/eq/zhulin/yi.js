/* 青竹衣（青竹套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "青竹衣", desc: "以竹篾与青麻编成的短打，轻便贴身，竹林里的露水沾上去一抖就落。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 1;
this.prop = { fy: 26, max_hp: 211 };
this.group_name = "青竹";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 8, ds_per: 6 } : (n >= 2 ? { gj: 12 } : null); };
