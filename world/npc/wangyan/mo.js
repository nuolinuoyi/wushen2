/* 忘言主·默 —— 忘言首领：坐在忘言心无字石上的人；他早已不说，也不听，只是坐在这里，替人把满肚子的话一字一字咽回去。 */
this.inherits(MONSTER);
this.set({
    name: "忘言主·默", gender: 1, score: 38,
    desc: "无字石上坐着一个人，看不出年纪，也看不出悲喜，一双手平放在膝上，掌心朝上，空空如也。他面前什么都没有，没有经，没有花，也没有酒；风吹过他衣角，衣角不动，风吹过他眉眼，眉眼也不动。你踏上石下那一圈水，他才缓缓睁眼，看着你，看了很久，然后把一只空着的手朝你抬了抬——那手势的意思，你竟一看就懂了：不急，坐下。想说的话，说不出的，就咽回去。"
});
WORLD.XZ.monster(this, 4790, "boss");
this.skill_map(["force", 4790], ["parry", 4750], ["unarmed", 4750], ["club", 4750], ["taiqing_ningxi_jing", 4790, "force"], ["nianhua_yixiao_zhang", 4790, "unarmed"], ["dangtou_banghe_gun", 4790, "club"], ["taishang_buzheng_jing", 4780, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_zhishui", "止水", 999999, { fy_per: 24, ds_per: 20, diff_sh_per: 12 }, "止水：心如止水，防御、闪避、减伤俱升");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.wangyan_shen && this.hp <= this.max_hp * 0.6) {
        this.wangyan_shen = true;
        this.remove_status("xz_zhishui", true);
        this.send_room("<hio>忘言主·默把双手一翻，十指结成一个极静的手印，整座灰白世界里所有浮着的字一齐落了下去：「忘言。」刹那间四下无声无息，只剩一种沉沉的压力往下坠——</hio>");
        WORLD.XZ.buff(this, "xz_wangyan", "忘言", 999999, { gj_per: 26, bj_per: 22, gjsd_per: 18 }, "忘言：言语俱寂，出手如默雷，攻+/暴+/速+");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_seal_pfm", name: "封招", duration: 3000, is_busy: true, no_diff: true, override: 2, start_msg: "$n忽然发现自己想喊一声都喊不出，招式到了嘴边，竟全堵住了！", desc: "忘言：绝招暂时封住" });
                it.add_status({ id: "xz_shiyu", name: "失语", duration: 6000, downside: true, no_diff: true, override: 2, desc: "一句话也说不出，连气都提不匀：命中、速度下降", prop: { mz_per: -16, gjsd_per: -12 }, start_msg: "$n张了张嘴，喉咙里发不出半点声响，气息闷在胸口，浑身都慢了半拍。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.yankou_n = (this.yankou_n || 0) + 1;
    if (this.yankou_n % 3 === 0) {
        target.send_room("<hir>忘言主·默五指并拢，轻轻按在$N唇上，像替谁把一声惊呼按回喉咙里——「掩口」！</hir>", this);
        target.damage2(Math.round(this.gj * 1.31), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) {
            WORLD.COMBAT.dot(target, this, { id: "xz_ya_dot", name: "哑", dmg: Math.round(this.gj * 0.32), count: 2, every: 5000, desc: "被按住的唇边渗出腥甜，喉头一阵发紧，气也提不上来", tick_msg: "<hir>$N喉头又一阵发紧，被按住的地方泛起腥甜，一口气闷在胸口上不来。</hir>" });
        }
    }
};
this.set_drop(
    { obj: "res/wuzi_shi", min: 4, max: 6, odds: 10000 },
    { obj: "eq/wangyan/bang", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wangyan/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/wangyan/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/wangyan/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#dangtou_banghe_gun", min: 1, max: 1, odds: 350 },
    { obj: "book/book#nianhua_yixiao_zhang", min: 1, max: 1, odds: 350 },
    { obj: "st/wudaoshi", min: 4, max: 6, odds: 10000 },
    { obj: "st/xuanjing", min: 400, max: 520, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
