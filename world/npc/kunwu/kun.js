/* 铸山主·昆 —— 昆吾山首领：把自己添进了炉膛的老匠人，炉即是他，他即是炉。 */
this.inherits(MONSTER);
this.set({
    name: "铸山主·昆", gender: 1, score: 38,
    desc: "炉心深处盘坐着一个被火光映得半透明的人形，通体泛着将熔未熔的暗红，眉目却极清楚，看得出是个上了年纪的匠人。他身前横着一柄才打了雏形的剑，剑身一面红、一面青，像是同时在炉里烧着、又在砧上冷着。听见脚步，他并不起身，只是伸手把剑在砧上翻了个面，火星「噼啪」溅了一地：「来得正好。这炉火一千年没人添了，你来得正好。」"
});
WORLD.XZ.monster(this, 3290, "boss");
this.skill_map(["force", 3290], ["club", 3250], ["parry", 3250], ["taiqing_ningxi_jing", 3290, "force"], ["daohai_fanjiang_gun", 3290, "club"], ["kouguan_shouye_jue", 3280, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_luwen", "炉温", 999999, { gj_per: 18, fy_per: 18 }, "炉温：以身为炉，攻防俱升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.kailu && this.hp <= this.max_hp * 0.6) {
        this.kailu = true;
        this.remove_status("xz_luwen", true);
        this.send_room("<hio>铸山主·昆终于站起身来，铁砧上的剑胚被他一把握进手里，炉膛里的白热退了下去，却有一团更亮的火从$N自己身上烧了起来——「开炉」！</hio>");
        WORLD.XZ.buff(this, "xz_kailu", "开炉", 999999, { gj_per: 30, bj_per: 25, gjsd_per: 20 }, "开炉：炉门大开，火从身内烧出来");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_huodu", name: "火毒", duration: 6000, downside: true, no_diff: true, override: 2, desc: "炉气入体，骨缝发烫：防御与出手俱缓", prop: { fy_per: -15, gjsd_per: -15 }, start_msg: "$n只觉一股热气直往骨头缝里钻，皮肤下面隐隐泛出暗红。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.cui_n = (this.cui_n || 0) + 1;
    if (this.cui_n % 3 === 0) {
        target.send_room("<hir>铸山主·昆抡起烧红的剑胚当胸一拍，火星顺着$N的衣褶四下流窜！</hir>", this);
        target.damage2(Math.round(this.gj * 1.25), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            WORLD.COMBAT.dot(target, this, { id: "xz_cuihuo_dot", name: "淬火", dmg: Math.round(this.gj * 0.3), count: 2, every: 5000, desc: "炉火烙进皮肉，一阵一阵刺痛", tick_msg: "<hir>$N身上被炉火烙过的地方又烫了起来，像是被人拿烧红的钳子夹了一下。</hir>" });
        }
    }
};
this.set_drop(
    { obj: "res/kunwu_tong", min: 4, max: 6, odds: 10000 },
    { obj: "eq/kunwu/chui", min: 1, max: 1, odds: 1600 },
    { obj: "eq/kunwu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/kunwu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/kunwu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#zhezhu_xianyu_biao", min: 1, max: 1, odds: 900 },
    { obj: "book/book#duanbo_dinglang_qiang", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 3, max: 4, odds: 10000 },
    { obj: "st/xuanjing", min: 280, max: 360, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 },
    { obj: "wen/xuji", min: 1, max: 1, odds: 1000 }
);
