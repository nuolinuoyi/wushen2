/* 星官·荧惑 —— 白露观星台首领：星移（闪避护体）、荧惑守心（惑乱）、落星（天降重击）。 */
this.inherits(MONSTER);
this.set({
    name: "星官·荧惑", gender: 1, score: 38,
    desc: "观星顶的残台上站着一个人，身披一件以银线织就的星袍，袍角拖在积了百年星砂的地面上，拖出一道长长的浅沟。他的脸隐在兜帽的阴影里，只露出一双亮得过分的眼睛——亮得像两粒刚摘下来的星子，盯得人心里发慌。他抬手，掌心里正静静悬着一粒不断旋着的星砂：「时辰未到，星不肯落。你既来了，便替它落一回落罢。」"
});
WORLD.XZ.monster(this, 1590, "boss");
this.skill_map(["force", 1590], ["dodge", 1560], ["throwing", 1560], ["taiwei_zuowang_jing", 1590, "force"], ["wanxiang_xingluo_qi", 1590, "throwing"], ["xingyun_huanying_bu", 1560, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_xingyi", "星移", 999999, { ds_per: 30, mz_per: 15 }, "星移：荧惑身随星移，躲闪+30%、命中+15%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.shouxin && this.hp <= this.max_hp * 0.6) {
        this.shouxin = true;
        this.remove_status("xz_xingyi", true);
        this.send_room("<hio>星官·荧惑袍袖一展，漫天星砂无风自起，围着$N悠悠转了起来，越转越快，晃得人分不清东西南北——「荧惑守心」！</hio>");
        WORLD.XZ.buff(this, "xz_yinghuo2", "荧惑", 999999, { gj_per: 25, mz_per: 20 }, "荧惑：攻击+25%、命中+20%");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_huoluan", name: "惑乱", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被星砂晃乱了神智：命中下降、普攻速度下降", prop: { mz_per: -25, gjsd_per: -25 }, start_msg: "$n眼里那点清明被漫天星砂一点点搅散，出手已没了准头。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.xing_n = (this.xing_n || 0) + 1;
    if (this.xing_n % 4 === 0) {
        target.send_room("<hir>荧惑并指往天上一引，一粒星砂自虚空坠下，正砸在$N顶门！</hir>", this);
        target.damage2(Math.round(this.gj * 1.25), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_luoxing", "落星", 6000, { fy_per: -12 }, "落星砸顶：防御下降 12%");
    }
};
this.set_drop(
    { obj: "res/xingsha", min: 3, max: 5, odds: 10000 },
    { obj: "eq/guanxing/zhen", min: 1, max: 1, odds: 1600 },
    { obj: "eq/guanxing/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/guanxing/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/guanxing/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#wanxiang_xingluo_qi", min: 1, max: 1, odds: 500 },
    { obj: "book/book#tingxue_xijian_jue", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 2, max: 3, odds: 10000 },
    { obj: "st/xuanjing", min: 140, max: 190, odds: 4000 }
);
