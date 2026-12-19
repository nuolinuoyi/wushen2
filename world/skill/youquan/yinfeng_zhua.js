/* 阴风爪（绿·拳掌/噬诀·噬魂）—— 幽泉渊的风是凉的，吹在骨头缝里，像有只爪子在挠。 */
this.inherits(SKILL);
this.id = "yinfeng_zhua";
this.name = "阴风爪";
this.grade = 1;
this.can_enables = ["unarmed", "bite"];
this.lianxi_level = 1;
this.desc = "幽泉教外门入门的爪功。五指成钩，爪上带着渊底积年的阴风——「裂甲」专撕对手护身的甲胄与玄息；「噬血」则是在对手的血里，找回自己的一点暖。";
this.xuanzhu_desc = "来历：幽泉渊口的血莲栈道上，每到子时就有阴风穿栈而过，教中弟子说那是老祖在试爪。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 1.2), mz: Math.round(lv * 0.8) }, bite: { gj: Math.round(lv * 1.2), mz: Math.round(lv * 0.6) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    liejia: {
        name: "裂甲",
        distime: 7000, mp: 20, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N五指箕张，爪风如钩，贴着$n的$l一划而过，护身之物应声裂开一道口子。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 5000), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.mark(target, "armor_break", "破甲", 5, "甲胄碎裂：每层降低防御", { fy_per: -8 });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "撕裂护身，造成伤害并叠1层【破甲】（每层-8%防御）。"; }
    },
    shixue: {
        name: "噬血",
        distime: 9000, mp: 25, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N一爪扣住$n的$l，指缝间有暗红雾气倒卷回来，顺着手臂钻进了$N的袖口。</hir>", target);
            let sh = C.hit(me, target, { gj: me.gj * (0.95 + lv / 5000), attack_msg: "" });
            if (sh > 0) me.do_recover(Math.round(sh * 0.3));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "以爪噬血：造成伤害并把所造伤害的30%化为自身气血。"; }
    }
};
