/* 白露衣（白露套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "白露衣", desc: "一件霜色薄袍，料子细密得像一层蒙在身上的晨雾，看着薄，穿上去却一点不觉得凉，反倒像贴着一层温润的水。袍摆极长，拖在水里也不沾泥，走过湿滩，袍角落下的水珠一颗颗滚得极圆。衣里靠近锁骨的地方缝着一小块用白露浸过的棉，贴着皮肤凉丝丝的，越动越凉，凉得人脑子清醒，出手也越稳。老渡说，这袍上的霜色不是染的，是有一夜露水太重，整件袍子在汀边晾了一夜，早上收回来就成这个颜色了。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 43800, max_hp: 350400 };
this.group_name = "白露";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 76, bj_per: 30, mz_per: 24, hp_per: 18 } : (n >= 2 ? { gj: 48300 } : null); };
