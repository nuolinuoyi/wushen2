/* 太虚主·虚 —— 太虚阙首领：太虚心圆台上那尊看不见的座上，坐着太虚阙真正的主人；它什么也没有，可阙上每一面镜子照的，都是它。 */
this.inherits(MONSTER);
this.set({
    name: "太虚主·虚", gender: 1, score: 38,
    desc: "太虚心圆台正中，那尊看不见的座台上，忽然有了动静。不是有人坐了进来，是座上原本就坐着的东西，此刻才肯显出来：一团极淡的光，光里隐隐有个人形，人形连轮廓都没有，只有坐在那里的那个「坐法」——双肩平，脊背直，两手搭着膝，像一个坐了千百年也不觉得倦的人。四面悬镜一齐转正，镜光落在它身上，又被它照了回来，照得整座圆台亮如白昼。光里传出声音，很平，平得像在说一件与己无关的事：「这阙上没有墙，没有门，也没有主人；你走到这儿，看见的其实是自己，只是不敢认。」人形微微一动，四面镜光跟着一齐转向你，「这一路，你背了太多东西。把它们放下，或者——」光骤然亮了一分，「我一并替你摘下来。」",
});
WORLD.XZ.monster(this, 6990, "boss");
this.skill_map(["force", 6990], ["sword", 6960], ["unarmed", 6960], ["parry", 6960], ["dodge", 6960], ["taixu_baoyi_jing", 6985, "force"], ["taixu_yijian_jing", 6980, "sword"], ["guihe_zhang", 6975, "unarmed"], ["chenglu_jianxin_jing", 6970, "parry"], ["huijin_bu", 6970, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_taixu_wuxiang", "无相", 999999, { gj_per: 24, fy_per: 26 }, "无相：不像不争，攻击与防御提升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.jingp && this.hp <= this.max_hp * 0.7) {
        this.jingp = true;
        this.remove_status("xz_taixu_wuxiang", true);
        this.send_room("<hio>太虚主·虚抬起手，四面悬镜一齐转正，镜光交叠成一片白；它坐在光心，身形一分为七，七道影子坐在七个方位，每一道都朝着$N轻轻抬起了手——「镜照」！</hio>");
        WORLD.XZ.buff(this, "xz_taixu_jingzhao", "镜照", 999999, { gj_per: 28, bj_per: 24, gjsd_per: 20 }, "镜照：七镜同光，攻击、暴击、速度提升");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_taixu_jinghu", name: "镜惑", duration: 6000, downside: true, no_diff: true, override: 2, desc: "镜光迷眼，分不清哪一面是真：防御、闪避下降", prop: { fy_per: -18, ds_per: -14 }, start_msg: "$n眼前一花，四面的镜子一齐晃动，晃得$n分不清哪一道影子是真的，护身劲气也跟着松了一截。" });
            }
        }
    }
    if (!this.yip && this.hp <= this.max_hp * 0.42) {
        this.yip = true;
        this.remove_status("xz_taixu_jingzhao", true);
        this.clear_downside(true);
        this.send_room("<hio>太虚主·虚一分为七的身形缓缓收拢，收成最初那道极淡的光；光里那个端坐的人形缓缓抬起双手，在膝上结成一个圆，圆里什么也没有——「归一」！</hio>");
        WORLD.XZ.buff(this, "xz_taixu_guiyi", "归一", 999999, { gj_per: 30, bj_per: 28, diff_sh_per: 18 }, "归一：万镜归一，攻击、暴击、减伤提升");
        this.set_temp("reflect", { pct: 20 }, 18000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_taixu_guiyi_debuff", name: "失虚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "身上像被摘去了一样东西：命中、普攻速度下降", prop: { mz_per: -16, gjsd_per: -14 }, start_msg: "$n只觉怀里一轻，像被摘走了什么要紧的东西，出手时连自己使到哪儿都拿不准了。" });
            }
        }
    }
    if (!this.xup && this.hp <= this.max_hp * 0.18) {
        this.xup = true;
        this.remove_status("xz_taixu_guiyi", true);
        this.clear_downside(true);
        this.send_room("<hio>太虚主·虚端坐的人形缓缓散开，散成一片极淡的光，光没有散尽，只是一点一点融进四面的虚白里；融到最后，只剩一圈坐在原处的静，静里传出一声极轻的叹息——「太虚」！</hio>");
        WORLD.XZ.buff(this, "xz_taixu_taixu", "太虚", 999999, { gj_per: 34, bj_per: 30, diff_sh_per: 22, gjsd_per: 16 }, "太虚：虚归于虚，攻击、暴击、减伤、速度提升");
        this.set_temp("reflect", { pct: 22 }, 15000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_taixu_xuhua", name: "化虚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "周身像要化进虚白里：防御、闪避、命中下降", prop: { fy_per: -18, ds_per: -16, mz_per: -14 }, start_msg: "$n脚下忽然发虚，身子像要被四周的虚白化开，慌忙站稳，护身劲气却已散了大半。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.xu_n = (this.xu_n || 0) + 1;
    if (this.xu_n % 3 === 0) {
        target.send_room("<hir>太虚主·虚抬手一指，一面悬镜无声无息地转过来对着$N；镜光一闪，$N胸前像被一线极细的剑意穿过，不痛，只一凉——「照虚」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.5), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_zhaoxu_debuff", name: "照虚", duration: 5500, downside: true, no_diff: true, override: 2, desc: "被镜光照透，护身劲气散了一层：防御、减伤下降", prop: { fy_per: -16, diff_sh_per: -10 } });
            target.add_status({ id: "xz_zhaoxu_busy", name: "镜滞", duration: 1600, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一线镜光照得眼前一白，心里也跟着空了一拍。" });
        }
    }
};
this.set_drop(
    { obj: "res/taixu_jing", min: 5, max: 8, odds: 10000 },
    { obj: "eq/taixu/gun", min: 1, max: 1, odds: 1600 },
    { obj: "eq/taixu/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/taixu/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/taixu/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#taixu_baoyi_jing", min: 1, max: 1, odds: 350 },
    { obj: "book/book#taixu_yijian_jing", min: 1, max: 1, odds: 180 },
    { obj: "book/book#wuhe_tunxu_jue", min: 1, max: 1, odds: 160 },
    { obj: "book/book#wuhe_chansi_suo", min: 1, max: 1, odds: 160 },
    { obj: "book/book#dayan_wuliang_gun", min: 1, max: 1, odds: 80 },
    { obj: "book/book#tianxian_wuji_suo", min: 1, max: 1, odds: 80 },
    { obj: "st/wudaoshi", min: 5, max: 9, odds: 10000 },
    { obj: "st/xuanjing", min: 480, max: 1320, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 900 },
    { obj: "wen/xufeng", min: 1, max: 1, odds: 900 }
);
