/* 观星衣（观星套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "观星衣", desc: "深蓝近黑的长袍，袍摆用银线绣着大半个星图，唯独缺着西北一角。夜风一吹，袍上的银线竟像真的在缓缓移转。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 5;
this.prop = { fy: 1250, max_hp: 10000 };
this.group_name = "观星";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 20, mz_per: 16, bj_per: 10, ds_per: 8 } : (n >= 2 ? { gj: 2400 } : null); };
