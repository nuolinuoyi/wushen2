/* 春秋笔削掌（金·掌法·削）—— 笔则笔，削则削；该写的写上去，该去的刮下来，一笔一削之间，是非才分明。 */
this.inherits(SKILL);
this.id = "chunqiu_bixiao_zhang";
this.name = "春秋笔削掌";
this.grade = 3;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "汗青简廊最深处住着个老抄书人，抄了一辈子史，抄到最后悟出一件事：史不是记出来的，是删出来的——该留的留，该抹的抹，一卷竹简上最后剩下的那几行字，才是真话。他把这道理化进一双肉掌：一掌拍上去，如「秉笔直书」，在对手身上明明白白写下一个「削」字；削得越深，对手的护体功夫便越松，像被刮去了一层青皮，血肉都露了出来。削够了，第二掌「削简」便顺势刮下，把那些多余的墨迹连同气血一道刮走，连招架都挡不住；最后一掌「春秋」是落笔定稿：把攒下的削尽数翻出来，一页一页过去，一掌一掌落下，落完了，这一章才算写完。";
this.xuanzhu_desc = "来历：汗青心的一面断简上刻着「笔则笔，削则削」六个字，简身被刀刮得极薄，对光几乎透明，却一个字也没缺。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 3.5), mz: Math.round(lv * 1.7), bj_per: Math.floor(lv / 72), str: Math.round(lv * 0.35), zj: Math.round(lv * 1.0) } };
};
const C = WORLD.COMBAT;
const XUE = "削：青皮被刮，每层防御-4%、闪避-3%，上限3层；「削简」「春秋」可将其尽数刮下";
function addXue(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "xz_xue", "削", 3, { prop: { fy_per: -4, ds_per: -3 }, desc: XUE, duration: 12000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 38) addXue(target, 1);
};
this.pfm = {
    bingbi: {
        name: "秉笔",
        distime: 8000, mp: 70, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N五指并拢，像握住一支看不见的笔，照直了往$n胸前一划；这一划不带半分回环，中者只觉衣甲之下像被刮去了一层青皮，火辣辣地露出里头——「秉笔直书」。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 4600), attack_msg: "" });
            addXue(target, 2);
            if (target.hp > 0) target.add_status({ id: "heal_ban", name: "削笔", duration: 4000, downside: true, no_diff: true, override: 2, start_msg: "$n身上那道新添的削痕一时收不了口，气血竟怎么也凝不上来。" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "直书一掌：造成伤害并为目标叠 2 层【削】；4秒内令目标无法回复气血。"; }
    },
    xiaojian: {
        name: "削简",
        distime: 15000, mp: 100, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xz_xue");
            if (n < 2) { me.notify("皮尚未削透，这一刀刮不下去。"); return false; }
            C.take(target, "xz_xue");
            me.send_room("<hiy>$N掌缘一翻，掌心那一片薄薄的劲便像刮刀一样贴着$n身子自上而下刮过，把先前写上去的" + n + "层削痕连同底下的气血一齐刮走；这一刮太快，快得$n连抬手的工夫都没有——「削简」！</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.34 + lv / 4200), no_parry: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【削】≥2层：刮尽全部【削】，一掌削下（每层 +34% 威力且无视招架）。"; }
    },
    chunqiu: {
        name: "春秋",
        distime: 27000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xz_xue");
            if (n < 1) { me.notify("一无削痕，春秋无从落笔。"); return false; }
            C.take(target, "xz_xue");
            me.send_room("<hiy>$N双臂一展，双掌交替拍出，一掌快似一掌，掌影叠在一处，像一卷摊开的竹简被人从头到尾飞快翻过，每一页都是一段削过的是非；" + n + "层削痕随着掌风一页页翻尽，最后一掌重重定在$n胸口——「春秋」！</hiy>", target);
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.62 + n * 0.12 + lv / 6800), no_dodge: i === n - 1, attack_msg: "" });
            }
            if (n >= 3 && target.hp > 0) {
                target.add_status({ id: "xz_chunqiu_busy", name: "定稿", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被最后一掌定在原地，脑子里空白了一瞬，像一卷写满字的简被人抹了个干净。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【削】≥1层：翻尽削痕，连拍 层数 掌（每掌 62% + 每层 12% 威力），末掌无视闪避；层数满 3 时定身目标 1.5 秒。"; }
    }
};