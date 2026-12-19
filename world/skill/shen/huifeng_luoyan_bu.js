/* 回风落雁步（蓝·遁身·落雁）—— 大雁落下来之前，总要借着风先回旋一圈；人躲开一记，也总得留点东西在原地。 */
this.inherits(SKILL);
this.id = "huifeng_luoyan_bu";
this.name = "回风落雁步";
this.grade = 2;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "渡虚渡口芦苇荡里打雁人踩出来的身法。打雁人看惯了雁群起落：雁被惊起来，不是直冲上天，而是先贴地回旋出一口气力，再借风斜斜掠出去。这路步法便是学那一圈回旋——闪开对方来招的同时身子顺势回领，把对方的余劲带偏，脚下便轻了一分「落雁势」，再下一步便从最出乎意料的地方踏回来。";
this.xuanzhu_desc = "来历：渡口芦苇荡里有一座极小的土台，台边芦苇全都朝一个方向伏着，像是被什么绕圈的风长年吹出来的。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 1.5), mz: Math.round(lv * 0.7), dex: Math.round(lv * 0.25) } };
};
const C = WORLD.COMBAT;
const YAN = "落雁势：每层使「回风」威力提升，上限2层";
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !this.is_enable(me)) return;
    if (me.random(100) < 45) {
        C.selfStack(me, "luoyanshi", "落雁势", 2, { duration: 10000, desc: YAN });
    }
};
this.pfm = {
    luoyan: {
        name: "落雁",
        distime: 8000, mp: 30, release_time: 250, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hic>$N身子一矮，贴着地面斜斜地掠了出去，像一只收拢翅膀的雁落进苇丛——「落雁」。</hic>");
            WORLD.XZ.buff(me, "xz_luoyan_st", "落雁", 8000, { ds_per: 20, dex: 400 }, "落雁：躲闪+20%、身法上升");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "8 秒内躲闪 +20%、身法上升。战斗内外皆可用。"; }
    },
    huifeng: {
        name: "回风",
        distime: 12000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "luoyanshi");
            me.send_room("<hic>$N脚下绕了个半圆，身子缩着从$n臂弯下钻了过去，反手一掌拍在$n后腰，借势再转回原位——「回风」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.8 + n * 0.25 + lv / 5400), attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "回旋绕后一击：每层【落雁势】+25% 威力。"; }
    }
};
