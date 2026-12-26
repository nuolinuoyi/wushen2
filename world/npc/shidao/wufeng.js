/* 试道碑·无锋碑 —— 道影·无锋客（剑）。藏锋→出鞘：先以暴击压人，每三击一记回锋；半血以下剑出无锋。 */
this.inherits(MONSTER);
this.set({
    name: "道影·无锋客", gender: 1, score: 0,
    desc: "碑影里走出一个人，怀里横抱着一柄连鞘的剑。那剑鞘旧得发乌，边角磨出了木色，剑柄上缠布被手汗浸得发亮——他却始终没有拔它，只用拇指一下一下摩挲着鞘口，像在数还剩几口气。"
});
WORLD.XZ.monster(this, 300, "normal");

this.init_trial = function (lv) {
    this.trial_id = "wufeng";
    this.trial_lv = lv = Math.max(1, lv || 300);
    this.score = 0;
    this.chuqiao = false;
    this.wufeng_n = 0;
    WORLD.XZ.monster(this, lv, "normal", { hp_mul: 5.0, gj_mul: 1.14, ds_mul: 1.05 });
    this.skills = {};
    this.skill_map(
        ["force", lv], ["parry", lv], ["dodge", lv], ["sword", lv],
        ["tingxue_xijian_jue", lv, "sword"], ["taiwei_qingxin", lv, "force"],
        ["qingyuan_shouxin_jue", lv, "parry"], ["youying_bu", lv, "dodge"]
    );
    this.recount();
    WORLD.XZ.buff(this, "xz_sd_cangfeng", "藏锋", 999999, { gj_per: 10, bj_per: 12 }, "藏锋：剑在匣中，锋芒内敛——伤害 +10%、暴击 +12%");
    this.hp = this.max_hp; this.mp = this.max_mp;
    this.send_room("<hir>碑影一动，无锋客自石纹里跬步走出，鞘中长剑嗡然轻鸣，却仍不肯出鞘。</hir>");
};

/* 每第 3 次命中：剑势不停，贴剑背滑出一记「回锋」追击 */
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0 || !(sh > 0)) return;
    this.wufeng_n = (this.wufeng_n || 0) + 1;
    if (this.wufeng_n % 3 === 0) {
        target.send_room("<hir>无锋客前一剑的余劲尚未散尽，后一剑已贴着剑背滑出——「回锋」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.1), this);
        WORLD.COMBAT.killCheck(this, target);
    }
};

/* 半血：藏锋碎，剑出鞘 */
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.chuqiao && this.hp <= this.max_hp * 0.5) {
        this.chuqiao = true;
        this.remove_status("xz_sd_cangfeng", true);
        this.send_room("<hio>无锋客忽然停手，低头看了一眼鞘口。他握了这么多年的剑，在这一息里褪尽了锈与钝——鞘落在地上，声音很轻：「藏了这么久，也该让你见见刃了。」</hio>");
        WORLD.XZ.buff(this, "xz_sd_chuqiao", "出鞘", 999999, { gj_per: 18, add_bjsh_per: 25, gjsd_per: 18 }, "出鞘：藏锋已碎，剑出无回——伤害 +18%、暴伤 +25%、攻速 +18%");
    }
};

this.on_die = function (killer) {
    WORLD.SHIDAO && WORLD.SHIDAO.finish(this, killer);
};