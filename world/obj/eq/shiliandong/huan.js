/* 试炼铜环（试炼套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "试炼铜环", desc: "赤铜精打的小环，环身刻着一个「烈」字，戴上后掌心会隐隐发烫。", eq_type: EQUIP_TYPE.RING });
this.grade = 2;
this.prop = { gj: 244, bj_per: 4 };
this.group_name = "试炼";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, fy_per: 8 } : (n >= 2 ? { gj: 160 } : null); };
