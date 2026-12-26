/* 无何主·空 —— 无何乡首领：无何心空井沿上坐着的那个洞，井里的东西都被它忘了，它自己是井里唯一还记着点什么的东西。 */
this.inherits(MONSTER);
this.set({
    name: "无何主·空", gender: 1, score: 38,
    desc: "无何心的那口大井沿上，坐着一个「空」。看不出形状，也看不出年纪，只能看见一团比四周更白一些的空白，空白里隐隐有一张脸，脸的五官像被水洇过的墨，模模糊糊。井沿上那道被磨了许多年的洞，正是它坐出来的。「这乡里的一切，」空白里传出的声音很轻，轻得像纸页翻动，「都是被我忘掉的。忘掉不是丢了，是我不肯再记着——记着的东西会旧，会疼，会舍不得放。」空白微微动了动，一股极轻的凉意自井口漫了出来：「你身上有很多东西吧？名字，来路，还有一口气——交给我，我替你忘掉。忘干净了，就不必再往前走了。」它说着，井口那团灰白的尘忽然聚拢，聚成一个极慢的旋。",
});
WORLD.XZ.monster(this, 6790, "boss");
this.skill_map(["force", 6790], ["bite", 6760], ["whip", 6760], ["parry", 6760], ["dodge", 6760], ["kongsang_yinsi_jing", 6785, "force"], ["wuhe_tunxu_jue", 6780, "bite"], ["wuhe_chansi_suo", 6775, "whip"], ["chenglu_jianxin_jing", 6770, "parry"], ["huijin_bu", 6770, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_wuhe_kongyi", "空意", 999999, { gj_per: 22, fy_per: 24 }, "空意：身如空白，攻击与防御提升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.tunp && this.hp <= this.max_hp * 0.65) {
        this.tunp = true;
        this.remove_status("xz_wuhe_kongyi", true);
        this.send_room("<hio>无何主·空缓缓抬起那张模糊的脸，井口一吸，四面的空白一齐往里一缩；它身上那点白猛然涨开，把整片圆场都吞了进去——「吞虚」！</hio>");
        WORLD.XZ.buff(this, "xz_wuhe_tunxu", "吞虚", 999999, { gj_per: 26, bj_per: 24, gjsd_per: 18 }, "吞虚：虚入腹中，攻击、暴击、速度提升");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_wuhe_xuline", name: "虚缠", duration: 6000, downside: true, no_diff: true, override: 2, desc: "身上像被抽走了一层：防御、闪避下降", prop: { fy_per: -18, ds_per: -14 }, start_msg: "$n只觉身上轻了一截，像有什么东西被那口井悄悄吸走了，护身劲气薄了一大片。" });
            }
        }
    }
    if (!this.huaip && this.hp <= this.max_hp * 0.35) {
        this.huaip = true;
        this.remove_status("xz_wuhe_tunxu", true);
        this.clear_downside(true);
        this.send_room("<hio>无何主·空整个身子向井口里一沉，又一寸寸浮起；浮起来的空白比先前淡了一倍，淡得几乎融进四面的空白里，连井沿那道洞也淡了——「归无何」！</hio>");
        WORLD.XZ.buff(this, "xz_wuhe_gui", "归无何", 999999, { gj_per: 30, bj_per: 28, diff_sh_per: 20 }, "归无何：乡归于无，攻击、暴击、减伤提升");
        this.set_temp("reflect", { pct: 18 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_wuhe_wuxing", name: "忘形", duration: 6000, downside: true, no_diff: true, override: 2, desc: "连自己在使什么招都一时想不起：命中、普攻速度下降", prop: { mz_per: -17, gjsd_per: -14 }, start_msg: "$n脑子里忽然一片空白，刚提起来的招式像纸一样被抽走，连对手在哪儿都看不太清。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.kong_n = (this.kong_n || 0) + 1;
    if (this.kong_n % 4 === 0) {
        target.send_room("<hir>无何主·空忽然贴近，模糊的脸在你眼前一瞬清晰起来——那是一张什么也没有的脸；$N只觉得胸口一空，像被连人带气吞下去一口——「噬空」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.5), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_wuhe_shikong", name: "噬空", duration: 5000, downside: true, no_diff: true, override: 2, desc: "胸口一片空落落的凉：防御、减伤下降", prop: { fy_per: -15, diff_sh_per: -9 } });
            target.add_status({ id: "xz_wuhe_shikong_busy", name: "空落", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n胸口一空，像是被吞走了什么要紧的东西，整个人愣在了当场。" });
        }
    }
};
this.set_drop(
    { obj: "res/wuhe_chen", min: 4, max: 7, odds: 10000 },
    { obj: "eq/wuhe/suo", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wuhe/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wuhe/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wuhe/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#guihe_zhang", min: 1, max: 1, odds: 900 },
    { obj: "book/book#wuhe_tunxu_jue", min: 1, max: 1, odds: 350 },
    { obj: "book/book#wuhe_chansi_suo", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 420, max: 1160, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
