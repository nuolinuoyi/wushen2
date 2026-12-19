/* 赤梧不灭身（金·玄息/格御·赤梧铸脉）—— 赤梧山最强的心法不是杀人的，是教人怎么不死。 */
this.inherits(SKILL);
this.id = "chiwu_bumieshen";
this.name = "赤梧不灭身";
this.grade = 3;
this.can_enables = ["force", "parry"];
this.lianxi_level = 1;
this.force_rad = 1.2;
this.desc = "赤梧山压箱底的心法。「不灭」二字不是空话：气血归零的那一刻，硬生生从死境里挣回来；「焚天」一身赤焰，谁碰谁烫；「血煞」则是把半条命压进下一招里，换来一瞬之间焚山煮海的力气。";
this.xuanzhu_desc = "来历：赫连烈闯海时曾被黑帆水匪乱箭穿身，落水三日不死，归山后便有了这部《不灭身》。";
this.query_enable_prop = function (lv) {
    return {
        force: { con: Math.round(lv * 1.0), max_hp: Math.round(lv * 42), fy: Math.round(lv * 9), str: Math.round(lv * 0.5), diff_sh_per: Math.floor(lv / 70) },
        parry: { zj: Math.round(lv * 1.5), fy: Math.round(lv * 1.3), max_hp: Math.round(lv * 20) }
    };
};
const C = WORLD.COMBAT;
this.pfm = {
    bumie: {
        name: "不灭",
        distime: 60000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双手按胸，周身赤光暴涨，肌肉筋骨寸寸鼓起，像有一炉火在皮肉底下烧——「不灭」！</hiw>", target);
            let dur = 30000;
            me.set_temp("undying", { ratio: 0.5, id: "xz_bumie", msg: "赤光轰然炸开，$N从血泊中重新站了起来！" }, dur);
            me.add_status({ id: "xz_bumie", name: "不灭", duration: dur, desc: "不灭：气血归零时免死一次并回复五成气血", start_msg: "" });
            me.do_recover(Math.round(me.max_hp * 0.25));
            WORLD.XZ.buff(me, "xz_bumie2", "不灭真身", 10000, { diff_sh_per: 15 }, "不灭真身：减伤+15%");
        },
        query_desc: function (me, lv) { return "回复25%气血；30秒内获得【不灭】：气血归零时免死一次并回复五成气血；同时10秒内减伤+15%。"; }
    },
    fentian: {
        name: "焚天",
        distime: 30000, mp: 120, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N周身腾起一层丈许高的赤红烈焰——「焚天」！火焰舔舐着地面，谁靠近谁就要被燎下一层皮。</hiw>", target);
            let dur = 8000;
            WORLD.XZ.buff(me, "xz_fentian", "焚天", dur, { diff_sh_per: 18, gj_per: 12 }, "焚天：减伤18%、攻击+12%");
            me.set_temp("reflect", { pct: 0.3, id: "xz_fentian" }, dur);
        },
        query_desc: function (me, lv) { return "8秒内减伤18%、攻击+12%，并把所受伤害的30%以烈焰反伤给攻击者（触发一次）。"; }
    },
    xuesha: {
        name: "血煞",
        distime: 45000, mp: 100, release_time: 500,
        use: function (me, target, lv) {
            let cost = Math.round(me.max_hp * 0.2);
            me.add_hp(-cost);
            me.send_room("<hir>$N一掌拍在自己胸口，逼出一口心血——那血没有落地，在半空化作一层凶煞赤雾，尽数钻回了$N体内！</hir>", target);
            WORLD.XZ.buff(me, "xz_xuesha", "血煞", 10000, { gj_per: 45 + Math.floor(lv / 40), bj_per: 25, add_sh_per: 15 }, "血煞：攻暴与终伤全面暴涨");
        },
        query_desc: function (me, lv) { return "燃去20%气血，10秒内攻击提升45%以上、暴击+25%、最终伤害+15%。"; }
    }
};
