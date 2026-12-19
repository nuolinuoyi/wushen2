/* 余温珠（劫火套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "余温珠", desc: "一颗鸽卵大小的暗红珠子，握在手里始终微微发烫，像刚从炉膛里夹出来。心慌意乱的时候握紧它，心跳反倒慢慢稳了下来。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 966, bj_per: 10 };
this.group_name = "劫火";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 22, bj_per: 12, hp_per: 10, fy_per: 10 } : (n >= 2 ? { gj: 3200 } : null); };
