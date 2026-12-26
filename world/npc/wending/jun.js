/* 问鼎主·钧 —— 问鼎台首领：石阙后大鼎前最后的那个人；九鼎铸成的那一天起，他就坐在鼎前，替所有人问同一句话。 */
this.inherits(MONSTER);
this.set({
    name: "问鼎主·钧", gender: 1, score: 38,
    desc: "问鼎心的圆台上，那尊两丈大鼎的鼎足旁，坐着一个人。他身量不高，穿着最寻常的麻布衣，衣裳洗得发白，袖口挽着，露出小臂上一道道被铜屑划出来的细痕。膝上搁着一只小小的铜锤，锤头磨得锃亮，锤柄却细得可怜，像小孩玩的物件。他不看你，只抬手拿铜锤在鼎足上轻轻一敲，「嗡——」的一声，满台天光都跟着晃了晃，云海在那一声里退开半尺。「这尊鼎铸成时，一共用了九千九百九十九块铜，每一块都刻过一个人的名字。铸到最后一角，工匠说还差一块，便把刻着自己名字的那一块抛了进去。」他终于抬起头来，目光很平，平得像鼎里那一轮不动天光：「你走上来了，很好。可我得问问——这一路，你敢不敢把自己的名字，也抛进去？」他把铜锤一搁，慢慢站起，大鼎里那轮天光应声而起。",
});
WORLD.XZ.monster(this, 5990, "boss");
this.skill_map(["force", 5990], ["parry", 5960], ["sword", 5960], ["blade", 5960], ["whip", 5960], ["staff", 5960], ["bite", 5960], ["baoyi_wending_jing", 5990, "force"], ["zhending_jian_jing", 5985, "sword"], ["tianxin_shoulu_jue", 5975, "parry"], ["wending_zhanchendao", 5985, "blade"], ["jiuding_xuangang_suo", 5985, "whip"], ["wanren_chuanyun_qiang", 5980, "staff"], ["pengding_tunyuan_jue", 5985, "bite"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_wending_jiuding", "九鼎", 999999, { gj_per: 22, fy_per: 24 }, "九鼎：鼎足镇台，攻+/防+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.wendingp && this.hp <= this.max_hp * 0.65) {
        this.wendingp = true;
        this.remove_status("xz_wending_jiuding", true);
        this.send_room("<hio>问鼎主·钧把铜锤往鼎口一敲，大鼎里那轮天光应声腾起，绕着圆台化作一圈亮得刺眼的光轮；他立在光轮正中，麻布衣被照得透明，整个人像被那光托了起来——「问鼎」！</hio>");
        WORLD.XZ.buff(this, "xz_wending_wen", "问鼎", 999999, { gj_per: 28, bj_per: 26, gjsd_per: 20 }, "问鼎：鼎光在身，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_dingfu", name: "鼎缚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被鼎光压在身上，周身像被什么无形的东西缚住：防御、闪避下降", prop: { fy_per: -18, ds_per: -14 }, start_msg: "$n只觉肩头一沉，像有一尊看不见的鼎压了下来，护身劲气被压得咯咯作响。" });
            }
        }
    }
    if (!this.guidingp && this.hp <= this.max_hp * 0.35) {
        this.guidingp = true;
        this.remove_status("xz_wending_wen", true);
        this.clear_downside(true);
        this.send_room("<hio>问鼎主·钧忽然收了势，双手按在鼎沿，那尊两丈大鼎竟缓缓转动起来，鼎身密密的字痕一齐亮了，一轮天光自鼎口倒灌而下，把他整个人都沉进了鼎影里；他抬起头，眼里映着整尊鼎的光——「归鼎」！</hio>");
        WORLD.XZ.buff(this, "xz_wending_gui", "归鼎", 999999, { gj_per: 32, bj_per: 28, diff_sh_per: 20 }, "归鼎：鼎归于身，攻+/暴+/减伤+");
        this.set_temp("reflect", { pct: 18 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_yading", name: "压鼎", duration: 6000, downside: true, no_diff: true, override: 2, desc: "整尊鼎的分量都压在肩上，出手迟滞：命中、普攻速度下降", prop: { mz_per: -16, gjsd_per: -14 }, start_msg: "$n脊背猛地一弯，像真有一尊大鼎压在了肩上，连抬手都沉得厉害。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.jun_n = (this.jun_n || 0) + 1;
    if (this.jun_n % 4 === 0) {
        target.send_room("<hir>问鼎主·钧屈指在鼎沿一弹，整尊大鼎应声长鸣，那声浪裹着天光撞在$N胸口，像被整座山轻轻推了一把——「鼎震」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.45), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_jun_ya", name: "鼎震", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被鼎鸣震得五脏翻涌：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
            target.add_status({ id: "xz_jun_busy", name: "震", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一声鼎鸣震得耳中轰鸣，一时竟回不过神来。" });
        }
    }
};
this.set_drop(
    { obj: "res/wending_tong", min: 4, max: 7, odds: 10000 },
    { obj: "eq/wending/shuo", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wending/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wending/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wending/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#zhending_jian_jing", min: 1, max: 1, odds: 900 },
    { obj: "book/book#baoyi_wending_jing", min: 1, max: 1, odds: 350 },
    { obj: "book/book#pengding_tunyuan_jue", min: 1, max: 1, odds: 180 },
    { obj: "book/book#wending_zhanchendao", min: 1, max: 1, odds: 180 },
    { obj: "book/book#jiuding_xuangang_suo", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 800, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 },
    { obj: "wen/dingyin", min: 1, max: 1, odds: 900 }
);