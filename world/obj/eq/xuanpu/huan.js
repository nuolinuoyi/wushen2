/* 玉圃坠（悬圃套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "玉圃坠", desc: "一枚指甲大的青色果子，用细细的银链悬在胸前，果子熟透了也不落地，只是终年散着一点清凉的甜香。累了闻一闻，气力便自己回来几分。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 1650, bj_per: 12 };
this.group_name = "悬圃";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 28, hp_per: 14, fy_per: 14, ds_per: 10 } : (n >= 2 ? { fy: 5200 } : null); };
