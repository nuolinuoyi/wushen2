/* 万仞开山棍（紫·棍诀·万仞）—— 万仞壁下无路，古人拿棍子一杵一杵在崖上凿出台阶；凿到最后才明白，山不是被打通的，是被「磨」开的。 */
this.inherits(SKILL);
this.id = "wanren_kaishan_gun";
this.name = "万仞开山棍";
this.grade = 4;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "万仞壁是一整块立着的青石，高得看不见顶，壁上原有千尺栈道，是几百年前凿壁的人一凿一凿悬空凿出来的。后来栈道朽了大半，凿壁的人也没了，只剩下壁脚堆着的碎石里，还插着几十根断棍。守壁的老石匠把那些断棍捡回来，接成了这套棍法。这路棍法不讲巧，只讲「仞」——每出一棍，便在敌手身上凿开一仞厚的口子，棍势一层比一层沉，沉到四层，一棍下去能把人钉进地里半尺。到那时再出「凿壁」，把攒下的仞数尽数凿进同一处石缝里，一棍连着一棍，像当年凿栈道的人，一锤一锤把整面绝壁凿得松动；凿到够了，一记「崩崖」连人带石一齐掀翻，碎石如雨，谁也躲不开。";
this.xuanzhu_desc = "来历：万仞壁脚乱石堆里插着半截旧棍，棍头磨得只剩一个圆圆的石窝，窝里积着雨水，水里映着头顶那条看不见尽头的缝——那是栈道留下的最后一道痕。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 4.4), fy: Math.round(lv * 2.0), zj: Math.round(lv * 1.5), bj_per: Math.floor(lv / 70), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const REN = "仞：每出一棍便在敌手身上凿开一仞厚的口子，自身每层攻击+3%、普攻速度+3%，上限4层；「凿壁」「崩崖」可将其尽数凿出";
function addRen(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wr_ren", "仞", 4, { prop: { gj_per: 3, gjsd_per: 3 }, duration: 14000, desc: REN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 45) addRen(me, 1);
};
this.pfm = {
    qianchi: {
        name: "千尺",
        distime: 8000, mp: 70, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            let had = C.count(me, "wr_ren");
            me.send_room("<hiz>$N把棍头往地上一顿，一蹬一送，长棍贴着地面平平砸出，像从千尺崖顶垂下来的一道石影，正正压在$n腿弯上——「千尺」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4400), attack_msg: "" });
            addRen(me, 1);
            if (had >= 2 && target.hp > 0) {
                me.send_room("<hiy>棍势未收，$N借那一顿之力把棍尾反挑上来，正磕在$n下颌。</hiy>", target);
                C.hit(me, target, { gj: me.gj * 0.4, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一顿一砸：造成约 105% 基础伤害并凝 1 层【仞】；若出招前【仞】≥2层，追加一记 40% 的反挑。"; }
    },
    zaobi: {
        name: "凿壁",
        distime: 16000, mp: 115, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wr_ren");
            if (n < 1) { me.notify("仞气未起，这一凿凿不进去。"); return false; }
            C.take(me, "wr_ren");
            me.send_room("<hiz>$N把攒下的" + n + "层仞气尽数灌进棍里，长棍竖起来照着$n护身之处一棍一棍凿下去，棍头落处发出沉闷的「笃、笃」声，像有人在绝壁上凿一条看不见的栈道——「凿壁」！</hiz>", target);
            let hits = 2 + n;
            for (let i = 0; i < hits; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.55 + n * 0.12 + lv / 6400), no_parry: i === hits - 1, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【仞】≥1层：耗尽仞，连凿 2+层数 棍（每棍 55% + 每层 12%），末棍无视招架。"; }
    },
    bengya: {
        name: "崩崖",
        distime: 27000, mp: 160, release_time: 560,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wr_ren");
            if (n < 2) { me.notify("仞气未足两层，崖壁还崩不下来。"); return false; }
            C.take(me, "wr_ren");
            me.send_room("<hiz>$N一提长棍，把攒下的" + n + "层仞气压在棍头，狠狠朝$n脚下一杵；那一杵下去，地面轰然裂开一道深痕，碎石泥土一齐崩上半空，像半面绝壁塌了下来，朝四面压落——「崩崖」！</hiz>", target);
            let base = 1.4 + n * 0.26 + lv / 4200;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                if (e === target) {
                    C.hit(me, e, { gj: me.gj * base, attack_msg: "" });
                    if (e.hp > 0) {
                        e.add_status({ id: "xz_bengya_busy", name: "崩崖", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被塌下来的碎石砸中，脚下一乱，一时站不稳身。" });
                        WORLD.XZ.debuff(e, "xz_bengya_debuff", "坠石", 6000, { fy_per: -16, ds_per: -12 }, "坠石：身上压着碎石，防御-16%、闪避-12%");
                    }
                } else {
                    C.hit(me, e, { gj: me.gj * (0.55 + n * 0.1), attack_msg: "" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【仞】≥2层：耗尽仞，一杵崩崖，主目标受约 140% + 每层 26% 伤害并忙乱 1.5 秒、6 秒内防御-16%、闪避-12%；至多 3 名敌人受 55% + 每层 10% 波及。"; }
    }
};