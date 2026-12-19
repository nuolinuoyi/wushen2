/* 踏林寻风步（蓝·遁身·踏林）—— 林深不见路，脚下踩的每一片落叶都是风指给你的。 */
this.inherits(SKILL);
this.id = "talin_xunfeng_bu";
this.name = "踏林寻风步";
this.grade = 2;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "西苑荒圃长成了一片望不到边的野林，进去的人若只盯着脚下，十步之内便要迷路。老药农的走法是抬头找风：风从树梢的哪一边过去，脚下就往哪一边让。这路步法把「让」字练到了骨子里——每避开一掌，身上便多一分「风隙」；踏林一开，人如一片叶子贴在风里；寻风一出，对手的破绽便全在那风来处。";
this.xuanzhu_desc = "来历：荒圃最深处有一间塌了半边的草棚，棚柱上刻着一圈圈浅痕，是有人几十年如一日拿手指磨出来的。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 1.9), mz: Math.round(lv * 0.9), dex: Math.round(lv * 0.25) } };
};
const C = WORLD.COMBAT;
const FENG = "风隙：每层命中+2%、躲闪+2%，上限4层";
this.on_dodge_over = function (me, attacker, par) {
    if (par && par.is_dodge && this.is_enable(me)) {
        C.selfStack(me, "fengxi", "风隙", 4, { prop: { mz_per: 2, ds_per: 2 }, duration: 10000, desc: FENG });
    }
};
this.pfm = {
    talin: {
        name: "踏林",
        distime: 12000, mp: 30, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hig>$N身形一偏，像一片被风掀起的落叶，脚尖只在虚空里点了两下，人已贴着树影滑出去一丈。</hig>");
            C.selfStack(me, "fengxi", "风隙", 4, { prop: { mz_per: 2, ds_per: 2 }, duration: 10000, desc: FENG });
            C.selfStack(me, "fengxi", "风隙", 4, { prop: { mz_per: 2, ds_per: 2 }, duration: 10000, desc: FENG });
            WORLD.XZ.buff(me, "xz_talin", "踏林", 8000, { ds_per: 25, mz_per: 10 }, "踏林：躲闪+25%、命中+10%");
        },
        query_desc: function (me, lv) { return "8秒内躲闪+25%、命中+10%，并聚 2 层【风隙】（每层命中+2%、躲闪+2%，上限4层）。战斗内外皆可用。"; }
    },
    xunfeng: {
        name: "寻风",
        distime: 11000, mp: 45, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "fengxi");
            me.send_room("<hig>$N侧身让过$n的来势，顺势一巴掌按在风来的那一侧——那里正是$n旧力已尽、新力未生的空隙。</hig>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + n * 0.12 + lv / 5500), mz: me.mz * (1 + n * 0.05), attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                WORLD.XZ.debuff(target, "xz_podian", "破绽", 6000, { fy_per: -15, zj_per: -10 }, "破绽：防御-15%、招架-10%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "借风出掌：每层【风隙】+12% 威力并少量提升命中；风隙≥2层时打出目标【破绽】（防御-15%、招架-10%，6秒）。"; }
    }
};
