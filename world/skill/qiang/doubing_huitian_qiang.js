/* 斗柄回天枪（紫·枪法·斗柄）—— 古人看星不看星本身，看的是那把勺子柄指着哪里：柄东则春，柄西则秋，柄转一圈，一年就过完了。 */
this.inherits(SKILL);
this.id = "doubing_huitian_qiang";
this.name = "斗柄回天枪";
this.grade = 4;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "钧天阙的残星图在地上铺了九重，最中间画的是北斗：七颗星，一把勺子，勺柄一年转一圈。守图的老卒说，枪也可以这么使——枪尖便是斗柄，不必管对手站成什么样，只消顺着天时把柄指过去：向东一枪，春气生发，自己身上的势便一寸寸长起来；向西一枪，秋气肃杀，对手的护势便一层层凋下去；等到斗柄转满三圈，一记「回天」把这一年来攒下的春夏秋冬一并还给对手——枪式循环，正如四时，周而复始，生生不息。";
this.xuanzhu_desc = "来历：钧天阙无声殿的地砖裂了一道缝，缝里嵌着半枚铜星，星上刻着一个字，磨得只剩下半笔「斗」。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 4.1), mz: Math.round(lv * 1.9), bj_per: Math.floor(lv / 72), ds_per: Math.floor(lv / 95), zj: Math.round(lv * 1.2) } };
};
const C = WORLD.COMBAT;
const DOUBING = "斗柄：每层攻击+4%、命中+3%，上限3层；「指东」养生、「指西」肃杀、「回天」可尽数转出";
function addDou(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "doubing", "斗柄", 3, { prop: { gj_per: 4, mz_per: 3 }, duration: 20000, desc: DOUBING });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 45) addDou(me, 1);
};
this.pfm = {
    zhidong: {
        name: "指东",
        distime: 9000, mp: 70, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N枪尖缓缓东指，枪身顺着日出的方向轻轻一送；这一刻四下仿佛有草木抽芽的细响，$N身上的气势便如春水般涨起来——「指东」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 4600), attack_msg: "" });
            addDou(me, 1);
            WORLD.XZ.buff(me, "xz_zhidong_st", "春生", 6000, { gj_per: 14, gjsd_per: 12 }, "春生：势如春木，攻击+14%、普攻速度+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "枪指东方：造成伤害并凝 1 层【斗柄】；6秒内攻击+14%、普攻速度+12%。"; }
    },
    zhixi: {
        name: "指西",
        distime: 13000, mp: 80, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N枪尖折转朝西，枪势骤然沉冷，像一日将尽时斜阳拉长的影子；$n只觉身上护势随那枪风寸寸凋落——「指西」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4700), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_zhixi", "肃杀", 6000, { fy_per: -16, ds_per: -16, zj_per: -10 }, "肃杀：秋气肃降，防御-16%、躲闪-16%、招架-10%");
                if (C.count(me, "doubing") >= 2) {
                    C.take(me, "doubing");
                    target.add_status({ id: "xz_zhixi_busy", name: "霜降", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被枪风扫得肩头一沉，像是霜打过了，一时抬不起头。" });
                }
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "枪指西方：造成伤害并令目标【肃杀】（防御-16%、躲闪-16%、招架-10%，6秒）；自身【斗柄】≥2层时耗尽斗柄，另令目标忙乱1.5秒。"; }
    },
    huitian: {
        name: "回天",
        distime: 26000, mp: 130, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "doubing");
            if (n < 2) { me.notify("斗柄未转满，回不了这天。"); return false; }
            C.take(me, "doubing");
            me.send_room("<hiz>$N臂沉如轮，枪尖自东而南，自南而西，自西而北，转满一整轮春秋；身周那" + n + "层斗柄一层接一层融进枪势，最后齐向北指——一岁尽，一枪出——「回天」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.42 + lv / 4200), no_parry: true, attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_huitian_busy", name: "四时倒错", duration: n >= 3 ? 2000 : 1200, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这一轮转得眼前忽明忽暗，春夏秋冬在脸上一闪而过，一时分不清今夕何夕。" });
            }
            if (target.hp > 0 && n >= 3) {
                WORLD.XZ.debuff(target, "xz_huitian_po", "岁尽", 8000, { fy_per: -12 }, "岁尽：一年之末，护体之气薄了一层，防御-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【斗柄】≥2层：耗尽斗柄，每层 +42% 威力且无视招架；并令目标忙乱 (1.2~2秒)；层数满3时另挂【岁尽】（防御-12%，8秒）。"; }
    }
};