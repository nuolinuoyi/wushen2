/* 缚天系地索（橙·索法·天丝）—— 缚住天的，是云；系住地的，是根；而缚住一个人的，往往只是一根他自己看不见的丝。 */
this.inherits(SKILL);
this.id = "futian_xidi_suo";
this.name = "缚天系地索";
this.grade = 5;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.learn_condition = { skill: { whip: 2400 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_3500")) {
        me.notify("<hir>索谱是一根真正的旧索，盘在匣中，抬手去取，那索身竟自己游开半尺，像是嫌你手上分量还轻。匣底刻着一行字：「三千五百问心未过，天丝不肯上身。」</hir>");
        return false;
    }
    return true;
};
this.desc = "钧天阙那口自鸣的旧钟底下，压着一根谁也不知有多长的索。老乐正说，那根索原是牵编钟用的「天丝」：丝比发细，却牵着九口大钟，钟响时丝不颤，钟停时丝不收。把这根索练进身法里，便成了一路极难缠的功夫——索身扫过，会在对手身上留下一层看不见的「天丝」，一层丝只是微滞，两层丝便迈不开步，三层丝缠身，人就像悬在半空的钟，动弹不得。「缚天」是一层一层绕上去，「系地」是把丝尾往地上一钉、叫对手连半步也挪不得；等到天丝缠满，一记「天罗」收网，管你多大的力气，也得先问过这一身缠丝。";
this.xuanzhu_desc = "来历：钧天阙无声殿的梁上垂着一根极细的旧索，谁也没见它断过，也没见它飘过；风过殿中，只有它一动不动。";
this.query_enable_prop = function (lv) {
    return { whip: { gj: Math.round(lv * 4.5), mz: Math.round(lv * 2.1), zj: Math.round(lv * 1.2), gjsd_per: Math.floor(lv / 70), bj_per: Math.floor(lv / 85), ds_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
const TIANSI = "天丝：缠在身上的细丝，每层躲闪-6%、普攻速度-4%，上限3层；「缚天」可耗1层缚身，「天罗」可尽数收网";
function addSi(target, n) {
    if (!target || target.hp <= 0) return;
    for (let i = 0; i < (n || 1); i++) {
        WORLD.XZ.mark(target, "tiansi", "天丝", 3, TIANSI, { ds_per: -6, gjsd_per: -4 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 45) addSi(target, 1);
};
this.pfm = {
    futian: {
        name: "缚天",
        distime: 10000, mp: 85, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = target.query_status("tiansi");
            me.send_room("<hio>$N腕子一翻，索身在头顶兜了个圆，像要把半片天都圈进索里，再一寸一寸收紧，圈向$n——「缚天」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4600), attack_msg: "" });
            if (target.hp > 0) {
                if (n >= 1) {
                    target.remove_status("tiansi", true);
                    target.add_status({ id: "xz_futian_busy", name: "缚身", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n身上那层天丝骤然收紧，像被一只看不见的手连人带骨一起捆住，一时动弹不得。" });
                    addSi(target, 2);
                } else {
                    addSi(target, 1);
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索圈缚人：造成伤害；若目标已有【天丝】，耗其 1 层令其忙乱 2 秒并再叠 2 层；若无天丝则叠 1 层。"; }
    },
    xidi: {
        name: "系地",
        distime: 15000, mp: 95, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N索尾在地面「啪」地一抽，把索头钉进$n脚边的地里，像打下一根桩；丝尾绷直，$n整个人被拽得一沉，脚底仿佛生了根，却挪不动半分——「系地」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + lv / 4700), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_xidi", "系地", 8000, { ds_per: -25, gjsd_per: -15 }, "系地：索头钉在脚边，身法被钉住，躲闪-25%、普攻速度-15%");
                C.dot(target, me, { id: "xz_xidi_dot", name: "缠丝勒", dmg: Math.round(me.gj * 0.28), count: 3, every: 5000, desc: "天丝勒进皮肉，越动越紧", tick_msg: "<hir>缠在$N身上的天丝又勒紧一分，皮肉下透出一道细红。</hir>" });
                addSi(target, 1);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索尾钉地：造成伤害并令目标【系地】（躲闪-25%、普攻速度-15%，8秒），附【缠丝勒】（3跳），并叠 1 层【天丝】。"; }
    },
    tianluo: {
        name: "天罗",
        distime: 30000, mp: 190, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = target.query_status("tiansi");
            if (n < 2) { me.notify("天丝未成网，收不拢这一网。"); return false; }
            target.remove_status("tiansi", true);
            me.send_room("<hio>$N把整根长索往空中一抛，索身在$n头顶散成千万缕细丝，像一张谁也没织完的网，铺天盖地罩落；那" + n + "层天丝一齐收紧，把$n裹在网心——「天罗」！</hio>", target);
            let cnt = 1 + n;
            for (let i = 0; i < cnt; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.72 + n * 0.22 + lv / 4200), attack_msg: "" });
            }
            if (target.hp > 0) {
                target.add_status({ id: "seal_pfm", name: "封招", duration: 2500, no_diff: true, override: 2, downside: true, start_msg: "$n被这一网缠得结结实实，连绝招都从袖口里漏不出来！" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【天丝】≥2层：耗尽天丝收网，连抽 1+层数 记（每记 +72% 基础 + 每层22%），并封住目标绝招 2.5 秒。"; }
    }
};