/* 空桑履（空桑套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "空桑履", desc: "一双青布薄底履，鞋帮只到脚踝，帮口用细丝滚了一圈，滚得极匀，摸上去没有一处粗细。鞋底不是布也不是皮，是十几层青丝一层层压出来的，轻得几乎没分量，踩在小径的湿丝上不打滑，踩在林间的枝杈上也不发响。这鞋走久了，鞋底那层压实的丝会在土里留下一层极淡的青印，回头一看，走过的路上像撒了一路碎叶；有人循着这印子找人，找着找着就转回了原地，因为青丝会跟着风慢慢挪。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 19850, zj: 13200 };
this.group_name = "空桑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 74, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 43800 } : null); };
