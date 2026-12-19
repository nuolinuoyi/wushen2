/* 太微青冥剑经（金·剑诀·青冥）—— 剑意成域，一线可开山。 */
this.inherits(SKILL);
this.id = "taiwei_qingming_jing";
this.name = "太微青冥剑经";
this.grade = 3;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "太微观真传剑经。至此剑意不再只是层数，而能撑开一方「太微剑域」：剑域之内，每息自生剑意、自伤敌身；一剑攒足，可化作「青冥一线」。";
this.xuanzhu_desc = "来历：太微观掌教凌无涯闭关玉京峰剑楼十载，出关时一剑将落云劈作两半，遗下此经。";
this.query_enable_prop = function (lv) {
    return { sword: { mz: Math.round(lv * 1.5), gj: Math.round(lv * 2.4), bj_per: Math.floor(lv / 80) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    yixian: {
        name: "青冥一线",
        distime: 12000, mp: 90, release_time: 800,
        no_check: true,
        check: function (me) {
            if (C.count(me, "sword_intent") < 1) {
                me.notify("剑意未聚，画不出这一线。");
                return false;
            }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "sword_intent");
            me.send_room("<hiw>$N将满身剑意尽数收束于剑尖一点，凝成一道细如发丝的青线——一线既出，天地都为之一静。</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.38 + lv / 4000), no_parry: true, attack_msg: "" });
            me.send_room("<hic>青线划过，$n身上的伤口久久才渗出血来。</hic>", target);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "耗尽全部【剑意】：每层剑意使这一线威力大增（主伤+38%/层），无视招架。"; }
    },
    jianyu: {
        name: "太微剑域",
        distime: 30000, mp: 160, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N剑尖向天一指，一圈清冷的剑光应声荡开，方圆三丈尽入剑域——空中隐现千万柄透明小剑，嗡嗡低鸣。</hiw>", target);
            let dur = 8000;
            me.add_status({
                id: "sword_field", name: "太微剑域", override: 2, duration: dur,
                desc: "剑域：每2秒自生1层剑意并伤敌", start_msg: "",
                on_interval: function (t) {
                    let en = WORLD.XZ.enemies(t, 3);
                    let lv2 = t.query_skill("taiwei_qingming_jing", 0);
                    for (let e of en) {
                        if (e.hp <= 0) continue;
                        e.send_room("<hic>剑域中的细剑齐齐一转，朝$N攒射而去。</hic>");
                        e.damage2(Math.round(t.gj * (0.35 + lv2 / 6000)), t);
                        if (e.hp <= 0) C.killCheck(t, e);
                    }
                    WORLD.XZ.gain(t, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
                }
            });
        },
        query_desc: function (me, lv) { return "撑开【太微剑域】8秒：每2秒对至多3名敌人造成剑伤，并为自己凝聚1层【剑意】。"; }
    },
    guiqiao: {
        name: "归鞘",
        distime: 25000, mp: 30, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hig>$N长剑还鞘，发出一声清越的轻响。吐纳之间，丹田里的玄息已回了大半。</hig>");
            me.add_mp(Math.round(me.max_mp * 0.22) + lv * 10);
            me.do_recover(Math.round(me.max_hp * 0.08));
            WORLD.XZ.gain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
            WORLD.XZ.gain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
        },
        query_desc: function (me, lv) { return "剑还鞘、气归元：恢复约22%内力与少量气血，并凝聚2层【剑意】。战斗内外皆可用。"; }
    }
};
