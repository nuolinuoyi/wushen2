/* 狐眠衣（狐火套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "狐眠衣", desc: "荒祠里翻出来的旧缎袍，领口绣着半只狐狸，穿在身上暖烘烘的，像是里头裹着一团火。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 2;
this.prop = { fy: 203, max_hp: 1624 };
this.group_name = "狐火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 10, mz_per: 8, bj_per: 4 } : (n >= 2 ? { mz: 80 } : null); };
