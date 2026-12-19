/* 删书人·删 —— 汗青首领：坐镇汗青心的最后一位编者；他这一生只做一件事——把不该留下的，一简一简删干净。 */
this.inherits(MONSTER);
this.set({
    name: "删书人·删", gender: 1, score: 38,
    desc: "石台上坐着一位背对着洞壁的人，一身灰袍洗得发白，手边搁着一柄巴掌长的裁简刀，刀身极薄，映着壁上那些密密麻麻的字。他正低着头删一卷竹简：每删一字，便将那片简轻轻一刮，刮下的墨屑落在膝前，积了薄薄一层。他删得极慢，也极稳，落刀处没有一个多余的字。听见脚步声，他停了手，目光仍落在简上：「史书是写给后人看的，可后人只看他们想看的。与其叫后人误读，不如我替他们删干净——你身上，也有不少该删的。」"
});
WORLD.XZ.monster(this, 4440, "boss");
this.skill_map(["force", 4440], ["parry", 4400], ["blade", 4400], ["unarmed", 4400], ["whip", 4395], ["taiqing_ningxi_jing", 4440, "force"], ["chunqiu_bixiao_zhang", 4440, "unarmed"], ["weibian_sanjue_suo", 4435, "whip"], ["zhaoye_fenguang_dao", 4435, "blade"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_zhupi", "朱批", 999999, { gj_per: 20, bj_per: 15 }, "朱批：批注已下，攻+/暴+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.shan_shen && this.hp <= this.max_hp * 0.55) {
        this.shan_shen = true;
        this.remove_status("xz_zhupi", true);
        this.send_room("<hio>删书人·删把裁简刀往膝上一横，刀锋亮如一线秋水：「这一段，我替你删了。」话音未落，汗青心四壁的字一齐暗了一暗，整座藏书洞像是被人揭去了一页——「删」！</hio>");
        WORLD.XZ.buff(this, "xz_shan", "删", 999999, { gj_per: 24, bj_per: 20, gjsd_per: 22 }, "删：删繁就简，出手再无赘余，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_seal_pfm", name: "封招", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n只觉脑子里的招式被人拿刀一刮，竟一时想不起该用哪一招！", desc: "招式被删：绝招暂时封住" });
                it.add_status({ id: "xz_xiao_bi", name: "削笔", duration: 6000, downside: true, no_diff: true, override: 2, desc: "如笔被削去锋毫：命中、防御下降", prop: { mz_per: -15, fy_per: -12 }, start_msg: "$n只觉自己的锋芒像一支笔被人削去了一截，再也刺不出去。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.huajian_n = (this.huajian_n || 0) + 1;
    if (this.huajian_n % 3 === 0) {
        target.send_room("<hir>删书人·删裁简刀斜斜一抹，刀锋过处不留血也不留痕，只把$N衣上的一角轻轻划开——「划简」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.29), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            WORLD.COMBAT.dot(target, this, { id: "xz_moshi_dot", name: "墨蚀", dmg: Math.round(this.gj * 0.3), count: 2, every: 5000, desc: "刀痕里渗出墨来，正一点点往骨子里蚀", tick_msg: "<hir>$N被刀划开的那道细痕又渗出一线黑墨，正一点点往骨子里蚀进去。</hir>" });
        }
    }
};
this.set_drop(
    { obj: "res/shanyu_jian", min: 4, max: 6, odds: 10000 },
    { obj: "eq/hanqing/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/hanqing/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/hanqing/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/hanqing/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#chunqiu_bixiao_zhang", min: 1, max: 1, odds: 900 },
    { obj: "book/book#weibian_sanjue_suo", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 4, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 340, max: 440, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
