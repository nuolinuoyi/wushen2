/* 劫余不周经（红·玄息·不周）—— 天塌过一回，剩下的不叫残骸，叫劫余；撑住过一回天的，才配叫不周。 */
this.inherits(SKILL);
this.id = "jieyu_buzhou_jing";
this.name = "劫余不周经";
this.grade = 6;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.learn_condition = { skill: { force: 1500 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_2000")) {
        me.notify("<hir>经卷第一页是一片被火燎过的空白，上面只浮着几粒余烬似的朱字：「未过问天古道者，劫灰不入身。」你伸手去翻，纸页烫得缩了回来。</hir>");
        return false;
    }
    return true;
};
this.desc = "玄都旧京焚毁那一夜，有人在火里没有跑。那人把自己钉在宫门的门轴上，任天火一遍遍烧下来，每烧一遍，体内便多沉一分「劫灰」。这本经便是他事后从灰里一字一字抠出来的：劫灰不是伤，是柴——「劫火炼身」把劫灰烧成的余温化作护体玄火；「天倾」把一身的劫灰尽数点着掷出去，宁可自伤三分，也要把对面那重天掀翻；「不周」一立，万般侵蚀加身如泥牛入海；「归墟」则是最后的底牌：劫火烧到尽头，连死都得先问过这口气。";
this.xuanzhu_desc = "来历：劫火废京的城门口立着一截烧不化的门轴，谁伸手握一握，掌心便会多一道三日不褪的焦痕。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 430), con: Math.round(lv * 1.0), max_hp: Math.round(lv * 34), fy_per: Math.floor(lv / 50), gj_per: Math.floor(lv / 100), diff_downside_per: Math.floor(lv / 45), zj_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
const HUI = "劫灰：受击时积攒，每层提升「劫火炼身」「天倾」的效果，上限8层";
this.on_damage = function (me, from, sh) {
    if (sh > 0 && this.is_enable(me)) {
        let n = me.query_temp("xz_buzhou") ? 2 : 1;
        for (let i = 0; i < n; i++) {
            C.selfStack(me, "jiehui", "劫灰", 8, { duration: 20000, desc: HUI });
            if (C.count(me, "jiehui") >= 8) break;
        }
    }
    return sh;
};
this.pfm = {
    jiehuo: {
        name: "劫火炼身",
        distime: 18000, mp: 100, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            let n = C.take(me, "jiehui");
            if (n < 1) { me.notify("身上无劫灰，点不起这炉火。"); return false; }
            let heal = Math.round(me.max_hp * (0.06 + n * 0.035));
            me.send_room("<hir>$N周身毛孔里渗出一层暗金色火光，积在体内的" + n + "层劫灰被一一引燃，烧掉的痛楚反倒化作暖流，熨过四肢百骸。</hir>");
            C.heal(me, heal);
            let pct = 0.12 + n * 0.04;
            me.set_temp("reflect", { pct: pct, id: "xz_jiehuo" }, 8000);
            WORLD.XZ.buff(me, "xz_jiehuo_st", "劫火护身", 8000, { fy_per: 8 * n, diff_sh_per: 5 * n }, "劫火护身：防御与减伤随劫灰层数提升");
        },
        query_desc: function (me, lv) { return "需【劫灰】≥1层：耗尽全部劫灰（上限8层），回复 (6% + 每层 3.5%) 气血；8秒内反震 (12% + 每层4%) 所受伤害，防御+每层8%、减伤+每层5%。"; }
    },
    tianqing: {
        name: "天倾",
        distime: 22000, mp: 180, release_time: 800,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.take(me, "jiehui");
            if (n < 3) { if (n > 0) for (let i = 0; i < n; i++) C.selfStack(me, "jiehui", "劫灰", 8, { duration: 20000, desc: HUI }); me.notify("劫灰不足三层，掀不动这天。"); return false; }
            me.send_room("<hir>$N把一身的" + n + "层劫灰尽数点着，暗金色的火自肩头一路烧到掌心，$N不退反进，一掌托向头顶，像要去掀翻那重压了千年的天——「天倾」！</hir>", target);
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0) continue;
                let mult = e === target ? (1.35 + n * 0.42 + lv / 3500) : (0.6 + n * 0.12 + lv / 7000);
                C.hit(me, e, { gj: me.gj * mult, no_parry: e === target, attack_msg: "" });
            }
            let recoil = Math.min(Math.round(me.max_hp * 0.06), Math.max(0, me.hp - 1));
            if (recoil > 0) {
                me.add_hp(-recoil);
                me.send_room("<hir>劫火反噬，$N掌心焦了一层，却也把胸中那口浊气一并烧了个干净。</hir>");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【劫灰】≥3层：耗尽全部劫灰（上限8层），主目标威力 1.35 + 每层 0.42 且无视招架，溅及另外 2 人；自身承受 6% 气血反噬。"; }
    },
    buzhou: {
        name: "不周",
        distime: 40000, mp: 150, release_time: 500, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hir>$N双足微分，脊背缓缓挺直，身后仿佛立起一根撑天的断了半截的柱子——天不满西北，地不满东南，可$N站着的这一寸地方，风进不来，火也进不来。</hir>");
            me.set_temp("xz_buzhou", 1, 10000);
            me.set_temp("reflect", { pct: 0.15, id: "xz_buzhou" }, 10000);
            WORLD.XZ.buff(me, "xz_buzhou_st", "不周", 10000, { diff_downside_per: 100, diff_sh_per: 15 }, "不周：免疫负面状态、减伤+15%，受击时积攒双倍劫灰");
        },
        query_desc: function (me, lv) { return "10秒内【不周】：免疫全部负面状态、减伤+15%、反震 15% 所受伤害，且每次受击积攒 2 层【劫灰】。战斗内外皆可用。"; }
    },
    guixu: {
        name: "归墟",
        distime: 60000, mp: 220, release_time: 600, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hir>$N闭上眼，任由周身暗金火光一点点黯下去，烧成一片深不见底的黑。百川归海，万劫归墟——$N睁开眼时，眸子深处像沉着一口井。</hir>");
            me.set_temp("undying", { ratio: 0.5, id: "xz_guixu", msg: "周身暗金火光轰然倒卷，$N从一片死寂的灰烬里重新站了起来！" }, 40000);
            me.add_status({ id: "xz_guixu", name: "归墟", duration: 40000, desc: "归墟：气血归零时免死一次并回复五成气血" });
            WORLD.XZ.buff(me, "xz_guixu_st", "劫余", 12000, { gj_per: 22, gjsd_per: 20 }, "劫余：攻击+22%、普攻速度+20%");
            for (let i = 0; i < 3; i++) C.selfStack(me, "jiehui", "劫灰", 8, { duration: 20000, desc: HUI });
        },
        query_desc: function (me, lv) { return "40秒内获得【归墟】：气血归零时免死一次并回复五成气血；同时 12 秒内攻击+22%、普攻速度+20%，并立刻获得 3 层【劫灰】。战斗内外皆可用。"; }
    }
};
