/* 照胆主·昭 —— 照胆台首领：照着照胆台那面大镜守了许多年的人；镜子照过千万人，照不出他自己，他便自己造了一面小镜。 */
this.inherits(MONSTER);
this.set({
    name: "照胆主·昭", gender: 1, score: 38,
    desc: "照胆心铜台正中的光斑里坐着一个人，膝上横着一面小小的手镜。他生得清瘦，面色白得近乎透明，像被什么照了太久，把一层血色都照淡了。听见脚步，他仍低着头，拿指腹一下一下摩挲着镜背：「这面大镜，我替人守了很多年。来照的人，有的红着眼走，有的笑着走，有的走到半路又折回来，跪在镜前不肯起来。只有一个，我从没在镜里见过。」他抬起眼，目光落在你脸上，声音很轻：「就是我。你说，一个照不见自己的人，该拿什么去照别人？」话音落地，他把手镜一翻，一束冷白的光自镜面直射过来——「照胆」！",
});
WORLD.XZ.monster(this, 5445, "boss");
this.skill_map(["force", 5445], ["parry", 5415], ["sword", 5415], ["whip", 5415], ["dodge", 5415], ["taiqing_ningxi_jing", 5440, "force"], ["zhaodan_jianxin_jing", 5440, "parry"], ["caiyun_tingyu_jian", 5430, "sword"], ["zhaodan_suo", 5440, "whip"], ["xingcha_duhai_bu", 5425, "dodge"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_zhaodan_zhao", "照胆", 999999, { fy_per: 22, zj_per: 18, diff_sh_per: 10 }, "照胆：镜光护体，防御+/招架+/减伤+");
    this.set_temp("reflect", { pct: 12 }, 60000);
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.jinghua && this.hp <= this.max_hp * 0.55) {
        this.jinghua = true;
        this.remove_status("xz_zhaodan_zhao", true);
        this.send_room("<hio>照胆主·昭缓缓举起手镜，铜台四周那些斑驳的镜面同时亮了起来，整座圆台像一朵骤然绽开的镜花；花瓣是无数个他自己的倒影，一齐抬眼望向来人——「镜花」！</hio>");
        WORLD.XZ.buff(this, "xz_jinghua", "镜花", 999999, { gj_per: 28, gjsd_per: 20, ds_per: 16 }, "镜花：镜影万重，攻+/速+/闪避+");
        this.set_temp("reflect", { pct: 22 }, 20000);
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_yingqie", name: "影怯", duration: 6000, downside: true, no_diff: true, override: 2, desc: "满台都是自己的影子，一时竟不敢看：命中、闪避下降", prop: { mz_per: -16, ds_per: -14 }, start_msg: "$n抬眼四顾，四面八方全是自己的影子，每一张脸都像在问同一句话，$n心口一怯，出手便慢了。" });
                it.add_status({ id: "seal_pfm", name: "封招", duration: 2000, downside: true, no_diff: true, override: 2, start_msg: "$n只觉眼前镜光一闪，脑子里熟得不能再熟的招式忽然断了线，一时竟提不起手来。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.zhao_n = (this.zhao_n || 0) + 1;
    if (this.zhao_n % 3 === 0) {
        target.send_room("<hir>照胆主·昭手镜一翻，台面上一片铜镜跟着亮起，无数道冷光聚成一线，照得$N眼前一白，那些碎开的镜光便贴着$N周身割了过去——「碎镜」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.32), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            target.add_status({ id: "xz_zhao_sui", name: "碎镜", duration: 5000, downside: true, no_diff: true, override: 2, desc: "被碎开的镜光割在身上：防御、闪避下降", prop: { fy_per: -14, ds_per: -12 } });
        }
    }
};
this.set_drop(
    { obj: "res/zhaodan_guang", min: 4, max: 7, odds: 10000 },
    { obj: "eq/zhaodan/suo", min: 1, max: 1, odds: 1600 },
    { obj: "eq/zhaodan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/zhaodan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/zhaodan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#zhaodan_jianxin_jing", min: 1, max: 1, odds: 900 },
    { obj: "book/book#zhaodan_suo", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 7, odds: 10000 },
    { obj: "st/xuanjing", min: 300, max: 800, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);