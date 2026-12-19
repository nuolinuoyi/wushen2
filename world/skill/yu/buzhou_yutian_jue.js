/* 不周御天诀（紫·格御·不周）—— 天柱折了，不周山倒了，可「御」这个字立住了：站得住的人，就是柱子。 */
this.inherits(SKILL);
this.id = "buzhou_yutian_jue";
this.name = "不周御天诀";
this.grade = 4;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "玄丘不二御的再上一层。不二御教人「化去一击」，不周御天诀更进一步：化去的那一击不算完，要把它化成自己身上的「御势」——每挡下一次来招，脚下便沉一分，身后那根虚影之柱也立高一分；等到御势攒足，反手一记「折柱」还回去，对手才会明白什么叫「守出来的攻」。";
this.xuanzhu_desc = "来历：渡虚台前的旧棍旁压着一方残碑，碑上只刻「不周」二字，笔锋斜斜地朝西倒着，像是写它的人被什么压弯了腰。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 2.3), fy: Math.round(lv * 2.0), diff_sh_per: Math.floor(lv / 70), diff_downside_per: Math.floor(lv / 75) } };
};
const C = WORLD.COMBAT;
const YUSHI = "御势：每层令「折柱」「御天」威力提升、并给自身多 3% 减伤，上限4层";
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 60) {
        C.selfStack(me, "yushi", "御势", 4, { prop: { diff_sh_per: 3 }, duration: 14000, desc: YUSHI });
        if (me.query_temp("xz_buzhou")) {
            me.send_room("<hiw>$N架开这一击，脚下一沉，竟顺势把$n的力道往地上一引，震得$n虎口发麻。</hiw>", attacker);
            if (attacker && attacker.hp > 0) {
                C.hit(me, attacker, { gj: me.gj * (0.35 + me.query_skill(this.id, 0) / 8000), attack_msg: "" });
                if (attacker.hp <= 0) C.killCheck(me, attacker);
            }
        }
    }
};
this.pfm = {
    chenshi: {
        name: "沉势",
        distime: 12000, mp: 60, release_time: 300,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双腿微曲，一手虚按于膝，一手上托，像在替谁扶着一根似倒非倒的柱子——「沉势」。</hiw>", target);
            C.selfStack(me, "yushi", "御势", 4, { prop: { diff_sh_per: 3 }, duration: 14000, desc: YUSHI });
            C.selfStack(me, "yushi", "御势", 4, { prop: { diff_sh_per: 3 }, duration: 14000, desc: YUSHI });
            WORLD.XZ.buff(me, "xz_chenshi_st", "沉势", 8000, { zj_per: 25, fy_per: 20 }, "沉势：招架+25%、防御+20%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "8 秒内【沉势】：招架+25%、防御+20%，并立刻凝 2 层【御势】。"; }
    },
    zhezhou: {
        name: "折柱",
        distime: 20000, mp: 90, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "yushi");
            if (n < 1) { me.notify("御势未积，折不了这一根柱。"); return false; }
            C.take(me, "yushi");
            me.send_room("<hiw>$N方才守出来的" + n + "层御势一并灌入肩肘，一记贴身靠撞了过去，像把一根柱子从中间生生折断——「折柱」！</hiw>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.3 + lv / 4400), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "xz_zhezhou", name: "折柱", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n胸口挨了这一记，气息一滞，退了两步才站稳。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【御势】≥1层：耗尽全部御势（上限4层），每层 +30% 威力并无视招架；层数≥3时撞晕目标 2 秒。"; }
    },
    yutian: {
        name: "御天",
        distime: 34000, mp: 140, release_time: 400, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N双臂缓缓上举，像是在头顶撑开了一片天。身后那根虚影之柱立时有千丈高，柱身上隐有裂纹，却始终不折——「御天」。</hiw>");
            me.set_temp("xz_buzhou", 1, 14000);
            WORLD.XZ.buff(me, "xz_yutian_st", "御天", 14000, { zj_per: 40, fy_per: 35, diff_sh_per: 25, diff_downside_per: 50 }, "御天：招架+40%、防御+35%、减伤+25%、抗负面+50%；招架时顺势反震");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "14秒【御天】：招架+40%、防御+35%、减伤+25%、抵抗负面+50%，招架成功时顺势以【御势】反震对手。战斗内外皆可用。"; }
    }
};
