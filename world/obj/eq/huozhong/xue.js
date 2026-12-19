/* 踏烬履（劫火套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "踏烬履", desc: "一双厚底铁靴，靴面被火烤成了暗绯色。踩在灰烬上不陷，踩在余火上不烫，靴底每走一步都轻轻冒出一星火光。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 1450, zj: 966 };
this.group_name = "劫火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 22, bj_per: 12, hp_per: 10, fy_per: 10 } : (n >= 2 ? { gj: 3200 } : null); };
