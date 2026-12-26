/* 蜃楼主·阿蜃 —— 云梦泽首领：你在雾里看见的那座城，是她吐了九百年的一口气。 */
this.inherits(MONSTER);
this.set({
    name: "蜃楼主·阿蜃", gender: 0, score: 38,
    desc: "水镜中央的倒影里坐着一位女子，身量不高，一身水色长裙，裙摆以下渐渐淡成雾气，看不出是坐着还是浮着。她的眉眼生得极淡，像水墨里晕开的一笔，唯有唇色很深，微微张着，像刚吐出一口很长的气。见你走到近前，她抬手向四周轻轻一拂——四面八方的雾里一齐亮起了城郭的灯火：「你看，这座城多好。来了，就别急着走。」"
});
WORLD.XZ.monster(this, 2290, "boss");
this.skill_map(["force", 2290], ["dodge", 2250], ["throwing", 2250], ["taiwei_zuowang_jing", 2290, "force"], ["liuxing_zhuiyue_zhen", 2290, "throwing"], ["talin_xunfeng_bu", 2250, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_shenqi", "蜃气", 999999, { ds_per: 30, mz_per: 20 }, "蜃气：身在雾中如水映影，躲闪+30%、命中+20%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.qiancheng && this.hp <= this.max_hp * 0.6) {
        this.qiancheng = true;
        this.remove_status("xz_shenqi", true);
        this.send_room("<hio>阿蜃轻轻吐出一口白气，那口气迎风便长，一瞬间铺成了半座城的轮廓——飞檐、街巷、行人，齐齐亮着灯。她立在城楼最高处：「雾起千城，诸位——请进城！」</hio>");
        WORLD.XZ.buff(this, "xz_huanshen", "幻身", 999999, { ds_per: 25, gj_per: 20, mz_per: 15 }, "幻身：真身藏于千城之中");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_micheng", name: "迷城", duration: 6000, downside: true, no_diff: true, override: 2, desc: "面前千门万户，不知哪一扇是真：命中、普攻速度下降", prop: { mz_per: -25, gjsd_per: -20 }, start_msg: "$n眼前骤然铺开半座灯火通明的城，每一扇门后都像站着一个人，$n一时不知该往哪边出手。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.lou_n = (this.lou_n || 0) + 1;
    if (this.lou_n % 4 === 0) {
        target.send_room("<hir>阿蜃广袖一垂，头顶那座雾城的飞檐楼阁齐齐一沉，连着整片雾一起朝$N身上压了下来——「蜃楼倾」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.3), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_louya", "楼压", 6000, { fy_per: -12 }, "楼压：被半座雾城的影子压在肩上，防御-12%");
    }
};
this.set_drop(
    { obj: "res/mengze_lian", min: 4, max: 6, odds: 10000 },
    { obj: "eq/yunmeng/ling", min: 1, max: 1, odds: 1600 },
    { obj: "eq/yunmeng/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/yunmeng/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/yunmeng/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#bengshi_liebei_gun", min: 1, max: 1, odds: 900 },
    { obj: "book/book#huifeng_luoyan_bu", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 3, max: 4, odds: 10000 },
    { obj: "st/xuanjing", min: 240, max: 320, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 700 },
    { obj: "wen/huiqi", min: 1, max: 1, odds: 1000 }
);
