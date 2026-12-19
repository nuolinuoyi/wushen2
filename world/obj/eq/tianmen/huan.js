/* 津锁环（渡津套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "津锁环", desc: "一只生锈的铜环，原是系船缆用的，环身被勒出一道深槽。戴在指上，指节会微微发热，像攥着一段一直没断的缆绳。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 1250, bj_per: 12 };
this.group_name = "渡津";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, ds_per: 12, fy_per: 12, hp_per: 10 } : (n >= 2 ? { gj: 4000 } : null); };
