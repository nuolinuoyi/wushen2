/* 焚京旧主·余烬 —— 劫火废京首领：劫火（灼烧）、同焚（半血自焚全场）、灰烬重生（一次回血）。 */
this.inherits(MONSTER);
this.set({
    name: "焚京旧主·余烬", gender: 1, score: 38,
    desc: "宫门烧得只剩一截门轴，门轴前站着一个背对着你的人的影子——不是人，是一团被天火揉成了人形的余烬，轮廓还穿着国主的朝服，衣摆却早已化成了飘散的火星。他每动一下，脚下便有一圈火纹荡开。感应到你的脚步，他缓缓回过头来，那张由灰与火拼成的脸上一片平静：「这把火烧了四十九日，够长了。你若能把它拿走，朕的京，就当还你。」"
});
WORLD.XZ.monster(this, 1780, "boss");
this.skill_map(["force", 1780], ["blade", 1740], ["parry", 1740], ["jieyu_buzhou_jing", 1760, "force"], ["chiwu_duanyue_zhenjie", 1750, "blade"], ["dameng_zhanchou_dao", 1780, "blade"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_yujin", "余烬", 999999, { diff_sh: 18, gj_per: 15 }, "余烬：余火未熄，减伤+18%、攻击+15%");
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.huo_n = (this.huo_n || 0) + 1;
    if (this.huo_n % 3 === 0) {
        WORLD.COMBAT.dot(target, this, { id: "xz_jiehuo_dot", name: "劫火", dmg: Math.round(this.gj * 0.5), count: 3, every: 4000, desc: "劫火附身：每息灼烧一次", tick_msg: "<hir>暗红的火苗从$N的衣襟里钻出来，舔过皮肤，留下一道焦黑的纹。</hir>" });
        target.send_room("<hir>余烬抬手虚虚一按，一朵暗红的火苗落在$N肩头，像生了根似的烧了起来。</hir>", this);
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.fenshen && this.hp <= this.max_hp * 0.45) {
        this.fenshen = true;
        this.send_room("<hio>余烬忽然张开双臂，把满身的火光全拢回了胸口，脚下的火纹一圈圈亮到了最盛——「同焚」！他不是要烧你，是要把自己这最后一点也烧给你看。</hio>");
        const env = this.environment;
        this.add_status({
            id: "xz_tongfen", name: "同焚", duration: 2500, duration_count: 3, no_diff: true, downside: true,
            desc: "同焚：每 2.5 秒向在场所有生灵倾泻余火",
            on_interval: function (me2) {
                if (!env) return;
                for (let it of env.items.slice()) {
                    if (it.is_player && it.hp > 0) {
                        it.send_room("<hir>余烬身上的火轰然炸开一圈，灼热的气浪把$N掀得连退几步！</hir>");
                        it.damage2(Math.round(me2.gj * 0.7), me2);
                        WORLD.COMBAT.killCheck(me2, it);
                    }
                }
            }
        });
    }
    if (!this.zhongsheng && this.hp <= this.max_hp * 0.15) {
        this.zhongsheng = true;
        this.send_room("<hio>散开的灰烬里有微光亮了一下，像一捧将熄的炭被人重新吹着了——余烬要从灰里长回来了！</hio>");
        WORLD.COMBAT.heal(this, Math.round(this.max_hp * 0.12));
        WORLD.XZ.buff(this, "xz_chenhui", "灰烬重生", 999999, { gjsd_per: 25, gj_per: 20 }, "灰烬重生：攻击+20%、普攻速度+25%");
    }
};
this.set_drop(
    { obj: "res/jiehuo_tan", min: 3, max: 5, odds: 10000 },
    { obj: "eq/huozhong/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/huozhong/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/huozhong/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/huozhong/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#liuying_zhuihun_qiang", min: 1, max: 1, odds: 500 },
    { obj: "book/book#tunri_shixing_jue", min: 1, max: 1, odds: 350 },
    { obj: "book/book#dameng_zhanchou_dao", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 3, max: 3, odds: 10000 },
    { obj: "st/xuanjing", min: 180, max: 240, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 2, odds: 3000 },
    { obj: "wen/zhuihun", min: 1, max: 1, odds: 1000 }
);
