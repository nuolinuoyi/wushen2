/* 墨魇 —— 玄丘墨魇首领：封招（禁绝招）；墨染持续伤害；幻字（命中下降）；墨海倒灌（半血）。 */
this.inherits(MONSTER);
this.set({
    name: "墨魇", gender: 1, score: 44,
    desc: "墨面之上浮着一个没有五官的人形，通体由墨凝成，连轮廓都在不停地淌。它没有嘴，却有无数的字从它身上剥落，飘在半空绕成一道漩涡——那些字你都认得，可没有一个能连成一句通顺的话。它抬起手，掌心浮出一个斗大的「魇」字，黑得发亮。"
});
WORLD.XZ.monster(this, 740, "boss");
this.skill_map(["bite", 740], ["parry", 700], ["force", 700], ["wanjuan_shubi", 740, "parry"], ["xuanqiu_buer_yu", 700, "parry"], ["taiwei_qingxin", 700, "force"]);
this.cast_n = 0;
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.cast_n++;
    if (this.cast_n % 3 === 0) {
        target.add_status({ id: "seal_pfm", name: "封招", duration: 7000, downside: true, no_diff: true, override: 2, desc: "墨字封招：无法施展绝招" });
        target.send_room("<hir>墨魇伸手一按，一个巨大的「封」字当头压落，$N的招路被封死了！</hir>", this);
    }
    if (Math.random() < 0.35) {
        target.send_room("<hiy>一串墨字绕着$N转了一圈，墨染上了衣襟。</hiy>", this);
        WORLD.COMBAT.dot(target, this, { id: "moran_dot", name: "墨染", dmg: Math.round(this.gj * 0.5), count: 3, every: 4000, desc: "墨染：每息侵蚀气血与神智" });
        WORLD.XZ.debuff(target, "huanzi", "幻字", 6000, { mz_per: -15 }, "眼前字影乱飞：命中下降 15%");
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.half && this.hp <= this.max_hp * 0.5) {
        this.half = true;
        this.send_room("<hir>墨海无风起浪，整片湖面倒卷起来，墨浪排空，朝着岸边狠狠拍下！</hir>");
        const d = Math.round(this.gj * 1.3);
        const env = this.environment;
        if (!env) return;
        for (let it of env.items.slice()) {
            if (it.is_player && it.hp > 0) {
                it.send_room("<hir>墨浪重重砸在$N身上！</hir>");
                it.damage2(d, this);
                WORLD.COMBAT.killCheck(this, it);
            }
        }
        WORLD.XZ.buff(this, "moshen", "墨身", 30000, { diff_sh: 15 }, "墨魇的身躯愈浓：受到伤害减免 15%");
    }
};
this.set_drop(
    { obj: "res/mopo", min: 3, max: 4, odds: 10000 },
    { obj: "eq/moyan/zhen", min: 1, max: 1, odds: 1600 },
    { obj: "eq/moyan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/moyan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/moyan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#wanjuan_shubi", min: 1, max: 1, odds: 700 },
    { obj: "book/book#jiuyou_wuying_shen", min: 1, max: 1, odds: 600 },
    { obj: "book/book#wanhua_guiyuan_qi", min: 1, max: 1, odds: 600 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 }
);
