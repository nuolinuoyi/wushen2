/* 忘言履（忘言套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "忘言履", desc: "一双灰布软底履，鞋面素净，连一道缝线都藏得极好。踩下去没有声音，抬起来也没有声音，走再远的路，都不觉得自己在走；只是偶尔低头，会发觉脚下已过了很多地方。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 8700, zj: 5800 };
this.group_name = "忘言";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 54, bj_per: 22, mz_per: 18, hp_per: 15 } : (n >= 2 ? { gj: 19000 } : null); };
