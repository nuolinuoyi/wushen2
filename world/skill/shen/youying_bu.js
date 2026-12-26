/* 幽影步（绿·遁身·幽影）—— 幽影一脉不问你去哪，只问你影子在哪。 */
this.inherits(SKILL);
const C = WORLD.COMBAT;
this.id = "youying_bu";
this.name = "幽影步";
this.grade = 1;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "幽泉渊里传出来的一路诡身法。潜行一式，整个人贴着阴影走，对手看不清你，也摸不准你的位置；影袭一式，从影子里探出手来，快得连闪避的余地都没有。";
this.xuanzhu_desc = "来历：幽泉教外门有条规矩：夜行遇同门，先看影子，再看人。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 1.3), dex: Math.round(lv * 0.2), mz: Math.round(lv * 0.4) } };
};
this.pfm = {
    qianxing: {
        name: "潜行",
        distime: 15000, mp: 24, release_time: 400,
        use: function (me, target, lv) {
            let per = 15 + Math.floor(lv / 50);
            me.send_room("<hig>$N身子一沉，贴着墙根与阴影无声地滑了出去，气息与夜色融成了一体。</hig>", target);
            WORLD.XZ.buff(me, "xz_qianxing", "潜行", 6000, { ds_per: per + 10, mz_per: 10 }, "潜行：身隐影中");
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp > 0) WORLD.XZ.debuff(e, "xz_qianxing_d", "失察", 6000, { mz_per: -per }, "目不能及，命中下降");
            }
        },
        query_desc: function (me, lv) { return "6秒内躲闪大幅提升、命中+10%，并令所有敌人命中下降" + (15 + Math.floor(lv / 50)) + "%。"; }
    },
    yingxi: {
        name: "影袭",
        distime: 9000, mp: 30, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N的影子忽然在地上拉长了一截，一只手自影子里探出来，无声无息地扣向$n的后心。</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + lv / 5000), no_dodge: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "自影中出手的一击，必定命中。"; }
    }
};
