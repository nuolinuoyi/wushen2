/* 沉舟甲（沉舟套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "沉舟甲", desc: "船板一样的甲片密密叠着，缝隙里嵌着防水的桐油灰，沉是沉了些，可箭矢难透。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 1;
this.prop = { fy: 82, max_hp: 656 };
this.group_name = "沉舟";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, hp_per: 6 } : (n >= 2 ? { fy: 30 } : null); };
