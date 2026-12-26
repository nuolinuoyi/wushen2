/* 长夜主·俟 —— 长夜首领：守在长夜尽头等天亮的人；他自己也说不清，是在等天亮，还是在等一个肯替他把灯拨亮的人。 */
this.inherits(MONSTER);
this.set({
    name: "长夜主·俟", gender: 1, score: 38,
    desc: "高台长榻边站着一个人，广袖垂地，一身衣色深得像夜色本身。他侧对着来人，一手拢在袖中，一手搁在几上那盏将尽的灯边，指腹轻轻贴着灯罩，像是在替那点烛火挡风。听见脚步声，他没有回头，只淡淡开口：「我在长夜里等了很久。起初是等天亮，后来等得久了，也就忘了在等什么——你若也困在这里，不妨坐下，等一等。」他的手从灯边移开，露出一截细长的手指，指尖还带着一点灯火的暖意。"
});
WORLD.XZ.monster(this, 4590, "boss");
this.skill_map(["force", 4590], ["parry", 4550], ["blade", 4550], ["bite", 4550], ["taiqing_ningxi_jing", 4590, "force"], ["tunye_shideng_jue", 4590, "bite"], ["shouye_zhangeng_dao", 4590, "blade"], ["kouguan_shouye_jue", 4580, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_changye", "长夜", 999999, { gj_per: 20, fy_per: 18 }, "长夜：夜色加身，攻防俱升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.wuxiao && this.hp <= this.max_hp * 0.6) {
        this.wuxiao = true;
        this.remove_status("xz_changye", true);
        this.send_room("<hio>长夜主·俟把广袖一振，几上那点烛火应声而灭。整座高台骤然一暗，夜像潮水一般漫上来，不见天，不见地，连自己的手也看不见——「无晓」！</hio>");
        WORLD.XZ.buff(this, "xz_wuxiao", "无晓", 999999, { gj_per: 28, bj_per: 24, gjsd_per: 20 }, "无晓：身与夜合，出手无声无形，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_xizhu", name: "熄烛", duration: 6000, downside: true, no_diff: true, override: 2, desc: "眼前一盏灯也没有，既看不清人，也摸不着方向：命中、防御下降", prop: { mz_per: -18, fy_per: -14 }, start_msg: "$n眼前一黑，连对手的影子都寻不着，只能听得见更鼓在远处一声一声地敲。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.kougeng_n = (this.kougeng_n || 0) + 1;
    if (this.kougeng_n % 3 === 0) {
        target.send_room("<hir>长夜主·俟袖中滑出一截更梆，反手在$N胸口「咚」地一叩——「叩更」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.3), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            WORLD.COMBAT.dot(target, this, { id: "xz_genglou_dot", name: "更漏", dmg: Math.round(this.gj * 0.31), count: 2, every: 5000, desc: "胸口气血被那一叩震得乱走，如更漏将尽，一滴一滴漏个不停", tick_msg: "<hir>$N胸口被叩过的地方又闷闷一跳，像更漏里最后一粒沙，总也漏不完。</hir>" });
        }
    }
};
this.set_drop(
    { obj: "res/changye_zhu", min: 4, max: 6, odds: 10000 },
    { obj: "eq/changye/zhang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/changye/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/changye/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/changye/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#tunye_shideng_jue", min: 1, max: 1, odds: 350 },
    { obj: "book/book#shouye_zhangeng_dao", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 6, odds: 10000 },
    { obj: "st/xuanjing", min: 360, max: 480, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 },
    { obj: "wen/xuezhai", min: 1, max: 1, odds: 900 }
);
