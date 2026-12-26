/* 同泽诀（蓝·玄息·同袍）—— 无衣关的老卒说，甲可以借，刀可以借，唯有丹田里那口热气，借出去就收不回来。 */
this.inherits(SKILL);
this.id = "tongze_jue";
this.name = "同泽诀";
this.grade = 2;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 1.0;
this.desc = "无衣关的风沙里，守关的人换了一茬又一茬，营房里却一直传着一篇短诀。诀上不讲伤人，只讲「同泽」二字——同穿一件衣，同饮一泽水。行诀时气沉丹田，把周身散在皮肉里的热气收拢成一层薄薄的「泽」，泽在身内，人便像裹着一件旁人看不见的旧棉袄，风沙打在甲上不那么疼了；泽积到两层，再把这口热气分出去与同袍共济，散出去的是一半，收回来的却比散出去的更暖，伤口也跟着收了。关上的老兵说，这篇诀一个人练不出什么名堂，非要心里明白『身边总有个人要护』，泽才积得住。";
this.xuanzhu_desc = "来历：无衣关同袍营的土墙上，有人用刀尖刻了一篇短诀，字迹被风沙磨平了大半，只剩「岂曰无衣」四个字还认得出来。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 240), con: Math.round(lv * 0.6), max_hp: Math.round(lv * 22), fy_per: Math.floor(lv / 100), diff_sh_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const ZE = "泽：丹田里收拢的一口热气，每层防御+3%、减伤+3%，上限2层；「共济」可将其尽数散出";
function addZe(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "tz_ze", "泽", 2, { prop: { fy_per: 3, diff_sh_per: 3 }, duration: 14000, desc: ZE });
    }
}
this.pfm = {
    tongze: {
        name: "同泽",
        distime: 8000, mp: 40, release_time: 280,
        use: function (me, target, lv) {
            me.send_room("<hic>$N气沉丹田，把散在四肢百骸的热气一寸一寸收拢回来，收成薄薄一层「泽」护在心口；周身泛起一层极淡的暖意，像有人从背后替你披了件旧衣——「同泽」。</hic>");
            addZe(me, 1);
            C.heal(me, Math.round(me.max_hp * 0.05 + lv * 6));
            WORLD.XZ.buff(me, "xz_tongze_st", "同泽", 6000, { fy_per: 12 }, "同泽：热气护身，防御+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "收拢热气：回复约 5% 气血，凝 1 层【泽】；6秒内防御+12%。"; }
    },
    gongji: {
        name: "共济",
        distime: 16000, mp: 72, release_time: 360,
        use: function (me, target, lv) {
            let n = C.count(me, "tz_ze");
            if (n < 1) { me.notify("丹田里一口热气也没攒下，拿什么与人共济。"); return false; }
            C.take(me, "tz_ze");
            me.send_room("<hic>$N把丹田里" + n + "层泽气尽数散开，热气顺着经脉涌向四肢，又反卷回来裹住周身；$N抬手一掌推出，掌风里带着一股温厚的热意——「共济」。</hic>", target);
            if (target && target.hp > 0) C.hit(me, target, { gj: me.gj * (0.85 + n * 0.22 + lv / 5400), attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * (0.04 + n * 0.04) + lv * 8));
            WORLD.XZ.buff(me, "xz_gongji_st", "共济", 10000, { diff_sh_per: 6 + n * 5, fy_per: 8 + n * 4, gj_per: 8 }, "共济：泽气回卷，减伤与防御大增、攻击+8%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【泽】≥1层：耗尽【泽】，推出一掌（约 85% + 每层 22%），回复 4%+每层 4% 气血；10秒内减伤+6%+每层5%、防御+8%+每层4%、攻击+8%。"; }
    }
};