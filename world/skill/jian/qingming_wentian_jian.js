/* 青冥·问天一剑（橙·剑诀·青冥）—— 青冥一脉的尽头：把九层剑意压成一问。 */
this.inherits(SKILL);
this.id = "qingming_wentian_jian";
this.name = "青冥·问天一剑";
this.grade = 5;
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_900")) {
        me.notify("<hir>你翻开秘籍，纸页上的字迹被一层薄霜似的微光盖着，怎么也看不真切。书脊上压着一行小字：「九叩未过，此卷不启。」</hir>");
        return false;
    }
    return true;
};
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "太微观最高剑经，非入道者不可传。九层剑意既是养剑的资粮，也是离手时那一问的底气——问天，问地，问敌手可敢接这一剑。";
this.xuanzhu_desc = "来历：凌无涯立问天崖时所创，一剑问天，崖上至今留有一道三尺深的剑痕。";
this.query_enable_prop = function (lv) {
    return { sword: { mz: Math.round(lv * 2.0), gj: Math.round(lv * 3.6), bj_per: Math.floor(lv / 50), add_bjsh_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    wentian: {
        name: "问天",
        distime: 30000, mp: 200, release_time: 1000,
        no_check: true,
        check: function (me) {
            if (C.count(me, "sword_intent") < 3) {
                me.notify("问天一剑讲的是「积」，剑意未足3层，你压不住这一剑。");
                return false;
            }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "sword_intent");
            me.send_room("<hio>$N周身九层剑意尽数倒卷回剑身，玉京峰方向隐约有剑鸣相和——「问天」。</hio>", target);
            let mul = 1.3 + n * 0.52 + lv / 3000;
            let pct = target.hp / target.max_hp;
            let msg = "";
            if (pct < 0.3 + n * 0.015) { mul *= 1.8; msg = "<hir>$n已是强弩之末，这一剑正中其命门——斩！</hir>"; }
            C.hit(me, target, { gj: me.gj * mul, no_parry: true, mz: me.mz * 3, attack_msg: "" });
            if (msg) me.send_room(msg, target);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【剑意】≥3层：耗尽全部剑意（上限9层），每层使威力提升52%，无视招架；目标气血低于残血线时额外造成1.8倍斩杀。"; }
    },
    jianxin: {
        name: "剑心通明",
        distime: 60000, mp: 120, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N阖目一息，再睁眼时眸中似有寒光流转——剑心通明，万念俱寂，唯余一剑。</hiw>");
            C.take(me, "sword_intent");
            for (let i = 0; i < 9; i++) WORLD.XZ.gain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
            this.change_distime(me, "sword/qingming_wentian_jian/wentian", 0);
            WORLD.XZ.buff(me, "xz_jianxin", "剑心通明", 10000, { gj_per: 20 }, "剑心通明：攻击提升20%");
        },
        query_desc: function (me, lv) { return "立即将【剑意】补满至9层，并立刻刷新【问天】的冷却，10秒内攻击提升20%。"; }
    },
    guiyuan: {
        name: "归元",
        distime: 45000, mp: 80, release_time: 500,
        use: function (me, target, lv) {
            me.send_room("<hiw>$N收剑还气，周身毛孔一开一合，散逸在四肢百骸的剑意重归丹田。</hiw>");
            me.add_mp(Math.round(me.max_mp * 0.25));
            me.do_recover(Math.round(me.max_hp * 0.2));
            WORLD.XZ.buff(me, "xz_guiyuan", "归元", 8000, { gj_per: 18, diff_sh_per: 15, gjsd_per: 20 }, "归元：攻守兼备");
        },
        query_desc: function (me, lv) { return "恢复25%内力、20%气血，8秒内攻击+18%、减伤+15%、普攻速度+20%。"; }
    }
};
