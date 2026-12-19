/* 执子者·弈 —— 天元局首领：坐在天元上的一枚白子；他来这一盘棋上，只是为了等一个肯坐下来的人。 */
this.inherits(MONSTER);
this.set({
    name: "执子者·弈", gender: 1, score: 38,
    desc: "天元上坐着一位青衣人，膝前两罐棋子都是空的，手里却拈着一枚白子，像是从棋盘上刚摘下来，还带着星光的余温。他的眉眼淡得像洇开的墨，看人时没有敌意，只有一种极耐心的打量，像在看一盘棋里刚落下的一手：「你来了。这盘棋下到一半，对手跑了，我只好坐在这里等——等一个肯替我把它下完的人。」他把那枚白子轻轻一抛，白子落进指间，又弹了出去。"
});
WORLD.XZ.monster(this, 4145, "boss");
this.skill_map(["force", 4145], ["parry", 4105], ["throwing", 4105], ["taiqing_ningxi_jing", 4145, "force"], ["yizi_luotian", 4145, "throwing"], ["kouguan_shouye_jue", 4135, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_rangxian", "让先", 999999, { ds_per: 30, diff_sh_per: 20 }, "让先：先手让与人，自身却如星位已定，躲闪+30%、减伤+20%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.kaijie && this.hp <= this.max_hp * 0.65) {
        this.kaijie = true;
        this.remove_status("xz_rangxian", true);
        this.send_room("<hio>执子者·弈把手里那枚白子往枰心一按，整盘棋忽然活了：先前被提走的空位一齐亮起来，四面八方的星光朝他袖中倒灌——「开劫」！</hio>");
        WORLD.XZ.buff(this, "xz_kaijie", "开劫", 999999, { gj_per: 26, bj_per: 24, gjsd_per: 18 }, "开劫：劫材俱备，落子如飞，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_jie_debuff", name: "劫", duration: 6000, downside: true, no_diff: true, override: 2, desc: "身在劫中，进退两难：防御、命中下降", prop: { fy_per: -16, mz_per: -14 }, start_msg: "$n只觉脚下那一点星位忽然变成了一个劫，走一步也不对，停一步也不对。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.tizi_n = (this.tizi_n || 0) + 1;
    if (this.tizi_n % 3 === 0) {
        target.send_room("<hir>执子者·弈屈指一弹，一线星芒自他指间直坠而下，落在$N身上时竟像整片夜空被轻轻一提——「提子」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.3), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_tizi", "提子", 5000, { ds_per: -14, fy_per: -12 }, "提子：如一颗子被从棋盘上提起，脚下空落落的，闪避、防御俱降");
    }
};
this.set_drop(
    { obj: "res/xingzi_shi", min: 4, max: 6, odds: 10000 },
    { obj: "eq/tianyuan/zi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/tianyuan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/tianyuan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/tianyuan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#yizi_luotian", min: 1, max: 1, odds: 900 },
    { obj: "book/book#tunzi_shiyuan_jue", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 4, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 380, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
