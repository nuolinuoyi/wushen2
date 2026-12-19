/* 定海混元棍（紫·棍法·定海）—— 一根棍子插进水里，潮头便立住了；潮头立住了，海也就定了。 */
this.inherits(SKILL);
this.id = "dinghai_hunyuan_gun";
this.name = "定海混元棍";
this.grade = 4;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "碧水湖底沉着那口没人敲得响的旧钟，钟口外绕着一圈水车似的棍痕。据说当年守钟人就是拿一根铁棍抵住潮眼，任湖水涨落，棍身纹丝不动。「分海」一棍劈开水面，劲力顺着潮势漫开；「倒海」把攒下的「潮势」一股脑掀回去；「定海」一立，人如中流砥柱，风浪自己绕道走。";
this.xuanzhu_desc = "来历：守钟人的名字早已没人记得，只剩湖边一块残碑：「潮来我不动，潮退我不追。」";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 3.9), mz: Math.round(lv * 1.7), fy_per: Math.floor(lv / 60), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const CHAO = "潮势：每层防御+2%、攻击+2%，上限6层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry) {
        C.selfStack(me, "chaoshi", "潮势", 6, { prop: { fy_per: 2, gj_per: 2 }, duration: 12000, desc: CHAO });
    }
};
this.pfm = {
    fenhai: {
        name: "分海",
        distime: 9000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "chaoshi");
            me.send_room("<hiz>$N铁棍自头顶抡圆劈落，棍风把身前的空气劈成两半，左右各自翻卷开来——「分海」！</hiz>", target);
            let list = WORLD.XZ.enemies(me, 3);
            list.forEach(function (e, i) {
                if (e.hp <= 0) return;
                let mult = i === 0 ? (0.95 + n * 0.18 + lv / 5000) : (0.5 + n * 0.08 + lv / 8000);
                C.hit(me, e, { gj: me.gj * mult, attack_msg: "" });
            });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一棍分海：重击主目标（每层【潮势】+18% 威力），棍风溅及另外 2 名敌人（0.5 威力）；每次命中叠 1 层潮势。"; }
    },
    daohai: {
        name: "倒海",
        distime: 16000, mp: 110, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "chaoshi");
            if (n < 1) { me.notify("潮势未起，倒不回这片海。"); return false; }
            me.send_room("<hiz>$N把攒了" + n + "层的潮势整个翻过来，铁棍横扫，如半座湖倒扣向$n——「倒海」！</hiz>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.8 + n * 0.35 + lv / 4500), attack_msg: "" });
            }
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "xz_daohai", name: "倒海", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被倒卷的潮头拍进石缝里，一时挣脱不得。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【潮势】≥1层：耗尽全部潮势（上限6层），每层 +35% 威力，攻击至多 3 名敌人；潮势≥3层时震住主目标 2 秒。"; }
    },
    dinghai: {
        name: "定海",
        distime: 30000, mp: 120, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N把铁棍往脚前一插，棍身没入石地半尺，一圈看不见的潮纹自棍底向四周推开，连风走到这里都慢了三分——「定海」。</hiz>");
            me.set_temp("reflect", { pct: 0.25, id: "xz_dinghai" }, 10000);
            WORLD.XZ.buff(me, "xz_dinghai_st", "定海", 10000, { diff_sh_per: 20, fy_per: 20 }, "定海：减伤+20%、防御+20%，并反震 25% 所受伤害");
        },
        query_desc: function (me, lv) { return "10秒内【定海】：减伤+20%、防御+20%，并将所受伤害的 25% 反震给攻击者。战斗内外皆可用。"; }
    }
};
