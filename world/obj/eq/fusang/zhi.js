/* 晞发藤（晞发套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "晞发藤", desc: "一根从扶桑低枝上垂下来的老藤，被日头晒成了暗金色，藤上每隔一尺便结着一个小小的暖疙瘩。它本该只是扶着人往上攀的东西，可到了行者手里，一抖便如长索，藤梢那点余温扫过人面，像被谁拿温水烫了一下。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.WHIP });
this.grade = 6;
this.prop = { gj: 8000, mz: 4000 };
this.group_name = "晞发";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 40, bj_per: 18, mz_per: 20, hp_per: 12 } : (n >= 2 ? { gj: 9000 } : null); };
