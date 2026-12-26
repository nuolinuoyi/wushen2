/* 万剑残灵 —— 玉京剑冢首领：剑意蓄势（叠满九层爆发）；反伤剑盾；万剑归宗（多段）。 */
this.inherits(MONSTER);
this.set({
    name: "万剑残灵", gender: 1, score: 28,
    desc: "一团由千万点剑光凝成的灵体，立在葬剑窟的最深处。它的身形不断变化，一会儿是高冠束发的长者，一会儿是仗剑而行的少年，一会儿又是一个拄剑喘息的老卒。唯一不变的是它的眼睛——那双眼由两柄极小的剑光凝成，始终冷冷地注视着你。它的身后，无数断剑正缓缓地拔地而起，剑尖齐齐朝前。"
});
WORLD.XZ.monster(this, 620, "boss");
this.skill_map(["bite", 620], ["parry", 580], ["force", 580], ["sword", 620], ["liushuang_shisanjian", 620, "sword"], ["taiwei_qingming_jing", 620, "sword"], ["taiwei_zuowang_jing", 580, "force"]);
this.jianyi = 0;
this.on_begin_fight = function (target, type) {
    WORLD.XZ.buff(this, "wanzhuan_shield", "剑盾", 8000, { reflect: 0 }, "万剑残灵以残剑围身：所受伤害的反噬暂缓");
    this.set_temp("reflect", { pct: 0.35, id: "wanzhuan_shield" });
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    this.jianyi = Math.min(9, this.jianyi + 1);
    this.send_room("<hiy>万剑残灵周身剑光一闪，一股凌厉的剑意正在它体内慢慢蓄积（" + this.jianyi + "/9）。</hiy>");
    if (this.jianyi >= 9) {
        this.jianyi = 0;
        const targets = this.environment ? this.environment.items.filter(it => it.is_player && it.hp > 0) : [];
        this.send_room("<hir>葬剑窟中千万柄断剑一齐出鞘！万剑归宗——</hir>");
        let n = 0;
        for (let t of targets) {
            for (let i = 0; i < 6; i++) {
                if (t.hp <= 0) break;
                t.send_room("<hir>一柄断剑破空而至，钉在$N身上！</hir>", this);
                t.damage2(Math.round(this.gj * 0.45), this);
                n++;
            }
            WORLD.COMBAT.killCheck(this, t);
        }
        if (!this.shield_cd || Date.now() > this.shield_cd) {
            this.shield_cd = Date.now() + 12000;
            this.set_temp("reflect", { pct: 0.35, id: "wanzhuan_shield" });
            WORLD.XZ.buff(this, "wanzhuan_shield", "剑盾", 8000, { diff_sh: 20 }, "万剑残灵以残剑围身：受到伤害的 35% 反噬，且伤害减免 20%");
        }
    }
};
this.set_drop(
    { obj: "res/canjian_hunjing", min: 3, max: 4, odds: 10000 },
    { obj: "eq/jianzhong/jian", min: 1, max: 1, odds: 1600 },
    { obj: "eq/jianzhong/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/jianzhong/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/jianzhong/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#taiwei_qingming_jing", min: 1, max: 1, odds: 700 },
    { obj: "book/book#xuanqiu_buer_yu", min: 1, max: 1, odds: 700 },
    { obj: "book/book#xuanqiu_qingluan_dun", min: 1, max: 1, odds: 600 },
    { obj: "book/book#chiwu_duanyue_zhenjie", min: 1, max: 1, odds: 600 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "wen/jianying", min: 1, max: 1, odds: 1200 }
);
