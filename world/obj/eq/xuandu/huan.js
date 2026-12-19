/* 墟心佩（玄都套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "墟心佩", desc: "一枚墟核被磨成圆佩，中间的孔里透出一点幽蓝，据说能让人在墟潮里多撑一口气。", eq_type: EQUIP_TYPE.RING });
this.grade = 4;
this.prop = { gj: 1662, bj_per: 6 };
this.group_name = "玄都";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 15, mz_per: 12, bj_per: 6 } : (n >= 2 ? { gj: 1000 } : null); };
