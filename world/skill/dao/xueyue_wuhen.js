/* 血月无痕（紫·刀法·残月）—— 快到了极致，便没有痕迹可循。 */
this.inherits(SKILL);
this.id = "xueyue_wuhen";
this.name = "血月无痕";
this.grade = 4;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "残月快刀的尽头不是更快，而是「无痕」。五刀齐出，每一刀各自寻它自己的命门，各自判它自己的死活；血月临空之夜，刀客已走，人头皮自落。";
this.xuanzhu_desc = "来历：没人见过这门刀法，只见过死于其下之人的伤口——五道，从不同方向，几乎同时。";
this.query_enable_prop = function (lv) {
    return { blade: { mz: Math.round(lv * 1.8), gj: Math.round(lv * 2.4), bj_per: Math.floor(lv / 30), add_bjsh_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    wuhen: {
        name: "无痕",
        distime: 14000, mp: 120, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N身形一晃，原地只剩一道残影。再出现时，$n周身已同时绽开五道细如发丝的血线。</hiz>", target);
            for (let i = 0; i < 5; i++) {
                if (!target || target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.52 + lv / 8000), attack_msg: "",
                    cirt: function (t, part, bj) { return Math.random() * 100 < 30 + bj; } });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "五刀齐出，每一刀独立判断命中、招架与暴击（基础暴击率30%）。"; }
    },
    xueyue: {
        name: "血月临",
        distime: 26000, mp: 110, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let low = target.hp / target.max_hp < 0.35;
            me.send_room("<hiz>$N的刀身忽然映出一轮暗红血月，刀光落下的那一刻，连影子都不敢看。</hiz>", target);
            let sh = C.hit(me, target, { gj: me.gj * (low ? 2.9 + lv / 3000 : 1.5 + lv / 4000), no_parry: true, attack_msg: "" });
            if (sh > 0) me.do_recover(Math.round(sh * (low ? 0.5 : 0.2)));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "无视招架的一刀并吸取所造伤害的两成化为气血；若目标气血已低于35%，威力与吸血翻倍。"; }
    },
    wuying: {
        name: "无影",
        distime: 40000, mp: 90, release_time: 400,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N衣袖一振，整个人仿佛化进了影子与月色之间，再也看不清身形。</hiz>", target);
            WORLD.XZ.buff(me, "xz_wuying", "无影", 8000, { ds_per: 40, mz_per: 30, gjsd_per: 30 }, "无影：来无影，去无痕");
        },
        query_desc: function (me, lv) { return "8秒内躲闪+40%、命中+30%、普攻速度+30%。"; }
    }
};
