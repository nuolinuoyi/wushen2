/* 赤梧断岳真解（金·刀法·断岳）—— 赤梧山主亲传：一刀在握，山可断，火可浴。 */
this.inherits(SKILL);
this.id = "chiwu_duanyue_zhenjie";
this.name = "赤梧断岳真解";
this.grade = 3;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "断岳一脉的真传。至此刀法有了三样东西：一刀断岳的爆裂、山崩于前的压场、浴火燃血的狠劲。赤梧山的道理很简单——怕疼的，不配握刀。";
this.xuanzhu_desc = "来历：赤梧山主赫连烈少年时以半卷残刀法守住山门一夜，此后把那一夜的心得写成了真解。";
this.query_enable_prop = function (lv) {
    return { blade: { mz: Math.round(lv * 1.5), gj: Math.round(lv * 2.6), bj_per: Math.floor(lv / 70), add_bjsh_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    yidao: {
        name: "一刀断岳",
        distime: 14000, mp: 100, release_time: 900,
        no_check: true,
        check: function (me) {
            let t = me.query_enemy();
            if (!t || C.count(t, "armor_break") < 1) {
                me.notify("对手身上没有【破甲】，一刀断岳无从落刀。");
                return false;
            }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.consume(target, "armor_break");
            me.send_room("<hiw>$N退后半步，刀锋映着熔炉的火光——「一刀断岳」！这一刀下去，$n的甲胄连同护体玄息一并碎成齑粉。</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.4 + n * 0.5 + lv / 3500), no_parry: true, attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_pojia", "甲碎", 8000, { fy_per: -20 }, "甲胄尽碎，防御大减");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标带【破甲】：引爆全部破甲层数，每层+50%威力，无视招架，并在8秒内令其防御再降20%。"; }
    },
    shanbeng: {
        name: "山崩",
        distime: 30000, mp: 150, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N将$W重重顿在地上，一圈赤色刀气以足下为心轰然扩散——山崩之势，滚滚而来。</hiw>", target);
            me.add_status({
                id: "mountain", name: "山崩", override: 2, duration: 8000,
                desc: "山崩领域：每2秒震伤敌人并叠加破甲", start_msg: "",
                on_interval: function (t) {
                    let lv2 = t.query_skill("chiwu_duanyue_zhenjie", 0);
                    for (let e of WORLD.XZ.enemies(t, 3)) {
                        if (e.hp <= 0) continue;
                        e.send_room("<hiy>山崩余势滚滚压来，$N只觉得胸口一闷。</hiy>");
                        e.damage2(Math.round(t.gj * (0.4 + lv2 / 6000)), t);
                        if (e.hp > 0) WORLD.XZ.mark(e, "armor_break", "破甲", 5, "甲胄碎裂：每层降低防御", { fy_per: -8 });
                        if (e.hp <= 0) C.killCheck(t, e);
                    }
                }
            });
        },
        query_desc: function (me, lv) { return "展开【山崩】领域8秒：每2秒震伤至多3名敌人，并为存活者叠1层【破甲】。"; }
    },
    yuhuo: {
        name: "浴火",
        distime: 30000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            let cost = Math.round(me.max_hp * 0.15);
            me.send_room("<hir>$N一刀划破自己臂膀，鲜血溅上刀身，竟腾地燃起一层赤红火光——赤梧山的刀，是拿血喂出来的。</hir>", target);
            me.add_hp(-cost);
            WORLD.XZ.buff(me, "xz_yuhuo", "浴火", 10000, { gj_per: 30 + Math.floor(lv / 60), bj_per: 15 }, "浴火燃血：攻击与暴击大涨");
        },
        query_desc: function (me, lv) { return "燃去自身15%气血，10秒内攻击提升30%以上、暴击+15%。"; }
    }
};
