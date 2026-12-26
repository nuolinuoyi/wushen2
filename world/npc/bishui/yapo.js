/* 守钟人·哑婆 —— 碧水沉钟首领：吞声（封招）、三响钟（全体震伤）、回钟（半血自护）。 */
this.inherits(MONSTER);
this.set({
    name: "守钟人·哑婆", gender: 2, score: 38,
    desc: "钟心正中悬着一口三丈巨钟，钟口朝下，钟身上密密麻麻铸满了无人认得的铭文。钟旁盘腿坐着一位佝偻的老妪，青布包头，膝上横着一截磨得发亮的撞钟杵。她听见你来，缓缓抬头，张开嘴——没有声音；可你清楚地「听」见那三个字在你脑子里响了一下：看、钟、去。"
});
WORLD.XZ.monster(this, 1430, "boss");
this.skill_map(["force", 1430], ["club", 1400], ["parry", 1400], ["taiwei_zuowang_jing", 1430, "force"], ["qingtian_zhenyue_gun", 1430, "club"], ["dinghai_hunyuan_gun", 1430, "club"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_yapo", "守钟", 999999, { diff_sh: 18, zj_per: 15 }, "守钟：哑婆以残躯抵钟，减伤+18%、招架+15%");
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.zhong_n = (this.zhong_n || 0) + 1;
    if (this.zhong_n % 4 === 0) {
        target.add_status({ id: "seal_pfm", name: "吞声", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被钟声吞去了声音：4.5秒内无法施展绝招", start_msg: "$n张了张嘴，却发不出半点声响——连带着，招式也提不起来了。" });
        target.send_room("<hir>哑婆把撞钟杵往钟沿上轻轻一磕，一声听不见的钟响扫过，$N只觉喉咙一紧，竟连呼吸声都吞了回去。</hir>", this);
    }
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.sanxiang && this.hp <= this.max_hp * 0.5) {
        this.sanxiang = true;
        const env = this.environment;
        this.send_room("<hir>哑婆站起身，抡起撞钟杵，朝着巨钟撞了第一下。听不见声——可整片湖底都跟着晃了一晃，第二下，第三下，一下重过一下！</hir>");
        this.add_status({
            id: "xz_sanxiang", name: "三响钟", duration: 3000, duration_count: 3, no_diff: true, downside: true,
            desc: "三响钟：每 3 秒震伤在场所有人生灵",
            on_interval: function (me2) {
                if (!env) return;
                for (let it of env.items.slice()) {
                    if (it.is_player && it.hp > 0) {
                        it.send_room("<hir>钟声虽哑，余震却像一只巨手拍在$N心口上，$N眼前猛地一黑！</hir>");
                        it.damage2(Math.round(me2.gj * 0.75), me2);
                        WORLD.COMBAT.killCheck(me2, it);
                    }
                }
            }
        });
    }
};
this.set_drop(
    { obj: "res/chenzhong_tong", min: 3, max: 5, odds: 10000 },
    { obj: "eq/bishui/gun", min: 1, max: 1, odds: 1600 },
    { obj: "eq/bishui/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/bishui/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/bishui/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#suoyue_qiankun_suo", min: 1, max: 1, odds: 500 },
    { obj: "book/book#dinghai_hunyuan_gun", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 2, max: 3, odds: 10000 },
    { obj: "st/xuanjing", min: 110, max: 150, odds: 4000 },
    { obj: "wen/fanwan", min: 1, max: 1, odds: 1000 }
);
