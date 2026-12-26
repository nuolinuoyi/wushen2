/* 空桑引丝经（紫·玄息·丝）—— 空桑林的蚕早没人养了，野蚕自己爬上枯枝吐丝，吐完便把自己裹起来；有人学着它们，把受的每一记伤都吐成一根丝。 */
this.inherits(SKILL);
this.id = "kongsang_yinsi_jing";
this.name = "空桑引丝经";
this.grade = 4;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 1.15;
this.desc = "空桑林里还留着老蚕房的残垣，蚕匾散了一地，匾底结着一层薄薄的旧茧壳。林里的野蚕没人喂，自己爬到枯桑上吃老叶，吃了就吐，吐着吐着便把自己裹进一层白丝里，风雨不透。守林的老婆子说，蚕吐丝不是为着漂亮，是为着「受了」——受了叶的苦，受了风的冷，便把它吐成丝，裹在身上，心里就不疼了。这卷《引丝经》便是从这里来的：挨一记打，便把那一记的疼在丹田里绕一圈，引出一根「丝」，丝缠在身上，一层比一层韧。丝缠三层，便可「吐丝」——把缠在身上的丝尽数吐出去，白丝如线，一根根搭在对手身上，一吐一收，把人往怀里带；缠到最厚时，一记「结茧」，周身白丝收拢成一个茧，茧里人不动，茧外风雨不侵，茧破之时，丝气尽数化作一层护身的韧劲。";
this.xuanzhu_desc = "来历：蚕房残垣下压着一只旧蚕匾，匾里结着一枚拳头大的空茧，茧壳薄得透光，里头空无一物，茧丝却一根根咬合得极紧，轻轻一捏，柔中带韧，弹手。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 240), con: Math.round(lv * 0.7), max_hp: Math.round(lv * 26), fy_per: Math.floor(lv / 90), diff_sh_per: Math.floor(lv / 110), diff_downside_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const SI = "丝：受的每一记伤都被引成一根缠身的丝，每层防御+3%、减伤+3%、招架+2%，上限3层；「吐丝」「结茧」可将其化出";
function addSi(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "ks_si", "丝", 3, { prop: { fy_per: 3, diff_sh_per: 3, zj_per: 2 }, duration: 16000, desc: SI });
    }
}
this.on_damage = function (me, from, sh) {
    if (sh > 0 && this.is_enable(me) && me.random(100) < 42) addSi(me, 1);
    return sh;
};
this.pfm = {
    tusi: {
        name: "吐丝",
        distime: 9000, mp: 60, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "ks_si");
            if (n < 1) { me.notify("身上一层丝也没缠下，拿什么吐。"); return false; }
            C.take(me, "ks_si");
            me.send_room("<hic>$N身上缠着的" + n + "层白丝应声散开，化作数道细线自指尖吐出去，一根根搭在$n肩头、腕上；$N手腕一收，把人往怀里带，顺势一掌印在$n胸口——「吐丝」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.26 + lv / 4600), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_tusi_debuff", "缠丝", 7000, { gjsd_per: -14, ds_per: -12 }, "缠丝：腕上肩上搭着甩不脱的白丝，普攻速度-14%、闪避-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【丝】≥1层：耗尽丝，吐丝缠人并顺势一掌（约 120% + 每层 26%）；7秒内目标普攻速度-14%、闪避-12%。"; }
    },
    chansi: {
        name: "缠丝",
        distime: 16000, mp: 85, release_time: 360, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hic>$N双掌相叠，掌心缓缓拉开，拉出一根细白的长丝；那丝缠上手臂，绕了两圈，周身便多了一层温润的韧意——「缠丝」。</hic>");
            addSi(me, 2);
            WORLD.XZ.buff(me, "xz_chansi_st", "缠丝", 8000, { fy_per: 18, zj_per: 14 }, "缠丝：白丝缠臂，防御+18%、招架+14%");
            C.heal(me, Math.round(me.max_hp * 0.05 + lv * 4));
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "主动引丝：凝 2 层【丝】，回复约 5% 气血；8秒内防御+18%、招架+14%。"; }
    },
    jiejian: {
        name: "结茧",
        distime: 26000, mp: 140, release_time: 480, use_type: 2,
        use: function (me, target, lv) {
            let n = C.count(me, "ks_si");
            if (n < 2) { me.notify("丝未缠足两层，结不成茧。"); return false; }
            C.take(me, "ks_si");
            me.send_room("<hic>$N把攒下的" + n + "层白丝尽数收拢，丝线自四面八方绕身而上，一层压着一层，片刻间结成一枚浑圆的茧；茧外风声雨声骤远，茧内只余一线平稳的呼吸，待茧壳裂开一线，那层丝气已尽数化作护身的韧劲——「结茧」。</hic>");
            WORLD.XZ.buff(me, "xz_jiejian_st", "结茧", 11000, { fy_per: 28, diff_sh_per: 18, zj_per: 16 }, "结茧：茧气护身，防御+28%、减伤+18%、招架+16%");
            C.heal(me, Math.round(me.max_hp * (0.1 + n * 0.04)));
            C.mp(me, me.max_mp * (0.1 + n * 0.03));
            me.clear_downside(true);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【丝】≥2层：耗尽丝，结茧自护，回复 (10% + 每层 4%) 气血与 (10% + 每层 3%) 内力，驱散全部负面；11秒内防御+28%、减伤+18%、招架+16%。"; }
    }
};