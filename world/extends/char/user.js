/*
 * 玩家扩展：重算、道行等级体系（0–6000+ 连续数值）、经验与升级奖励
 */
USER.prototype.recount = function () {
    this.max_hp = parseInt(this.con * 5 + (this.max_mp * this.query_force_rad()
        + this.query_prop("max_hp") + this.query_prop("con") * this.con) * (100 + this.query_prop("hp_per")) / 100);

    if (this.hp > this.max_hp) this.hp = this.max_hp;

    this.gjsd = 4000 - this.query_prop("gjsd");
    if (this.gjsd > 500) {
        this.gjsd = parseInt(this.gjsd - (this.gjsd * this.query_prop("gjsd_per") / 100));
        if (this.gjsd < 500) this.gjsd = 500;
    } else {
        this.gjsd = 500;
    }

    this.gj = parseInt(this.str + (this.query_prop("gj") + this.query_prop("str") * this.str / 10) * (100 + this.query_prop("gj_per")) / 100);
    this.fy = parseInt(((this.str + this.con) / 10 + this.query_prop("fy") + this.query_prop("con") * this.con / 10) * (100 + this.query_prop("fy_per")) / 100);
    this.mz = parseInt((this.dex / 2 + this.query_prop("mz")) * (100 + this.query_prop("mz_per")) / 100);
    this.ds = parseInt((this.dex / 2 + this.query_prop("ds") + this.query_prop("dex") * this.dex / 10) * (100 + this.query_prop("ds_per")) / 100);
    if (this.dodge_skill && this.dodge_skill.on_recount_dodge) {
        this.ds += this.dodge_skill.on_recount_dodge(this);
    }
    this.zj = parseInt((this.str / 2 + this.query_prop("zj") + this.query_prop("str") * this.str / 10) * (100 + this.query_prop("zj_per")) / 100);
    if (this.parry_skill && this.parry_skill.on_recount_parry) {
        this.zj += this.parry_skill.on_recount_parry(this);
    }
    this.bj = parseInt(this.dex / 10 + this.query_prop("bj_per"));
    this.diff_sh_per = this.query_prop('diff_sh_per');
    this.diff_fy_per = this.query_prop('diff_fy_per');
};

// 悟道/加成后的经验修正
USER.prototype.query_exp_mul = function () {
    let mul = 1 + (this.query_prop("exp_per") || 0) / 100;
    // 突破：每越过一个问心节点而未通过试炼，全局修为 -20%
    let node = 0;
    for (let n of WORLD.BAL.tupoNodes) {
        if (this.level >= n && !this.query_temp("tupo_ok_" + n, 0)) node++;
    }
    if (node > 0) mul *= Math.pow(0.8, Math.min(node, 3));
    return mul;
};

USER.prototype.add_exp = function (exp, pot, money) {
    if (exp) {
        exp = Math.max(0, Math.round(exp * this.query_exp_mul()));
        exp += this.query_temp("exp_up", 0) || 0;
    }
    if (pot) pot += this.query_temp("pot_up", 0) || 0;
    var str = ["<hig>你获得了"];
    if (exp) {
        this.exp += exp;
        str.push(exp);
        str.push("点修为");
    }
    if (pot) {
        this.pot += pot;
        if (exp) str.push("，");
        str.push(pot);
        str.push("点潜能");
    }
    if (money) {
        this.money += money;
        if (exp || pot) str.push("，");
        str.push(UTIL.moneyToStr(money));
    }
    if (str.length === 1) return;
    str.push("。</hig>");
    this.send(str.join(""));
    if (exp) this.check_level_up();
};

USER.prototype.add_exp_silent = function (exp, pot) {
    if (exp) { exp = Math.max(0, Math.round(exp * this.query_exp_mul())); this.exp += exp; }
    if (pot) this.pot += pot;
    if (exp) this.check_level_up(true);
};

USER.prototype.check_level_up = function (silent) {
    const BAL = WORLD.BAL;
    if (!this.exp) this.exp = 0;
    let target = BAL.levelOf(this.exp);
    if (target > BAL.MAX_LEVEL) target = BAL.MAX_LEVEL;
    if (target < (this.level || 0)) target = this.level || 0; // 不降级
    if (target <= (this.level || 0)) return;
    this.level = this.level || 0;
    let oldRealm = BAL.realm(this.level).title;
    while (this.level < target) {
        this.level++;
        this.str += 1; this.con += 1; this.dex += 1; this.int += 1;
        if (this.level % 10 === 0) {
            this.add_temp("fenpei", 1);
        }
        if (this.level % 100 === 0) {
            this.add_temp("wudao_pt", 1);
            this.notify("<hiy>你已臻「" + BAL.realm(this.level).title + "」，获得 1 点悟道点（命令 wudao 查看）。</hiy>");
        }
        if (BAL.tupoNodes.indexOf(this.level) > -1) {
            this.notify("<hir>道行至此，心魔自生——速去叩玄台（青芜镇）以 tupo 开启问心试炼，否则修为将受阻。</hir>");
        }
        this.limit_mp = Math.max(this.limit_mp || 0, 600 + Math.floor(this.level * 25));
    }
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.color_name = null;
    this.recount();
    let newRealm = BAL.realm(this.level).title;
    if (!silent || oldRealm !== newRealm) {
        this.notify("<hiy>道行精进，你已踏入「" + newRealm + "」（Lv." + this.level + "）。</hiy>");
    }
    if (this.environment && this.environment.item_changed) this.environment.item_changed(this, true);
    this.send(`{type:"levelup",level:${this.level}}`);
    return true;
};

// 兼容旧接口
USER.prototype.level_up = function () { return this.check_level_up(); };

USER.prototype.skill_limit = function () {
    return WORLD.BAL.skillLimit(this.level || 0);
};
USER.prototype.query_jclimit = function () {
    return 200 + Math.floor((this.level || 0) / 100) * 10;
};
USER.prototype.get_level_desc = function () {
    const r = WORLD.BAL.realm(this.level || 0);
    return "<" + r.color + ">" + r.title + "</" + r.color + ">";
};
USER.prototype.get_level_color = function () {
    return WORLD.BAL.realm(this.level || 0).color;
};
USER.prototype.long_name = function () {
    if (!this.color_name) {
        var cc = this.get_level_color();
        var str = [];
        if (cc) str.push("<", cc, ">");
        if (this.title) str.push(this.title, " ");
        if ((this.level || 0) > 0) str.push(WORLD.BAL.realm(this.level).title, " ");
        str.push(this.name);
        if (cc) str.push("</", cc, ">");
        this.color_name = str.join("");
        this.commands_json = null;
    }
    return this.color_name + this.get_state();
};

USER.prototype.is_team = function (p) {
    if (!p || !p.team) return;
    return this.team == p.team;
};
USER.prototype.query_teamid = function () {
    if (this.team) return this.team.id;
    return this.id;
};
USER.prototype.can_trans = function () {
    if (!this.environment) return true;
    if (this.environment.is_fb()) return this.notify_fail("你现在正在副本区域。");
    if (this.environment.parent.on_leave && this.environment.parent.on_leave(this) == false) return false;
    return true;
};
USER.prototype.query_bool = function (key, index) {
    let step = parseInt(index / 32);
    if (step > 0) key = key.toString() + step.toString();
    let num = this.query_temp(key, 0);
    if (!num) return false;
    let bit = index % 32;
    return (num & (1 << bit)) !== 0;
};
USER.prototype.set_bool = function (key, index, value, time) {
    let step = parseInt(index / 32);
    if (step > 0) key = key.toString() + step.toString();
    let num = this.query_temp(key, 0);
    let bit = index % 32;
    if (value) this.set_temp(key, num | (1 << bit), time);
    else this.set_temp(key, num & ~(1 << bit), time);
};
USER.prototype.expend_jingli = function (val) {
    if (val > 0 && this.query_jingli() >= val) {
        var expend = this.query_temp("ex_jl", 0);
        if (expend >= 200) {
            var add = this.query_temp("ad_jl", 0);
            if (add < val) return false;
            this.add_temp("ad_jl", -val);
        } else {
            if (expend + val > 200) {
                this.set_temp("ex_jl", 200, UTIL.diff_time());
                val = val - (200 - expend);
                this.add_temp("ad_jl", -val);
            } else {
                this.add_temp("ex_jl", val, UTIL.diff_time());
            }
        }
        return true;
    }
    return false;
};
USER.prototype.query_age = function () {
    var dt = Date.now() - this.reg_time * 60000;
    return 16 + dt / 86400000 / 12 - this.query_prop("age") - this.query_temp("age", 0);
};
FOLLOWER.prototype.remove_obj = USER.prototype.remove_obj;
FOLLOWER.prototype.recount = USER.prototype.recount;
FOLLOWER.prototype.items_changed = USER.prototype.items_changed;
FOLLOWER.prototype.send_commands = USER.prototype.send_commands;

// 登录后同步一次等级（兼容旧存档/离线经验）
(function () {
    const _orig = USER.prototype.do_login;
    USER.prototype.do_login = function () {
        _orig.call(this);
        if (!this.level) this.level = 0;
        this.check_level_up(true);
        this.recount();
    };
})();