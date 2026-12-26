/* 长庚坠（蓝·器诀·暮星）—— 长庚渡的黄昏里，最后落下来的那颗星不是坠下来的，是有人从天上轻轻放下来的。 */
this.inherits(SKILL);
this.id = "changgeng_zhui";
this.name = "长庚坠";
this.grade = 2;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "长庚渡的渡口只做两桩买卖：送落日，接归人。守渡的老翁说，每日黄昏最后落下的那颗星，是人们白日里放出去没收回的心事，落得极慢，落地却极重。渡口的小子们在滩上捡这种星骸当石子打水漂，打着打着便打出了一套手法：指间拈一枚星骸，不急着掷，先等它自己凉一凉，等星骸外头那层灼气退尽，再隔着一段暮色轻轻送出去——那一点坠势压在人身，人便像黄昏里被天光压住的屋檐，昏沉沉抬不起头来。待那「昏」意压满了两层，再出一枚星骸贴着前一枚的尾迹追去，两星相激，昏沉尽散，眼前一时亮如破晓。";
this.xuanzhu_desc = "来历：长庚渡星渡口的木桩上钉着一枚发灰的旧星骸，据说从前有个孩子练这手，练到第七日，把滩上捡来的星骸全打完了，滩便亮了三日不夜。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 2.6), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 115), add_bjsh_per: Math.floor(lv / 150) } };
};
const C = WORLD.COMBAT;
const HUN = "昏：被暮星压得失神，每层防御-5%、命中-4%，上限2层；「启明」可将其尽数点亮";
function addHun(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "cg_hun", "昏", 2, { prop: { fy_per: -5, mz_per: -4 }, desc: HUN, duration: 10000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 35) addHun(target, 1);
};
this.pfm = {
    zhuixing: {
        name: "坠星",
        distime: 7500, mp: 32, release_time: 260,
        use: function (me, target, lv) {
            if (!target) return false;
            let had = C.count(target, "cg_hun");
            me.send_room("<hic>$N两指夹住一枚星骸，在暮色里略停了停，等它外头那层灼气凉下去，才屈指一弹；星骸划出一道极慢的弧，正压在$n肩头——「坠星」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5200), attack_msg: "" });
            addHun(target, 1);
            if (had >= 1 && target.hp > 0) {
                me.send_room("<hiy>头一枚坠星未散，第二枚已贴着它的尾迹落下来，两星一激，暮色里溅开一小团冷光。</hiy>", target);
                C.hit(me, target, { gj: me.gj * 0.45, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "弹出一枚星骸：造成约 100% 基础伤害并叠 1 层【昏】；若目标已有【昏】，追一枚尾星再造成 45% 伤害。"; }
    },
    qiming: {
        name: "启明",
        distime: 14000, mp: 48, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "cg_hun");
            if (n < 1) { me.notify("暮气未沉，这一下点不亮。"); return false; }
            C.take(target, "cg_hun");
            me.send_room("<hic>$N把最后一枚星骸往天上一抛，那星骸落回掌中时已亮成了一粒启明；$N并指把这粒光按进$n眉心，$n身上攒着的" + n + "层昏沉被这一点极亮的光一照，像晨雾遇了日头，散得干干净净——「启明」！</hic>", target);
            for (let i = 0; i < n + 1; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.72 + n * 0.2 + lv / 5600), attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_qiming_st", "破晓", 7000, { mz_per: 12, bj_per: 10 }, "破晓：一点晨光亮在眼里，命中+12%、暴击+10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【昏】≥1层：耗尽【昏】，连击 层数+1 次（每发 72% + 每层 20% 伤害）；完后 7 秒内命中+12%、暴击+10%。"; }
    }
};