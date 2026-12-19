/* 凌虚无影步（橙·遁身·无影）—— 影子是留给人看的；人要是走得太快，影子便追不上，只好落在原地。 */
this.inherits(SKILL);
this.id = "lingxu_wuying_bu";
this.name = "凌虚无影步";
this.grade = 5;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.learn_condition = { skill: { dodge: 1600 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_2500")) {
        me.notify("<hir>你翻开步法图册，图上画着一个人与他的影子，中间隔着一道怎么也迈不过去的线。书页里飘出一句轻飘飘的话：「千五问心未过，人过影不过。」</hir>");
        return false;
    }
    return true;
};
this.desc = "渡虚渡口的老艄公说，这世上跑得最快的东西不是风，是「还没被看见的那个人」。这路身法不问步法多快，只问一件事：你肯不肯把影子留在原地。修此步者每一次闪开对方的来招，都会在原地留下一道「无影」残身；残身攒得越多，人走得越轻，到了「无影无踪」一势发动时，原地站着的那个你，对手打到的只是一把空气。";
this.xuanzhu_desc = "来历：渡口栈桥上有一块木板比别处凉，艄公用烟杆敲了敲说：早年有人在这儿站过，站得太久，影子忘了走。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 3.1), mz: Math.round(lv * 1.2), dex: Math.round(lv * 0.45), gjsd_per: Math.floor(lv / 95) } };
};
const C = WORLD.COMBAT;
const YING = "无影：每层使「残身反击」更易触发、且「无影无踪」时伤害更高，上限4层";
function gainYing(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wuying", "无影", 4, { duration: 14000, desc: YING });
    }
}
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !attacker || attacker.hp <= 0 || !this.is_enable(me)) return;
    let lv = me.query_skill(this.id, 0);
    let n = C.count(me, "wuying");
    gainYing(me, 1);
    if (me.query_temp("xz_wuying") || me.random(100) < 30 + n * 10) {
        me.send_room("<hiz>$N留在原地的残身忽然抬眼，反手一掌轻轻印在$n来不及收回的肋下——「无影」自行出手了。</hiz>", attacker);
        C.hit(me, attacker, { gj: me.gj * (0.5 + n * 0.12 + lv / 6200), attack_msg: "" });
        if (attacker.hp <= 0) C.killCheck(me, attacker);
    }
};
this.pfm = {
    wuying: {
        name: "无影",
        distime: 16000, mp: 80, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N肩头微微一晃，人已经不在原处，原地只站着一道轮廓极淡的残身，眉眼与$N一般无二——「无影」。</hiz>");
            me.set_temp("xz_wuying", 1, 12000);
            WORLD.XZ.buff(me, "xz_wuying_st", "无影", 12000, { ds_per: 40, mz_per: 14, dex: 1200 }, "无影：躲闪+40%、命中+14%、身法大增；闪避后残身必反击");
            gainYing(me, 2);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "12秒【无影】：躲闪+40%、命中+14%、身法大增，闪避成功后残身必定反击，并立刻凝 2 层【无影】。战斗内外皆可用。"; }
    },
    luekong: {
        name: "掠空",
        distime: 12000, mp: 90, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wuying");
            me.send_room("<hiz>$N脚尖一点，整个人贴着$n的肩头掠了过去，衣角带起的风在$n颈边擦出一声轻哨——「掠空」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (0.9 + n * 0.18 + lv / 5200), no_dodge: n >= 2, attack_msg: "" });
            me.set_temp("immune_hit", 1, 1500);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "贴身穿掠一击：每层【无影】+18% 威力；无影≥2层时无视闪避，并在 1.5 秒内化去下一次来袭。"; }
    },
    wuzong: {
        name: "无影无踪",
        distime: 32000, mp: 160, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wuying");
            me.send_room("<hio>$N的身影在$n眼前碎成四五点极淡的影子，一点向东、一点向西，分不清哪一点才是真的；下一瞬，所有影子同时从四面八方往$n背后收了回来——「无影无踪」！</hio>", target);
            let hits = 1 + Math.min(3, n);
            for (let i = 0; i < hits; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.62 + n * 0.14 + lv / 4800), no_parry: i === hits - 1, attack_msg: "" });
            }
            C.take(me, "wuying");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "身随意散：按【无影】层数连出 1+层数（至多4）击，每层 +14% 威力，最后一击无视招架；耗尽全部无影。"; }
    }
};
