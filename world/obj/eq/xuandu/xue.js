/* 玄都履（玄都套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "玄都履", desc: "踩过玄都长街最后一段青石的靴子，靴面沾着的灰在月光下会泛出淡淡的银色。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 4;
this.prop = { ds: 2770, zj: 1662 };
this.group_name = "玄都";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 15, mz_per: 12, bj_per: 6 } : (n >= 2 ? { gj: 1000 } : null); };
