/* 血莲妖母 —— 幽泉血莲池首领：吸血；血莲复苏（需先毁莲心，否则回血）；毒池持续伤害。 */
this.inherits(MONSTER);
this.set({
    name: "血莲妖母", gender: 2, score: 28,
    desc: "她躺在莲瓣铺成的软榻上，身段像是用千万条莲茎细细织就的，皮肤泛着湿润的暗红。她的面孔是一朵倒开的血莲，莲瓣一层层地舒着，花心里那两只眼睛缓缓睁开时，带着一种极缓慢的、近乎慈悲的倦意。她抬手掩唇，指尖滴下的露水落在血池里，池中便开出一圈新的莲。"
});
WORLD.XZ.monster(this, 800, "boss");
this.skill_map(["bite", 800], ["parry", 760], ["dodge", 760], ["force", 750], ["unarmed", 800], ["youquan_shihun_zhua", 800, "unarmed"], ["huxiao_shihun", 800, "bite"], ["taotie_tuntian_shi", 760, "bite"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "lianxin", "莲心不灭", 999999, { recover_per: 0 }, "莲心未毁：血莲妖母每回合自行回复气血，须先以绝招/技能伤害击破莲心（累计 3 次命中莲心）方可阻断");
    this.lianxin_hits = 0;
    this.lianxin_broken = false;
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0 || sh <= 0) return;
    if (Math.random() < 0.5) {
        let h = Math.round(sh * 0.6);
        this.do_recover(h);
        target.send_room("<hir>血莲妖母腕上的莲茎刺入地下，又自你影子里钻出，掠走了一缕血——她以血养莲！</hir>", this);
        WORLD.COMBAT.dot(target, this, { id: "du_chi", name: "毒池", dmg: Math.round(this.gj * 0.45), count: 3, every: 4500, desc: "血池毒雾侵入经脉" });
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0) return;
    if (!this.lianxin_broken) {
        this.lianxin_hits = (this.lianxin_hits || 0) + 1;
        if (this.lianxin_hits >= 3) {
            this.lianxin_broken = true;
            this.remove_status("lianxin", true);
            this.send_room("<hig>你连击莲心三下，莲心里的那点妖光「噗」地灭了——莲心已毁，她再也无法自愈！</hig>", from);
            WORLD.XZ.debuff(this, "lianxin_broken", "莲心碎裂", 999999, { fy_per: -20 }, "莲心已毁：防御下降 20%");
            return;
        }
    }
    if (this.lianxin_broken) {
        // 莲心碎后约每三息回一点血
        if (!this.tick_hooked) {
            this.tick_hooked = true;
            this.add_status({
                id: "xuechi_hui", name: "血池养身", duration: 3000, duration_count: 99, no_diff: true, downside: true,
                desc: "血池仍在慢慢滋养她",
                on_interval: function (me2) { if (me2.hp > 0 && me2.hp < me2.max_hp) me2.do_recover(Math.round(me2.max_hp * 0.02)); }
            });
        }
    }
    if (!this.half && this.hp <= this.max_hp * 0.5) {
        this.half = true;
        this.send_room("<hir>血莲妖母忽然坐起身，满池血莲一齐转向了你，无数道血水自池面升起，如蛇般盘绕而来！</hir>");
        const env = this.environment;
        if (env) for (let it of env.items.slice()) if (it.is_player && it.hp > 0) {
            it.damage2(Math.round(this.gj * 1.2), this);
            WORLD.COMBAT.killCheck(this, it);
        }
    }
};
this.set_drop(
    { obj: "res/xuelian_zi", min: 3, max: 5, odds: 10000 },
    { obj: "eq/xuelian/suo", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuelian/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/xuelian/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/xuelian/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#jiuyou_shihun_dian", min: 1, max: 1, odds: 700 },
    { obj: "book/book#youquan_fuling_suo", min: 1, max: 1, odds: 700 },
    { obj: "book/book#jiuyou_chanhun_suo", min: 1, max: 1, odds: 600 },
    { obj: "book/book#canyue_shixin_dao", min: 1, max: 1, odds: 600 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 10000 },
    { obj: "wen/shuangren", min: 1, max: 1, odds: 1200 }
);
