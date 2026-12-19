/* 待旦履（待旦套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "待旦履", desc: "一双厚底软帮的旧履，履面被夜露浸得微微发灰，却越穿越软，走起路来悄无声息。踩在无晓街的旧石板上，履底下会传来极轻的一下回响，像是有人在前头替你把步子先踩实了。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 7950, zj: 5300 };
this.group_name = "待旦";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 52, bj_per: 20, ds_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 17500 } : null); };
