/* 归墟主·寂 —— 归墟首领：万灯尽处守灯的人。她不要你的命，只要你把名字留下。 */
this.inherits(MONSTER);
this.set({
    name: "归墟主·寂", gender: 2, score: 38,
    desc: "归墟心石案后坐着一位看不出年岁的女子，玄衣落在地上，和四周的暗融成一片。她面容很淡，淡得像被水泡过很多年的旧纸，只有一双眼睛是沉的，沉着整个归墟的分量。她膝前那盏灯只剩豆大一点火，灯焰一摇，涡心四周千千万万盏熄掉的灯便齐齐跟着一暗。你走到案前，她没有起身，只把灯往你面前推了推：「走到这里的，都得把名字留下。交出来，我放你走；不交，就坐下，等你的灯也熄。」"
});
WORLD.XZ.monster(this, 3990, "boss");
this.skill_map(["force", 3990], ["parry", 3950], ["staff", 3950], ["taiqing_ningxi_jing", 3990, "force"], ["doubing_huitian_qiang", 3980, "staff"], ["kunlun_zhenque_jue", 3980, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_jizhao", "寂照", 999999, { gj_per: 22, fy_per: 22, diff_sh_per: 10 }, "寂照：寂而常照，攻守俱稳");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.guiliu && this.hp <= this.max_hp * 0.65) {
        this.guiliu = true;
        this.remove_status("xz_jizhao", true);
        this.send_room("<hio>归墟主·寂抬手把石案上的灯芯掐了一截，四下的旧光像潮水一样倒卷回来，尽数灌进她袖中——「归流」！</hio>");
        WORLD.XZ.buff(this, "xz_guiliu", "归流", 999999, { gj_per: 28, gjsd_per: 20, bj_per: 20 }, "归流：万水倒灌，出手更快更沉");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_guiliu_debuff", name: "归流", duration: 6000, downside: true, no_diff: true, override: 2, desc: "气血被倒卷的旧光扯得乱窜：防御、命中下降", prop: { fy_per: -18, mz_per: -18 }, start_msg: "$n只觉一股说不清是冷是暖的东西从脚底倒卷上来，四肢百骸一时都乱了套。" });
            }
        }
    }
    if (!this.wandengjin && this.hp <= this.max_hp * 0.35) {
        this.wandengjin = true;
        this.remove_status("xz_guiliu", true);
        this.send_room("<hio>归墟主·寂缓缓起身，石案上那盏灯终于灭了。涡壁上千千万万盏旧灯，一盏接着一盏暗下去，整片归墟沉进了没有一丝光的黑里——「万灯尽」！</hio>");
        WORLD.XZ.buff(this, "xz_wandengjin", "万灯尽", 999999, { gj_per: 35, bj_per: 30, add_bjsh_per: 30, gjsd_per: 25 }, "万灯尽：灯灭之处，唯余归墟");
        this.set_temp("reflect", { pct: 0.18, id: "xz_wandengjin_fs" }, 30000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_dengmie", name: "灯灭", duration: 8000, downside: true, no_diff: true, override: 2, desc: "眼前一片漆黑，只听得见自己的心跳：命中、普攻速度下降", prop: { mz_per: -25, gjsd_per: -20 }, start_msg: "$n眼前骤然一黑，连自己的手指都看不见了。" });
                WORLD.COMBAT.dot(it, this, { id: "xz_guixu_dot", name: "归墟", dmg: Math.round(this.gj * 0.32), count: 3, every: 5000, desc: "归墟的冷意一点一点往骨头里渗", tick_msg: "<hir>$N只觉指尖渐渐发凉，像是有什么正从身体最深处一点一点退走。</hir>" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.yindeng_n = (this.yindeng_n || 0) + 1;
    if (this.yindeng_n % 4 === 0) {
        target.send_room("<hir>归墟主·寂袖中滑出一点旧光，像有人远远提着一盏灯走来；灯到近前，却是一记沉得没有声响的重击！</hir>", this);
        target.damage2(Math.round(this.gj * 1.4), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_yindeng", "引灯", 5000, { fy_per: -16, ds_per: -12 }, "引灯：被那一盏旧光引走了神，防御、闪避下降");
    }
};
this.set_drop(
    { obj: "res/guixu_ying", min: 5, max: 7, odds: 10000 },
    { obj: "eq/guixu/deng", min: 1, max: 1, odds: 1600 },
    { obj: "eq/guixu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/guixu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/guixu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#xuanji_yuheng_zhu", min: 1, max: 1, odds: 350 },
    { obj: "book/book#bahuang_kouque_shou", min: 1, max: 1, odds: 350 },
    { obj: "book/book#fenqiong_guanri_qiang", min: 1, max: 1, odds: 180 },
    { obj: "book/book#futian_xidi_suo", min: 1, max: 1, odds: 180 },
    { obj: "book/book#kunlun_zhenque_jue", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 5, max: 6, odds: 10000 },
    { obj: "st/xuanjing", min: 450, max: 560, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 },
    { obj: "wen/guiyuan", min: 1, max: 1, odds: 1000 }
);
