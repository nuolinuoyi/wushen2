/* 天元环（天元套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "天元环", desc: "一枚乌沉沉的石环，环面被摩挲得温润，内圈隐约看得见一圈极小的星点，数到十九颗便数不下去了，再数一遍，又是十九颗。戴在指上，心里那些悬而未决的事，会忽然都有了落处。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 4000, bj_per: 23 };
this.group_name = "天元";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 46, bj_per: 20, ds_per: 16, hp_per: 14 } : (n >= 2 ? { gj: 13400 } : null); };
