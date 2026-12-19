/* 断岳刀法（绿·刀法·断岳）—— 赤梧山外门刀，讲究一个字：断。 */
this.inherits(SKILL);
this.id = "duanyue_daofa";
this.name = "断岳刀法";
this.grade = 1;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "赤梧山最粗浅也最实在的刀法。刀势大开大合，一式「开山」求的是力，一式「叠浪」求的是势，一刀重过一刀。";
this.xuanzhu_desc = "来历：赤梧山祖师爷是个打铁出身的老汉，传说他一刀劈开过挡路的半座山头。";
this.query_enable_prop = function (lv) {
    return { blade: { mz: Math.round(lv * 0.8), gj: Math.round(lv * 1.2), bj_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    kaishan: {
        name: "开山",
        distime: 7000, mp: 20, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N双臂贯力，$W自右上斜落，刀势沉得像是要把$n连人带地一并劈成两半。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.45 + lv / 4000), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "势大力沉的一记劈斩，伤害显著。"; }
    },
    dielang: {
        name: "叠浪",
        distime: 11000, mp: 30, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N刀光连闪，一刀压着一刀，刀浪叠叠推去，一浪比一浪高。</hiy>", target);
            C.hits(me, target, 3, function (i) { return { gj: me.gj * ((0.45 + i * 0.22) + lv / 7000) }; });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "连劈三刀，每一刀都比前一刀更重。"; }
    }
};
