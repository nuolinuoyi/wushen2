/* 归鹤掌（紫·掌诀·归鹤）—— 归鹤岭上每年霜降都有一群白鹤归来，落在岭顶旧松上；有人学鹤收翅的样子，学出了这一路掌法。 */
this.inherits(SKILL);
this.id = "guihe_zhang";
this.name = "归鹤掌";
this.grade = 4;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "归鹤岭是一条长长山脊，脊顶生着几株千年老松，每年秋深，总有一群白鹤从北边飞回来，绕着松顶盘旋三圈，稳稳落定，收翅，低头，一歇便是一冬。岭下守松的老樵夫说，他看鹤看了四十年，最佩服的不是鹤飞得高，是它收翅收得住——飞了一整天，落在枝上，翅膀一合，半点多余的劲都不带。这套掌法便学鹤的四样：起手「振羽」双掌一开一合，掌风像鹤翼扫过，扫落对手护身的一层虚劲，在对手身上留一层「鹤」影；鹤影叠两层，掌势忽地一收，「归岭」——双掌并拢，像鹤归旧巢，一掌印在对手心口，收的不是力，是对手正在使的那股劲；鹤影叠满三层，最后一记「栖松」，人会忽然静下来，静得像一只落在松顶的鹤，等对手先动，后发而制，掌风过处，对手的招式便像被收进了翅底。";
this.xuanzhu_desc = "来历：归鹤岭老松最高的枝杈上搭着一只旧鹤巢，巢里没有卵，只有半片发白的长羽与一只磨得极薄的旧掌套，掌套虎口处缝着补丁，针脚细密，像是握了一辈子才磨破的。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 4.35), mz: Math.round(lv * 2.0), bj_per: Math.floor(lv / 70), gjsd_per: Math.floor(lv / 100), dex: Math.round(lv * 0.42), ds: Math.round(lv * 1.0) } };
};
const C = WORLD.COMBAT;
const HE = "鹤：被掌风扫落在身上的一层鹤影，每层防御-4%、命中-3%、闪避-3%，上限3层；「归岭」需2层，「栖松」需3层";
function addHe(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "gh_he", "鹤", 3, { prop: { fy_per: -4, mz_per: -3, ds_per: -3 }, desc: HE, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 44) addHe(target, 1);
};
this.pfm = {
    zhenyu: {
        name: "振羽",
        distime: 8000, mp: 68, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N双掌一开一合，掌风像一对鹤翼自$n身侧扫过，扫得$n衣袂猎猎作响，护身那股虚劲也跟着散了一层——「振羽」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.12 + lv / 4500), attack_msg: "" });
            addHe(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "鹤翼扫风：造成约 112% 基础伤害，目标叠 1 层【鹤】。"; }
    },
    guiling: {
        name: "归岭",
        distime: 17000, mp: 115, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "gh_he");
            if (n < 2) { me.notify("鹤影未叠两层，这一掌归不了岭。"); return false; }
            C.take(target, "gh_he");
            me.send_room("<hiz>$N双掌忽地一收，并拢成喙，像一只飞了一整天的鹤终于落了岭；那一掌不快，却正正印在$n使力最足处，$n只觉浑身的劲都不受使唤地跟着一沉——「归岭」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.55 + n * 0.3 + lv / 4000), attack_msg: "" });
            if (target.hp > 0) {
                target.add_status({ id: "xz_guiling_busy", name: "敛翼", duration: 1600, is_busy: true, no_diff: true, override: 2, start_msg: "$n只觉胸口一闷，正使到一半的招式被那一掌生生按了回去，一时提不起劲。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【鹤】≥2层：耗尽鹤，归岭一掌（约 155% + 每层 30%），目标忙乱 1.6 秒。"; }
    },
    qisong: {
        name: "栖松",
        distime: 26000, mp: 165, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "gh_he");
            if (n < 3) { me.notify("鹤影未满三层，栖不下来。"); return false; }
            C.take(target, "gh_he");
            me.send_room("<hiz>$N忽然静了下来，静得像一只落在松顶的鹤，双掌垂在身侧，一动不动；$n连攻数招都像落在空处，待$n招势一老，$N双掌已自翅底翻出，一合即分，快得只留一道白影——「栖松」！</hiz>", target);
            let base = 1.9 + n * 0.36 + lv / 3600;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, attack_msg: "" });
            if (target.hp > 0) {
                WORLD.XZ.debuff(target, "xz_qisong_debuff", "扣翅", 8000, { fy_per: -20, mz_per: -14, gjsd_per: -12 }, "扣翅：招式被收进翅底，防御-20%、命中-14%、普攻速度-12%");
            }
            WORLD.XZ.buff(me, "xz_qisong_st", "栖松", 10000, { gj_per: 26, ds_per: 18, gjsd_per: 16 }, "栖松：静如栖鹤，攻击+26%、闪避+18%、普攻速度+16%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【鹤】=3层：耗尽鹤，后发制人一掌（无视闪避，约 190% + 每层 36%）；8秒内目标防御-20%、命中-14%、普攻速度-12%；10秒内攻击+26%、闪避+18%、普攻速度+16%。"; }
    }
};