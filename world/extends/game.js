/*
 * 《玄枢问天录》数值与通用战斗工具
 * 所有等级、经验、战力曲线集中在此，扩展新档位只需调整 BAL 数据。
 */
(function () {
    // 怪物标记（原引擎漏设）：困难模式强化、副本机制判定都依赖此标记
    if (typeof MONSTER !== "undefined" && !MONSTER.prototype.is_monster) MONSTER.prototype.is_monster = true;
    const STAGES = ["启灵", "凝真", "铸魂", "御虚", "合道", "问鼎", "太虚"];
    const CN = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
    const GRADE_NAME = ["根基", "绿品", "蓝品", "金品", "紫品", "橙品", "红品"];
    const GRADE_COLOR = ["wht", "hig", "hic", "hiy", "hiz", "hio", "ord"];
    const STAGE_COLOR = ["wht", "hig", "hic", "hiy", "hiz", "hio", "ord"];

    const BAL = WORLD.BAL = {
        MAX_LEVEL: 7000,          // v0.7 上限（太虚卷·太虚境）；扩档时增加并把下方 STAGE 表补齐
        MAX_SKILL_LEVEL: 7000,
        STAGES, GRADE_NAME, GRADE_COLOR,
        // 战力基准 P(L) = (1+L/100)^2.4
        power(level) { return Math.pow(1 + Math.max(0, level) / 100, 2.4); },
        // 升一级所需修为：50*(L+1)^1.5
        expNeed(level) { return Math.round(50 * Math.pow(level + 1, 1.5)); },
        _totals: [0],
        totalExp(level) {
            level = Math.max(0, Math.floor(level));
            if (level > 7000) level = 7000;
            const arr = this._totals;
            while (arr.length <= level) {
                const i = arr.length - 1;
                arr.push(arr[i] + this.expNeed(i));
            }
            return arr[level];
        },
        levelOf(exp) {
            exp = Math.max(0, exp || 0);
            let lo = 0, hi = Math.min(7000, this.MAX_LEVEL + 4000);
            while (lo < hi) {
                const mid = Math.ceil((lo + hi) / 2);
                if (this.totalExp(mid) <= exp) lo = mid; else hi = mid - 1;
            }
            return lo;
        },
        // 返回 {stage, layer, title, color}
        realm(level) {
            level = Math.max(0, Math.floor(level || 0));
            if (level <= 0) return { stage: 0, layer: 0, title: "凡骨", color: "wht" };
            if (level < 1000) {
                const layer = Math.min(10, Math.floor(level / 100) + 1);
                return { stage: 0, layer, title: "启灵" + CN[layer - 1] + "重", color: "wht" };
            }
            const stage = Math.min(STAGES.length - 1, Math.floor(level / 1000));
            const layer = Math.min(10, Math.floor((level % 1000) / 100) + 1);
            return { stage, layer, title: STAGES[stage] + "境·" + CN[layer - 1] + "重", color: STAGE_COLOR[stage] };
        },
        skillLimit(level) {
            return Math.min(this.MAX_SKILL_LEVEL, 30 + Math.floor(Math.max(0, level) * 1.05));
        },
        // 怪物基线（普通怪）。role: normal / elite / boss
        monster(level, role) {
            const P = this.power(level);
            let hp = 130 * P, gj = 17 * P, fy = 4.5 * P, mz = 10 * P, ds = 9 * P, zj = 9 * P;
            if (role === "elite") { hp *= 1.7; gj *= 1.25; }
            else if (role === "boss") { hp *= 5.2; gj *= 1.3; }
            else if (role === "lord") { hp *= 9; gj *= 1.45; }
            return {
                hp: Math.round(hp), mp: Math.round(200 * P), gj: Math.round(gj), fy: Math.round(fy),
                mz: Math.round(mz), ds: Math.round(ds), zj: Math.round(zj)
            };
        },
        // 修为/潜能源自副本 area.exp；困难 ×1.6，组队 ×1.2
        diffExpMul: 1.6,
        multiExpMul: 1.2,
        // 进阶消耗（悟道石）
        jinjieCost: { 2: 5, 3: 12, 4: 25, 5: 40, 6: 90 },
        jinjieLevel: { 2: 200, 3: 400, 4: 650, 5: 850, 6: 2200 }, // v0.4 起 6 阶（红品）门槛 2200 级 / 90 石
        jinjieSkillLv: 600,
        // 突破节点
        tupoNodes: [100, 300, 500, 700, 900, 1000, 1100, 1300, 1500, 1700, 1900, 2000, 2100, 2300, 2500, 2700, 2900, 3000, 3100, 3300, 3500, 3700, 3900, 4000, 4100, 4300, 4500, 4700, 4900, 5000, 5100, 5300, 5500, 5700, 5900, 6000, 6100, 6300, 6500, 6700, 6900, 7000],
        wudaoNames: { feng: "锋", gu: "固", ji: "疾", ming: "明", yan: "衍", shi: "势" }
    };

    WORLD.BAL.gradeName = function (grade) { return GRADE_NAME[grade] || GRADE_NAME[0]; };

    // ---- 通用战斗辅助 ----
    const C = WORLD.COMBAT = {
        r(v) { return Math.max(1, Math.round(v)); },
        // 一次攻击：opts 直接透传给 do_attack；gj/mz 可由 mult 放大
        hit(me, target, opts) {
            opts = opts || {};
            const par = Object.assign({ target, gj: me.gj, mz: me.mz }, opts);
            if (opts.mult) par.gj = me.gj * opts.mult;
            delete par.mult;
            if (target && target.hp > 0) return me.do_attack(par);
            return 0;
        },
        // 多段攻击
        hits(me, target, n, opts, cb) {
            let sum = 0;
            for (let i = 0; i < n; i++) {
                if (!target || target.hp <= 0) break;
                if (cb) cb(i, n);
                const o = Object.assign({}, typeof opts === "function" ? opts(i) : opts);
                sum += C.hit(me, target, o);
            }
            return sum;
        },
        finish(me, target) {
            if (me && me.fight_type) {
                if (target) me.end_attack(target); else me.end_fight();
            }
        },
        // 给目标上 DoT：每 5 秒一次，共 count 次
        dot(target, from, opt) {
            if (!target || target.hp <= 0) return;
            const dmg = Math.max(1, Math.round(opt.dmg || 0));
            target.add_status({
                id: opt.id, name: opt.name || opt.id, downside: true,
                desc: opt.desc || "",
                duration: opt.every || 5000, duration_count: opt.count || 3,
                is_miss: opt.is_miss, is_busy: opt.is_busy, is_faint: opt.is_faint, is_rash: opt.is_rash,
                start_msg: opt.start_msg, finish_msg: opt.finish_msg,
                no_diff: opt.no_diff,
                prop: opt.prop,
                override: opt.override, max_count: opt.max_count, count: opt.count_ || 1,
                on_interval(target2, n) {
                    if (!target2 || target2.hp <= 0) return;
                    if (opt.on_tick) opt.on_tick(target2, n, from);
                    const d = typeof opt.dmg === "function" ? opt.dmg(n) : dmg;
                    if (d > 0) {
                        target2.send_room((opt.tick_msg || "<hir>$N身上" + (opt.name || "伤势") + "发作，又添新伤。</hir>"), from);
                        target2.damage2(d, from);
                        if (target2.hp <= 0) C.killCheck(from, target2);
                    }
                }
            });
        },
        // 外部伤害后收尾（击杀检查）
        killCheck(from, target) {
            if (!target || target.hp > 0) return;
            if (from && from.end_attack && from.fight_type) {
                from.end_attack(target);
            } else if (target.die) {
                target.die(from);
                target.end_fight && target.end_fight();
            }
        },
        stack(target, sid, name, max, opt) {
            if (!target || target.hp <= 0) return;
            target.add_status(Object.assign({
                id: sid, name, override: 1, count: 1, max_count: max, duration: 9000, downside: true,
                desc: opt && opt.desc || ""
            }, opt || {}));
        },
        count(target, sid) { return target ? target.query_status(sid) : 0; },
        // 消耗层数
        consume(target, sid) {
            const n = target.query_status(sid);
            if (n > 0) target.remove_status(sid, true);
            return n;
        },
        // 取走层数（与 consume 同义，内容侧两种写法都有）
        take(target, sid) { return this.consume(target, sid); },
        heal(me, v) { if (me && me.hp > 0) return me.do_recover(Math.round(v)); return 0; },
        mp(me, v) { if (me) me.add_mp(Math.round(v)); },
        selfStack(me, sid, name, max, opt) {
            if (!me) return;
            me.add_status(Object.assign({
                id: sid, name, override: 1, count: 1, max_count: max, duration: 9000, desc: ""
            }, opt || {}));
        },
        // 自用增益（可叠加刷新）：duration 毫秒
        buff(me, sid, name, ms, prop, opt) {
            me.add_status(Object.assign({
                id: sid, name, duration: ms, prop, desc: (opt && opt.desc) || name,
                start_msg: opt && opt.start_msg, finish_msg: opt && opt.finish_msg,
                replace: true, override: 2
            }, opt || {}));
        },
        // 给目标上减益：duration 毫秒
        debuff(target, sid, name, ms, prop, opt) {
            if (!target || target.hp <= 0) return;
            target.add_status(Object.assign({
                id: sid, name, duration: ms, prop, downside: true, no_diff: true, override: 2,
                desc: (opt && opt.desc) || name,
                start_msg: opt && opt.start_msg, finish_msg: opt && opt.finish_msg
            }, opt || {}));
        },
        log(me, msg) { me && me.send_room && me.send_room(msg); },
        pct(cur, max) { return max > 0 ? cur * 100 / max : 0; }
    };

    // ---- 属性叠加：悟道点 & 绝招增伤 ----
    const _orig_query_prop = CHARACTER.prototype.query_prop;
    CHARACTER.prototype.query_prop = function (key) {
        let v = _orig_query_prop.call(this, key);
        if (this.query_temp && this.is_player) {
            if (key === "gj_per") v += (this.query_temp("wudao_feng", 0) || 0) * 3;
            else if (key === "fy_per") v += (this.query_temp("wudao_gu", 0) || 0) * 3;
            else if (key === "hp_per") v += (this.query_temp("wudao_gu", 0) || 0) * 3;
            else if (key === "ds_per") v += (this.query_temp("wudao_ji", 0) || 0) * 4;
            else if (key === "mz_per") v += (this.query_temp("wudao_ji", 0) || 0) * 2;
            else if (key === "study_per") v += (this.query_temp("wudao_ming", 0) || 0) * 5;
            else if (key === "exp_per") v += (this.query_temp("wudao_ming", 0) || 0) * 2;
            else if (key === "mp_per") v += (this.query_temp("wudao_yan", 0) || 0) * 4;
            else if (key === "pfm_per") v += (this.query_temp("wudao_yan", 0) || 0) * 1;
            else if (key === "bj_per") v += (this.query_temp("wudao_shi", 0) || 0) * 1;
            else if (key === "add_bjsh_per") v += (this.query_temp("wudao_shi", 0) || 0) * 3;
            // 玄枢盘（v0.8）：枢印基础 ×（本命共鸣×2） + 同系共鸣 + 三才和鸣
            if (WORLD.GOUJI && WORLD.GOUJI.propOf) v += WORLD.GOUJI.propOf(this, key);
        }
        return v;
    };

    // ---- 复活点默认值 ----
    ROOM.prototype.query_recover_room = function () {
        let area = this.parent;
        while (area) {
            if (area.recover_room) return area.recover_room;
            area = area.parent;
        }
        return "qingwu/zhenkou";
    };

    // ---- 副本难度：困难模式怪物强化 ----
    ROOM.prototype.set_difficulty = function (type) {
        this.diff_type = type;
        for (let i = this.items.length - 1; i >= 0; i--) {
            let obj = this.items[i];
            if (obj.is_monster && obj.set_difficulty) obj.set_difficulty(type);
        }
        if (this.on_set_difficulty) this.on_set_difficulty(type);
    };
    CHARACTER.prototype.set_difficulty = function (type) {
        if (!type || this.diff_scaled) return;
        this.diff_scaled = type;
        if (type === 1) {
            this.max_hp = Math.round(this.max_hp * 1.8);
            this.hp = this.max_hp;
            let p = this.prop || {};
            for (let k of ["gj", "fy", "mz", "ds", "zj"]) {
                if (p[k] != null) p[k] = Math.round(p[k] * 1.4);
            }
            if (this.power_lv) this.power_lv = this.power_lv; // 经验由 area 统一结算
            this.recount && this.recount();
            this.hp = this.max_hp;
        }
    };
})();