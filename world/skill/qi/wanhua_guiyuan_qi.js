/* 万化归元器（金·器诀·玄丘器）—— 万般飞器，归于一元；一元既动，万象随之。 */
this.inherits(SKILL);
this.id = "wanhua_guiyuan_qi";
this.name = "万化归元器";
this.grade = 3;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "玄丘器诀的真传。万化一出手，袖中飞器不分种类一涌而出，三枚、四枚、五枚，谁也说不清；归元一式，把所有飞器收拢归根、再蓄一记必杀的暴击；镇魂钉讲的是「钉」，一枚窄钉，钉住对手的丹田，叫他绝招使不出来。";
this.xuanzhu_desc = "来历：陆知白年轻时不太读兵法，却偏爱坐在器阁里看匠人打磨飞器的样子。";
this.query_enable_prop = function (lv) {
    return { throwing: { mz: Math.round(lv * 2.0), gj: Math.round(lv * 1.9), bj_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    wanhua: {
        name: "万化",
        distime: 14000, mp: 100, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let times = 3 + me.random(3);
            me.send_room("<hic>$N双袖齐挥，各式飞器不分先后从袖中涌出——针、镖、钉、环，漫天光华乱人眼目，尽数朝$n落去！</hic>", target);
            for (let i = 0; i < times && target.hp > 0; i++) {
                C.hit(me, target, { gj: me.gj * (0.5 + lv / 7000), is_throwing: true, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "万器齐发，随机3至5段攻击。"; }
    },
    guiyuan: {
        name: "归元",
        distime: 20000, mp: 60, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双袖一拢，游走周身的飞器齐齐归位，一枚一枚落回袖中，叮然作声——气机也随之归元。</hiw>");
            me.add_mp(Math.round(me.max_mp * 0.22));
            WORLD.XZ.buff(me, "xz_guiyuan2", "归元", 8000, { bj_per: 60, mz_per: 20 }, "归元：下一击必是暴击");
        },
        query_desc: function (me, lv) { return "恢复约22%内力，8秒内暴击+60%、命中+20%。战斗内外皆可用。"; }
    },
    zhenhunding: {
        name: "镇魂钉",
        distime: 30000, mp: 120, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiw>$N两指夹着一枚三寸长的乌黑窄钉，钉身上刻满细密纹路——屈指一弹，那枚钉子便悄无声息地没入$n的丹田！</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.4 + lv / 4000), is_throwing: true, no_parry: true, attack_msg: "" });
            if (target.hp > 0) target.add_status({ id: "seal_pfm", name: "封招", duration: 6000, no_diff: true, override: 2, downside: true, start_msg: "$n丹田一凉，绝招竟被这一枚钉子封住了！" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一枚无视招架的镇魂钉，造成高额伤害并封住目标绝招6秒。"; }
    }
};
