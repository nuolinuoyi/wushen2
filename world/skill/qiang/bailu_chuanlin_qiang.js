/* 白露穿林枪（金·枪诀·白露）—— 白露汀的清晨，草叶上结满细白的露；有人提枪穿林而过，回来时枪尖上一点露水也没抖落。 */
this.inherits(SKILL);
this.id = "bailu_chuanlin_qiang";
this.name = "白露穿林枪";
this.grade = 3;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "白露汀生着成片的芦苇与矮竹，逢着白露前后，天不亮叶尖上便凝起一层细白的水珠子，太阳一出来，半刻就干。汀边住过一位姓白的老枪师，每天赶在日出前，提着长枪从汀东穿到汀西，枪尖贴着草梢走，过一遍林子，回来时枪尖上挂着的露珠子竟一颗也没掉。徒弟们跟着学，学到才明白他练的不是「稳」，是「准」——枪尖只碰该碰的，多一寸则露碎，少一寸则露落。这路枪法便叫白露穿林：起手「沾露」枪尖贴着对手衣缘轻轻一沾，沾上一层「露」；露沾三层，枪势一抖，露珠随枪尖甩出去，「穿林」——人枪合一，自苇丛缝隙里直穿而过，枝不折，叶不落，只取对手身上那道最窄的缝；到露满三层、枪势最盛时，一记「破晓」，枪尖自下而上挑开黎明前最后一重雾，那一点露光映着初阳，亮得对手睁不开眼。";
this.xuanzhu_desc = "来历：白露汀边的旧芦苇丛里斜插着一杆长枪，枪缨早烂，枪杆却笔直；枪尖上凝着一颗浑圆的大露珠，日头晒了半晌也不干，凑近看，露珠里映着一整片苇荡。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 3.45), mz: Math.round(lv * 1.65), bj_per: Math.floor(lv / 86), ds: Math.round(lv * 1.0), zj: Math.round(lv * 0.7) } };
};
const C = WORLD.COMBAT;
const LU = "露：枪尖沾着的一层白露，每层攻击+3%、命中+3%、暴击+2%，上限3层；「穿林」「破晓」可将其尽数抖落";
function addLu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "bl_lu", "露", 3, { prop: { gj_per: 3, mz_per: 3, bj_per: 2 }, duration: 14000, desc: LU });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 46) addLu(me, 1);
};
this.pfm = {
    zhanlu: {
        name: "沾露",
        distime: 7500, mp: 55, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N枪尖轻探，贴着$n衣缘一沾即走，像枪锋在前头草叶上轻轻点了一下，露水未落——「沾露」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.08 + lv / 4700), attack_msg: "" });
            addLu(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "枪尖轻沾：造成约 108% 基础伤害并凝 1 层【露】。"; }
    },
    chuanlin: {
        name: "穿林",
        distime: 16000, mp: 100, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "bl_lu");
            if (n < 1) { me.notify("枪尖未沾露，穿不过这片林子。"); return false; }
            C.take(me, "bl_lu");
            me.send_room("<hic>$N抖腕甩落" + n + "层白露，枪身一顺，自苇丛缝隙里直穿而过——枝不折，叶不落，枪尖已到了$n胸前那道最窄的缝里——「穿林」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.26 + lv / 4300), no_dodge: true, attack_msg: "" });
            if (n >= 2 && target.hp > 0) {
                C.hit(me, target, { gj: me.gj * (0.55 + n * 0.1), no_parry: true, attack_msg: "" });
                WORLD.XZ.debuff(target, "xz_chuanlin_debuff", "透隙", 6000, { fy_per: -14, ds_per: -10 }, "透隙：枪尖自衣缝里透入，防御-14%、闪避-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【露】≥1层：耗尽露，穿林一枪（无视闪避，约 130% + 每层 26%）；≥2层追加一记 55% + 每层 10%（无视招架）并令目标 6 秒内防御-14%、闪避-10%。"; }
    },
    poxiao: {
        name: "破晓",
        distime: 25000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "bl_lu");
            if (n < 2) { me.notify("露未足两层，这一枪挑不开雾。"); return false; }
            C.take(me, "bl_lu");
            me.send_room("<hic>$N枪尖自下而上挑起，像挑开黎明前最后一重雾；枪上" + n + "层白露映着初阳，亮得$n睁不开眼，那一枪已穿过亮光到了眼前——「破晓」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.65 + n * 0.3 + lv / 4000), no_dodge: true, cirt: function () { return true; }, attack_msg: "" });
            WORLD.XZ.buff(me, "xz_poxiao_st", "破晓", 9000, { gj_per: 24, mz_per: 20, gjsd_per: 16 }, "破晓：天光入枪，攻击+24%、命中+20%、普攻速度+16%");
            if (target.hp > 0) {
                target.add_status({ id: "xz_poxiao_busy", name: "炫目", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一点映着晨光的白露晃得眼前一片发白，一时竟看不清枪从何来。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【露】≥2层：耗尽露，挑雾一枪（必暴、无视闪避，约 165% + 每层 30%），目标炫目忙乱 1.5 秒；9秒内攻击+24%、命中+20%、普攻速度+16%。"; }
    }
};