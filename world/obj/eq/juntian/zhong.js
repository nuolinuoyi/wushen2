/* 朝阙钟（朝阙套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "口", name: "朝阙钟", desc: "一柄由旧钟锤改成的短兵，锤头是一口缩小的无射钟，钟口边缘磨得发亮，内壁刻满细密的音纹。抡起来时，风声里会裹着一声低低的钟鸣，叫人听了心头发沉，仿佛每一步都踏在旧朝的玉阶上。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 6;
this.prop = { gj: 8800, mz: 4400 };
this.group_name = "朝阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 42, mz_per: 22, bj_per: 16, hp_per: 12 } : (n >= 2 ? { gj: 9900 } : null); };
