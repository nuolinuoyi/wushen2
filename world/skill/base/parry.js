/* 格御 —— 招架防御之枢。守不是挨打，是把对手的力原封不动送回去。 */
this.inherits(SKILL);
this.id = "parry";
this.name = "格御";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "架拦格挡的基本功。双臂如闸，能叫对手的千钧之力止于身前。";
this.query_prop = function (lv) {
    return { zj: Math.round(lv * 0.8), fy: Math.round(lv * 0.6) };
};
this.set_pfm("xieli", {
    name: "卸力",
    distime: 15000,
    mp: 20,
    release_time: 500,
    use: function (me, target, lv) {
        var per = 15 + Math.floor(lv / 40);
        me.send_room("<hiy>$N横臂当胸，身子微微一沉，把周身门户守得滴水不漏。</hiy>");
        WORLD.XZ.buff(me, "xz_xieli", "卸力", 5000, { diff_sh_per: per }, "守势沉稳，受伤减免" + per + "%");
    },
    query_desc: function (me, lv) {
        return "5秒内减少" + (15 + Math.floor(lv / 40)) + "%所受伤害。";
    }
});
this.set_pfm("fanzhen", {
    name: "反震",
    distime: 18000,
    mp: 30,
    release_time: 600,
    use: function (me, target, lv) {
        var pct = 0.25 + lv / 4000;
        me.send_room("<hiy>$N吐气开声，双臂肌肉虬结，摆出一副以硬碰硬的架势。</hiy>");
        me.set_temp("reflect", { pct: pct, id: "xz_fanzhen" }, 6000);
        me.add_status({ id: "xz_fanzhen", name: "反震", desc: "受击时反震三成伤害", duration: 6000, start_msg: "" });
    },
    query_desc: function (me, lv) {
        return "6秒内受到攻击时，将所受伤害的" + Math.round((0.25 + lv / 4000) * 100) + "%反震给对手（触发一次）。";
    }
});
