/* 裂云枪法（绿·枪诀·裂云）—— 枪出如裂云，一扎到底，绝不拖泥带水。 */
this.inherits(SKILL);
this.id = "lieyun_qiangfa";
this.name = "裂云枪法";
this.grade = 1;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "赤梧山演武坪上传开的基础枪法。枪法只有两式：一式向前，把天扎个窟窿；一式向后，把命收回来再扎出去。";
this.xuanzhu_desc = "来历：演武坪枪桩上刻着一行小字：「枪不回头，人可回头。」";
this.query_enable_prop = function (lv) {
    return { staff: { mz: Math.round(lv * 0.7), gj: Math.round(lv * 1.1), zj: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    guanri: {
        name: "贯日",
        distime: 7000, mp: 20, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N枪杆在掌中一旋，$W挟着破空之声笔直扎出，枪尖所向，连日光也要被捅个对穿。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + lv / 4000), no_parry: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "笔直一扎，势不可挡，对手无法招架。"; }
    },
    huima: {
        name: "回马",
        distime: 11000, mp: 30, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N一枪刺空，顺势拧腰回身，枪尾先到，枪尖随后又如毒龙出洞——好一式回马枪！</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + lv / 6000), attack_msg: "" });
            if (target.hp > 0) {
                C.hit(me, target, { gj: me.gj * (0.9 + lv / 5000), no_dodge: true, attack_msg: "$N回身一枪，$W已扎到$n面前，避无可避！" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "先刺一枪诱敌，再回身补扎一枪；第二枪必中。"; }
    }
};
