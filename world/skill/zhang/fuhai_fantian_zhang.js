/* 覆海翻天掌（橙·拳掌·覆海）—— 一掌翻浪，二掌覆海，三掌翻天；海都能翻过来，何况一个人。 */
this.inherits(SKILL);
this.id = "fuhai_fantian_zhang";
this.name = "覆海翻天掌";
this.grade = 5;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.learn_condition = { skill: { unarmed: 800 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_1500")) {
        me.notify("<hir>掌谱的最后一页被一层水光封着，指尖探过去只觉掌心发凉，水光里浮出一行字：「未过千五问心，掌下无海。」</hir>");
        return false;
    }
    return true;
};
this.desc = "玄都旧朝有一位镇海将军，守了四十年海疆，平生大小七十余战从未离过船板。晚年他把这一生的风浪都收进了掌里：每一掌拍实，掌心便积一分「浪劲」，浪劲叠满，一掌推出便是一座倒扣过来的海；「翻天」一势最为离奇，明明摆的是守势，双掌一翻，打过来的力道大半都要原封不动还回去。";
this.xuanzhu_desc = "来历：玄都陷落那夜，有人见老将军站在宫门外的御河桥上朝南拍出一掌，桥下的水整整倒流了三息。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 4.7), mz: Math.round(lv * 2.0), fy_per: Math.floor(lv / 60), str: Math.round(lv * 0.45), bj_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
const LANG = "浪劲：每层攻击+3%，上限5层";
function gainLang(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "langjin", "浪劲", 5, { prop: { gj_per: 3 }, duration: 12000, desc: LANG });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 40) {
        gainLang(me, 1);
    }
};
this.pfm = {
    fanlang: {
        name: "翻浪",
        distime: 8000, mp: 60, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N掌势一起一伏，连拍三掌，一浪高过一浪，最后一浪拍在$n胸口，震得$n后退了半步——「翻浪」。</hio>", target);
            C.hits(me, target, 3, function (i) { return { gj: me.gj * (0.42 + i * 0.06 + lv / 7500), attack_msg: "" }; });
            gainLang(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "三叠浪掌，一掌重过一掌，并凝 1 层【浪劲】（每层攻击+3%，上限5层）。"; }
    },
    fuhai: {
        name: "覆海",
        distime: 16000, mp: 120, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "langjin");
            if (n < 1) { me.notify("掌下无浪，覆不了这片海。"); return false; }
            me.send_room("<hio>$N把积在掌心的" + n + "层浪劲一并推了出去——风声骤歇，$n头顶像压下来一片看不见的海，连脚下的石板都在呻吟！</hio>", target);
            for (let e of WORLD.XZ.enemies(me, 4)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.75 + n * 0.32 + lv / 4500), attack_msg: "" });
            }
            if (target.hp > 0 && n >= 4) {
                target.add_status({ id: "xz_fuhai", name: "覆海", duration: 2000, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这片倒扣下来的海压得单膝跪地，半天起不了身。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【浪劲】≥1层：耗尽全部浪劲（上限5层），每层 +32% 威力，攻击至多 4 名敌人；浪劲≥4层时压住主目标 2 秒。"; }
    },
    fantian: {
        name: "翻天",
        distime: 30000, mp: 150, release_time: 600, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hio>$N双掌在身前缓缓一翻，掌心向上，像托住了什么极重的东西。四周的空气随之一沉，连落下的灰都停了半拍——「翻天」。</hio>");
            me.set_temp("reflect", { pct: 0.2, id: "xz_fantian" }, 12000);
            WORLD.XZ.buff(me, "xz_fantian_st", "翻天", 12000, { fy_per: 30, gj_per: 20, diff_sh_per: 15 }, "翻天：防御+30%、攻击+20%、减伤+15%，反震 20% 所受伤害");
            gainLang(me, 2);
        },
        query_desc: function (me, lv) { return "12秒内【翻天】：防御+30%、攻击+20%、减伤+15%，并将所受伤害的 20% 反震；同时凝 2 层【浪劲】。战斗内外皆可用。"; }
    }
};
