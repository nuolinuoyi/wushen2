/* 踏青履（西苑套·鞋） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "踏青履", desc: "一双草编的软底鞋，鞋帮里夹着几层晒硬的叶子。走在荆棘丛里也不扎脚，像是整片荒圃都认得穿这双鞋的人。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 5;
this.prop = { ds: 950, zj: 633 };
this.group_name = "西苑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, ds_per: 12, hp_per: 10, mz_per: 10 } : (n >= 2 ? { gj: 2000 } : null); };
