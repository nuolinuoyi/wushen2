/*
 * 《玄枢问天录》公共工具：怪物装配 / 绝招常用动作 / 副本经验 / 秘籍估值
 */
(function () {
    const C = new Proxy({}, { get: (_, k) => WORLD.COMBAT[k] });
    const XZ = WORLD.XZ = {
        // 按等级曲线给怪物注入四维与气血
        monster(npc, level, role, opt) {
            opt = opt || {};
            const m = WORLD.BAL.monster(level, role);
            npc.mlevel = level;
            npc.max_hp = npc.hp = Math.round(m.hp * (opt.hp_mul || 1));
            npc.max_mp = npc.mp = Math.round(m.mp * (opt.mp_mul || 1));
            npc.str = 10; npc.con = 10; npc.dex = 10; npc.int = 10;
            npc.prop = Object.assign(npc.prop || {}, {
                gj: Math.max(0, Math.round(m.gj * (opt.gj_mul || 1)) - 10),
                fy: Math.max(0, Math.round(m.fy * (opt.fy_mul || 1)) - 2),
                mz: Math.max(0, Math.round(m.mz * (opt.mz_mul || 1)) - 5),
                ds: Math.max(0, Math.round(m.ds * (opt.ds_mul || 1)) - 5),
                zj: Math.max(0, Math.round(m.zj * (opt.zj_mul || 1)) - 5)
            }, opt.prop || {});
        },
        // 自身叠层资源（可刷新，上限 max）
        gain(me, sid, name, max, desc) {
            C.selfStack(me, sid, name, max, { desc: desc || name, duration: 10000 });
            return C.count(me, sid);
        },
        // 取走自身全部层数
        take(me, sid) {
            let n = C.count(me, sid);
            if (n > 0) me.remove_status(sid, true);
            return n;
        },
        // 给目标叠负面层数（可刷新，不掉 prop）
        mark(target, sid, name, max, desc, prop) {
            if (!target || target.hp <= 0) return;
            target.add_status({
                id: sid, name, override: 1, count: 1, max_count: max, duration: 10000,
                downside: true, desc: desc || name, prop
            });
            return target.query_status(sid);
        },
        // 给自己加临时增益（覆盖刷新）
        buff(me, sid, name, ms, prop, desc) {
            C.buff(me, sid, name, ms, prop, { desc: desc || name });
        },
        // 给目标上减益（覆盖刷新）
        debuff(target, sid, name, ms, prop, desc) {
            C.debuff(target, sid, name, ms, prop, { desc: desc || name });
        },
        // 当前战斗中的所有敌人
        // 持续伤害（与 COMBAT.dot 同义，内容侧两种写法都有）
        dot(target, from, opt) { return C.dot(target, from, opt); },
        enemies(me, max) {
            let arr = [];
            if (me.enemy) {
                for (let e of me.enemy) {
                    if (e && e.hp > 0 && e.environment === me.environment && e.fight_type && arr.indexOf(e) < 0) arr.push(e);
                }
            }
            let t = me.query_enemy && me.query_enemy();
            if (t && t.hp > 0 && arr.indexOf(t) < 0) arr.unshift(t);
            return arr.slice(0, max || 4);
        }
    };
    // 副本经验：以 area.exp 为准（不再用 1000+n*100）
    AREA.prototype.query_exp = function () {
        return this.exp || 1000;
    };
    // ---- 受击/回血钩子：反伤、免疫一次伤害、免死、禁疗 ----
    const _origDamage = CHARACTER.prototype.damage;
    CHARACTER.prototype.damage = function (sh, from, diff_fy) {
        if (sh > 0 && this.query_temp && this.query_temp("immune_hit")) {
            this.remove_temp("immune_hit");
            this.send_room("<hiw>$N周身玄光一闪，将这一击凭空化去。</hiw>", from);
            return 0;
        }
        const dealt = _origDamage.call(this, sh, from, diff_fy);
        if (dealt > 0 && from && from.hp > 0 && this.query_temp) {
            const rf = this.query_temp("reflect");
            if (rf && from.environment === this.environment) {
                // v0.8 修复：容错百分数与小数两种写法（部分首领写 pct: 18 意为 18%，旧代码按 1800% 反伤）
                let ratio = Number(rf.pct) || 0;
                if (ratio > 1) ratio = ratio / 100;
                let back = Math.round(dealt * ratio);
                if (back > 0) {
                    if (rf.id) this.remove_status(rf.id, true);
                    this.send_room("<hiy>$N护体玄光反震，" + (from.name || "对方") + "吃了一记反噬！</hiy>", from);
                    from.damage2(back, this);
                    if (from.hp <= 0) WORLD.COMBAT.killCheck(this, from);
                }
            }
        }
        return dealt;
    };
    const _origAddHp = CHARACTER.prototype.add_hp;
    CHARACTER.prototype.add_hp = function (v) {
        if (v > 0 && this.query_status && this.query_status("heal_ban") > 0) return 0;
        if (v < 0 && this.hp + v <= 0 && this.query_temp) {
            const ud = this.query_temp("undying");
            if (ud) {
                this.remove_temp("undying");
                if (ud.id) this.remove_status(ud.id, true);
                const h = Math.max(1, Math.round(this.max_hp * (ud.ratio || 0.35)));
                this.hp = 0;
                _origAddHp.call(this, h);
                this.send_room("<hio>$N" + (ud.msg || "强行提住一口真元，硬生生从黄泉路上挣了回来！") + "</hio>");
                return 0;
            }
        }
        return _origAddHp.call(this, v);
    };
    WORLD.on_resource_loaded = (function (orig) {
        return function () {
            WORLD.DATA.book_values = [500, 2000, 8000, 30000, 120000, 400000, 2000000];
            if (orig) orig();
        };
    })(WORLD.on_resource_loaded);
})();
