/* 枯荣环（西苑套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "枯荣环", desc: "一枚半边枯木、半边新芽的木环，枯的那边纹路如老人掌纹，荣的那边顶着一小片永远不落的嫩叶。", eq_type: EQUIP_TYPE.RING });
this.grade = 5;
this.prop = { gj: 633, bj_per: 8 };
this.group_name = "西苑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 18, ds_per: 12, hp_per: 10, mz_per: 10 } : (n >= 2 ? { gj: 2000 } : null); };
