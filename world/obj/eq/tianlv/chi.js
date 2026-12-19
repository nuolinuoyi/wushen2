/* 天衡尺（合道套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "柄", name: "天衡尺", desc: "一杆收在鞘中的软尺，尺身青黑，刻度极细，平时温顺得像一条伏着的蛇，出手时抖开却笔直如剑。尺身上每一道刻度都是一条律，打在人身上，不痛不伤皮肉，却像有人在你周身量了一量，量出哪一处「不合规矩」，那处便自己疼起来。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 6;
this.prop = { gj: 19000, mz: 9500 };
this.group_name = "合道";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 56, bj_per: 24, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 21000 } : null); };
