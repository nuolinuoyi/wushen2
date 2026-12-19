/* 朽木桩 —— 天门渡小怪：渡口那些「没答上来」的人，最后都成了这个。 */
this.inherits(MONSTER);
this.set({
    name: "朽木桩", gender: 1, score: 7,
    desc: "半截插在栈桥板缝里的朽木桩，齐腰高，桩身上缠着几圈烂麻绳。凑近了才看清，木桩顶端隐约还留着人的眉目轮廓，被风雨啃得只剩浅浅几道，嘴唇的位置微微张着，像是还卡着半句没答上来的话。你盯着它看时，桩身竟极轻地晃了一晃。"
});
WORLD.XZ.monster(this, 2050, "normal");
this.skill_map(["force", 2050], ["parry", 2000], ["club", 2000], ["bengshi_liebei_gun", 2050, "club"], ["qingyuan_shouxin_jue", 2040, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xz_muzhuang_chan", "桩缠", 5000, { ds_per: -12 }, "桩缠：烂麻绳缠了小半只脚，身法一滞");
        target.send_room("<hiy>朽木桩腰间那几圈烂麻绳骤然收紧，绳头悄悄缠上了$N的脚踝。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/yudu_mu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianmen/yi", min: 1, max: 1, odds: 150 },
    { obj: "eq/tianmen/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tiaoyue_fenyun_qiang", min: 1, max: 1, odds: 160 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
