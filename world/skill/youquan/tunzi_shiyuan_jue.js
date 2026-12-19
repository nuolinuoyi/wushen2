/* 吞子噬元诀（蓝·噬诀·死子）—— 被提走的死子没人要，它专捡来吃；吃得越多，在它眼里你身上的空当就越多。 */
this.inherits(SKILL);
this.id = "tunzi_shiyuan_jue";
this.name = "吞子噬元诀";
this.grade = 2;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.desc = "天元局里除了下棋的，还有捡棋的：棋被提走，落在坪上的子便成了没人要的「死子」。星坪角落的阴影里蹲着一个饿得只剩一把骨头的影子，三百年专捡死子吃，吃出这一路噬法。它咬人有个讲究：第一口不急着吃肉，只在对手身上咬出一个「死子」的印子，让那处皮肉自己先松了劲；咬到第二口、第三口，印子叠够了，才把这一块连着血气整个吞进肚里——吞下去的，不光是对手的血，也是它自己瘦下去的三百年。使这路噬法的人须记得：死子是一口一口攒的，攒不够两口就下口，只能尝到一嘴灰。";
this.xuanzhu_desc = "来历：星坪角落的碎石缝里塞满了被啃过的旧棋子，牙印细而密，像是同一个影子蹲在那里啃了很久很久。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 2.45), zj: Math.round(lv * 1.2), fy: Math.round(lv * 0.9), diff_sh_per: Math.floor(lv / 130), mz: Math.round(lv * 0.6) } };
};
const C = WORLD.COMBAT;
const SIZI = "死子：被吃定的棋，每层防御-5%、闪避-4%，上限3层；「提净」可将其尽数吞下";
function addSizi(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "xz_sizi", "死子", 3, { prop: { fy_per: -5, ds_per: -4 }, desc: SIZI, duration: 12000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 32) addSizi(target, 1);
};
this.pfm = {
    daachi: {
        name: "打吃",
        distime: 9000, mp: 35, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N喉间滚出一声低低的咕哝，凑上去便是一口，这一口不深，却咬得极准，正落在$n身上刚松了劲的那一处——「打吃」。</hic>", target);
            let d = C.hit(me, target, { gj: me.gj * (1.05 + lv / 5200), attack_msg: "" });
            addSizi(target, 2);
            C.heal(me, Math.round(me.max_hp * 0.04));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "咬下一口：造成伤害并为目标叠 2 层【死子】；自身回复 4% 气血。"; }
    },
    tijing: {
        name: "提净",
        distime: 14000, mp: 50, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xz_sizi");
            if (n < 2) { me.notify("死子未成，这一块还吞不下去。"); return false; }
            C.take(target, "xz_sizi");
            me.send_room("<hic>$N背脊一弓，整个人像影子一样兜头罩下，把$n身上那" + n + "处已经松透的死子连皮带肉连血一齐吞进肚里，咽下去时喉咙里发出一声满足的轻响——「提净」！</hic>", target);
            let sum = 0;
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                sum += C.hit(me, target, { gj: me.gj * (0.72 + n * 0.22 + lv / 5800), attack_msg: "" });
            }
            let heal = Math.min(Math.round(me.max_hp * 0.12), Math.round(sum * 0.25));
            if (heal > 0) C.heal(me, heal);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【死子】≥2层：吞尽全部【死子】，连咬 层数 口（每口 +22% 威力），并按所造成伤害的 25%（至多 12% 气血上限）回复气血。"; }
    }
};