/* 镇塔钥环（镇塔套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "镇塔钥环", desc: "一枚锈迹斑斑的铁环，据说曾挂在塔顶的门锁上，环上缠着一缕散不去的妖气。", eq_type: EQUIP_TYPE.RING });
this.grade = 4;
this.prop = { gj: 642, bj_per: 5 };
this.group_name = "镇塔";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 14, fy_per: 10, hp_per: 10 } : (n >= 2 ? { fy: 700 } : null); };
