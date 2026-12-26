/* 长庚主·昏 —— 长庚渡首领：守着井口星液的老钓客；钓的不是星，是掉进河里的那半个自己。 */
this.inherits(MONSTER);
this.set({
    name: "长庚主·昏", gender: 1, score: 38,
    desc: "黑曜石台正中那口深井边，坐着一个披蓑衣的人。蓑衣早已看不出原本的颜色，被星液浸得发亮，一根篾条从肩头垂下来，弯成一道很低的弧。他手里的钓竿极长，竿头没入井口星液，不垂线，也不垂钩，只是那么安安静静地悬着，像在等一个不会咬钩的东西。你踏上石台，他慢慢侧过身来，露出一张半分倦意的脸，眼里映着井里那点星：「这条河我渡了很多年，渡过去的人没有一个回头。我坐在这里钓，钓的也不是星。我问你一句——你这一路走来，有没有什么，是你舍不得放下的？」他把钓竿往膝上一横，星液顺着竿身缓缓漫起：「答不上来，就先别过。」"
});
WORLD.XZ.monster(this, 5145, "boss");
this.skill_map(["force", 5145], ["parry", 5115], ["throwing", 5115], ["dodge", 5115], ["whip", 5115], ["taiqing_ningxi_jing", 5140, "force"], ["taishang_buzheng_jing", 5130, "parry"], ["changgeng_zhui", 5140, "throwing"], ["xingcha_duhai_bu", 5135, "dodge"], ["tianxian_suo", 5130, "whip"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_changgeng_deng", "长庚", 999999, { fy_per: 22, ds_per: 16, diff_sh_per: 10 }, "长庚：星悬不落，防御+/闪避+/减伤+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.xingluo && this.hp <= this.max_hp * 0.6) {
        this.xingluo = true;
        this.remove_status("xz_changgeng_deng", true);
        this.send_room("<hio>长庚主·昏把钓竿轻轻一提，整口井的星液随竿而起，在半空中炸成一蓬亮得刺眼的星雨；星雨落处，他周身蓑衣寸寸发亮——「星落」！</hio>");
        WORLD.XZ.buff(this, "xz_xingluo", "星落", 999999, { gj_per: 28, bj_per: 22, gjsd_per: 18 }, "星落：星雨满身，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_shilu", name: "失路", duration: 6000, downside: true, no_diff: true, override: 2, desc: "眼前星雨乱坠，来路去向一时都认不分明：命中、闪避下降", prop: { mz_per: -16, ds_per: -14 }, start_msg: "$n眼前星雨乱坠，脚下明明是石台，却像一下子踩进了没底的水里，分不清哪边是来路。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.hun_n = (this.hun_n || 0) + 1;
    if (this.hun_n % 3 === 0) {
        target.send_room("<hir>长庚主·昏钓竿一抖，竿头挑起一颗压缩得发白的星子，随手甩向$N：那一颗看着轻，落到近前却重得压人——「坠星」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_hun_ya", name: "坠星", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被坠星压得肩背一沉：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
        }
    }
};
this.set_drop(
    { obj: "res/changgeng_xing", min: 4, max: 7, odds: 10000 },
    { obj: "eq/changgeng/zhen", min: 1, max: 1, odds: 1600 },
    { obj: "eq/changgeng/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/changgeng/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/changgeng/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#changgeng_zhui", min: 1, max: 1, odds: 900 },
    { obj: "book/book#xingcha_duhai_bu", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 800, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);