/* 白露主·霜 —— 白露汀首领：白露心玉盏下的那个人，守着满盏不溢的露水，也守着这汀上最冷的一个早晨。 */
this.inherits(MONSTER);
this.set({
    name: "白露主·霜", gender: 2, score: 38,
    desc: "白露心圆滩的玉盏底下，垂着的那束长发忽然动了，发丝一寸寸往回收，收成一个人的形状，披着满身水汽，立在玉盏之下。是个女子，眉眼被水汽浸得极淡，衣裳是一层薄薄的霜色，一动，衣角便有细碎的冰屑簌簌落下来，落到水里，水面便结出一圈极细的白边。她抬手，指尖在盏沿那颗垂而不落的水珠上碰了一下，水珠晃了晃，依旧不落：「一盏露，接满要一整夜；洒了，只要一眨眼。」她低头看你，目光冷得像刚结的薄霜：「我守了很多个早晨，看过很多人来，来了又走。你是头一个走到盏下来的——也是头一个，我得让你尝尝这一盏有多凉的。」她话音落时，满盏的露水自己凝成冰，冰面上一道白气无声地漫开。",
});
WORLD.XZ.monster(this, 6440, "boss");
this.skill_map(["force", 6440], ["staff", 6415], ["blade", 6415], ["parry", 6410], ["dodge", 6410], ["kongsang_yinsi_jing", 6435, "force"], ["bailu_chuanlin_qiang", 6430, "staff"], ["bailu_zhandao", 6425, "blade"], ["chenglu_jianxin_jing", 6420, "parry"], ["huijin_bu", 6415, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_bailu_shuangyi", "霜衣", 999999, { gj_per: 20, fy_per: 24 }, "霜衣：一身薄霜，攻击与防御提升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.jingp && this.hp <= this.max_hp * 0.65) {
        this.jingp = true;
        this.remove_status("xz_bailu_shuangyi", true);
        this.send_room("<hio>白露主·霜把手探进玉盏，满盏的露水眨眼间凝成一整块薄冰；她把冰面往上一托，冰光四散，整片圆滩的地面上都结出了一层白霜——「凝露」！</hio>");
        WORLD.XZ.buff(this, "xz_bailu_ninglu", "凝露", 999999, { gj_per: 26, bj_per: 22, gjsd_per: 18 }, "凝露：露凝成霜，攻击、暴击、速度提升");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_bailu_shuangdong", name: "霜冻", duration: 6000, downside: true, no_diff: true, override: 2, desc: "霜气顺着脚底往上爬：防御、闪避下降", prop: { fy_per: -16, ds_per: -13 }, start_msg: "$n脚底一凉，一层白霜顺着鞋面往上爬，所过之处，血走得都慢了。" });
            }
        }
    }
    if (!this.jiangp && this.hp <= this.max_hp * 0.35) {
        this.jiangp = true;
        this.remove_status("xz_bailu_ninglu", true);
        this.clear_downside(true);
        this.send_room("<hio>白露主·霜把玉盏一倾，盏里那块冰没有落地，只在半空里化成一蓬白茫茫的霜雾，自穹棚顶上无声压下，方圆三尺之内，连空气都凝了一层细白的霜花——「霜降」！</hio>");
        WORLD.XZ.buff(this, "xz_bailu_shuangjiang", "霜降", 999999, { gj_per: 30, bj_per: 26, diff_sh_per: 18 }, "霜降：一汀霜色，攻击、暴击、减伤提升");
        this.set_temp("reflect", { pct: 18 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_bailu_jianghan", name: "降寒", duration: 6000, downside: true, no_diff: true, override: 2, desc: "寒霜压顶，出手迟滞：命中、普攻速度下降", prop: { mz_per: -16, gjsd_per: -13 }, start_msg: "$n呼出的气在面前结成白雾，手指冻得发木，握兵刃的手一颤一颤的。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.shuang_n = (this.shuang_n || 0) + 1;
    if (this.shuang_n % 4 === 0) {
        target.send_room("<hir>白露主·霜两指并拢，对着$N轻轻一弹，指尖飞出一线极细的白光；白光过处，$N护身在半空里「咔」地结了一层薄冰——「弹霜」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.45), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_tan_bing", name: "薄冰", duration: 5000, downside: true, no_diff: true, override: 2, desc: "护身结了一层薄冰，硬而脆：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
            target.add_status({ id: "xz_tan_busy", name: "霜滞", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一线白光冻得半边身子发僵，动作停了半拍才缓过来。" });
        }
    }
};
this.set_drop(
    { obj: "res/bailu_zhu", min: 4, max: 7, odds: 10000 },
    { obj: "eq/bailu/dao", min: 1, max: 1, odds: 1600 },
    { obj: "eq/bailu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/bailu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/bailu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#bailu_chuanlin_qiang", min: 1, max: 1, odds: 900 },
    { obj: "book/book#bailu_zhandao", min: 1, max: 1, odds: 350 },
    { obj: "book/book#chenglu_jianxin_jing", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 360, max: 980, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
