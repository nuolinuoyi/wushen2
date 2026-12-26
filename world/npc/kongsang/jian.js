/* 空桑主·茧 —— 空桑林首领：空桑心里的那枚巨茧，茧里盘着一个瘦长的影子，谁也说不清他是谁，只知他替这林里的每一枚茧守过一个夜。 */
this.inherits(MONSTER);
this.set({
    name: "空桑主·茧", gender: 1, score: 38,
    desc: "空桑心的空地正中，那枚比人还高的青茧悬在半空，离地三尺，茧壳半透明，青白里透着一线微光。你走近时，茧壳上渗出一层薄薄的雾气，雾里浮出一张人脸，看不清眉眼，只看得见嘴角那一线很淡的笑。「别找了。」茧里传出来的声音不响，却像从四面八方一齐响起，「我是这棵树立下的一枚茧，也是这林子里所有在枝上睡过的人，留下的一点余温。」茧壳缓缓转动，壳上那些盘着的影子一道道活了过来，沿着茧壁游走：「路过的，都想在枝上睡一觉；醒了舍不得走的，就成了树的一部分。你若是也累了——」茧壳上忽然裂开一道细缝，缝里透出的丝如雾一般涌了出来，「进来吧，这里没有风。」",
});
WORLD.XZ.monster(this, 6290, "boss");
this.skill_map(["force", 6290], ["sword", 6265], ["unarmed", 6265], ["parry", 6260], ["dodge", 6260], ["kongsang_yinsi_jing", 6285, "force"], ["kongsang_jian", 6280, "sword"], ["kongzhi_zhang", 6275, "unarmed"], ["huijin_bu", 6270, "dodge"], ["tianxin_shoulu_jue", 6265, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_kongsang_jianqiao", "茧壳", 999999, { gj_per: 20, fy_per: 24 }, "茧壳：青丝结壳，攻击与防御提升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.tusip && this.hp <= this.max_hp * 0.65) {
        this.tusip = true;
        this.remove_status("xz_kongsang_jianqiao", true);
        this.send_room("<hio>空桑主·茧的茧壳上裂开七八道细缝，每道缝里都涌出一股青白丝雾，丝雾贴着地面铺开，缠上四面的树干，缠得老桑的枝桠齐齐低了一寸——「吐丝」！</hio>");
        WORLD.XZ.buff(this, "xz_kongsang_tusi", "吐丝", 999999, { gj_per: 26, bj_per: 22, gjsd_per: 18 }, "吐丝：青丝漫天，攻击、暴击、速度提升");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_kongsang_chan", name: "缠丝", duration: 6000, downside: true, no_diff: true, override: 2, desc: "青丝缠上四肢，越动越紧：防御、闪避下降", prop: { fy_per: -16, ds_per: -13 }, start_msg: "$n手脚上缠满了细细的青丝，身子一挣，丝又紧了一分，勒得$n直抽冷气。" });
            }
        }
    }
    if (!this.jieyingp && this.hp <= this.max_hp * 0.35) {
        this.jieyingp = true;
        this.remove_status("xz_kongsang_tusi", true);
        this.clear_downside(true);
        this.send_room("<hio>空桑主·茧的茧壳忽然向内塌缩，把四周的丝雾一齐吸了回去；茧壳重新鼓胀，鼓得比先前厚了一倍，壳上那张人脸沉了下去，只剩一片清冷的青光——「结茧」！</hio>");
        WORLD.XZ.buff(this, "xz_kongsang_jieying", "结茧", 999999, { gj_per: 30, bj_per: 26, diff_sh_per: 18 }, "结茧：层层缠裹，攻击、暴击、减伤提升");
        this.set_temp("reflect", { pct: 18 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_kongsang_hu", name: "困茧", duration: 6000, downside: true, no_diff: true, override: 2, desc: "身上裹了一层丝茧，出手迟滞：命中、普攻速度下降", prop: { mz_per: -16, gjsd_per: -13 }, start_msg: "$n肩头落了一层青丝，越积越厚，像被人披了半件湿透的旧袍，抬手都费劲。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.can_n = (this.can_n || 0) + 1;
    if (this.can_n % 4 === 0) {
        target.send_room("<hir>空桑主·茧壳上的丝雾忽然凝成一束，像一柄没有柄的青剑，直直穿过$N肩头——细丝破空，只听见极轻的「嘶」一声——「丝剑」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.45), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_sijian_tong", name: "丝穿", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被细丝穿透，气血暗漏：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
            target.add_status({ id: "xz_sijian_busy", name: "封丝", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一束青丝穿得一个踉跄，半边身子发麻，一时竟使不上力。" });
        }
    }
};
this.set_drop(
    { obj: "res/kongsang_si", min: 4, max: 7, odds: 10000 },
    { obj: "eq/kongsang/jian", min: 1, max: 1, odds: 1600 },
    { obj: "eq/kongsang/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/kongsang/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/kongsang/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#kongzhi_zhang", min: 1, max: 1, odds: 900 },
    { obj: "book/book#kongsang_jian", min: 1, max: 1, odds: 350 },
    { obj: "book/book#kongsang_yinsi_jing", min: 1, max: 1, odds: 180 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 340, max: 920, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
