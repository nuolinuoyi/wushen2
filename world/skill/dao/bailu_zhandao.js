/* 白露裁霜刀（紫·刀诀·裁霜）—— 白露过后第三天，草叶上的露水结了薄霜；有人拿刀贴着草梢削过去，霜花齐根断开，草叶却一片没伤。 */
this.inherits(SKILL);
this.id = "bailu_zhandao";
this.name = "白露裁霜刀";
this.grade = 4;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "白露汀入秋的第三日清早，芦叶上凝着一层薄霜，霜花细白，一碰就碎。汀边磨刀的老汉不爱砍柴，专爱等这三天：天不亮提刀下汀，刀锋贴着芦叶半寸削过去，一刀一条直线，把一整排芦叶上的霜齐齐裁下来，霜落了一地，芦叶却还立在原处，叶面连一道白痕都没起。旁人不解，他说：「霜裁下来，才会再结；叶削伤了，就长不出新的。」这路刀法因此不讲力，讲「裁」：起手「试霜」刀锋极薄极慢地贴着对手护身滑过，只裁一缕浮在外头的「霜」；霜裁三层，刀身便会越来越亮，亮到像霜一样，再出「裁霜」——一刀一条直线，贴着对手最薄的那处削过去，不伤皮肉，只把护身的那层「霜」齐根裁断；霜气堆满，最后一记「霜降」，刀光自上而下铺开，像一夜霜落满汀，霜落处万物皆白，谁也躲不开那一线冷。";
this.xuanzhu_desc = "来历：白露汀边一块磨刀石上搁着半截刀，刀身薄得透光，刀刃上凝着一层霜花，日头晒了半日也不化；磨刀石上被刀锋划出数千道细直的痕，道道平行，没有一道偏斜。";
this.query_enable_prop = function (lv) {
    return { blade: { gj: Math.round(lv * 4.3), mz: Math.round(lv * 2.0), bj_per: Math.floor(lv / 72), add_bjsh_per: Math.floor(lv / 105), str: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const SHUANG = "霜：对手护身处浮着的一层薄霜，每层防御-4%、减伤-2%、闪避-3%，上限3层；「裁霜」需1层，「霜降」需3层";
function addShuang(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "bl_shuang", "霜", 3, { prop: { fy_per: -4, diff_sh_per: -2, ds_per: -3 }, desc: SHUANG, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 44) addShuang(target, 1);
};
this.pfm = {
    shishuang: {
        name: "试霜",
        distime: 8000, mp: 70, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N刀锋贴着$n护身极薄地滑过，慢得像刀在晨风里呵了一口白气，只裁下一缕浮在外头的霜意——「试霜」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 4500), attack_msg: "" });
            addShuang(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "刀锋试霜：造成约 110% 基础伤害，目标叠 1 层【霜】。"; }
    },
    caishuang: {
        name: "裁霜",
        distime: 17000, mp: 115, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "bl_shuang");
            if (n < 1) { me.notify("浮霜未起，这一刀裁不到东西。"); return false; }
            C.take(target, "bl_shuang");
            me.send_room("<hiz>$N刀身一亮，亮得像凝了一层霜；刀锋顺着$n身上那" + n + "层薄霜齐根削过，一刀一条直线，不伤皮肉，只把护身霜气裁成两半——「裁霜」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.45 + n * 0.3 + lv / 4200), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                WORLD.XZ.debuff(target, "xz_caishuang_debuff", "霜痕", 7000, { fy_per: -16, mz_per: -10 }, "霜痕：护身霜气被削断，防御-16%、命中-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【霜】≥1层：耗尽霜，一刀齐根削过（无视招架，约 145% + 每层 30%）；≥2层时令目标 7 秒内防御-16%、命中-10%。"; }
    },
    shuangjiang: {
        name: "霜降",
        distime: 26000, mp: 165, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "bl_shuang");
            if (n < 3) { me.notify("霜未叠满三层，落不下来。"); return false; }
            C.take(target, "bl_shuang");
            me.send_room("<hiz>$N收刀入鞘，又缓缓拔出；刀光出鞘时像一夜白霜自天而落，铺满整片芦汀，$n只觉四下一寒，白茫茫的霜色里，$N那一线刀光已贴着头顶削了下来——「霜降」！</hiz>", target);
            let base = 1.9 + n * 0.34 + lv / 3600;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, attack_msg: "" });
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0 || e === target) continue;
                C.hit(me, e, { gj: me.gj * base * 0.5, no_dodge: true, attack_msg: "" });
            }
            if (target.hp > 0) {
                target.add_status({ id: "xz_shuangjiang_busy", name: "霜滞", duration: 1800, is_busy: true, no_diff: true, override: 2, start_msg: "$n周身像被一层薄霜糊住，手脚发僵，一时竟缓不过劲来。" });
            }
            WORLD.XZ.buff(me, "xz_shuangjiang_st", "霜降", 9000, { gj_per: 24, bj_per: 20, add_bjsh_per: 14 }, "霜降：霜气入刀，攻击+24%、暴击+20%、暴击伤害+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【霜】=3层：耗尽霜，霜落满汀（无视闪避，约 190% + 每层 34%），至多 3 名敌人受 50% 波及（无视闪避），目标忙乱 1.8 秒；9秒内攻击+24%、暴击+20%、暴击伤害+14%。"; }
    }
};