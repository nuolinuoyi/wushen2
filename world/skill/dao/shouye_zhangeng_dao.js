/* 守夜斩更刀（紫·刀法·更）—— 更鼓一响是一更，五更过后天就亮了；守夜的人每一更都不能眨眼，眨一下，夜就长一寸。 */
this.inherits(SKILL);
this.id = "shouye_zhangeng_dao";
this.name = "守夜斩更刀";
this.grade = 4;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "长夜城的更鼓楼上有过一位守更人，他不敲鼓，只管持刀立在高楼的缺口处，一夜五更，一更一刀，从不落空。城里人说，他那一刀不是斩人，是斩「更」——每一更都是夜的一段，斩下一更，夜就短上一截。后来鼓楼空了，刀谱却留了下来：起手一记「起更」如初鼓落槌，唤出第一更；每一刀落在实处便在刀身上刻下一道「更痕」，一更、两更、三更……痕迹越多，刀越快、越沉。两更之后可「三更」，一刃横斩，刀到中途不带半点回旋，直接把对手的护势劈开一道缝；三更之后可「五更」，五刀连落，最后一刀要落在天明前的那一线黑里，落完了，夜便尽了，持刀的人也会像熬过长夜的守更人一样，胸口一暖，浑身轻了一截。守夜的人忌讳拖：更痕留着不用，天一亮就散了。";
this.xuanzhu_desc = "来历：更鼓楼最高一层的木柱上，有五道从深到浅的刀痕，最浅的一道只划破了油皮，像是天亮得太快，没来得及砍完。";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 4.2), mz: Math.round(lv * 1.9), bj_per: Math.floor(lv / 70), add_bjsh_per: Math.floor(lv / 120), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const GENG = "更：刀身刻痕，每层攻击+3%、命中+2%，上限4层；「三更」「五更」可将其尽数斩出";
function addGeng(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "zhangeng", "更", 4, { prop: { gj_per: 3, mz_per: 2 }, duration: 14000, desc: GENG });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 38) addGeng(me, 1);
};
this.pfm = {
    qigeng: {
        name: "起更",
        distime: 8000, mp: 75, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N刀柄在掌心重重一顿，像更夫落下了当头一槌；槌声里刀光已起，三抹寒芒斜斜掠过$n衣甲，每一抹都在刀身上留下一道浅浅的刻痕——「起更」。</hiz>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.44 + lv / 7600), attack_msg: "" });
            }
            addGeng(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "初鼓起更：连斩 3 刀（每刀约 44% 基础），并使自身凝 1 层【更】。"; }
    },
    sangeng: {
        name: "三更",
        distime: 16000, mp: 110, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zhangeng");
            if (n < 2) { me.notify("更痕未满两道，三更斩不出来。"); return false; }
            C.take(me, "zhangeng");
            me.send_room("<hiz>$N刀势一沉，把刀身上" + n + "道更痕一齐压进刃口，横刀便是一斩；这一刀没有去路也没有回路，只是直直地横过去，$n身前的护势像一层旧纸被从中划开——「三更」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + n * 0.3 + lv / 4300), no_dodge: true, attack_msg: "" });
            if (target.hp > 0 && n >= 4) {
                target.add_status({ id: "xz_sangeng_busy", name: "更尽", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一刀横着斩中，只觉眼前一黑，像一整夜的黑都压了下来。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【更】≥2层：耗尽更，一刃横斩（每层 +30% 威力且无视闪避）；层数满 4 时震住目标 1.5 秒。"; }
    },
    wugeng: {
        name: "五更",
        distime: 28000, mp: 150, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zhangeng");
            if (n < 3) { me.notify("更痕不足三道，熬不到五更。"); return false; }
            C.take(me, "zhangeng");
            me.send_room("<hiz>$N把刀身一抖，三道更痕化作三声听不见的更鼓，鼓声里刀光连落五道，一道比一道快，一道比一道亮；第五道刀光落下时，像有人在天边把一线鱼肚白生生劈了出来——「五更」！</hiz>", target);
            for (let i = 0; i < 5; i++) {
                if (target.hp <= 0) break;
                let last = i === 4;
                C.hit(me, target, { gj: me.gj * (0.5 + n * 0.09 + lv / 7000), no_parry: last, cirt: last ? function () { return true; } : null, attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_wugeng_st", "天明", 8000, { gj_per: 20, gjsd_per: 15, ds_per: 12 }, "天明：夜尽天光，浑身一轻，攻击+20%、普攻速度+15%、闪避+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【更】≥3层：耗尽更，连落 5 刀（每刀 50% + 每层 9% 威力），末刀必暴且无视招架；斩毕 8 秒【天明】（攻击+20%、普攻速度+15%、闪避+12%）。"; }
    }
};