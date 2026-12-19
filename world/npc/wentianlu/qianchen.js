/* 问天者·前尘 —— 问天古道首领：三阶段（叩问 / 诘问 / 问天），落阶斩与天倾。 */
this.inherits(MONSTER);
this.set({
    name: "问天者·前尘", gender: 1, score: 38,
    desc: "问天台的最高一级石阶上坐着一个人，膝上横着一柄质朴的剑，剑格上刻着两个小字：「敢问」。他听见你的脚步声，也不回头，只把手边的一小块青石往旁边挪了挪，空出半级台阶：「坐。」你走近时才看清他的脸——眉眼与你七分相似，只是眼角多了几道风霜刻出的纹。「我在这儿坐了很久了，」他说，「等你走上来，替我问一问这天：当年我丢在路上的那些东西，值不值。」"
});
WORLD.XZ.monster(this, 1980, "boss");
this.skill_map(["force", 1980], ["sword", 1940], ["dodge", 1940], ["parry", 1940], ["jieyu_buzhou_jing", 1960, "force"], ["zhoutian_xingyun_jian", 1980, "sword"], ["xingyun_huanying_bu", 1940, "dodge"]);
this.phase = 1;
this.on_begin_fight = function () {
    this.send_room("<hio>问天者·前尘缓缓起身，把那柄刻着「敢问」的剑横在身前——第一问：你，凭什么走到这里？</hio>");
    WORLD.XZ.buff(this, "xz_qianchen", "前尘", 999999, { diff_sh: 16, zj_per: 15 }, "前尘：减伤+16%、招架+15%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    const r = this.hp / this.max_hp;
    if (this.phase === 1 && r <= 0.7) {
        this.phase = 2;
        this.send_room("<hio>前尘收剑入鞘，伸出一指点了点自己的心口——第二问：你，一路丢下那些东西，夜里可曾后悔？</hio>");
        WORLD.XZ.buff(this, "xz_qianchen2", "诘问", 999999, { gj_per: 22, mz_per: 20, gjsd_per: 15 }, "诘问：攻击+22%、命中+20%、普攻速度+15%");
    } else if (this.phase === 2 && r <= 0.35) {
        this.phase = 3;
        this.send_room("<hir>前尘抬头望天，忽然笑了。他双手握剑，剑尖缓缓指向你——最后一问：你，还问不问？</hir>");
        WORLD.XZ.buff(this, "xz_qianchen3", "问天", 999999, { gj_per: 35, bj_per: 10, ds_per: 15 }, "问天：攻击+35%、暴击+10%、躲闪+15%");
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.zhan_n = (this.zhan_n || 0) + 1;
    if (this.zhan_n % 4 === 0) {
        target.send_room("<hir>前尘一剑递出，剑势平平无奇，偏偏避无可避——「落阶斩」。</hir>", this);
        target.damage2(Math.round(this.gj * 1.3), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_luojie", "落阶", 6000, { fy_per: -15, zj_per: -12 }, "落阶：被这一剑压得低了半头，防御-15%、招架-12%");
    }
};
this.set_drop(
    { obj: "res/wentian_shi", min: 3, max: 5, odds: 10000 },
    { obj: "eq/wentian/jian", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wentian/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wentian/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wentian/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#xingyun_huanying_bu", min: 1, max: 1, odds: 500 },
    { obj: "book/book#fuhai_fantian_zhang", min: 1, max: 1, odds: 180 },
    { obj: "book/book#zhoutian_xingyun_jian", min: 1, max: 1, odds: 100 },
    { obj: "book/book#jieyu_buzhou_jing", min: 1, max: 1, odds: 100 },
    { obj: "st/wudaoshi", min: 4, max: 4, odds: 10000 },
    { obj: "st/xuanjing", min: 240, max: 320, odds: 4000 },
    { obj: "st/yuanjing", min: 2, max: 4, odds: 3000 }
);
