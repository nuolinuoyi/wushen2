/* 添薪守炉诀（蓝·格御·薪）—— 炉子要一直亮着，就得有人守在风箱边上一根一根地添柴；火烧得旺，人就得站在最前面挡着。 */
this.inherits(SKILL);
this.id = "tianxin_shoulu_jue";
this.name = "添薪守炉诀";
this.grade = 2;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "大冶炉子边上的守炉人，干的活最不起眼：不掌锤，不辨矿，只管站在炉门前一根一根往里添柴。炉门一开，火舌便会往外扑，添柴的人得先拿肩背挡住那一片热，等火势稍歇，再顺手把柴推入炉膛。年深日久，这添柴护身的动作被磨成一路守字诀：每一回硬接来招，便算添了一根「薪」，薪越添越旺，血脉里那股热气也随之烫起来；薪积够了，便不必再一味死守——反手把炉膛里攒下的火悉数引出来，顺着来路烧回去。守炉的人常说一句话：火不是护出来的，是守出来的；只要柴不断，炉就一直亮着。";
this.xuanzhu_desc = "来历：大冶炉门前的地面上，有一双站了几百年的脚印，印子被炉灰填满，扫开一看，脚趾的印痕还清清楚楚。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 1.35), fy: Math.round(lv * 1.15), diff_sh_per: Math.floor(lv / 110), max_hp: Math.round(lv * 12) } };
};
const C = WORLD.COMBAT;
const XIN = "薪：守炉添柴，每层防御+3%、招架+2%，上限3层；「引火」可将其尽数烧出";
function addXin(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "tianxin", "薪", 3, { prop: { fy_per: 3, zj_per: 2 }, duration: 12000, desc: XIN });
    }
}
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 55) addXin(me, 1);
};
this.pfm = {
    tianxin: {
        name: "添薪",
        distime: 9000, mp: 30, release_time: 250, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hic>$N把肩背往炉门方向一沉，两臂交叠护在身前，像是往炉膛里推了一根枯柴，柴入火旺，呼声一响，整个人身上都透出一层热气——「添薪」。</hic>", target);
            WORLD.XZ.buff(me, "xz_tianxin_st", "添薪", 8000, { fy_per: 18, zj_per: 14 }, "添薪：炉火渐旺，防御+18%、招架+14%");
            addXin(me, 1);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "8秒内防御+18%、招架+14%，并凝 1 层【薪】。战斗内外皆可用。"; }
    },
    yinhuo: {
        name: "引火",
        distime: 14000, mp: 50, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "tianxin");
            if (n < 1) { me.notify("薪未添上，炉里引不出火。"); return false; }
            C.take(me, "tianxin");
            me.send_room("<hic>$N守在身前的手臂骤然一分，炉门像被谁一脚踹开，攒下的" + n + "把柴烧成的火气顺着来路倒扑回去，直燎$n面门——「引火」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.8 + n * 0.38 + lv / 5200), no_parry: true, attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * 0.02 * n));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【薪】≥1层：耗尽薪，引火反扑（每层 +38% 威力且无视招架），并回复 2%×层数 气血。"; }
    }
};