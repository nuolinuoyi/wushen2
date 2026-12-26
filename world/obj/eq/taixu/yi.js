/* 太虚衣（太虚套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "太虚衣", desc: "一件近乎透明的素白长衣，料子薄得能透出底下衣裳的颜色，穿着它站在光里，人看上去像蒙了一层清光。衣上没有花纹，没有滚边，只有前襟垂着两条极长的细带，带子垂到脚踝，走起路来却一点也不缠腿，像它们自己知道该往哪儿飘。衣里什么也没有缝——没有暗兜，没有衬垫，空得像一阵风；可穿着它站在阙门底下，风从门洞里穿过来时，穿别的衣裳都会被吹得向后一贴，只有这件，衣角不起，像什么都没发生。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 58800, max_hp: 470400 };
this.group_name = "太虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 86, bj_per: 34, mz_per: 28, hp_per: 22 } : (n >= 2 ? { gj: 64800 } : null); };
