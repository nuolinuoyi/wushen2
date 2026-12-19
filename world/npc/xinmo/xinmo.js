/* 心魔 —— 问天崖·心魔劫首领：三阶段，分别复制剑/息/噬三系招式；气血低于 30% 狂乱。 */
this.inherits(MONSTER);
this.set({
    name: "心魔", gender: 1, score: 40,
    desc: "它终于停下了脚步，云雾散去，露出一张你熟悉到心惊的脸。它的兵刃、它的气息、它立在云上的姿态，全都是你一路走来的样子——只是它的眼睛里没有犹豫。它抬起兵刃，声音平静得像是从你自己喉咙里发出来的：「我替你走完剩下的路。」"
});
WORLD.XZ.monster(this, 1000, "lord");
this.skill_map(["bite", 1000], ["parry", 960], ["dodge", 960], ["force", 960], ["sword", 1000], ["qingming_wentian_jian", 1000, "sword"], ["liushuang_shisanjian", 1000, "sword"], ["taiwei_zuowang_jing", 960, "force"]);
this.phase = 1;
this.on_begin_fight = function () {
    this.send_room("<hio>心魔抬手，一柄与你的兵刃一模一样的虚影凝在它掌心——它用的是剑，你的剑。</hio>");
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    if (this.phase === 1) {
        if (Math.random() < 0.4 && target.query_status("sword_intent") > 0) {
            target.remove_status("sword_intent", true);
            let d = Math.round(this.gj * 1.1);
            target.send_room("<hir>心魔一剑递出，正落在你剑气将凝未凝的那一隙——你的剑意被它一剑削散！</hir>", this);
            target.damage2(d, this);
            WORLD.COMBAT.killCheck(this, target);
        }
    } else if (this.phase === 2) {
        if (Math.random() < 0.4) {
            target.add_status({ id: "xinmo_seal", name: "息锁", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被心魔的玄息锁住经脉：绝招一时难以施展" });
            target.add_status({ id: "seal_pfm", name: "封招", duration: 6000, downside: true, no_diff: true, override: 2, desc: "玄息封脉：无法施展绝招" });
            target.add_mp(-Math.round(target.max_mp * 0.15));
            target.send_room("<hir>心魔呼吸一沉，一股与你同源的玄息压来，你周身经脉一滞！</hir>", this);
        }
    } else if (this.phase === 3) {
        if (Math.random() < 0.45) {
            let lost = Math.round(target.max_hp * 0.05);
            this.do_recover(Math.round(this.max_hp * 0.05));
            target.send_room("<hir>心魔张口一吸，$N气血中一缕朱红被它卷入口中——它借你的血养自己！</hir>", this);
            target.damage2(Math.round(this.gj * 1.2) + lost, this);
            WORLD.COMBAT.killCheck(this, target);
        }
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    const r = this.hp / this.max_hp;
    if (this.phase === 1 && r <= 0.65) {
        this.phase = 2;
        this.send_room("<hio>心魔兵刃一收，双手结印，周身玄息如潮——第二阶段：息之诗。</hio>");
        WORLD.XZ.buff(this, "xinmo_xi", "息潮", 999999, { mp_per: 50, gj_per: 15 }, "玄息如潮：内力上限提高，攻击提高 15%");
    } else if (this.phase === 2 && r <= 0.35) {
        this.phase = 3;
        this.send_room("<hir>心魔的样貌忽然扭曲，五指化为利爪，喉咙里滚出一声不属于人声的低吼——第三阶段：噬之相。</hir>");
        WORLD.XZ.buff(this, "xinmo_shi", "噬相", 999999, { gj_per: 30, ds_per: 20 }, "噬之相：攻击提高 30%，躲闪提高 20%");
    }
    if (!this.kuang && this.hp <= this.max_hp * 0.3) {
        this.kuang = true;
        this.send_room("<hio>心魔的眼睛彻底红了，它不再说话，出手再无半点章法——狂乱！</hio>");
        WORLD.XZ.buff(this, "xinmo_kuang", "狂乱", 999999, { gj_per: 35, bj_per: 10, ds_per: -10 }, "狂乱：攻击提高 35%，暴击提高，却不再闪避");
    }
};
this.set_drop(
    { obj: "res/daoxin", min: 3, max: 4, odds: 10000 },
    { obj: "eq/xinmo/jian", min: 1, max: 1, odds: 1700 },
    { obj: "eq/xinmo/yi", min: 1, max: 1, odds: 1700 },
    { obj: "eq/xinmo/xue", min: 1, max: 1, odds: 1300 },
    { obj: "eq/xinmo/huan", min: 1, max: 1, odds: 1300 },
    { obj: "book/book#taiwei_wenxin_pian", min: 1, max: 1, odds: 800 },
    { obj: "book/book#jiuyou_shitian", min: 1, max: 1, odds: 800 },
    { obj: "book/book#qingming_wentian_jian", min: 1, max: 1, odds: 800 },
    { obj: "st/wudaoshi", min: 3, max: 3, odds: 10000 },
    { obj: "st/yuanjing", min: 1, max: 2, odds: 4000 }
);
