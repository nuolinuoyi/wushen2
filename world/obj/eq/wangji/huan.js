/* 忘机环（忘机套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "忘机环", desc: "一枚以水磨白石磨成的素环，环色温润，不凉不燥，贴着皮肤久了，竟与体温分不出彼此。环面没有刻字，也没有花纹，只在对着光时能看见环心有一缕极淡的纹路，像水面上一道慢慢散开去的波纹。戴着它，心里那些算来算去的念头会不知不觉稀薄下去，有时候连自己正生谁的气都忘了——人说这叫忘机，也有人说，这叫终于肯歇一歇。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 9300, bj_per: 33 };
this.group_name = "忘机";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 64, bj_per: 24, ds_per: 18, hp_per: 16 } : (n >= 2 ? { gj: 31100 } : null); };