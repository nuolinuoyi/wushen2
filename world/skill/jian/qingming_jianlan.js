/* 青冥剑岚（蓝·剑诀/格御·青冥）—— 学会把存下的剑意放出去。 */
this.inherits(SKILL);
this.id = "qingming_jianlan";
this.name = "青冥剑岚";
this.grade = 2;
this.can_enables = ["sword", "parry"];
this.lianxi_level = 1;
this.desc = "青冥剑诀的进境。剑意不再是虚物，而能化作一道岚气离剑而出；亦可横剑于胸前听涛，借招架之势回敬对手。";
this.xuanzhu_desc = "来历：太微观内门弟子苏挽星以剑岚斩雾妖于青芜竹林，自此定为内门功课。";
this.query_enable_prop = function (lv) {
    return {
        sword: { mz: Math.round(lv * 1.1), gj: Math.round(lv * 1.6) },
        parry: { zj: Math.round(lv * 1.2), fy: Math.round(lv * 1.0) }
    };
};
const C = WORLD.COMBAT;
this.pfm = {
    lanqie: {
        name: "岚切",
        distime: 8000, mp: 40, release_time: 600,
        no_check: true,
        check: function (me) {
            if (C.count(me, "sword_intent") < 1) {
                me.notify("你体内剑意未凝，无法发出岚切。");
                return false;
            }
            return true;
        },
        use: function (me, target, lv) {
            if (!target) return false;
            let n = Math.min(3, C.count(me, "sword_intent"));
            C.take(me, "sword_intent");
            me.send_room("<hic>$N腕间一抖，积在剑上的青冥剑意脱剑而出，化作一道霜白剑岚横切$n！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 5000), no_parry: true, attack_msg: "" });
            for (let i = 1; i < n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.55 + lv / 6000), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "消耗全部【剑意】（最多计3层），主斩无视招架，每层剑意再追加一道剑岚。"; }
    },
    tingtao: {
        name: "听涛",
        distime: 20000, mp: 60, release_time: 500,
        use: function (me, target, lv) {
            var dur = 6000 + Math.floor(lv * 2);
            me.send_room("<hic>$N横剑胸前，闭目「听涛」——剑身轻鸣如海潮拍岸，守势浑然天成。</hic>", target);
            WORLD.XZ.buff(me, "xz_tingtao", "听涛", dur, { zj_per: 25, diff_sh_per: 10 }, "听涛守势：招架提升，受伤减免");
            me.set_temp("tingtao_ready", 1, dur);
        },
        query_desc: function (me, lv) { return "进入「听涛」守势" + Math.round((6000 + lv * 2) / 1000) + "秒：招架+25%、减伤+10%，此间每次成功招架都会回敬一剑。"; }
    }
};
this.on_parry_over = function (me, attacker, par) {
    if (!par || par._tingtao_re) return;
    if (par.is_parry && me.query_temp("tingtao_ready")) {
        let lv = me.query_skill(this.id, 0);
        par._tingtao_re = true;
        me.send_room("<hiy>$N剑身一振，借着招架之势反手回敬一剑！</hiy>", attacker);
        me.do_attack({ target: attacker, gj: me.gj * (0.6 + lv / 6000), no_append_before: true, attack_msg: "", _tingtao_re: true });
        me.end_attack(attacker);
    }
};
