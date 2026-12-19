/* 劫尽焚天刀（红·刀法·劫尽）—— 刀上那点火，是三百年前没烧完的东西；炼它的人，得先肯把自己也点着。 */
this.inherits(SKILL);
this.id = "jiejin_fentian_dao";
this.name = "劫尽焚天刀";
this.grade = 6;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.learn_condition = { skill: { blade: 2200 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_3000")) {
        me.notify("<hir>刀谱的封皮本身就在烧——没有火，纸边一寸寸卷起来，却怎么也烧不完。卷缝里压着一行烫金的小字：「未破三千问心者，接不住这第一刀。」</hir>");
        return false;
    }
    return true;
};
this.desc = "玄都劫火营最后一任刀主留下的绝笔。那位老人守了废京四十九日没退，火熄之后只寻到他半截断刀与这一卷烧得只剩边角的刀谱。此刀狠在一个「烧」字：每一刀都会在身上积一分「残烬」，残烬越多刀越烫，可残烬也会回头烧持刀的人——修此刀者，要肯拿自己的血肉当柴；到那一步，一把火烧的不只是敌，也烧还肯留在自己心里的那点东西。";
this.xuanzhu_desc = "来历：劫火营覆没那日，有人看见城头站着一个浑身是火的人影，还在一下一下地磨他那把断刀。";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 5.3), mz: Math.round(lv * 2.1), bj_per: Math.floor(lv / 52), add_bjsh_per: Math.floor(lv / 110), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const JIN = "残烬：每层攻击+5%、暴击+3%，上限4层；同时每层令自身多承受 3% 伤害";
function gainJin(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "canjin", "残烬", 4, { prop: { gj_per: 5, bj_per: 3, diff_sh_per: -3 }, duration: 14000, desc: JIN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 38) gainJin(me, 1);
    if (me.query_temp("xz_tianjin")) {
        let n = C.count(me, "canjin");
        if (n >= 1 && me.random(100) < 50) {
            target.send_room("<hir>$N刀锋上的残烬泼了一星出去，落在$n衣甲上，无声无息地烧了起来。</hir>", me);
            C.dot(target, me, { id: "xz_canjin_dot", name: "残烬灼", dmg: Math.round(me.gj * (0.16 + n * 0.05)), count: 3, every: 3000, desc: "残烬灼：余火在衣甲下慢慢烧", tick_msg: "<hir>$N身上那点余火又亮了一下，皮肉下传出细微的滋滋声。</hir>" });
        }
    }
};
this.pfm = {
    liaoyuan: {
        name: "燎原",
        distime: 8000, mp: 60, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N刀身横拖，一连三斩，刀风过处草灰飞扬，火星子溅了一路——「燎原」。</hir>", target);
            C.hits(me, target, 3, function (i) { return { gj: me.gj * (0.46 + i * 0.07 + lv / 7200), attack_msg: "" }; });
            gainJin(me, 1);
            if (target.hp > 0 && C.count(me, "canjin") >= 2) {
                for (let e of WORLD.XZ.enemies(me, 3)) {
                    if (e.hp <= 0) continue;
                    C.dot(e, me, { id: "xz_liaoyuan_dot", name: "燎原", dmg: Math.round(me.gj * (0.2 + lv / 9000)), count: 3, every: 3000, desc: "燎原：火星沾衣，连绵不熄", tick_msg: "<hir>火苗在$N脚边一蹿，又矮下去了，却始终没有灭。</hir>" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "三连斩，并凝 1 层【残烬】；若自身已有 2 层以上残烬，火星四溅，至多 3 名敌人沾上【燎原】灼烧。"; }
    },
    fentian: {
        name: "焚天",
        distime: 16000, mp: 120, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "canjin");
            if (n < 1) { me.notify("刀上无烬，焚不起这片天。"); return false; }
            C.take(me, "canjin");
            me.send_room("<hir>$N把刀往自己掌心一按，血珠滴上刀脊，腾地窜起一尺高的火！那团火顺着刀势朝$n当头劈下——「焚天」！</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + n * 0.34 + lv / 4200), no_parry: true, attack_msg: "" });
            me.hp = Math.max(1, me.hp - Math.round(me.max_hp * 0.025 * n));
            WORLD.XZ.buff(me, "xz_fenshen", "焚身", 10000, { gj_per: 8 * n, gjsd_per: 10 }, "焚身：以血为薪，攻击+" + (8 * n) + "%、普攻速度+10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【残烬】≥1层：耗尽全部残烬（上限4层），每层 +34% 威力并无视招架；以 2.5% 气血/层为薪燃起【焚身】：攻击 +8%/层、普攻速度+10%，持续 10 秒。"; }
    },
    jiejin: {
        name: "劫尽",
        distime: 26000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let lost = 1 - Math.max(0, target.hp) / Math.max(1, target.max_hp);
            let bonus = Math.min(0.9, lost * 1.6);
            me.send_room("<hio>$N闭了闭眼，再睁开时眼里映着两簇火。这一刀不快，也不重，只是把$n身上还剩下的、没被劫火拿走的那部分，一并划给了天——「劫尽」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + bonus + lv / 4000), no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_jiejin_seal", name: "劫尽余锁", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n只觉得一口气被那刀从胸口生生截断，半天匀不过气来。" });
            }
            gainJin(me, 1);
            if (target.hp <= 0) me.do_recover(Math.round(me.max_hp * 0.12));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "判定一刀：目标已失气血越多，威力越高（至多 +90%），无视闪避，命中后压制其 3 秒；凝 1 层【残烬】，若斩杀则回复自身 12% 气血。"; }
    },
    tianjin: {
        name: "天烬无量",
        distime: 45000, mp: 320, release_time: 1000, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hir>$N把刀往地上一插，周身残烬尽数离体而起，在背后聚成一只火鸦，鸦翅一展遮了半边天——「天烬无量」。</hir>");
            me.set_temp("xz_tianjin", 1, 18000);
            let n = C.count(me, "canjin");
            WORLD.XZ.buff(me, "xz_tianjin_st", "天烬", 18000, { gj_per: 32, bj_per: 20, gjsd_per: 20, diff_sh_per: -10 }, "天烬：攻击+32%、暴击+20%、普攻速度+20%，但受伤加重 10%；出手附【残烬灼】");
            gainJin(me, 2);
            let foes = WORLD.XZ.enemies(me, 5);
            if (foes.length) {
                me.send_room("<hir>火鸦腾空而起，绕着$N的头顶盘旋一圈，骤然收敛双翅，化作一片火雨浇了下去！</hir>");
                for (let e of foes) {
                    if (e.hp <= 0) continue;
                    let hits = 1 + Math.min(2, n);
                    C.hits(me, e, hits, function (i) { return { gj: me.gj * (0.5 + n * 0.1 + lv / 5200), attack_msg: "" }; });
                }
            }
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "战斗内外皆可：凝 2 层【残烬】，18 秒内进入【天烬】（攻击+32%、暴击+20%、普攻速度+20%，受伤加重10%，出手附带【残烬灼】）；并对至多 5 名敌人降下火雨（伤害段数随当前残烬层数增加）。"; }
    }
};
