/* 百炼淬锋枪（金·枪法·淬）—— 好钢不是打出来的，是淬出来的；枪也一样，火里进、水里出，一回一回，才配叫锋。 */
this.inherits(SKILL);
this.id = "bailian_cuifeng_qiang";
this.name = "百炼淬锋枪";
this.grade = 3;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "大冶的炉子前有位老枪匠，一辈子只做一件事：把一根根烧红的长枪浸进冷水里，听那一声「嗤」。他说钢的脾气不在锤下，在淬里——锤是把骨头砸软，淬才是把骨头叫醒。这路枪法便是把每一枪都当一回淬火：枪尖递出去，先「淬火」三浸，把枪身的热与冷逼进同一线锋刃；淬得越多，枪尖上那一点寒芒越盛。等到寒芒足了三道，便可「开刃」——这一枪不再留手，枪锋过处连招架都嫌多余；而最后一记「百炼」，是把前头所有淬过、开过、试过的火候尽数抖出来，化作一蓬连珠似的枪影，一枪比一枪薄，一枪比一枪利，最后一枪落下时，连空气都像被撕开了一道细长的口子。";
this.xuanzhu_desc = "来历：大冶炉后的淬池里泡着半截断枪，枪身乌黑，只有枪尖一寸亮得发蓝，池水汽了不知多少年，那一寸蓝始终没褪。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 3.4), mz: Math.round(lv * 1.6), bj_per: Math.floor(lv / 75), str: Math.round(lv * 0.3), ds_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const CUI = "淬：每层攻击+3%、暴击伤害+2%，上限3层；「开刃」「百炼」可将其尽数抖出";
function addCui(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "cuifeng", "淬", 3, { prop: { gj_per: 3, add_bjsh_per: 2 }, duration: 12000, desc: CUI });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 45) addCui(me, 1);
};
this.pfm = {
    cuihuo: {
        name: "淬火",
        distime: 8000, mp: 65, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N枪杆一抖，枪尖上那一点寒芒在$n身前连点三下，一下比一下亮，像三段烧红的钢先后浸进了冷水里，嗤嗤三声轻响，白汽腾起——「淬火」。</hiy>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.42 + lv / 7600), attack_msg: "" });
            }
            addCui(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "三浸三淬：连刺 3 枪（每枪约 42% 基础），并使自身凝 1 层【淬】。"; }
    },
    kairen: {
        name: "开刃",
        distime: 16000, mp: 100, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "cuifeng");
            if (n < 2) { me.notify("寒芒未足两道，刃开不得。"); return false; }
            C.take(me, "cuifeng");
            me.send_room("<hiy>$N把攒下的" + n + "道寒芒全逼到枪尖一线，枪尖颤了一颤，「铮」的一声轻鸣，一线极细的亮光沿着枪脊从头走到尾——开刃了；$N顺势一送，那一线亮光直贯$n胸前，连招架的念头都来不及起——「开刃」！</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.25 + n * 0.36 + lv / 4200), no_parry: true, cirt: n >= 3 ? function () { return true; } : null, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【淬】≥2层：耗尽淬，一枪开刃直贯（每层 +36% 威力且无视招架）；层数满 3 时必中暴击。"; }
    },
    bailian: {
        name: "百炼",
        distime: 28000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "cuifeng");
            if (n < 1) { me.notify("淬未上身，这百炼使不出来。"); return false; }
            C.take(me, "cuifeng");
            me.send_room("<hiy>$N把枪往后一收，又往前一送，一枪化作五枪，五枪化成一蓬听不清数目的枪影，像一块烧透的钢被千百次浸进水里又捞出来，水汽与枪鸣混在一处，把$n整个人罩在正中——「百炼」！</hiy>", target);
            for (let i = 0; i < 5; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.42 + n * 0.08 + lv / 7800), no_parry: i === 4, attack_msg: "" });
            }
            if (target.hp > 0) {
                C.dot(target, me, { id: "xz_bailian_dot", name: "烙", dmg: Math.round(me.gj * 0.22), count: 2, every: 5000, desc: "枪锋过处留下的烙痕，一阵一阵地发烫", tick_msg: "<hir>$N身上那道细细的烙痕又烫了起来，像是被烧红的枪尖重新点了一遍。</hir>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【淬】≥1层：耗尽淬，连出 5 枪（每枪 42% + 每层 8% 威力），末枪无视招架，并留下【烙】（2跳，每跳约 22% 攻击力）。"; }
    }
};