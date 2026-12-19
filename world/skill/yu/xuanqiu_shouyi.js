/* 玄丘守一诀（绿·格御·玄丘御）—— 抱元守一，任你千般来，我只一路去。 */
this.inherits(SKILL);
this.id = "xuanqiu_shouyi";
this.name = "玄丘守一诀";
this.grade = 1;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "玄丘书院教谕室门前刻着两个字：「守一」。弟子入门的格御功夫便从这里起——「守一」是守住周身一点不破，「反震」是教对手为这一下硬碰硬付出代价。";
this.xuanzhu_desc = "来历：书院里的老学究说，做学问与格挡是一回事：先立住自己，再谈别的。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 0.9), fy: Math.round(lv * 0.7) } };
};
this.pfm = {
    shouyi: {
        name: "守一",
        distime: 15000, mp: 25, release_time: 400,
        use: function (me, target, lv) {
            var per = 16 + Math.floor(lv / 45);
            me.send_room("<hiy>$N双臂一收，护住胸前要害，整个人像钉进地里的一枚钉子——守一不移。</hiy>", target);
            WORLD.XZ.buff(me, "xz_shouyi", "守一", 6000, { diff_sh_per: per, zj_per: 10 }, "守一：受伤减免" + per + "%");
        },
        query_desc: function (me, lv) { return "6秒内减伤" + (16 + Math.floor(lv / 45)) + "%、招架+10%。"; }
    },
    fanzhen: {
        name: "反震",
        distime: 18000, mp: 30, release_time: 400,
        use: function (me, target, lv) {
            var pct = 0.22 + lv / 5000;
            me.send_room("<hiy>$N掌心一翻，一层柔中带刚的气劲贴在身前，等着对手自己撞上来。</hiy>", target);
            me.set_temp("reflect", { pct: pct, id: "xz_shouyi_fz" }, 6000);
            me.add_status({ id: "xz_shouyi_fz", name: "反震", duration: 6000, desc: "受击反震来力", override: 2 });
        },
        query_desc: function (me, lv) { return "6秒内把所受伤害的" + Math.round((0.22 + lv / 5000) * 100) + "%反震给攻击者（触发一次）。"; }
    }
};
