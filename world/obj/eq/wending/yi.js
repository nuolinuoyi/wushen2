/* 问鼎衣（问鼎套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "问鼎衣", desc: "一件麻布长袍，料子是最寻常的粗麻，洗得发白，却在衣摆与袖口处织着一圈极细的暗铜丝，光线下才隐约看得见。袍子沉手，穿在身上却不压人，反而让人的肩背不由自主地挺直。衣里靠近心口的位置缝着一小块铜片，铜片磨得光润，贴着皮肤微微发温；心浮气躁的时候，那点温度便会一点一点沉下来，把人也拽得沉下去。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 32500, max_hp: 261800 };
this.group_name = "问鼎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 70, bj_per: 26, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 36000 } : null); };