/* 忘机无心掌（橙·掌诀·无心）—— 忘机渚的鸥落在老翁肩上时，老翁两手空空；后来岛上人才明白，空手里才接得住东西。 */
this.inherits(SKILL);
this.id = "wangji_wuxin_zhang";
this.name = "忘机无心掌";
this.grade = 5;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.learn_condition = { skill: { unarmed: 3200 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5500")) {
        me.notify("<hir>掌谱摊开，纸上一只白鸥落在空白的沙洲上，洲头空无一人。页角一行小字：「五千五百问心未过，心里还有个人站着，鸥不肯落。」你把掌谱合上，心里那点机心忽然沉了一沉。</hir>");
        return false;
    }
    return true;
};
this.desc = "忘机渚的老翁从不教人「怎么打」，只教人「怎么不打」。这路掌法起手极慢，慢得像沙洲上的日影挪过一寸，出手时掌心里什么也没有——没有力，没有意，没有「我要打你」的念头，反倒叫对手那些专门用来对付「意」的功夫全落了空。掌势所至，先在敌手心里添一层「机心」：人人都有点算计，你算我这一掌往哪去，我偏不往那去；你算我要收手，我偏还在半路上。机心一层，脚下便乱一分；机心叠到四层，人便像被自己的算计绊住了脚。而修此掌者自己怀里始终养着一口「空」——空不是无，是能容；空得下来，才看得清对手每一处算计；空到极处，一掌「无心」推出，既不躲也不架，不闪也不避，对手算来算去，算到最后发现这一掌根本没打算让他算。";
this.xuanzhu_desc = "来历：忘机渚沙头临水处有一块平平整整的白沙，沙上从没留下过脚印，可每当晨雾散时，沙上总多出一行浅浅的掌印，像有人夜里踩着鸥羽来练过一趟。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 5.4), mz: Math.round(lv * 2.4), bj_per: Math.floor(lv / 56), add_bjsh_per: Math.floor(lv / 100), ds: Math.round(lv * 1.0), diff_sh_per: Math.floor(lv / 90) } };
};
const C = WORLD.COMBAT;
const JIXIN = "机心：心里那点算计被掌势搅乱，每层防御-4%、命中-4%、闪避-3%，上限4层；「盟鸥」需2层，「无心」需4层";
const KONG = "空：掌心养着的一口空，每层攻击+3%、减伤+2%，上限3层；「盟鸥」「无心」可将其尽数放下";
function addJixin(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "wj_jixin", "机心", 4, { prop: { fy_per: -4, mz_per: -4, ds_per: -3 }, desc: JIXIN, duration: 14000 });
    }
}
function addKong(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wj_kong", "空", 3, { prop: { gj_per: 3, diff_sh_per: 2 }, duration: 15000, desc: KONG });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 42) addJixin(target, 1);
        if (me.random(100) < 36) addKong(me, 1);
    }
};
this.pfm = {
    wangji: {
        name: "忘机",
        distime: 9000, mp: 80, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N起手极慢，慢得像沙洲上的日影挪过一寸；$n盯着这一掌，心里把来路去路算了七八遍，算到一半，那只手掌已不知什么时候贴到了胸前——「忘机」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 4300), attack_msg: "" });
            addJixin(target, 1);
            addKong(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "慢掌贴胸：造成约 110% 基础伤害，给目标叠 1 层【机心】，自身凝 1 层【空】。"; }
    },
    mengou: {
        name: "盟鸥",
        distime: 17000, mp: 130, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "wj_jixin");
            if (n < 2) { me.notify("他心里的算计还没被搅够两层，鸥不肯下来。"); return false; }
            C.take(target, "wj_jixin");
            let k = C.count(me, "wj_kong");
            me.send_room("<hio>$N把掌心那口「空」朝$n一罩，$n身上" + n + "层机心像被一阵海风扫过，纷纷扬扬落了一地；落地的算计化作几只白鸥的影子，绕着$n盘旋不去，$N趁势连环拍出——「盟鸥」！</hio>", target);
            for (let i = 0; i < 2 + n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.68 + n * 0.12 + k * 0.08 + lv / 5800), attack_msg: "" });
            }
            C.heal(me, Math.round(me.max_hp * (0.03 + n * 0.015)));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【机心】≥2层：耗尽机心，连拍 2+层数 掌（每掌 68% + 每层 12% + 自身每层【空】8%），回复 3%+每层 1.5% 气血。"; }
    },
    bujing: {
        name: "不惊",
        distime: 26000, mp: 160,
        release_time: 480,
        use: function (me, target, lv) {
            me.send_room("<hio>$N收掌垂目，像听见一声极远的鸥鸣；周身缠着的伤痛忽然都轻了，连心里的急躁也一并沉下去——「不惊」。海风过处，$N再抬眼时，眼里已没有半点火气。</hio>", target);
            me.clear_downside(true);
            C.heal(me, Math.round(me.max_hp * 0.2));
            me.add_mp(Math.round(me.max_mp * 0.12));
            addKong(me, 2);
            WORLD.XZ.buff(me, "xz_bujing_orange", "不惊", 10000, { diff_downside_per: 60, fy_per: 24, ds_per: 20 }, "不惊：不惊不怖，负面抵抗+60%、防御+24%、躲闪+20%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态，回复 20% 气血与 12% 内力，凝 2 层【空】；10秒内负面抵抗+60%、防御+24%、躲闪+20%。"; }
    },
    wuxin: {
        name: "无心",
        distime: 33000, mp: 230, release_time: 620,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "wj_jixin");
            let k = C.count(me, "wj_kong");
            if (n < 4 || k < 2) { me.notify("机心未满四层、空未足两层，这一掌还推不出去。"); return false; }
            C.take(target, "wj_jixin");
            C.take(me, "wj_kong");
            me.send_room("<hio>$N把掌心最后一口「空」也放下了。这一掌推出时，既不快也不慢，既不躲也不架，掌心空空如也，像沙洲上什么也没有；$n所有算好的路数一齐撞进这片空里，连一个落处都寻不着——「无心」！一掌落下，沙洲上的鸥鸟齐齐惊起，漫天白羽里，这一掌已印在$n胸口。</hio>", target);
            let base = 2.0 + n * 0.34 + k * 0.22 + lv / 3300;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0 || e === target) continue;
                C.hit(me, e, { gj: me.gj * base * 0.5, no_dodge: true, attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_wuxin_st", "无心", 10000, { gj_per: 24, bj_per: 20, ds_per: 16 }, "无心：掌心空明，攻击+24%、暴击+20%、躲闪+16%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【机心】4层且自身【空】≥2层：尽数耗尽，一掌必暴、无视闪避与招架（约 200% + 机心每层 34% + 空每层 22%），波及至多 3 名敌人（50% 伤害、无视闪避）；10秒内攻击+24%、暴击+20%、躲闪+16%。"; }
    }
};