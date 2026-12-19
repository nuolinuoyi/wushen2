/* 万象星罗器（金·器诀·星罗）—— 一枚暗器是一颗子，对手身上的星位，就是棋盘。 */
this.inherits(SKILL);
this.id = "wanxiang_xingluo_qi";
this.name = "万象星罗器";
this.grade = 3;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "观星台守台人把棋盘搬到了天上：一共三百六十一处星位，落子不定，却处处要命。这路器诀也是一样——「落子」一撒，暗器钉在对手周身要穴上，那便是占住的「星位」；「提子」一收，钉住的星位齐齐炸响，一枚子便是那一片星；「星罗」展开，此后每一手暗器都自带落子，棋盘越下越大，对手却越走越窄。";
this.xuanzhu_desc = "来历：观星台顶层那面石壁上面没有星图，只有纵横十九道，落满了一粒粒生了锈的铁子。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 3.0), mz: Math.round(lv * 1.6), bj_per: Math.floor(lv / 80), ds_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
const WEI = "星位：每层使「提子」威力提升，上限6层";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 45) {
        WORLD.XZ.mark(target, "xingwei", "星位", 6, WEI);
    }
    if (sh > 0 && me.query_temp("xz_xingluo")) {
        let lv = me.query_skill(this.id, 0);
        let w = C.count(target, "xingwei");
        me.send_room("<hiy>$N袖中针囊自行轻颤，又一枚铁子落向$n的星位，漫成一片细密的棋影。</hiy>", target);
        if (w < 6) WORLD.XZ.mark(target, "xingwei", "星位", 6, WEI);
        target.damage2(Math.round(me.gj * (0.2 + lv / 8000)), me);
        if (target.hp <= 0) C.killCheck(me, target);
    }
};
this.pfm = {
    luozi: {
        name: "落子",
        distime: 7000, mp: 50, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N指间两枚铁子先后弹出，不取要害，只在$n身周要穴上一左一右钉住——「落子」。</hiy>", target);
            C.hits(me, target, 2, function (i) { return { gj: me.gj * (0.48 + lv / 7000), mz: me.mz * 1.2, is_throwing: true, attack_msg: "" }; });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "xingwei", "星位", 6, WEI);
                WORLD.XZ.mark(target, "xingwei", "星位", 6, WEI);
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "两枚铁子连发，造成伤害并叠 2 层【星位】（上限6层）。"; }
    },
    tizi: {
        name: "提子",
        distime: 12000, mp: 100, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xingwei");
            if (n < 1) { me.notify("棋盘上还没有子，提什么？"); return false; }
            C.take(target, "xingwei");
            me.send_room("<hiy>$N并指一勾，钉在$n身上的" + n + "枚铁子应声齐震，像被人从棋盘上齐齐提起——「提子」！</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.8 + n * 0.3 + lv / 4500), no_parry: true, attack_msg: "" });
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.25 + lv / 8000), is_throwing: true, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【星位】：耗尽全部星位（上限6层），主击威力 0.8 + 每层 0.3 且无视招架，随后每层追加一记 0.25 的追针。"; }
    },
    xingluo: {
        name: "星罗",
        distime: 30000, mp: 130, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N把整只针囊解下往脚边一倒，百十枚寒星却不落地，只绕着$N缓缓浮成一圈，像一圈被谁拨动的棋子——「星罗」。</hiy>");
            me.set_temp("xz_xingluo", 1, 15000);
            WORLD.XZ.buff(me, "xz_xingluo_st", "星罗", 15000, { mz_per: 20, gjsd_per: 20, bj_per: 10 }, "星罗：命中+20%、普攻速度+20%、暴击+10%；每次出手自动落子");
        },
        query_desc: function (me, lv) { return "15秒内展开【星罗】：命中+20%、普攻速度+20%、暴击+10%，每次出手额外落 1 层【星位】并带一记追针。战斗内外皆可用。"; }
    }
};
