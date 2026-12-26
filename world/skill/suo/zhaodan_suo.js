/* 照胆缚影索（紫·索诀·镜影）—— 照胆台的镜廊里，光是会拐弯的；索一抖，影子先被缚住，人才跟着倒下。 */
this.inherits(SKILL);
this.id = "zhaodan_suo";
this.name = "照胆缚影索";
this.grade = 4;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "照胆台的镜廊最深处拴着一条细索，索身非麻非铁，凑近了看，竟像是由一缕缕凝住的镜光搓成的，抖开来半透明，落在石上不见影子。守台人说这条索原先是用来拦镜的，后来镜碎了，索却还在，被一个守廊人捡去练成了软兵。这路索法的紧要处全在一个「影」字：索影落在敌人身侧，像镜子照出来的那个自己忽然有了分量，一层「影」压上去，人便觉得脚下多了一个自己，往左挡时右边也有人挡，往右躲时左边也有人躲，处处慢上三分。练索的人自己怀里也要养一面「镜」——镜面朝内，照的是自己，镜光越亮，看敌手的破绽就越清。待镜光与敌影俱足，一索「锁影」抽出，敌手的影子被索一圈一圈锁在地上，真人便像被钉住了似的，动也动不得。";
this.xuanzhu_desc = "来历：照胆台照影廊的尽头挂着一截断索，索上无影，贴着墙根看，墙上却多出一道细长的影子，弯弯绕绕，像一条活着的蛇。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 4.2), mz: Math.round(lv * 2.1), bj_per: Math.floor(lv / 70), ds: Math.round(lv * 0.7), fy: Math.round(lv * 0.9) } };
};
const C = WORLD.COMBAT;
const JING = "镜：怀内养着的一面镜，每层命中+3%、暴击+2%，上限3层；「鉴形」可将其尽数照出";
const YING = "影：被索光缚住的影子，每层闪避-5%、防御-4%，上限3层；「锁影」需2层，可将其尽数锁死";
function addJing(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "zd_jing", "镜", 3, { prop: { mz_per: 3, bj_per: 2 }, duration: 14000, desc: JING });
    }
}
function addYing(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "zd_ying", "影", 3, { prop: { ds_per: -5, fy_per: -4 }, desc: YING, duration: 13000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 45) addJing(me, 1);
        if (me.random(100) < 40) addYing(target, 1);
    }
};
this.pfm = {
    zhaoying: {
        name: "照影",
        distime: 8000, mp: 70, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N手腕一抖，那条无色无影的细索贴着$n脚边溜过去，索光在石面上一映，照出$n一个淡淡的影子；$N顺着那道影子的轮廓轻轻一抽——「照影」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4600), attack_msg: "" });
            addJing(me, 1);
            addYing(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索光映影：造成约 105% 基础伤害，自身凝 1 层【镜】，目标叠 1 层【影】。"; }
    },
    jianxing: {
        name: "鉴形",
        distime: 16000, mp: 115, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zd_jing");
            if (n < 2) { me.notify("怀内镜光未足两层，照不清这一道形。"); return false; }
            C.take(me, "zd_jing");
            me.send_room("<hiz>$N双掌一合，把怀里养着的" + n + "层镜光尽数拍进索身；那条细索在半空骤然亮起，像一条被拉长的镜面，把$n从头到脚照了个通透——照见的那一处破绽，随着索梢一颤，硬生生又被压上一重影——「鉴形」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.24 + lv / 4300), attack_msg: "" });
            addYing(target, n);
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_jianxing_debuff", "形露", 6000, { fy_per: -16, ds_per: -14, mz_per: -10 }, "形露：周身破绽被镜光照透，防御、闪避、命中俱降");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【镜】≥2层：耗尽镜，一索照透（约 130% + 每层 24%），给目标再叠 层数 层【影】；目标 6 秒内防御-16%、闪避-14%、命中-10%。"; }
    },
    suoying: {
        name: "锁影",
        distime: 28000, mp: 155, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "zd_ying");
            if (n < 2) { me.notify("影子未缚到两层，这一索锁不死。"); return false; }
            C.take(target, "zd_ying");
            me.send_room("<hiz>$N把细索往空中一抛，索身自行盘成一个大圈，正正套在$n脚边那道影子上；$N手腕一收，索圈一寸寸收紧，$n那道影子被勒得扭曲起来，真人也跟着僵在原地——「锁影」！</hiz>", target);
            let wait = 1000 + 400 * n;
            target.add_status({ id: "xz_suoying_busy", name: "锁影", duration: wait, is_busy: true, no_diff: true, override: 2, start_msg: "$n影子被索圈死死套住，真人跟着一动也动不得。" });
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.65 + n * 0.13 + lv / 5600), attack_msg: "" });
            }
            if (target.hp > 0) C.dot(target, me, { id: "xz_suoying_dot", name: "影蚀", dmg: Math.round(me.gj * 0.28), count: 2, every: 5000, desc: "被锁死的影子上裂开细纹，痛意顺着影子往真人身上爬", tick_msg: "<hir>$N脚边那道影子上的细纹又裂开了一分，痛意顺着影子慢慢爬到身上。</hir>" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【影】≥2层：耗尽【影】，令其忙乱 1+0.4×层数 秒并连击 3 次（每次 65% + 每层 13%）；附「影蚀」2 跳持续伤害。"; }
    }
};