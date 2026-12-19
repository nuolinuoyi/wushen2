/* 赤梧焚血经（蓝·玄息·赤梧铸脉）—— 拿血当柴烧，烧得越旺，打得越狠。 */
this.inherits(SKILL);
this.id = "chiwu_fenxuejing";
this.name = "赤梧焚血经";
this.grade = 2;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 0.55;
this.desc = "炼体诀的进境，走的是行险的路子——「焚血」以自身玄息为引，把气血烧成一团真火逼进招式里；「血战」更是越伤越勇，血掉得越多，手底下的劲反倒越沉。";
this.xuanzhu_desc = "来历：赤梧山有位老匠人说过：好刀要经得起火，好人要经得起疼。";
this.query_enable_prop = function (lv) {
    return { force: { con: Math.round(lv * 0.5), max_hp: Math.round(lv * 24), fy: Math.round(lv * 5), str: Math.round(lv * 0.3) } };
};
this.pfm = {
    fenxue: {
        name: "焚血",
        distime: 20000, mp: 60, release_time: 400,
        use: function (me, target, lv) {
            let cost = Math.round(me.max_hp * 0.1);
            me.add_hp(-cost);
            me.send_room("<hir>$N咬破舌尖，一口血喷在丹田之上，玄息轰地燃起一层暗红火光——气血为薪，愈烧愈旺！</hir>", target);
            WORLD.XZ.buff(me, "xz_fenxue", "焚血", 10000, { gj_per: 22 + Math.floor(lv / 50), bj_per: 10 }, "焚血：以血为薪，攻击大涨");
        },
        query_desc: function (me, lv) { return "燃去10%气血，10秒内攻击提升22%以上、暴击+10%。"; }
    },
    xuezhan: {
        name: "血战",
        distime: 26000, mp: 60, release_time: 400,
        use: function (me, target, lv) {
            let lost = 1 - me.hp / me.max_hp;
            let per = Math.round(15 + lost * 60 + lv / 100);
            me.send_room("<hir>$N抹了一把嘴角的血，咧嘴一笑——伤得越重，笑得越狠！</hir>", target);
            WORLD.XZ.buff(me, "xz_xuezhan", "血战", 10000, { gj_per: per, add_sh_per: Math.round(per / 2) }, "血战：越伤越勇，伤害大增");
        },
        query_desc: function (me, lv) { return "10秒内攻击与最终伤害大幅提升：自身已损气血越多，提升越高（15%至75%以上）。"; }
    }
};
