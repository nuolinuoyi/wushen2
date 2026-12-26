/* 万仞主·崖 —— 万仞壁首领：万仞心石窟里最后那个凿壁的人；他把栈道凿到了云里，最后一步没有凿，只把自己坐进了壁里。 */
this.inherits(MONSTER);
this.set({
    name: "万仞主·崖", gender: 1, score: 38,
    desc: "万仞心那方浅窟里，坐着一个人。他盘膝坐在最上头那排脚窝里，背脊贴着石壁，人却像从石壁里长出来的一样，衣袍与石面相接处结着一层发白的石壳。他面朝窟外，一张脸被云气润得平静无波，看不出年纪，也看不出悲喜，只有一双手还搁在膝头，指节粗大，掌心一层厚厚的老茧，是握了一辈子锤凿的手。听见你在窟前站定，他缓缓睁开眼：「当年跟我一起凿壁的，一共九十七个。凿到半途，有的掉下去了，有的坐下了，有的回头了。最后剩我一个，凿到这儿，抬头一看——云上头还是云。」他伸手在身侧的石壁上轻轻一按，壁面应声裂开一线极细的缝：「你既然来了，就替我凿完这最后一步，或者……先问过我这一关。」",
});
WORLD.XZ.monster(this, 5790, "boss");
this.skill_map(["force", 5790], ["parry", 5760], ["staff", 5760], ["club", 5760], ["dodge", 5760], ["taiqing_ningxi_jing", 5785, "force"], ["zhaodan_jianxin_jing", 5770, "parry"], ["wanren_chuanyun_qiang", 5785, "staff"], ["wanren_kaishan_gun", 5785, "club"], ["wangji_oubu", 5770, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_wanren_xuanbi", "悬壁", 999999, { fy_per: 24, diff_sh_per: 16 }, "悬壁：身与壁连，防御+/减伤+");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.bengya && this.hp <= this.max_hp * 0.6) {
        this.bengya = true;
        this.remove_status("xz_wanren_xuanbi", true);
        this.send_room("<hio>万仞主·崖一掌按在石壁上，整面绝壁应声一震，壁顶那层厚云里滚落无数碎石，碎石砸在他肩头，却像砸进了石里，反把那身石壳砸得更厚、更沉——「崩崖」！</hio>");
        WORLD.XZ.buff(this, "xz_bengya", "崩崖", 999999, { gj_per: 28, bj_per: 24, gjsd_per: 18 }, "崩崖：崖崩身起，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_zhuishi", name: "坠石", duration: 6000, downside: true, no_diff: true, override: 2, desc: "头顶碎石不断坠落，压得人抬不起头：防御、闪避下降", prop: { fy_per: -18, ds_per: -14 }, start_msg: "$n头顶碎石簌簌而落，一块接一块砸在肩上，砸得$n肩头一塌，护身劲气也跟着碎了。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.ya_n = (this.ya_n || 0) + 1;
    if (this.ya_n % 3 === 0) {
        target.send_room("<hir>万仞主·崖五指一收，窟顶石缝里崩下一块磨盘大的青石，带着云气直直砸落；石未至，一股沉势已先压在$N头顶——「落石」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_ya_luo", name: "落石", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被落石余劲压在肩背：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
            WORLD.COMBAT.dot(target, this, { id: "xz_ya_luoshi_dot", name: "石伤", dmg: Math.round(this.gj * 0.22), count: 2, every: 2000, desc: "落石余劲震伤内腑，持续受损", tick_msg: "$n胸腹间一阵闷痛，方才那块落石压在身上的分量，还在一寸一寸往下沉。" });
        }
    }
};
this.set_drop(
    { obj: "res/wanren_shi", min: 4, max: 7, odds: 10000 },
    { obj: "eq/wanren/qiang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wanren/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wanren/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wanren/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#wanren_kaishan_gun", min: 1, max: 1, odds: 350 },
    { obj: "book/book#wanren_chuanyun_qiang", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 800, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);