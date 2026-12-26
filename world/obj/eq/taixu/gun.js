/* 太虚无锋棍（太虚套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "根", name: "太虚无锋棍", desc: "一根通体素白的长棍，棍身从头到尾一般粗细，两头浑圆，根本没有刃，也找不到哪里是头哪里是尾。棍的质地看不出是木是石，摸上去温润，像握着一截凝固的玉光；迎着光看，棍身内部隐隐有一线极淡的影子在流动，影子从头流到尾，又从尾流到头，越流越淡，越淡越让人觉得它从未停过。这根棍不重，挥起来却沉；落在人身上不疼，却像把什么东西从身上轻轻地摘了下来。握久了，手心会生出一层凉意，凉得脑子格外清明，清明到能看见对手护身上最深的那一道道缝。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.CLUB });
this.grade = 6;
this.prop = { gj: 58800, mz: 29400 };
this.group_name = "太虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 86, bj_per: 34, mz_per: 28, hp_per: 22 } : (n >= 2 ? { gj: 64800 } : null); };
