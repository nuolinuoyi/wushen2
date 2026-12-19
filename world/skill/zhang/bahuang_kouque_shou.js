/* 八荒叩阙手（紫·掌法·荒）—— 荒不是没有东西，是东西都旧了、朽了、没人管了；一掌按下去，旧的东西自然会松。 */
this.inherits(SKILL);
this.id = "bahuang_kouque_shou";
this.name = "八荒叩阙手";
this.grade = 4;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "归墟倒悬川的乱石上，嵌着历代失路者的旧掌印：有的按在石心，有的按在石缝里，一道道都按得极深。拾到这部掌法的人悟出个道理——再硬的护体功夫，也是从里面旧起来的，就像荒年的城墙，不是被谁推倒的，是先松了土。于是每一掌落在对手身上，都留下一分「荒」：不伤皮肉，只让护势自内松垮一分。荒积到三层，一记「叩阙」按进去，像是叩开一扇久没人推的老门；而「八荒」不求叩开什么，只是把六合八荒的旧力一并按下，叫对手身上那些荒一分不少地全松开来。";
this.xuanzhu_desc = "来历：归墟墟口的大石上并排按着九个掌印，前八个深浅如一，第九个浅得几乎看不见——像是留下它的人已经没有力气再按深了。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 4.0), mz: Math.round(lv * 1.9), bj_per: Math.floor(lv / 78), str: Math.round(lv * 0.4), zj: Math.round(lv * 1.1) } };
};
const C = WORLD.COMBAT;
const HUANG = "荒：护势自内松垮，每层防御-5%、招架-3%，上限3层；「叩阙」可将其尽数叩开";
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && !par.is_parry && me.random(100) < 40) {
        WORLD.XZ.mark(target, "huang", "荒", 3, HUANG, { fy_per: -5, zj_per: -3 });
    }
};
this.pfm = {
    kaihuang: {
        name: "开荒",
        distime: 9000, mp: 70, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N五指张开，掌心朝下，像在荒地上按着什么东西往土里压了压，一按一带之间，$n只觉护体的劲儿松了一块——「开荒」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.08 + lv / 4700), attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.mark(target, "huang", "荒", 3, HUANG, { fy_per: -5, zj_per: -3 });
                WORLD.XZ.mark(target, "huang", "荒", 3, HUANG, { fy_per: -5, zj_per: -3 });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "按荒一掌：造成伤害并在目标身上叠 2 层【荒】（每层防御-5%、招架-3%，上限3层）。"; }
    },
    kouque: {
        name: "叩阙",
        distime: 15000, mp: 95, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "huang");
            if (n < 1) { me.notify("对方身上无荒，叩不开这扇门。"); return false; }
            target.remove_status("huang", true);
            me.send_room("<hiz>$N四指并拢，不轻不重地按向$n胸口，像叩一扇许久没人推过的旧门；那" + n + "层松垮的荒土一齐簌簌落下，门后传来的闷响，才落在人身上——「叩阙」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.95 + n * 0.34 + lv / 4400), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                target.add_status({ id: "seal_pfm", name: "封招", duration: 2000, no_diff: true, override: 2, downside: true, start_msg: "$n被这一记叩得中气一滞，绝招竟一时提不起来！" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【荒】≥1层：耗尽荒层，每层 +34% 威力且无视招架；层数≥2时封住目标绝招 2 秒。"; }
    },
    bahuang: {
        name: "八荒",
        distime: 27000, mp: 135, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "huang");
            me.send_room("<hiz>$N双掌交叠于胸前，掌影倏地一分为八，分向八方又齐齐合回一处，像把六合八荒的旧土全拢进这一掌里，再朝着$n缓缓按落——「八荒」。</hiz>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.56 + n * 0.12 + lv / 6400), no_parry: i === 2 && n >= 2, attack_msg: "" });
            }
            if (target.hp > 0) WORLD.XZ.mark(target, "huang", "荒", 3, HUANG, { fy_per: -5, zj_per: -3 });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "八方同按：连击 3 掌（每掌 +56% 基础 + 目标每层【荒】+12%），末掌在荒层≥2时无视招架；按落不耗荒，反而再叠 1 层【荒】。"; }
    }
};