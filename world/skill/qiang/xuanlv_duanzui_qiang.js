/* 悬律断罪枪（橙·枪法·罪）—— 天律台上的每一条律都悬在头顶，不落下来时说是一纸空文，落下来时才知道那叫罪。 */
this.inherits(SKILL);
this.id = "xuanlv_duanzui_qiang";
this.name = "悬律断罪枪";
this.grade = 5;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.learn_condition = { skill: { staff: 2800 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_4500")) {
        me.notify("<hir>枪谱的封皮上压着一枚极小的铜印，印文是一个「罪」字，印泥红得像凝固的血。翻开第一页，纸上只有一句话：「未过四千五百问心者，先审己，再审人。」你的手停在半空，终究按不下去。</hir>");
        return false;
    }
    return true;
};
this.desc = "天律台悬律廊上挂着无数条天律，写在薄薄的铜叶上，风一过便叮叮当当地响。司律主衡说过：这些律条一条也不曾落下来过——律不是用来砸人的，是用来「记」的，记在谁头上，谁头上便有一桩悬而未决的罪。这路枪法借的正是这份「悬」意：枪尖每一回落在实处，便像拿笔在对手名下添一笔罪状，添一笔记一分「罪」；罪记多了，对手身上的护势便像压了层层诉状，越来越抬不起头。到这一步，便是「列律」定案、「悬锋」临门：一枪从头顶悬着落下，落与不落之间，对手心头先怯了三分；等到罪名攒足，最后的「断罪」便不再悬了——一枪断下，按罪论罚，罪证越重，这一枪越不容情，连招架的余地都不给留。";
this.xuanzhu_desc = "来历：悬律廊最粗的一根石柱上，刻满了一道道斜斜的枪痕，深浅不一，像是有人一遍一遍试着把一个「罪」字刻进石头里，至今没刻完。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 5.0), mz: Math.round(lv * 2.3), bj_per: Math.floor(lv / 58), add_bjsh_per: Math.floor(lv / 100), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const ZUI = "罪：名下添了一笔罪状，每层防御-5%、减伤-3%，上限4层；「悬锋」「断罪」可将其尽数论处";
function addZui(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "xuanlv_zui", "罪", 4, { prop: { fy_per: -5, diff_sh_per: -3 }, desc: ZUI, duration: 16000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 42) addZui(target, 1);
};
this.pfm = {
    lielv: {
        name: "列律",
        distime: 9000, mp: 80, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N枪尖在半空连点，像提笔在$n头顶的铜叶上一条一条列下罪名；每一点便有一声极轻的「叮」，$n只觉肩头一沉，像有什么看不见的东西一笔一笔压了上去——「列律」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + lv / 4500), attack_msg: "" });
            addZui(target, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "列罪定名：造成伤害并为目标叠 2 层【罪】（防御-5%、减伤-3%）。"; }
    },
    xuanfeng: {
        name: "悬锋",
        distime: 17000, mp: 130, release_time: 450,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xuanlv_zui");
            if (n < 2) { me.notify("罪未列满，这一锋悬不住。"); return false; }
            C.take(target, "xuanlv_zui");
            me.send_room("<hio>$N把枪往天上一指，枪尖上那一线寒光便悬在$n头顶三寸处，滴溜溜转了半圈，迟迟不落；$n刚想抬首去看，那一点寒光却骤然落了下来，正正点在$n额前——「悬锋」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.3 + lv / 3900), no_dodge: true, no_parry: n >= 4, cirt: n >= 4 ? function () { return true; } : null, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【罪】≥2层：耗尽罪，悬锋落下（每层 +30% 威力且无视闪避）；层数满 4 时无视招架且必中暴击。"; }
    },
    duanzui: {
        name: "断罪",
        distime: 30000, mp: 210, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xuanlv_zui");
            if (n < 3) { me.notify("罪证不足三桩，断罪之枪落不得。"); return false; }
            C.take(target, "xuanlv_zui");
            me.send_room("<hio>$N双手握枪，枪尖朝天一竖，像把整座悬律廊的铜叶都挑在了枪尖上；枪身颤了三颤，三声轻鸣之后，$N把枪重重往下一压，那一枪不再是悬着的，而是落定的、无可更改的——「断罪」！</hio>", target);
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                let last = i === n - 1;
                C.hit(me, target, { gj: me.gj * (0.58 + n * 0.12 + lv / 6400), no_parry: last, cirt: last ? function () { return true; } : null, attack_msg: "" });
            }
            if (n >= 4 && target.hp > 0) {
                C.dot(target, me, { id: "xz_duanzui_dot", name: "罪痕", dmg: Math.round(me.gj * 0.3), count: 3, every: 5000, desc: "断罪之枪留下的罪痕，隔一阵便隐隐作痛", tick_msg: "<hir>$N身上那道断罪留下的枪痕又透出一点暗红，像被人重新念了一遍罪名。</hir>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【罪】≥3层：尽数论处，连断 层数 枪（每枪 58% + 每层 12% 威力），末枪必暴且无视招架；层数满 4 时留下【罪痕】（3跳，每跳约 30% 攻击力）。"; }
    }
};