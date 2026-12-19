/* 无相幽影（紫·遁身·幽影）—— 无相者，无形无相，你看见的只是我想让你看见的。 */
this.inherits(SKILL);
this.id = "wuxiang_youying";
this.name = "无相幽影";
this.grade = 4;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "幽影一脉的规则级身法。无相一开，对手每一击落下的刹那，都要先在「打没打中」这件事上过一次关，过关之后还有一道反噬等着他；千影是身形散作千道残影同时出手；幽影杀则是在影子里递出的一把刀，中了的人连绝招都使不出来。";
this.xuanzhu_desc = "来历：九幽无影身的最后一页被人撕去了，残页上只留着一行朱批：「有形皆伪，无相乃真。」";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 3.0), dex: Math.round(lv * 0.5), mz: Math.round(lv * 1.2), bj_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
this.on_dodge_over = function (me, attacker, par) {
    if (par && par.is_dodge && attacker && attacker.hp > 0 && me.query_temp("wuxiang_ready") && !par._wuxiang) {
        let lv = me.query_skill(this.id, 0);
        par._wuxiang = true;
        me.send_room("<hiz>$n这一击落了空，可$N已在同一瞬间贴到了他的身侧——无相反击！</hiz>", attacker);
        me.do_attack({ target: attacker, gj: me.gj * (0.9 + lv / 5000), no_append_before: true, attack_msg: "", _wuxiang: true });
        me.end_attack(attacker);
    }
};
this.pfm = {
    wuxiang: {
        name: "无相",
        distime: 28000, mp: 110, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N的身形一阵模糊，仿佛一化为三、三化为九——「无相」，你打中的，未必是我。</hiz>", target);
            me.set_temp("wuxiang_ready", 1, 8000);
            me.set_temp("immune_hit", 1, 8000);
            WORLD.XZ.buff(me, "xz_wuxiang", "无相", 8000, { ds_per: 45, mz_per: 20 }, "无相：闪避提升且受击时先化去一击");
        },
        query_desc: function (me, lv) { return "8秒内躲闪+45%、命中+20%；期间可化去下一次受到的伤害，且每次成功闪避都会顺势反击。"; }
    },
    qianying: {
        name: "千影",
        distime: 16000, mp: 120, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N身形一散，满场皆是残影，数不清的刀光从四面八方朝$n身上落去。</hiz>", target);
            for (let i = 0; i < 5 && target.hp > 0; i++) {
                C.hit(me, target, { gj: me.gj * (0.44 + lv / 8000), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "千道残影五连击。"; }
    },
    youyingsha: {
        name: "幽影杀",
        distime: 30000, mp: 130, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let low = target.hp / target.max_hp < 0.3;
            me.send_room("<hiz>周围的灯火一暗，$N不见了，只有一把薄薄的刀从$n背后的影子里递出来——「幽影杀」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (low ? 3.0 + lv / 3000 : 1.6 + lv / 4000), no_parry: true, no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "seal_pfm", name: "封招", duration: 6000, no_diff: true, override: 2, downside: true, start_msg: "$n丹田被幽影之气封住，绝招竟一时使不出来！" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "必中且无视招架的一刀，并封住目标绝招6秒；若目标气血低于30%，威力大幅提升。"; }
    }
};
