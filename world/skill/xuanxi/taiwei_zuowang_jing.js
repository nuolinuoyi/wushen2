/* 太微坐忘经（金·玄息·太微玄息）—— 坐忘者，忘形骸，忘利禄，唯留一气。 */
this.inherits(SKILL);
const C = WORLD.COMBAT;
this.id = "taiwei_zuowang_jing";
this.name = "太微坐忘经";
this.grade = 3;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 0.8;
this.desc = "太微观真传心法。「坐忘」一境，身形如坠云雾，外物加身皆被反弹震回，气海却又源源不断地得到补给——这是太微观「以守为攻」的根；「气贯长虹」则是把这口气攒在拳上、剑上，一招之内全数放出。";
this.xuanzhu_desc = "来历：凌无涯在剑楼里坐了三天三夜，门下弟子以为他已坐化，第四日清晨他却长身而起，出关便写了这部经。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 260), con: Math.round(lv * 0.6), max_hp: Math.round(lv * 20), diff_downside_per: Math.floor(lv / 70), fy_per: Math.floor(lv / 60) } };
};
this.pfm = {
    zuowang: {
        name: "坐忘",
        distime: 30000, mp: 120, release_time: 600,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双目轻阖，身形仿佛淡进了空气里——「坐忘」。从此间外物加身，如石投深潭，只起涟漪，不见波澜。</hiw>", target);
            let dur = 8000;
            WORLD.XZ.buff(me, "xz_zuowang", "坐忘", dur, { diff_sh_per: 25 + Math.floor(lv / 40), fy_per: 15 }, "坐忘：减伤且反震来力");
            me.set_temp("reflect", { pct: 0.22, id: "xz_zuowang" }, dur);
            me.add_mp(Math.round(me.max_mp * 0.12));
        },
        query_desc: function (me, lv) { return "8秒内减伤25%以上、防御+15%，反震所受伤害的22%给攻击者（触发一次），并回复少量内力。"; }
    },
    qiguan: {
        name: "气贯长虹",
        distime: 18000, mp: 60, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N深吸一口气，玄息自丹田贯至四肢百骸，周身隐隐有长虹贯日之势——下一招，已蓄满了这一口气。</hiw>");
            let ms = 10000, bonus = 0.8 + lv / 5000;
            me.set_temp("qiguan", bonus, ms);
            me.add_status({ id: "xz_qiguan", name: "气贯长虹", duration: ms, desc: "下一招附带玄息重击", start_msg: "", no_clear: true });
        },
        query_desc: function (me, lv) { return "10秒内，下一记攻击或绝招将附带一次玄息重击（额外伤害约为攻击的" + Math.round(80 + lv / 50) + "%）。战斗内外皆可用。"; }
    },
    zuozhao: {
        name: "坐照",
        distime: 20000, mp: 55, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiw>$N并未睁眼，只是「看」了$n一眼。一道无声无息的玄息自眉心透出，穿过兵刃、穿过甲胄，直直落在$n的心神上——坐照内观，照的是气机，扰的是方寸。</hiw>", target);
            let sh = C.hit(me, target, { gj: me.gj * (0.85 + lv / 5000), mz: me.mz * 1.45, attack_msg: "" });
            if (sh > 0 && target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_zuozhao", "气机紊乱", 6000, { mz_per: -22, ds_per: -22 }, "被坐照之气扰乱了方寸：命中与躲闪各降 22%");
                target.send_room("<hiz>$n心神一沉，眼前$N的身影忽然晃成了两三个，气机顿时乱了。</hiz>", me);
            }
            me.add_mp(Math.round(lv * 6 + me.max_mp * 0.08));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "凝息照神：必中率提高的一击，命中后令目标【气机紊乱】6秒（命中-22%、躲闪-22%），并回复少量内力。"; }
    }
};
this.do_force_attack = function (me, target, par) {
    let bonus = me.query_temp("qiguan", 0);
    if (bonus > 0) {
        me.remove_temp("qiguan");
        me.remove_status("xz_qiguan", true);
        me.send_room("<hiw>$N蓄在丹田的那口玄息轰然贯出，化作一道白虹缠上了$n的身侧！</hiw>", target);
        return Math.round(me.gj * bonus);
    }
    return 0;
};
