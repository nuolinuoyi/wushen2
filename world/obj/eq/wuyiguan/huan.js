/* 同袍环（同袍套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "同袍环", desc: "一枚灰铜色的旧指环，环面磨得光滑，看不出原本的花纹，只在内侧刻着两个极小的字，笔画被磨平了大半，怎么也认不全。戴在手上不显眼，可每到天冷的时候，环身会自己透出一点暖意来，暖得极慢，像有人一点一点往你手里哈气。关里的老兵说，这环是拿旧箭头融了打的，打环的人手艺粗，心倒是细。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 8100, bj_per: 31 };
this.group_name = "同袍";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 60, bj_per: 22, fy_per: 16, hp_per: 15 } : (n >= 2 ? { gj: 26900 } : null); };