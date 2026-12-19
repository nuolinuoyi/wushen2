/* 焚穹贯日枪（橙·枪法·日冕）—— 扶桑的日头每一回升起，都要先在树梢烧一回自己；烧到最亮的那一瞬，才算是日出。 */
this.inherits(SKILL);
this.id = "fenqiong_guanri_qiang";
this.name = "焚穹贯日枪";
this.grade = 5;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.learn_condition = { skill: { staff: 2400 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_3500")) {
        me.notify("<hir>枪谱封面上烙着一个焦黑的日轮，手一碰便烫得缩回。焦痕旁有一行小字：「三千五百问心未过者，执此枪，先焚己。」你握不住它。</hir>");
        return false;
    }
    return true;
};
this.desc = "扶桑顶上的守枝翁说，日头不是被谁托起来的，是它自己烧上来的。这部枪法便是把一杆枪当作日轮来使：每一枪落得够亮、够烫，枪身上便多一圈「日冕」；日冕一圈圈叠上去，枪尖便越来越热，热到五圈圆满，那一道光便不再是枪，而是贯日而过的白虹。使这路枪的人须记住两件事：一是日冕不是白来的，每多一圈，自己也要多挨一分炙烤——枪法是「焚穹」，烧的是天，也是自己；二是太阳升到最高处就要落，一记「日陨」之后，须得把这一身的火气尽数放完，才可再等下回日出。";
this.xuanzhu_desc = "来历：扶桑晞发顶的焦岩上插着半截枪杆，杆身被烧成了一层乌亮的琉璃，手摸上去，至今仍是温的。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 4.7), mz: Math.round(lv * 2.2), bj_per: Math.floor(lv / 58), add_bjsh_per: Math.floor(lv / 105), str: Math.round(lv * 0.4), ds_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
const RIMIAN = "日冕：每层暴击+2%、攻击+3%，上限5层；「贯日」「日陨」可将其尽数放出";
function addRimian(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "rimian", "日冕", 5, { prop: { bj_per: 2, gj_per: 3 }, duration: 16000, desc: RIMIAN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 50) addRimian(me, 1);
};
this.pfm = {
    fenqiong: {
        name: "焚穹",
        distime: 10000, mp: 85, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N枪尖朝天一引，引下头顶那一线日光，枪身刹时亮得刺眼；这一枪递出去，像有人把半边天点着了往$n怀里送——「焚穹」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.22 + lv / 4600), attack_msg: "" });
            if (target.hp > 0) {
                C.dot(target, me, { id: "xz_fenqiong_dot", name: "焚穹灼", dmg: Math.round(me.gj * 0.34), count: 3, every: 5000, desc: "被那一枪带来的日火舔过，灼痛一阵一阵往上翻", tick_msg: "<hir>$N身上被日火舔过的地方又烫了起来，皮肉下隐隐透出红光。</hir>" });
            }
            addRimian(me, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "引来日光一枪：造成伤害并挂【焚穹灼】（3跳，每跳约34%攻击力），自身凝 2 层【日冕】。"; }
    },
    guanri: {
        name: "贯日",
        distime: 18000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "rimian");
            if (n < 2) { me.notify("日冕未成，这道白虹贯不过去。"); return false; }
            C.take(me, "rimian");
            me.send_room("<hio>$N把枪杆压低，枪尖对准$n心口；身上" + n + "圈日冕一圈接一圈亮起，亮到最后一圈时，枪尖吐出一道细长白虹，直直贯穿了$n身前那层护势——「贯日」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.42 + n * 0.38 + lv / 3800), no_dodge: true, no_parry: true, cirt: n >= 4 ? function () { return true; } : null, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【日冕】≥2层：耗尽日冕，每层 +38% 威力，此枪贯光而行，无视闪避与招架；层数满4时必中暴击。"; }
    },
    riyun: {
        name: "日陨",
        distime: 32000, mp: 220, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "rimian");
            if (n < 3) { me.notify("日冕不足三圈，太阳还落不下来。"); return false; }
            C.take(me, "rimian");
            me.send_room("<hio>$N把攒下的" + n + "圈日冕尽数托在枪尖之上，那一团光越托越沉，沉得像整轮落日压在了枪杆上；$N双臂一沉，把这一轮落日朝着$n当头砸落——「日陨」！火气放尽的那一刻，$N自己也被反震得踉跄了半步。</hio>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                let mult = e === target ? (1.22 + n * 0.32 + lv / 4000) : (0.62 + n * 0.1 + lv / 7500);
                C.hit(me, e, { gj: me.gj * mult, no_parry: e === target, attack_msg: "" });
            }
            if (target && target.hp > 0) {
                C.dot(target, me, { id: "xz_riyun_dot", name: "落日余烬", dmg: Math.round(me.gj * 0.42), count: 3, every: 5000, desc: "落日砸过的地方留下的余烬，烫得入骨", tick_msg: "<hir>$N身上落日留下的余烬又暗燃起来，闷痛直往骨头里钻。</hir>" });
                target.add_status({ id: "xz_riyun_busy", name: "落日压", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一轮落日砸得双膝一软，眼前一黑。" });
            }
            let recoil = Math.min(Math.round(me.max_hp * 0.06), Math.max(0, me.hp - 1));
            if (recoil > 0) me.add_hp(-recoil);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【日冕】≥3层：耗尽日冕，主目标威力 1.22 + 每层0.32 且无视招架，溅及另外 2 人；主目标附【落日余烬】（3跳）并忙乱1.5秒；自身受 6% 气血反噬。"; }
    }
};