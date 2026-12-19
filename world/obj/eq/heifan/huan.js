/* 海魂珠（黑帆套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "海魂珠", desc: "一颗指头大的黑珠子，鲛人海沟里捞出来的，对着光看能看到里面有一圈圈浪纹。", eq_type: EQUIP_TYPE.RING });
this.grade = 3;
this.prop = { gj: 419, bj_per: 4 };
this.group_name = "黑帆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 10, hp_per: 8 } : (n >= 2 ? { gj: 300 } : null); };
