/* 九幽缠魂索（金·索法/遁身·缚灵）—— 索已缠身，魂已上锁；九幽索阵起，满场皆是索影。 */
this.inherits(SKILL);
this.id = "jiuyou_chanhun_suo";
this.name = "九幽缠魂索";
this.grade = 3;
this.can_enables = ["whip", "dodge"];
this.lianxi_level = 1;
this.desc = "缚灵一脉的金品真传。「缠魂」把对手身上所有的「缚」一口气收紧，绞成一道噬魂之力；「魂锁」一系，索上的魂咒便上了对手的身，此后对手一动，便要被反噬一口；「九幽索阵」展开，索影遍布全场，每一个敌影都被索阵拖慢了步子。";
this.xuanzhu_desc = "来历：幽泉渊口的血莲栈道两侧，至今垂着数不清的黑色长索，据说当年教中有人在此布过一场大战，索阵未收。";
this.query_enable_prop = function (lv) {
    return {
        whip: { mz: Math.round(lv * 1.9), gj: Math.round(lv * 1.9), ds: Math.round(lv * 1.0), bj_per: Math.floor(lv / 90) },
        dodge: { ds: Math.round(lv * 1.8), dex: Math.round(lv * 0.3) }
    };
};
const C = WORLD.COMBAT;
this.pfm = {
    chanhun: {
        name: "缠魂",
        distime: 13000, mp: 90, release_time: 600,
        no_check: true,
        check: function (me) {
            let t = me.query_enemy();
            if (!t || C.count(t, "fu") < 1) { me.notify("对手身上没有【缚】，缠不了魂。"); return false; }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.consume(target, "fu");
            me.send_room("<hiw>$N双手一分，$W在身旁绞成一道黑色漩涡，将$n身上所有的缚灵之力尽数收紧——「缠魂」！</hiw>", target);
            let sh = C.hit(me, target, { gj: me.gj * (1.2 + n * 0.42 + lv / 4200), no_parry: true, attack_msg: "" });
            if (sh > 0) me.do_recover(Math.round(sh * 0.2));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标带【缚】：引爆全部层数，每层+42%威力，无视招架，并汲取所造伤害的两成化为气血。"; }
    },
    hunsuo: {
        name: "魂锁",
        distime: 18000, mp: 80, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N咬破指尖，在$W的索头一点——一点暗红没入索身，随即缠着$n的魂息一系，仿佛有把无形的锁，咔哒一声扣上了。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.8 + lv / 5500), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_hunsuo", "魂锁", 8000, { mz_per: -15, gj_per: -10 }, "魂锁加身：一举一动皆受牵制");
                C.dot(target, me, { id: "xz_hunsuo_dot", name: "魂锁反噬", dmg: Math.round(me.gj * 0.3), count: 4, every: 4000, desc: "魂锁反噬：每次发作切入魂魄", tick_msg: "<hiz>$N的魂锁一紧，疼得闷哼一声。</hiz>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "给目标扣上【魂锁】8秒：攻击-10%、命中-15%，并持续4次反噬伤害。"; }
    },
    suozhen: {
        name: "九幽索阵",
        distime: 30000, mp: 150, release_time: 700,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双手齐扬，$W脱手飞出，在半空分出数十道索影，纵横交错，织成一张大网，将$n身周的敌影尽数罩入其中！</hiw>", target);
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.9 + lv / 5000), attack_msg: "" });
                if (e.hp > 0) {
                    WORLD.XZ.mark(e, "fu", "缚", 5, "缚灵之索重重缠绕：每层降低攻击速度与躲闪", { ds_per: -6, gjsd_per: -3 });
                    WORLD.XZ.debuff(e, "xz_suozhen", "索阵", 8000, { gjsd_per: -15, ds_per: -10 }, "困于九幽索阵，身形迟滞");
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "索阵罩下：攻击至多4名敌人，各叠1层【缚】，并在8秒内令其攻速-15%、躲闪-10%。"; }
    }
};
