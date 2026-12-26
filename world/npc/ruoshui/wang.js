/* 弱水君·忘 —— 弱水首领：坐在水心镜上看了一辈子倒影的人；她问你「水里那个，你认得吗」。 */
this.inherits(MONSTER);
this.set({
    name: "弱水君·忘", gender: 2, score: 38,
    desc: "水心镜心的石台上坐着一位白衣女子，衣角浸在水里，却没有湿。她的脸极静，静得像弱水本身，眼睛看着镜中的水中倒影，倒影里也有一个她在看着自己；两个她隔着水光对望，谁也没有先开口。直到你走到台前，她才缓缓抬头，目光越过你，落在你身后那片空空的滩上——你的影子没有跟来。「你身上带着这么多尘，」她说，「水里那个，你还认得吗？」"
});
WORLD.XZ.monster(this, 3790, "boss");
this.skill_map(["force", 3790], ["parry", 3750], ["staff", 3750], ["taiqing_ningxi_jing", 3790, "force"], ["doubing_huitian_qiang", 3780, "staff"], ["kouguan_shouye_jue", 3770, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_chenying", "沉影", 999999, { ds_per: 30, diff_sh_per: 20 }, "沉影：身影沉于弱水，虚实难辨，躲闪+30%、减伤+20%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.zhaojian && this.hp <= this.max_hp * 0.7) {
        this.zhaojian = true;
        this.remove_status("xz_chenying", true);
        this.send_room("<hio>弱水君·忘抬手在镜面上一抹，整片黑水骤然亮了一亮，水光折上来，把$N自己映得清清楚楚，连衣角上的每一粒尘都照了出来——「照见」！</hio>");
        WORLD.XZ.buff(this, "xz_zhaojian", "照见", 999999, { gj_per: 28, bj_per: 25, diff_sh_per: 15 }, "照见：以水为镜，照见来人的一切破绽");
        this.set_temp("reflect", { pct: 0.22, id: "xz_zhaojian_fs" }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_zhaoying", name: "照影", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被水光一照，破绽尽现：命中、普攻速度下降", prop: { mz_per: -25, gjsd_per: -15 }, start_msg: "$n只觉自己从头到脚都被那面黑水照透了，竟无处可藏。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.sanqian_n = (this.sanqian_n || 0) + 1;
    if (this.sanqian_n % 4 === 0) {
        target.send_room("<hir>弱水君·忘掌心一翻，压下一线黑水，那水又轻又沉，轻得像一片羽毛，沉得像一整条河——「三千」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.35), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            WORLD.COMBAT.dot(target, this, { id: "xz_niying_dot", name: "溺影", dmg: Math.round(this.gj * 0.3), count: 2, every: 5000, desc: "黑水渗进影子，闷得人透不过气", tick_msg: "<hir>$N脚下不知何时积起一小汪黑水，每动一下，便有寒意顺着脚踝往上爬。</hir>" });
        }
    }
};
this.set_drop(
    { obj: "res/ruoshui_jing", min: 4, max: 6, odds: 10000 },
    { obj: "eq/ruoshui/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/ruoshui/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/ruoshui/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/ruoshui/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#doubing_huitian_qiang", min: 1, max: 1, odds: 350 },
    { obj: "book/book#daohai_fanjiang_gun", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 5, odds: 10000 },
    { obj: "st/xuanjing", min: 400, max: 500, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 },
    { obj: "wen/huxin", min: 1, max: 1, odds: 1000 }
);
