/* 墨韵长衫（墨韵套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "墨韵长衫", desc: "一件乌黑的长衫，衣摆上隐约浮着密密麻麻的小字，凑近了却一个字也认不出。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 3;
this.prop = { fy: 1430, max_hp: 11440 };
this.group_name = "墨韵";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 12 } : (n >= 2 ? { mz: 500 } : null); };
