/*
 * 器纹（v1.1）：器物之纹。
 *
 * 玄枢盘立身（常驻属性），连珠串招（绝招相接），器纹利刃（平砍之时应声）。
 * 一道纹不是「攻击 +5%」，而是一段打法印在兵刃上：它不常驻生效，只在某个具体的时机
 * 应一声——应的是「普通攻击」（auto_attack 里带 _normal 的那一记平砍），
 * 不吃绝招追加段、不吃追击段、不吃反手，免得纹生纹滚起雪球。
 *
 * 能承纹的是「当前穿在身上的装备」：一件一纹位，脱下来纹就哑了，换一件带纹的当场生效。
 * 守纹（受击 / 闪避 / 招架 / 击杀）只对玩家生效，怪物不享。
 *
 * 数据在 LIST 里一条一条手写；新加一道纹只需添一条数据 + 一座纹样 + 一位首领的掉落。
 */
(function () {
    const Q = WORLD.QIWEN = {};
    Q.PRICE = 600;   // 铭刻耗玄晶
    Q.WIPE = 300;    // 洗去耗玄晶

    Q.CLS = { feng: "锋", shou: "守", qi: "气", ji: "机" };
    Q.CLS_ORDER = ["feng", "shou", "qi", "ji"];

    /*
     * 十八道器纹。cls：feng 锋（出手）/ shou 守（受击）/ qi 气（回环）/ ji 机（应声）。
     * boss 为掉落纹样的首领，fb 为其所在副本，band 为其等级带。
     */
    Q.LIST = [
        /* ---------------- 锋 · 攻在出手 ---------------- */
        {
            id: "kongque", name: "空阙", cls: "feng", boss: "竹魅母", fb: "雾吞竹林", band: "0–100",
            why: "一击打空不是白打——它闪身让出来的那块空处，下一刀正好在那里等着。",
            eff: "普攻被闪避后，下一记普攻必中且伤害 +25%。"
        },
        {
            id: "pozhao", name: "破招", cls: "feng", boss: "镇洞石魁", fb: "赤梧试炼洞", band: "300–440",
            why: "挡得多了，挡在哪里便成了定数；不在它挡得住的地方递刀，就是破招。",
            eff: "普攻被招架后，下一记普攻无视招架且伤害 +15%。"
        },
        {
            id: "jianying", name: "剑影", cls: "feng", boss: "万剑残灵", fb: "玉京剑冢", band: "520–680",
            why: "一剑落在实处，剑光却不只一道——余光总有去处，落在它身旁那人身上。",
            eff: "普攻暴击时，剑光溅向场上另一名敌人，受这一击伤害的 40%。"
        },
        {
            id: "shuangren", name: "双刃", cls: "feng", boss: "血莲妖母", fb: "幽泉血莲池", band: "720–840",
            why: "刀有两刃：一刃向外，一刃向己。先伤己者，其势更横。",
            eff: "每次普攻自损当前气血的 2%，该击伤害 +14%（气血不足 6% 时纹自敛）。"
        },
        {
            id: "xuji", name: "蓄刃", cls: "feng", boss: "铸山主·昆", fb: "昆吾山", band: "3150–3300",
            why: "十刀九钝，那九刀不是白劈的——钝一刀，刃上就多蓄一分。",
            eff: "普攻未暴击则蓄一层：下一记暴击率 +7%，至多 5 层；一暴清零。"
        },
        {
            id: "xufeng", name: "虚锋", cls: "feng", boss: "太虚主·虚", fb: "太虚阙", band: "6800–7000",
            why: "刀到虚处，劲气先失三成——不硬碰它的壳，先卸了它的护身。",
            eff: "普攻穿透目标 30% 的防御与减伤。"
        },

        /* ---------------- 守 · 立在受击 ---------------- */
        {
            id: "jijia", name: "积甲", cls: "shou", boss: "墟将·饕", fb: "玄都外城", band: "900–1000",
            why: "硬吃下来的每一击都往甲上添一分厚；可闪开的那一下不算，甲也就散了。",
            eff: "每受一击叠一层「积甲」：每层减伤 +2.5%，至多 6 层（12 秒）；闪避成功清空。"
        },
        {
            id: "dingchang", name: "定场", cls: "shou", boss: "无面朝臣·阙", fb: "玉阙崩阶", band: "1000–1150",
            why: "上台先立住半息，满场喧哗自低；朝仪未散之前，谁也近不得身。",
            eff: "开战头 4 秒减伤 +35%。"
        },
        {
            id: "fanwan", name: "反腕", cls: "shou", boss: "守钟人·哑婆", fb: "碧水沉钟", band: "1300–1450",
            why: "架住的那一刹那，手腕已经回来了——不回嘴的人，手最快。",
            eff: "招架成功后立即反手一记 0.75×攻（必中），每 2 秒至多一次。"
        },
        {
            id: "huxin", name: "护心", cls: "shou", boss: "弱水君·忘", fb: "弱水", band: "3600–3800",
            why: "身子可碎，心口那一点真元不肯散——散不了，人就走不了。",
            eff: "每场战斗第一次致命伤改为留 1 点气血，并回 15% 气血。"
        },
        {
            id: "xuezhai", name: "血债", cls: "shou", boss: "长夜主·俟", fb: "长夜", band: "4500–4650",
            why: "谁在你身上添一道伤，就在账上记一笔；账满了，连本带利一并收回。",
            eff: "每次受击给对手记一层「血债」（至多 5 层，10 秒）；满 5 层引爆 1.0×自身攻真伤并清层。"
        },

        /* ---------------- 气 · 回环不竭 ---------------- */
        {
            id: "huiqi", name: "回气", cls: "qi", boss: "蜃楼主·阿蜃", fb: "云梦泽", band: "2150–2300",
            why: "散了的身形重聚，气息反倒更长——躲得干净，本钱就越攒越足。",
            eff: "闪避成功回复 4% 内力。"
        },
        {
            id: "yinlei", name: "饮雷", cls: "qi", boss: "司雷使·鼓", fb: "古雷池", band: "2300–2450",
            why: "雷光走外路，转一个圈又回了自家丹田——打出去的那一下，喂的是自己。",
            eff: "普攻暴击回复 3% 内力。"
        },
        {
            id: "guiyuan", name: "归元", cls: "qi", boss: "归墟主·寂", fb: "归墟", band: "3800–4000",
            why: "倒下的人气不散，只换个地方亮——接着它，就是接着自己的命。",
            eff: "击杀敌人回复 8% 气血。"
        },

        /* ---------------- 机 · 应声而变 ---------------- */
        {
            id: "huixiang", name: "回响", cls: "ji", boss: "九尾幼狐", fb: "荒祠狐火", band: "180–320",
            why: "它晃了一下，影子跟着晃了一下——你学去的不是身法，是那一「跟」。",
            eff: "闪避成功后，下一记普攻必定暴击。"
        },
        {
            id: "manxue", name: "满盈", cls: "ji", boss: "黑帆寨主·莫鲸", fb: "黑帆水寨", band: "420–560",
            why: "潮涨到极处最易漫堤；趁对方气还满着先压一程，等势泄了再打就迟。",
            eff: "目标气血 ≥ 85% 时，普攻伤害 +18%。"
        },
        {
            id: "zhuihun", name: "追魂", cls: "ji", boss: "焚京旧主·余烬", fb: "劫火废京", band: "1600–1800",
            why: "最恨人从手里跑掉——倒了一个，刀势自己就寻上了另一个。",
            eff: "击杀敌人后，立即对场上气血最低的另一名敌人追一记 0.8×攻（必中）。"
        },
        {
            id: "dingyin", name: "定音", cls: "ji", boss: "问鼎主·钧", fb: "问鼎台", band: "5900–6000",
            why: "一鼎落下只一声，没有第二声；头一锤敲实了，后面全都是余音。",
            eff: "每场战斗的第一记普攻必中且必暴。"
        }
    ];

    Q.BY_ID = {};
    for (const c of Q.LIST) Q.BY_ID[c.id] = c;

    /* 当前穿在身上的装备里承着的纹（去重） */
    Q.wens = function (me) {
        const arr = [];
        const eqs = me && me.equipment;
        if (!eqs) return arr;
        for (let i = 0; i < eqs.length; i++) {
            const it = eqs[i];
            const w = it && it.temp && it.temp.qiwen;
            if (w && Q.BY_ID[w] && arr.indexOf(w) < 0) arr.push(w);
        }
        return arr;
    };
    Q.has = function (me, id) { return Q.wens(me).indexOf(id) >= 0; };
    Q.gotCount = function (me) {
        let n = 0;
        for (const c of Q.LIST) if (me.query_temp && me.query_temp("qw_got_" + c.id, 0)) n++;
        return n;
    };
    Q.wensOn = function (obj) {
        // 一件器物上至多一道纹，返回其 id 或 null
        return (obj && obj.temp && obj.temp.qiwen && Q.BY_ID[obj.temp.qiwen]) ? obj.temp.qiwen : null;
    };

    function logErr(where, e) {
        if (WORLD.LOG && WORLD.LOG.error) WORLD.LOG.error("qiwen " + where + ": " + (e && e.message));
    }

    /* ---------- 出手前：改这一记平砍（gj / bj / no_dodge / no_parry / diff_fy / cirt） ---------- */
    Q.before_attack = function (me, par) {
        if (!me || !me.is_player || !par) return par;
        const wens = Q.wens(me);
        if (!wens.length) return par;
        const has = (id) => wens.indexOf(id) >= 0;
        const t = par.target;

        if (has("kongque") && me.query_temp("qw_kongque", 0)) {
            me.remove_temp("qw_kongque");
            par.no_dodge = true;
            par.gj = (par.gj ?? me.gj) * 1.25;
        }
        if (has("pozhao") && me.query_temp("qw_pozhao", 0)) {
            me.remove_temp("qw_pozhao");
            par.no_parry = true;
            par.gj = (par.gj ?? me.gj) * 1.15;
        }
        if (has("xuji")) {
            const n = me.query_temp("qw_xu", 0);
            if (n > 0) par.bj = (par.bj ?? me.bj) + 7 * n;
        }
        if (has("huixiang") && me.query_temp("qw_huixiang", 0)) {
            me.remove_temp("qw_huixiang");
            par.cirt = function () { return true; };
        }
        if (has("dingyin") && !me.query_temp("qw_dingyin_used", 0)) {
            me.set_temp("qw_dingyin_used", 1);
            par.no_dodge = true;
            par.cirt = function () { return true; };
        }
        if (has("manxue") && t && t.hp >= t.max_hp * 0.85) {
            par.gj = (par.gj ?? me.gj) * 1.18;
        }
        if (has("shuangren") && me.hp > me.max_hp * 0.06) {
            const loss = Math.max(1, Math.round(me.hp * 0.02));
            me.add_hp(-loss);
            par.gj = (par.gj ?? me.gj) * 1.14;
        }
        if (has("xufeng")) {
            par.diff_fy = Math.max(par.diff_fy || 0, 30);
        }
        return par;
    };

    /* ---------- 出手后：看这一击的结果（被闪 / 被招 / 暴击 / 伤害） ---------- */
    Q.after_attack = function (me, target, par, sh) {
        if (!me || !me.is_player || !par) return;
        const wens = Q.wens(me);
        if (!wens.length) return;
        const has = (id) => wens.indexOf(id) >= 0;

        if (has("kongque") && par.is_dodge) me.set_temp("qw_kongque", 1, 8000);
        if (has("pozhao") && par.is_parry) me.set_temp("qw_pozhao", 1, 8000);

        if (has("xuji")) {
            if (par.iscirt) me.remove_temp("qw_xu");
            else {
                const n = me.query_temp("qw_xu", 0);
                if (n < 5) me.set_temp("qw_xu", n + 1, 20000);
            }
        }
        if (has("yinlei") && par.iscirt && sh > 0) {
            WORLD.COMBAT.mp(me, Math.max(1, Math.round(me.max_mp * 0.03)));
        }
        // 剑影：暴击之余光溅向另一名敌人
        if (has("jianying") && par.iscirt && sh > 0 && target) {
            const list = (WORLD.XZ && WORLD.XZ.enemies) ? WORLD.XZ.enemies(me, 5) : [];
            let other = null;
            for (const e of list) { if (e && e !== target && e.hp > 0) { other = e; break; } }
            if (other) {
                me.send_room("<hiy>剑光在中者身上一折，余势不减，斜斜溅到另一侧的敌手身上——器纹·剑影。</hiy>");
                other.damage2(Math.max(1, Math.round(sh * 0.4)), me);
                if (other.hp <= 0) WORLD.COMBAT.killCheck(me, other);
            }
        }
    };

    Q.on_dodged = function (me, attacker, par) {
        if (!me || !me.is_player) return;
        const wens = Q.wens(me);
        if (!wens.length) return;
        if (wens.indexOf("huiqi") >= 0) WORLD.COMBAT.mp(me, Math.max(1, Math.round(me.max_mp * 0.04)));
        if (wens.indexOf("huixiang") >= 0) me.set_temp("qw_huixiang", 1, 8000);
        if (wens.indexOf("jijia") >= 0) me.remove_status("qw_jijia", true);
    };

    Q.on_parried = function (me, attacker, par) {
        if (!me || !me.is_player) return;
        if (Q.wens(me).indexOf("fanwan") < 0) return;
        if (!attacker || attacker.hp <= 0) return;
        if (me.query_temp("qw_fanwan_cd", 0)) return;
        me.set_temp("qw_fanwan_cd", 1, 2000);
        me.send_room("<hiy>你腕子一翻，架住来势的刹那反手递出——器纹·反腕。</hiy>", attacker);
        WORLD.COMBAT.hit(me, attacker, { gj: me.gj * 0.75, no_dodge: true, no_parry: true, attack_msg: "" });
        if (attacker.hp <= 0) WORLD.COMBAT.killCheck(me, attacker);
    };

    Q.on_damaged = function (me, from, sh) {
        if (!me || !me.is_player) return;
        const wens = Q.wens(me);
        if (!wens.length) return;
        const has = (id) => wens.indexOf(id) >= 0;

        // 护心：致命伤留一口气（先于其它判定）
        if (has("huxin") && me.hp <= 0 && !me.query_temp("qw_huxin_used", 0)) {
            me.set_temp("qw_huxin_used", 1);
            me.hp = 1;
            WORLD.COMBAT.heal(me, Math.round(me.max_hp * 0.15));
            me.send_room("<hiy>心口那一点真元将散未散，被器纹死死缀住——你硬生生从黄泉路上挣回半步。</hiy>", from);
        }
        // 积甲：每受一击叠一层减伤，闪避即散
        if (has("jijia") && sh > 0 && me.hp > 0) {
            me.add_status({
                id: "qw_jijia", name: "积甲", override: 1, count: 1, max_count: 6, duration: 12000,
                prop: { diff_sh_per: 2.5 }, no_diff: true, desc: "器纹·积甲：每层减伤+2.5%（至6层），闪开一击便散"
            });
        }
        // 血债：给对手记一笔，满五层连本带利
        if (has("xuezhai") && from && from !== me && from.hp > 0 && me.hp > 0) {
            from.add_status({
                id: "qw_zha", name: "血债", override: 1, count: 1, max_count: 5, duration: 10000,
                downside: true, no_diff: true, desc: "器纹·血债：在别人身上记下的债，满五层一并偿还"
            });
            if (from.query_status("qw_zha") >= 5) {
                from.remove_status("qw_zha", true);
                me.send_room("<hir>身上五道伤一齐作疼——血债满偿，一笔收回！</hir>", from);
                from.damage2(Math.max(1, Math.round(me.gj)), me);
                if (from.hp <= 0) WORLD.COMBAT.killCheck(me, from);
            }
        }
    };

    Q.on_begin_fight = function (me, target, type) {
        if (!me || !me.is_player) return;
        for (const k of ["qw_kongque", "qw_pozhao", "qw_huixiang", "qw_xu", "qw_dingyin_used", "qw_huxin_used", "qw_fanwan_cd"]) {
            me.remove_temp(k);
        }
        me.remove_status("qw_jijia", true);
        me.remove_status("qw_zha", true);
        if (Q.has(me, "dingchang")) {
            me.add_status({
                id: "qw_dingchang", name: "定场", duration: 4000, duration_count: 1, override: 2, replace: true,
                prop: { diff_sh_per: 35 }, no_diff: true, desc: "器纹·定场：开战头四秒减伤+35%"
            });
        }
    };

    Q.on_kill = function (me, victim) {
        if (!me || !me.is_player) return;
        const wens = Q.wens(me);
        if (!wens.length) return;
        if (wens.indexOf("guiyuan") >= 0) {
            WORLD.COMBAT.heal(me, Math.round(me.max_hp * 0.08));
        }
        if (wens.indexOf("zhuihun") >= 0 && !me.query_temp("qw_zhuihun_busy", 0)) {
            const list = (WORLD.XZ && WORLD.XZ.enemies) ? WORLD.XZ.enemies(me, 5) : [];
            let tgt = null;
            for (const e of list) {
                if (e && e.hp > 0 && e !== victim && (!tgt || e.hp < tgt.hp)) tgt = e;
            }
            if (tgt) {
                me.set_temp("qw_zhuihun_busy", 1, 1000);
                me.send_room("<hiy>刀势未收，余劲自己寻上了另一人的咽喉——器纹·追魂。</hiy>");
                WORLD.COMBAT.hit(me, tgt, { gj: me.gj * 0.8, no_dodge: true, no_parry: true, attack_msg: "" });
                if (tgt.hp <= 0) WORLD.COMBAT.killCheck(me, tgt);
                me.remove_temp("qw_zhuihun_busy");
            }
        }
    };

    /* ---------- 里程碑：已得纹种 6 / 12 / 18 ---------- */
    Q.milestone = function (me) {
        const n = Q.gotCount(me);
        const marks = [6, 12, 18];
        for (const m of marks) {
            if (n < m || me.query_temp("qw_mile_" + m, 0)) continue;
            me.set_temp("qw_mile_" + m, 1);
            if (m === 6) {
                me.add_obj("st/wudaoshi", 2);
                me.add_obj("st/xuanjing", 300);
                me.notify("<hiy>【器纹·六道】纹路渐成脉络：悟道石 +2，玄晶 +300。</hiy>");
            } else if (m === 12) {
                me.add_temp("wudao_pt", 1);
                me.add_obj("st/wudaoshi", 3);
                me.notify("<hig>【器纹·十二道】器上已有半卷纹谱：悟道点 +1，悟道石 +3。</hig>");
            } else {
                me.add_temp("wudao_pt", 2);
                me.add_obj("st/xuanjing", 2400);
                if (me.add_title) me.add_title("器成纹满", "qiwen");
                me.notify("<hio>【器纹·十八道】十八道纹齐备，器成纹满——悟道点 +2，玄晶 +2400，得称号「器成纹满」。</hio>");
            }
        }
    };

    /* ---------- 引擎钩子：统一在资源加载完毕后安装，不依赖文件加载顺序 ---------- */
    let installed = false;
    function install() {
        if (installed) return;
        installed = true;

        // 1) do_attack：平砍出手前先过器纹
        const _doAttack = CHARACTER.prototype.do_attack;
        CHARACTER.prototype.do_attack = function (par) {
            if (this.is_player && par && par._normal) {
                try { Q.before_attack(this, par); } catch (e) { logErr("before", e); }
            }
            return _doAttack.call(this, par);
        };

        // 2) 角色级钩子（NPC 自有同名属性会遮蔽原型上的，不受影响）
        const _onAttackOver = CHARACTER.prototype.on_attack_over;
        CHARACTER.prototype.on_attack_over = function (target, par, sh) {
            if (_onAttackOver) _onAttackOver.call(this, target, par, sh);
            if (this.is_player && par && par._normal) {
                try { Q.after_attack(this, target, par, sh); } catch (e) { logErr("after", e); }
            }
        };
        const _onDamage = CHARACTER.prototype.on_damage;
        CHARACTER.prototype.on_damage = function (from, sh) {
            if (_onDamage) _onDamage.call(this, from, sh);
            try { Q.on_damaged(this, from, sh); } catch (e) { logErr("damaged", e); }
        };
        const _onDodged = CHARACTER.prototype.on_dodged;
        CHARACTER.prototype.on_dodged = function (attacker, par) {
            if (_onDodged) _onDodged.call(this, attacker, par);
            try { Q.on_dodged(this, attacker, par); } catch (e) { logErr("dodged", e); }
        };
        const _onParried = CHARACTER.prototype.on_parried;
        CHARACTER.prototype.on_parried = function (attacker, par) {
            if (_onParried) _onParried.call(this, attacker, par);
            try { Q.on_parried(this, attacker, par); } catch (e) { logErr("parried", e); }
        };
        const _onBeginFight = CHARACTER.prototype.on_begin_fight;
        CHARACTER.prototype.on_begin_fight = function (target, type) {
            if (_onBeginFight) _onBeginFight.call(this, target, type);
            try { Q.on_begin_fight(this, target, type); } catch (e) { logErr("beginfight", e); }
        };

        // 3) 击杀：怪物倒下后结算追魂 / 归元
        const _die = MONSTER.prototype.die;
        MONSTER.prototype.die = function (killer) {
            const r = _die.call(this, killer);
            if (r !== false && killer && killer.is_player) {
                try { Q.on_kill(killer, this); } catch (e) { logErr("kill", e); }
            }
            return r;
        };

        // 4) 装备描述：带纹的器物多一行
        const _getDesc = EQUIPMENT.prototype.get_desc;
        EQUIPMENT.prototype.get_desc = function (me) {
            let s = _getDesc.call(this, me);
            const wid = Q.wensOn(this);
            if (wid) {
                const c = Q.BY_ID[wid];
                s += "\n<hiy>器纹·" + c.name + "：</hiy>" + c.eff;
            }
            return s;
        };
    }

    const _prevLoaded = WORLD.on_resource_loaded;
    WORLD.on_resource_loaded = function () {
        if (_prevLoaded) _prevLoaded();
        install();
    };
})();