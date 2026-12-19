/* 九幽噬魂典（金·拳掌/噬诀·噬魂）—— 九幽之下，魂亦有价；噬魂一脉，索取的就是这个价。 */
this.inherits(SKILL);
this.id = "jiuyou_shihun_dian";
this.name = "九幽噬魂典";
this.grade = 3;
this.can_enables = ["unarmed", "bite"];
this.lianxi_level = 1;
this.desc = "幽泉教真正的秘传。「夺魄」一爪抓在将死之人的命门上，把最后一口阳气夺回来化为己用；「幽冥鬼域」一开，方圆之内瘴气弥漫，连疗伤的丹药都吞不下去；「裂魂」则是把烂在对手体内的蚀魂毒一次引爆。";
this.xuanzhu_desc = "来历：幽泉教历代教主只传三人的典籍，封皮用人皮硝成，扉页只有四个字——「魂可抵命」。";
this.query_enable_prop = function (lv) {
    return {
        unarmed: { gj: Math.round(lv * 2.7), mz: Math.round(lv * 1.5), str: Math.round(lv * 0.3), bj_per: Math.floor(lv / 80) },
        bite: { gj: Math.round(lv * 2.7), mz: Math.round(lv * 1.2), bj_per: Math.floor(lv / 80) }
    };
};
const C = WORLD.COMBAT;
this.pfm = {
    duopo: {
        name: "夺魄",
        distime: 16000, mp: 100, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let low = target.hp / target.max_hp < 0.28;
            me.send_room("<hiz>$N五指扣上$n的天灵，指间青芒暴涨——「夺魄」！仿佛有什么东西自$n体内被硬生生扯了出来。</hiz>", target);
            let sh = C.hit(me, target, { gj: me.gj * (low ? 2.7 + lv / 3000 : 1.55 + lv / 4000), no_parry: true, attack_msg: "" });
            if (sh > 0) {
                let gain = Math.round(sh * (low ? 0.25 : 0.1));
                me.do_recover(gain);
                me.add_mp(Math.round(gain * 0.5));
            }
            if (low && target.hp > 0) me.send_room("<hir>$n虽然勉力撑住了身子，神魂却已被夺去了一缕。</hir>", target);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "无视招架的夺魄一击并汲取生机；若目标气血已低于28%，威力大幅提升且汲取更多生机与内力。"; }
    },
    guiyu: {
        name: "幽冥鬼域",
        distime: 30000, mp: 150, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N双手结印，指缝间溢出丝丝黑雾，眨眼间方圆三丈已尽成鬼域——黑雾里影影绰绰，全是窥伺的眼睛。</hiz>", target);
            me.add_status({
                id: "ghost_field", name: "幽冥鬼域", override: 2, duration: 8000, desc: "鬼域：每2秒蚀伤敌人，并使域中敌人无法被治疗", start_msg: "",
                on_interval: function (t) {
                    let lv2 = t.query_skill("jiuyou_shihun_dian", 0);
                    for (let e of WORLD.XZ.enemies(t, 3)) {
                        if (e.hp <= 0) continue;
                        e.send_room("<hiz>鬼域里的黑影朝$N扑了上来，腐寒之气直往骨头里钻。</hiz>");
                        e.damage2(Math.round(t.gj * (0.34 + lv2 / 6000)), t);
                        if (e.hp > 0) e.add_status({ id: "heal_ban", name: "瘴气封脉", duration: 3000, no_diff: true, override: 2, downside: true });
                        if (e.hp <= 0) C.killCheck(t, e);
                    }
                }
            });
        },
        query_desc: function (me, lv) { return "展开【幽冥鬼域】8秒：每2秒蚀伤至多3名敌人，并令其无法被治疗（瘴气封脉）。"; }
    },
    liehun: {
        name: "裂魂",
        distime: 12000, mp: 80, release_time: 600,
        no_check: true,
        check: function (me) {
            let t = me.query_enemy();
            if (!t || C.count(t, "poison") < 1) { me.notify("目标体内没有【蚀魂】毒，裂不了魂。"); return false; }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "poison");
            target.remove_status("poison", true);
            me.send_room("<hiz>$N并指如刀，朝$n身上虚虚一划——那烂在他体内的蚀魂毒应声炸开，从里往外啃了一大口！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + n * 0.5 + lv / 4500), no_dodge: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "引爆目标体内【蚀魂】层数（每层+50%威力，必中）。"; }
    }
};
