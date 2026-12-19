/* 定星盘（观星套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "定星盘", desc: "一枚掌心大的旧铜盘，盘面凹槽里滚着一颗不肯停下的小银珠。无论怎么转腕，银珠指的永远是同一个方向。", eq_type: EQUIP_TYPE.RING });
this.grade = 5;
this.prop = { gj: 833, bj_per: 8 };
this.group_name = "观星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 20, mz_per: 16, bj_per: 10, ds_per: 8 } : (n >= 2 ? { gj: 2400 } : null); };
