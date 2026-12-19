/* 泛槎衣（泛槎套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "泛槎衣", desc: "一件用旧船帆缝成的短衣，帆布上的补丁一层压着一层，针脚细密得像是缝它的人把余下的年月全缝了进去。衣料看着粗粝，穿上却不透风也不沾灰，虚潮涌到近前，便自行沿着衣角滑开去。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 6600, max_hp: 52800 };
this.group_name = "泛槎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 36, ds_per: 14, fy_per: 14, hp_per: 12 } : (n >= 2 ? { gj: 7400 } : null); };
