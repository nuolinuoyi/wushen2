/* 青垣守心诀（蓝·格御·青垣）—— 青石垒的墙不高，胜在每一块都压得死；墙后的人心不乱，墙就不倒。 */
this.inherits(SKILL);
this.id = "qingyuan_shouxin_jue";
this.name = "青垣守心诀";
this.grade = 2;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "渡口青石寨子里的乡勇操练的守御法，讲究「一拍一卸，一守一还」。被来招拍实了，先卸半边力，再把这半边力攒成一口「垣气」；垣气在身，气定神闲，待它攒满两回，一记「还垣」推回去，对手才会发觉方才打出去的那些力道，原来一块都没丢。";
this.xuanzhu_desc = "来历：渡口寨墙根下压着一块界碑，碑上的字早磨平了，只留下几个浅浅的掌印，像是被人扶着练过很多年。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 1.2), fy: Math.round(lv * 1.0), diff_sh_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
const YUAN = "垣气：每层使「还垣」威力提升，上限2层";
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 45) {
        C.selfStack(me, "yuanqi", "垣气", 2, { duration: 12000, desc: YUAN });
    }
};
this.pfm = {
    shouyuan: {
        name: "守垣",
        distime: 10000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            me.send_room("<hic>$N双肩一沉，两臂交叠于胸前，像在身前垒起一道半人高的青石矮墙——「守垣」。</hic>$N凝了 1 层【垣气】。", target);
            C.selfStack(me, "yuanqi", "垣气", 2, { duration: 12000, desc: YUAN });
            WORLD.XZ.buff(me, "xz_shouyuan_st", "守垣", 8000, { zj_per: 18, fy_per: 12 }, "守垣：招架+18%、防御+12%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "8 秒内招架+18%、防御+12%，并凝 1 层【垣气】（上限2层）。"; }
    },
    huanyuan: {
        name: "还垣",
        distime: 14000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "yuanqi");
            if (n < 1) { me.notify("垣气未聚，墙推不出去。"); return false; }
            C.take(me, "yuanqi");
            me.send_room("<hic>$N交叠的双臂猛地向前一推，方才挡下来的力道顺着这一堆原样奉还，$n像被一堵墙迎面撞上——「还垣」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + n * 0.3 + lv / 5000), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【垣气】≥1层：耗尽垣气，每层 +30% 威力。"; }
    }
};
