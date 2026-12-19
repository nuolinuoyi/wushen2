/* 遁身 —— 身法闪避之枢。走的是脚下分寸，争的是生死一线。 */
this.inherits(SKILL);
this.id = "dodge";
this.name = "遁身";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.set_default(this.id);
this.desc = "腾挪闪避的基本身法。身形一矮一引，便能叫对手的杀招落在空处。";
this.query_prop = function (lv) {
    return { dex: parseInt(lv / 10), ds: Math.round(lv * 0.8) };
};
this.set_pfm("taying", {
    name: "踏影",
    distime: 15000,
    mp: 25,
    release_time: 500,
    use: function (me, target, lv) {
        var per = 10 + Math.floor(lv / 40);
        me.send_room("<hig>$N足尖点地，身形一幌，竟踩着自己地上的影子滑出半丈。</hig>");
        WORLD.XZ.buff(me, "xz_taying", "踏影", 6000, { ds_per: per }, "步法轻灵，躲闪提升" + per + "%");
    },
    query_desc: function (me, lv) {
        return "6秒内躲闪提升" + (10 + Math.floor(lv / 40)) + "%。";
    }
});
this.set_pfm("xiebu", {
    name: "卸步",
    distime: 15000,
    mp: 25,
    release_time: 500,
    use: function (me, target, lv) {
        var per = 12 + Math.floor(lv / 30);
        me.remove_status("busy", true);
        me.is_busy = 0;
        me.send_room("<hig>$N膝盖微曲向后一引，将逼来的劲力顺着脚底导入地里，身形随即稳如老松。</hig>");
        WORLD.XZ.buff(me, "xz_xiebu", "卸步", 5000, { diff_sh_per: per }, "卸力化劲，受伤减免" + per + "%");
    },
    query_desc: function (me, lv) {
        return "解除忙乱，并在5秒内减少" + (12 + Math.floor(lv / 30)) + "%所受伤害。";
    }
});
