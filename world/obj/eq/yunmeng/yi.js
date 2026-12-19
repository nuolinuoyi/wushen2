/* 梦泽衣（梦泽套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "梦泽衣", desc: "一件雾气似的薄纱长衣，颜色说白不白，说青不青，隔着三步远就看不真切了。穿上后身影总有些发虚，像是刚从谁的一场大梦里走出来。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 2050, max_hp: 16400 };
this.group_name = "梦泽";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 26, mz_per: 20, bj_per: 14, ds_per: 10 } : (n >= 2 ? { gj: 4500 } : null); };
