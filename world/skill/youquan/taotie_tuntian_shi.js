/* 饕餮吞天噬（金·噬诀·噬天）—— 上古有兽名饕餮，见什么吞什么，吞下去的，都是自己的。 */
this.inherits(SKILL);
this.id = "taotie_tuntian_shi";
this.name = "饕餮吞天噬";
this.grade = 3;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.desc = "噬天一脉的金品真传。「吞天」张口一吸，能把对手正在运转的增益生生吞掉，化作自己的血肉；每吞一次，喉间便积下一层「贪」——贪念越重，牙口越利；「吞岳」则是把自身所受的伤，十倍奉还。";
this.xuanzhu_desc = "来历：幽泉渊底的祭坛上刻着一只没有眼睛的怪兽，噬天一脉说，它只看得见别人碗里的东西。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 2.9), mz: Math.round(lv * 1.4), str: Math.round(lv * 0.3), bj_per: Math.floor(lv / 90) } };
};
const C = WORLD.COMBAT;
const TAN = { prop: { gj_per: 3 }, desc: "贪念：每层+3%攻击，上限9层" };
this.pfm = {
    tuntian: {
        name: "吞天",
        distime: 16000, mp: 90, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiw>$N喉间发出一声低沉的兽嗥，张口朝$n凌空一吸——$n周身的护体灵光竟化作一缕缕白气，被那吸力卷进了$N口中！</hiw>", target);
            let eaten = 0;
            if (target.status) {
                for (let i = target.status.length - 1; i >= 0; i--) {
                    let s = target.status[i];
                    if (!s.downside && s.id !== "heal_ban" && s.duration > 0) {
                        target.change_buff(s, false, s.count || 1);
                        s.handler && clearTimeout(s.handler);
                        target.status.splice(i, 1);
                        eaten++;
                    }
                }
            }
            me.do_recover(Math.round(me.max_hp * (0.1 + eaten * 0.07)));
            me.add_mp(Math.round(me.max_mp * (0.08 + eaten * 0.05)));
            WORLD.XZ.gain(me, "tan", "贪念", 9, TAN.desc);
            if (eaten > 0) me.send_room("<hig>你吞下了对方的" + eaten + "个增益，喉间贪念又重了一分。</hig>");
            C.hit(me, target, { gj: me.gj * (0.95 + lv / 5000), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "吞掉目标身上至多全部增益状态，每吞一个回复更多气血与内力，并凝聚1层【贪念】；随后造成一击。"; }
    },
    shiling: {
        name: "噬灵",
        distime: 14000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N一口咬在$n肩头，将对方逸散的灵机连同血肉一并咽下，喉间滚出一声满足的低吼。</hiy>", target);
            let sh = C.hit(me, target, { gj: me.gj * (0.85 + lv / 5000), attack_msg: "" });
            WORLD.XZ.gain(me, "tan", "贪念", 9, TAN.desc);
            WORLD.XZ.gain(me, "tan", "贪念", 9, TAN.desc);
            if (sh > 0) me.do_recover(Math.round(sh * (0.12 + C.count(me, "tan") * 0.025)));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "噬灵一击，凝聚2层【贪念】，并按贪念层数汲取气血。"; }
    },
    tunyue: {
        name: "吞岳",
        distime: 18000, mp: 100, release_time: 800,
        use: function (me, target, lv) {
            if (!target) return false;
            let lost = 1 - me.hp / me.max_hp;
            me.send_room("<hiw>$N不退反进，把自己受过的伤全数化作一口凶性，张口咬向$n，仿佛连一座山也要生吞下去——「吞岳」！</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + lost * 2.2 + lv / 4000), no_parry: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "无视招架的一噬，自身已损气血越多，威力越高（最高额外+220%）。"; }
    }
};
