/* 流萤追魂枪（金·枪诀·流萤）—— 萤火虽微，附骨不散；一枪追魂，跑不掉的。 */
this.inherits(SKILL);
this.id = "liuying_zhuihun_qiang";
this.name = "流萤追魂枪";
this.grade = 3;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "旧时守夜更夫说，荒郊的流萤爱跟着活人的后颈飞，飞一夜，那人就凉了。这路枪法便是从那里得来的：枪尖点出的伤口不深，却像萤火一样黏在对手身上——「萤火」附得越多，「追魂」一枪便越沉；「千萤」一展，点点萤光同时炸开，任你三头六臂也顾不过来。";
this.xuanzhu_desc = "来历：劫火废京外围常有小股萤火，老兵说那不是萤火，是当年没走干净的枪魂。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 3.0), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 80), add_bjsh_per: Math.floor(lv / 140) } };
};
const C = WORLD.COMBAT;
const YING = "萤火：附骨之痕，每层使「追魂」「千萤」威力提升，上限5层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 40) {
        WORLD.XZ.mark(target, "yinghuo", "萤火", 5, YING);
    }
};
this.pfm = {
    yinghuo: {
        name: "萤火",
        distime: 7000, mp: 50, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N枪尖在身前连点数下，枪风里浮起几点幽绿的光，慢悠悠地朝$n身上贴去——「萤火」。</hiy>", target);
            C.hits(me, target, 2, function (i) { return { gj: me.gj * (0.5 + lv / 7000), attack_msg: "" }; });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "yinghuo", "萤火", 5, YING);
                C.dot(target, me, { id: "xz_yinghuo", name: "萤火", dmg: Math.round(me.gj * (0.12 + lv / 30000)), count: 2, every: 3000, desc: "萤火附骨：每息灼烧一次", tick_msg: "<hiy>几点萤火贴着$N的皮肉游走，灼出几缕极细的青烟。</hiy>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "两段枪花，每段造成伤害，并叠 1 层【萤火】且在 6 秒内持续灼烧目标。"; }
    },
    zhuihun: {
        name: "追魂",
        distime: 12000, mp: 90, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "yinghuo");
            me.send_room("<hiy>$N枪杆一拧，枪尖上那点萤光骤然拉长成一线，直直没入$n的影子——「追魂」！</hiy>", target);
            let gjm = 1.05 + n * 0.22 + lv / 4500;
            if (target.hp < target.max_hp * 0.3) gjm += 0.3;
            C.hit(me, target, { gj: me.gj * gjm, no_dodge: true, attack_msg: "" });
            if (target.hp > 0 && n > 0) WORLD.XZ.mark(target, "yinghuo", "萤火", 5, YING);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "追魂一枪：无视闪避，每层【萤火】+22% 威力；目标气血低于三成时威力额外 +30%；命中后再叠 1 层萤火。"; }
    },
    qianying: {
        name: "千萤",
        distime: 26000, mp: 150, release_time: 800,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N枪尖往地上一顿，附在$n身上的萤火应声飞出，在半空里一分为百、百分为千，如一场倒着下的星雨罩向四周——「千萤」！</hiy>", target);
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                let n = C.take(e, "yinghuo");
                C.hit(me, e, { gj: me.gj * (0.65 + lv / 5500), attack_msg: "" });
                for (let i = 0; i < n; i++) {
                    if (e.hp <= 0) break;
                    C.hit(me, e, { gj: me.gj * (0.32 + lv / 8000), no_parry: true, attack_msg: "" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "千萤齐爆：攻击至多 4 名敌人，并耗尽各自【萤火】，每层追加一段无视招架的枪芒（0.32 威力）。"; }
    }
};
