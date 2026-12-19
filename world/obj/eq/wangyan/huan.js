/* 忘言环（忘言套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "忘言环", desc: "一枚以旧醒木边角雕成的木环，木质温润，环面隐约还有半道朱漆未褪。戴在指上，心里那些急着要说的话，会一件一件自己排好次序，排到后来，多半便不必说了。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 5800, bj_per: 27 };
this.group_name = "忘言";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 54, bj_per: 22, mz_per: 18, hp_per: 15 } : (n >= 2 ? { gj: 19000 } : null); };
