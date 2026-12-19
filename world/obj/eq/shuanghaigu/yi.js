/* 霜骸裘（霜骸套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "霜骸裘", desc: "白色的旧裘，不知是什么寒兽的毛所制，外头风雪怒号，领口里却暖得让人犯困。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 4;
this.prop = { fy: 2270, max_hp: 18160 };
this.group_name = "霜骸";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, bj_per: 6 } : (n >= 2 ? { fy: 900 } : null); };
