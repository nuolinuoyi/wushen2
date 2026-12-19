/* 荒圃衣（西苑套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "荒圃衣", desc: "粗麻织的短褐，袖口和下摆沾着洗不掉的草汁。衣裳看着旧，凑近却有一股晒干的药香，蚊虫都不敢往身上落。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 5;
this.prop = { fy: 950, max_hp: 7600 };
this.group_name = "西苑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, ds_per: 12, hp_per: 10, mz_per: 10 } : (n >= 2 ? { gj: 2000 } : null); };
