/* 赤梧裂云枪诀（金·枪诀/格御·裂云）—— 枪势至此不再只属于一个人，而是属于一整支铁骑。 */
this.inherits(SKILL);
this.id = "chiwu_lieyun_qiangu";
this.name = "赤梧裂云枪诀";
this.grade = 3;
this.can_enables = ["staff", "parry"];
this.lianxi_level = 1;
this.desc = "赤梧山镇山枪诀。枪势可以像破竹一样一口气倒出去，也可以如野火燎原般卷向四面；而「铁骑」一开，人枪合一，第一枪必是雷霆一击。";
this.xuanzhu_desc = "来历：赫连烈曾以一杆铁枪连破山门外三十六座石锁，后人把那一夜称作「破竹」。";
this.query_enable_prop = function (lv) {
    return {
        staff: { mz: Math.round(lv * 1.4), gj: Math.round(lv * 2.4), zj: Math.round(lv * 1.2) },
        parry: { zj: Math.round(lv * 1.5), fy: Math.round(lv * 1.2) }
    };
};
const C = WORLD.COMBAT;
this.on_attack_over = function (me, target, par, sh) {
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && this.is_enable(me)) {
        WORLD.XZ.gain(me, "qiang_shi", "枪势", 10, "枪势：每层+2%攻击");
    }
};
this.pfm = {
    pozhui: {
        name: "势如破竹",
        distime: 14000, mp: 110, release_time: 800,
        no_check: true,
        check: function (me) {
            if (C.count(me, "qiang_shi") < 2) { me.notify("枪势不足2层，破不了竹。"); return false; }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "qiang_shi");
            me.send_room("<hiw>$N周身枪势尽数倾泻而出——一枪接着一枪，如刀破竹，节节崩裂！</hiw>", target);
            let times = 1 + Math.floor(n / 2);
            for (let i = 0; i < times && target.hp > 0; i++) {
                C.hit(me, target, { gj: me.gj * (0.75 + lv / 5000), no_parry: i > 0, attack_msg: "" });
            }
            if (target.hp > 0) WORLD.XZ.mark(target, "armor_break", "破甲", 5, "甲胄碎裂：每层降低防御", { fy_per: -8 });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "倾尽全部【枪势】：每2层多出一段枪击（至少1段，最多5段），并给目标叠1层【破甲】。"; }
    },
    liaoyuan: {
        name: "燎原",
        distime: 24000, mp: 130, release_time: 800,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N一枪横扫，枪尖拖出一条赤红火线，火线迎风而长，眨眼间已成燎原之势卷向四方！</hiw>", target);
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (1.05 + lv / 5000), attack_msg: "" });
                if (e.hp > 0) WORLD.XZ.dot(e, me, { id: "burn", name: "灼烧", dmg: Math.round(me.gj * 0.3), count: 3, every: 4000, desc: "枪火灼烧：持续掉血", tick_msg: "<hir>$N身上的枪火又蹿高了一截。</hir>" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "枪火横扫至多4名敌人，并点燃他们（【灼烧】3次）。"; }
    },
    tieji: {
        name: "铁骑",
        distime: 30000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N枪杆重重一顿，身周腾起一股铁马冰河的气势——人即是枪，枪即是人，铁骑所向，无人可挡。</hiw>");
            WORLD.XZ.buff(me, "xz_tieji", "铁骑", 10000, { bj_per: 60, mz_per: 25, gj_per: 15, gjsd_per: 20 }, "铁骑：势不可挡");
        },
        query_desc: function (me, lv) { return "10秒内暴击+60%、命中+25%、攻击+15%、普攻速度+20%。"; }
    }
};
