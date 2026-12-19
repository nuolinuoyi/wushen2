/* 璇玑玉衡珠（紫·器诀·玑衡）—— 璇玑是转的那颗，玉衡是测平的那颗；一颗教你何时该进，一颗教你何时该守。 */
this.inherits(SKILL);
this.id = "xuanji_yuheng_zhu";
this.name = "璇玑玉衡珠";
this.grade = 4;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "归墟入口的倒悬川上漂着两颗旧珠：一颗不停自转，名叫璇玑；一颗始终端正，名叫玉衡。拾到珠子的人发现，这两颗珠子并非死物——把气渡进璇玑，珠身转得飞快，出手便又快又狠；把气渡进玉衡，珠身稳如定盘，护体便又厚又沉。两式不能同时在手，须得一念之间转过来。「璇玑合璧」便是把当下这一式推到极致：攻式连珠三发，守式则以珠身护住心脉、把受来的力反震回去。使这路器的人，手里只有一颗珠，心里却要同时住着两个人。";
this.xuanzhu_desc = "来历：倒悬川的乱石间有两道被水磨出来的圆坑，一大一小，大坑里映着转动的星，小坑里映着不动的星。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 3.5), mz: Math.round(lv * 1.8), bj_per: Math.floor(lv / 80), ds: Math.round(lv * 0.9), fy: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    zhuanji: {
        name: "转玑",
        distime: 9000, mp: 75, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N指间那颗珠子忽然飞快地转起来，转得连影都淡了，只剩一道赤光倏地弹向$n——「转玑」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.12 + lv / 4500), attack_msg: "" });
            me.set_temp("xz_jiheng", "ji", 20000);
            WORLD.XZ.buff(me, "xz_zhuanji_st", "玑式", 10000, { gj_per: 16, bj_per: 12, mz_per: 10 }, "玑式：璇玑在握，攻击+16%、暴击+12%、命中+10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "转璇玑为攻式：造成伤害；10秒内攻击+16%、暴击+12%、命中+10%；进入【玑式】状态20秒，供「合璧」取用。"; }
    },
    zhuanheng: {
        name: "转衡",
        distime: 12000, mp: 65, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N把珠子在掌心一按，那颗珠便不再转动，端端正正悬在掌上，像一枚压在秤杆上的定盘星——「转衡」。</hiz>");
            me.set_temp("xz_jiheng", "heng", 20000);
            WORLD.XZ.buff(me, "xz_zhuanheng_st", "衡式", 12000, { fy_per: 22, diff_sh_per: 12, zj_per: 15 }, "衡式：玉衡在握，防御+22%、减伤+12%、招架+15%");
            C.mp(me, me.max_mp * 0.1);
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "转玉衡为守式：12秒内防御+22%、减伤+12%、招架+15%，回复 10% 内力；进入【衡式】状态20秒，供「合璧」取用。战斗内外皆可用。"; }
    },
    hebi: {
        name: "璇玑合璧",
        distime: 24000, mp: 125, release_time: 450,
        use: function (me, target, lv) {
            if (!target) return false;
            let mode = me.query_temp("xz_jiheng", "");
            if (mode === "ji") {
                me.send_room("<hiz>$N把转得发烫的璇玑按在指间，珠光一分为三：一颗先至，一颗绕后，一颗自顶上落下，三点赤光齐齐钉在$n身上——「璇玑合璧」！</hiz>", target);
                for (let i = 0; i < 3; i++) {
                    if (target.hp <= 0) break;
                    C.hit(me, target, { gj: me.gj * (0.62 + lv / 6400 + (i === 2 ? 0.1 : 0)), no_dodge: i === 2, attack_msg: "" });
                }
            } else if (mode === "heng") {
                me.send_room("<hiz>$N掌心玉衡一沉，珠身贴着$n的来路迎了上去，不闪不避，只把这一撞之力原样兜住、再原样送还——「璇玑合璧」！</hiz>", target);
                C.hit(me, target, { gj: me.gj * (0.92 + lv / 4800), attack_msg: "" });
                C.heal(me, me.max_hp * 0.08);
                me.set_temp("reflect", { pct: 0.22, id: "xz_hebi_heng" }, 8000);
                WORLD.XZ.buff(me, "xz_hebi_heng_st", "合璧·守", 8000, { fy_per: 15, diff_sh_per: 10 }, "合璧·守：防御+15%、减伤+10%");
            } else {
                me.send_room("<hiz>$N指间珠光未定，索性把珠子直接弹向$n面门——「璇玑合璧」！</hiz>", target);
                C.hit(me, target, { gj: me.gj * (0.88 + lv / 5000), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "随当下式而变——【玑式】：三连击（末发无视闪避）；【衡式】：一击并回复8%气血、8秒反震22%所受伤害并提升防御减伤；无式：普通一击。"; }
    }
};