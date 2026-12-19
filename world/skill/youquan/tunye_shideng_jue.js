/* 吞夜噬灯诀（紫·噬诀·灯）—— 长夜里的东西靠灯活；它不吹灯，它把灯连火带芯一起吞下去，吞得越多，它自己就越亮。 */
this.inherits(SKILL);
this.id = "tunye_shideng_jue";
this.name = "吞夜噬灯诀";
this.grade = 4;
this.can_enables = ["bite"];
this.lianxi_level = 1;
this.desc = "长夜城里的光是一盏一盏省出来的，省到后来，城里的活物都学会了不靠天光过日子。无晓街的墙根下住着个不知来处的黑影，专在更鼓声里出来，寻那些快熄的灯：它不扑火，也不吹火，只把嘴凑到灯罩边上轻轻一含，那一点豆大的火苗便连灯芯一起滑进它喉咙里，它身上便亮一分。天亮之前它吞过多少盏灯，没人说得清，只知道它走过的地方，墙根下留着一个个被吸得发白的灯座。这路噬诀的厉害处在于一个「吞」字：吞一盏，自身便亮一层，亮到三层，出手间便带着灯焰的暖与夜色的冷；吞得越多越不怕黑，可吞下去的火终究在肚子里烧着，每次吐出来，都要先烧一回自己。";
this.xuanzhu_desc = "来历：无晓街尽头有一间空屋，屋里整整齐齐摆着上百只灯座，每一只都被舔得干干净净，连灯芯灰都没剩一点。";
this.query_enable_prop = function (lv) {
    return { bite: { gj: Math.round(lv * 4.1), mz: Math.round(lv * 1.9), bj_per: Math.floor(lv / 75), str: Math.round(lv * 0.4), diff_sh_per: Math.floor(lv / 95) } };
};
const C = WORLD.COMBAT;
const DENG = "灯：吞下的灯焰，每层攻击+4%、命中+2%，上限3层；「吞夜」「长夜」可将其尽数吐出";
function addDeng(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "tunye_deng", "灯", 3, { prop: { gj_per: 4, mz_per: 2 }, duration: 14000, desc: DENG });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 40) addDeng(me, 1);
    if (me.query_temp("xz_tunye_cy") && sh > 0 && par && me.random(100) < 45) addDeng(me, 1);
};
this.pfm = {
    shideng: {
        name: "噬灯",
        distime: 8000, mp: 75, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N嘴一张，喉咙里像伸出一只看不见的手，往$n胸口那一点温热的灯火上轻轻一攫；$n只觉心口一空，仿佛有什么烧了很多年的东西被人连根吸了走——「噬灯」。</hiz>", target);
            let d = C.hit(me, target, { gj: me.gj * (1.1 + lv / 4600), attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * 0.03));
            addDeng(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "吸一盏灯：造成伤害并回复 3% 气血，自身凝 1 层【灯】。"; }
    },
    tunye: {
        name: "吞夜",
        distime: 16000, mp: 110, release_time: 420,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "tunye_deng");
            if (n < 2) { me.notify("肚里灯焰未足两盏，这一口吞不下夜。"); return false; }
            C.take(me, "tunye_deng");
            me.send_room("<hiz>$N仰头朝天，把攒在肚里的" + n + "盏灯焰一齐吐到半空，又猛地张口一吸，像要把整片没有天明的夜连光带暗吞进喉咙——四下一黑，随即$N身形暴涨，扑向在场的敌手——「吞夜」！</hiz>", target);
            let healPct = 0;
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                let mult = e === target ? (1.2 + n * 0.32 + lv / 4200) : (0.55 + n * 0.1 + lv / 7500);
                let d = C.hit(me, e, { gj: me.gj * mult, attack_msg: "" });
                if (d > 0) healPct += 2;
            }
            if (healPct > 0) C.heal(me, Math.round(me.max_hp * Math.min(8, healPct) / 100));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【灯】≥2层：耗尽灯，吞夜一击横扫至多 3 名敌人（主目标每层 +32% 威力），每命中一人回复 2% 气血（至多 8%）。"; }
    },
    changye: {
        name: "长夜",
        distime: 28000, mp: 145, release_time: 520,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "tunye_deng");
            if (n < 1) { me.notify("无灯可吞，长夜来了你也熬不过去。"); return false; }
            C.take(me, "tunye_deng");
            me.send_room("<hiz>$N把身上最后" + n + "点灯光吸尽，整个人沉进一片看不见底的墨色里，只剩一双眼睛还亮着；那墨色漫开来，把$n连人带影一齐裹了进去——「长夜」！</hiz>", target);
            me.set_temp("xz_tunye_cy", 1, 12000);
            WORLD.XZ.buff(me, "xz_tunye_st", "长夜", 12000, { gj_per: 24, bj_per: 20, gjsd_per: 15 }, "长夜：身在墨中，吞噬不止，攻击+24%、暴击+20%、普攻速度+15%，且命中更易凝【灯】");
            for (let i = 0; i < 4; i++) {
                if (target.hp <= 0) break;
                let d = C.hit(me, target, { gj: me.gj * (0.46 + n * 0.09 + lv / 7400), attack_msg: "" });
                if (i === 3) C.heal(me, Math.round(me.max_hp * 0.02 * n));
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【灯】≥1层：耗尽灯，12秒进入【长夜】（攻击+24%、暴击+20%、普攻速度+15%，命中更易凝【灯】），并连噬 4 口（每口 46% + 每层 9% 威力）；末口回复 2%×层数 气血。"; }
    }
};