/* 星槎渡海步（金·身法·星槎）—— 长庚渡的渡船不是船，是古人扎的一只星槎，一条脊骨撑起半片星壳，划起来像在银河里捞水。 */
this.inherits(SKILL);
this.id = "xingcha_duhai_bu";
this.name = "星槎渡海步";
this.grade = 3;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "长庚渡的旧渡口拴着一只半截的星槎，据说是太初年间有人拿坠落的星壳扎的，槎身裂了七道缝，缝里至今嵌着不肯熄的星屑。老渡子撑它渡海，从不站在槎上，而是踩着槎沿走：一只脚落下去，一定要等露水溅上来才知道踩实了；人跟着星槎的起伏一沉一浮，脚底下便攒出了「槎气」——一层气，脚步稳一分；三层气，人便轻得像踩在星槎的脊骨上。修到后来，人不必等槎来渡，自己提气一纵，两只脚在空中虚踩三下，像把整片海踩成了一条路，一步跨出去，海便在脚底下了。";
this.xuanzhu_desc = "来历：长庚渡沉星滩上有一道极长的浅沟，从潮线一直划到天边，滩上的人说，那是当年星槎最后一趟出海留下的。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 2.6), mz: Math.round(lv * 1.1), dex: Math.round(lv * 0.4), gjsd_per: Math.floor(lv / 110), gj_per: Math.floor(lv / 140) } };
};
const C = WORLD.COMBAT;
const CHA = "槎：脚下星槎之气，每层躲闪+4%、普攻速度+5%，上限3层；「乘星」「渡海」可尽数踩出";
function addCha(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "cg_cha", "槎", 3, { prop: { ds_per: 4, gjsd_per: 5 }, duration: 13000, desc: CHA });
    }
}
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !this.is_enable(me)) return;
    if (me.random(100) < 50) addCha(me, 1);
};
this.pfm = {
    luocha: {
        name: "落槎",
        distime: 7000, mp: 42, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N脚尖在虚空中轻轻一点，像踩上了半截看不见的星槎，人借着那一点浮力斜斜落向$n，肩头一沉便撞进他怀里——「落槎」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 5000), attack_msg: "" });
            addCha(me, 1);
            WORLD.XZ.buff(me, "xz_luocha_st", "落槎", 6000, { ds_per: 14 }, "落槎：星槎初定，躲闪+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "踩槎一撞：造成约 105% 基础伤害并凝 1 层【槎】；6秒内躲闪+14%。"; }
    },
    chengxing: {
        name: "乘星",
        distime: 15000, mp: 78, release_time: 340,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "cg_cha");
            if (n < 1) { me.notify("脚下无槎，乘不得星。"); return false; }
            C.take(me, "cg_cha");
            me.send_room("<hic>$N把攒下的" + n + "层槎气尽数踩进脚底，人腾空而起，星槎的影子在身后一闪，接连" + (2 + n) + "脚踩在$n身上，一脚比一脚高，像踏着一条看不见的星河往上走——「乘星」！</hic>", target);
            for (let i = 0; i < 2 + n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.55 + n * 0.12 + lv / 6400), attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_chengxing_st", "星槎", 10000, { ds_per: 18, gjsd_per: 14 }, "星槎：乘星而行，躲闪+18%、普攻速度+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【槎】≥1层：耗尽槎，连踢 2+层数 脚（每脚 55% + 每层 12%）；完后 10 秒躲闪+18%、普攻速度+14%。"; }
    },
    duhai: {
        name: "渡海",
        distime: 26000, mp: 115, release_time: 480,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "cg_cha");
            if (n < 2) { me.notify("槎气未足两层，撑不起这片海。"); return false; }
            C.take(me, "cg_cha");
            me.send_room("<hic>$N深吸一口星槎上的凉气，两脚在空中虚虚一踏，整片海面像被踩得往下一沉；$N借着这一沉之势掠到$n身前，一指点出，指风过处星屑纷飞——「渡海」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.35 + n * 0.2 + lv / 4400), no_dodge: true, attack_msg: "" });
            me.clear_downside(true);
            me.set_temp("immune_hit", 1, 4000);
            WORLD.XZ.buff(me, "xz_duhai_st", "渡海", 8000, { ds_per: 26, gj_per: 16, diff_sh_per: 12 }, "渡海：身在海阔天空处，躲闪+26%、攻击+16%、减伤+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【槎】≥2层：耗尽槎，一指点出（无视躲闪，约 135% + 每层 20%）；驱散自身负面、4秒内免疫一次伤害，8秒内躲闪+26%、攻击+16%、减伤+12%。"; }
    }
};