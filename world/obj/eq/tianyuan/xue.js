/* 天元履（天元套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "天元履", desc: "一双以陨铁薄片缀成的软底履，履底刻着十九道极细的横竖线，走一步，线便亮一下。踩在虚空上，脚下总像踩着一个落定的星位，不飘也不晃。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 6000, zj: 4000 };
this.group_name = "天元";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 46, bj_per: 20, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 13400 } : null); };
