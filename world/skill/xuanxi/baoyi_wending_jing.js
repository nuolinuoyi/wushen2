/* 抱一问鼎经（紫·玄息·守一）—— 九鼎空着，守鼎人却每天上香；有人问他们祭什么，老守鼎人指了指自己的心口：祭那个还没被抬起来的。 */
this.inherits(SKILL);
this.id = "baoyi_wending_jing";
this.name = "抱一问鼎经";
this.grade = 4;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 1.15;
this.desc = "问鼎台下九鼎空空，守鼎人却不慌。他们说，鼎之所以重，不在铜，在「一」——一件事、一口气、一颗不肯散的心。这卷《抱一问鼎经》不教人搬鼎，只教人「抱一」：把受的每一记伤都当作一捧冷水浇在心上，水浇下去不散，反而往一处收，收成一团极沉极稳的「一」。一在胸中，每多一层，人便多一分站得住的分量，挨打时不晃，出拳时不浮。抱到两层，可以「问心」——把收在心里的那团一分作两半，一半压回去护住旧伤，一半送出去问一问对手的成色；抱到三层，才配诵那篇「守一」，把吸进来的浊气一口气吐干净，旧伤一并回暖，人从里到外沉下来，像鼎落到座上。守鼎人说，这经练到最后不是让人更硬，是让人更难被挪动。";
this.xuanzhu_desc = "来历：九鼎阶倒数第二座鼎的鼎腹内壁上刻着一篇短经，铜锈把字吃去大半，只有末尾一句还清清楚楚：「一抱定，则九鼎轻。」";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 250), con: Math.round(lv * 0.72), max_hp: Math.round(lv * 27), fy_per: Math.floor(lv / 86), diff_sh_per: Math.floor(lv / 110), diff_downside_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const YI = "一：抱在心里的那一团沉劲，每层防御+3%、减伤+3%、攻击+2%，上限3层；「问心」「守一」可将其化出";
function addYi(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wd_yi", "一", 3, { prop: { fy_per: 3, diff_sh_per: 3, gj_per: 2 }, duration: 16000, desc: YI });
    }
}
this.on_damage = function (me, from, sh) {
    if (sh > 0 && this.is_enable(me) && me.random(100) < 40) addYi(me, 1);
    return sh;
};
this.pfm = {
    baoyi: {
        name: "抱一",
        distime: 9000, mp: 55, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hic>$N双掌叠按在小腹前，肩背微弓，把散在周身的气一口一口往一处收，收成一个极沉极稳的圆；气定处，脚下方砖似也轻轻一沉——「抱一」。</hic>");
            addYi(me, 1);
            C.heal(me, Math.round(me.max_hp * 0.055 + lv * 5));
            WORLD.XZ.buff(me, "xz_baoyi_st", "抱一", 7000, { fy_per: 14, diff_sh_per: 8 }, "抱一：气沉一处，防御+14%、减伤+8%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "收气凝一：回复约 5.5% 气血，凝 1 层【一】；7秒内防御+14%、减伤+8%。"; }
    },
    wenxin: {
        name: "问心",
        distime: 15000, mp: 90, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wd_yi");
            if (n < 1) { me.notify("心里那一团还没抱定，这一问递不出去。"); return false; }
            C.take(me, "wd_yi");
            me.send_room("<hic>$N把抱在心里的" + n + "层沉劲分作两半，一半压回心口护住旧伤，一半顺着小臂推出，掌未到，$n先觉一股沉甸甸的气压到胸口——「问心」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.25 + n * 0.28 + lv / 4800), attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * (0.03 + n * 0.02)));
            if (target.hp > 0 && n >= 2) {
                WORLD.XZ.debuff(target, "xz_wenxin_debuff", "心虚", 6000, { fy_per: -14, mz_per: -12 }, "心虚：被那一问压住胸口，防御-14%、命中-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【一】≥1层：耗尽一，掌压对手（约 125% + 每层 28%），回复 (3% + 每层 2%) 气血；层数≥2时令目标 6 秒内防御-14%、命中-12%。"; }
    },
    shouyi: {
        name: "守一",
        distime: 26000, mp: 140, release_time: 480, use_type: 2,
        use: function (me, target, lv) {
            let n = C.count(me, "wd_yi");
            if (n < 2) { me.notify("心里那一团未足两层，还守不住。"); return false; }
            C.take(me, "wd_yi");
            me.send_room("<hic>$N把攒下的" + n + "层沉劲尽数按回丹田，长吸一口气，又缓缓吐出；那一口气吐得极长，把积在胸中的浊气一路带了出去，旧伤随之一寸寸回暖，人往那儿一站，沉得像鼎已落座——「守一」。</hic>");
            C.heal(me, Math.round(me.max_hp * (0.12 + n * 0.04)));
            C.mp(me, me.max_mp * (0.14 + n * 0.04));
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_shouyi_st", "守一", 11000, { fy_per: 26, diff_sh_per: 16, gj_per: 12 }, "守一：鼎已落座，防御+26%、减伤+16%、攻击+12%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【一】≥2层：耗尽一，回复 (12% + 每层 4%) 气血与 (14% + 每层 4%) 内力，驱散自身全部负面；11秒内防御+26%、减伤+16%、攻击+12%。"; }
    }
};