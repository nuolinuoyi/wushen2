/* 当头棒喝棍（紫·棍法·迷）—— 说不通的话，一棒子敲下去就通了；想不通的事，一声喝出来就通了；通不了，再敲一棒。 */
this.inherits(SKILL);
this.id = "dangtou_banghe_gun";
this.name = "当头棒喝棍";
this.grade = 4;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "忘言台下的石门里，从前有个不读经的和尚，别人问他什么是道，他便举棍；问急了，便大喝。他说：道理讲到嘴上就散了，人心里那点「迷」才是真东西——迷在哪儿，棍就落在哪儿。这路棍法不讲花巧：一棍「棒喝」当头砸落，不求打断骨头，只求把对手心里攥得最紧的那个念头砸松，中者眼前一花，便多了一层「迷」；迷得越深，对手出招越乱、越慢，像一个人在雾里越走越找不到脚下的路。等对手迷到三成，一记「放下」把这三层迷连棍带势一齐砸下去——迷得越深，这一棍越重；而两棍之间若得隙，也可收棍合什，行一记「顿悟」，把身上沾的杂念抖干净，抖完了再睁眼，棍还在手里，人已经清爽了一截。";
this.xuanzhu_desc = "来历：忘言台石阶上斜插着一根磨得发亮的光头木棍，棍头磨圆了，却一个字形也没有，像是被人在石头上一下一下磕圆的。";
this.query_enable_prop = function (lv) {
    return { club: { gj: Math.round(lv * 4.1), fy: Math.round(lv * 2.0), zj: Math.round(lv * 1.6), bj_per: Math.floor(lv / 76), diff_sh_per: Math.floor(lv / 100) } };
};
const C = WORLD.COMBAT;
const MI = "迷：念头被砸松，每层命中-5%、普攻速度-3%，上限3层；「放下」可将其尽数砸下";
function addMi(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "xz_mi", "迷", 3, { prop: { mz_per: -5, gjsd_per: -3 }, desc: MI, duration: 12000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 36) addMi(target, 1);
};
this.pfm = {
    banghe: {
        name: "棒喝",
        distime: 9000, mp: 75, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N把棍往肩上一搁，又骤然掼下来，棍头不偏不倚正落在$n额前三分处——未曾着肉，$n脑子里先「嗡」的一声麻了半边——「棒喝」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + lv / 4500), attack_msg: "" });
            addMi(target, 2);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "当头一棍：造成伤害并为目标叠 2 层【迷】（命中-5%、普攻速度-3%）。"; }
    },
    dunwu: {
        name: "顿悟",
        distime: 18000, mp: 90, release_time: 260, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N收棍立定，双手合什，眼皮一垂，像是忽然想起了什么，眉间那一点拧着的劲一下舒开；再抬眼时，眼里清清爽爽，像被人拿清水洗过——「顿悟」。</hiz>", target);
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_dunwu_st", "顿悟", 8000, { gj_per: 22, mz_per: 18, gjsd_per: 12 }, "顿悟：心无挂碍，攻击+22%、命中+18%、普攻速度+12%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态；8秒内攻击+22%、命中+18%、普攻速度+12%。战斗内外皆可用。"; }
    },
    fangxia: {
        name: "放下",
        distime: 26000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xz_mi");
            if (n < 2) { me.notify("对手还没迷进去，这一棍放不下。"); return false; }
            C.take(target, "xz_mi");
            me.send_room("<hiz>$N把棍高高举起，又缓缓落下，落得极慢，慢得像一整座山在往下沉；$n身上那" + n + "层迷雾被这一棍压得齐齐往下坠，压到极处，连骨头都像要被压进地里——「放下」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.3 + n * 0.36 + lv / 3900), no_dodge: true, no_parry: true, cirt: n >= 3 ? function () { return true; } : null, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【迷】≥2层：砸尽全部【迷】，一棍放下（每层 +36% 威力，无视闪避与招架）；层数满 3 时必中暴击。"; }
    }
};