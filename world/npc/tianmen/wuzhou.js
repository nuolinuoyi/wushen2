/* 无舟客·济 —— 天门渡首领：不撑篙、不摇橹，只问一句「你要去哪里」。答不上来的，都得留下替他撑一段渡。 */
this.inherits(MONSTER);
this.set({
    name: "无舟客·济", gender: 1, score: 38,
    desc: "河心渡的尽头站着一个披蓑衣的人，蓑衣上滴水不沾，脚下那片水面平得像一块青石。他没有船，也没有篙，双手拢在袖里，只微微侧着头看你走上来。等你站定了，他才慢慢抬眼，声音不高，却像是贴着水面一直传到了对岸：「渡河的，先答我一句——你要去哪里？」"
});
WORLD.XZ.monster(this, 2140, "boss");
this.skill_map(["force", 2140], ["parry", 2100], ["staff", 2100], ["taiqing_ningxi_jing", 2140, "force"], ["tiaoyue_fenyun_qiang", 2140, "staff"], ["qingyuan_shouxin_jue", 2140, "parry"]);
this.on_begin_fight = function () {
    WORLD.XZ.buff(this, "xz_dujin", "渡津", 999999, { ds_per: 30, diff_sh_per: 20 }, "渡津：身在水上如履平地，躲闪+30%、减伤+20%");
};
this.on_damage = function (from, sh) {
    if (this.hp <= 0 || !sh) return;
    if (!this.wendai && this.hp <= this.max_hp * 0.65) {
        this.wendai = true;
        this.remove_status("xz_dujin", true);
        this.send_room("<hio>无舟客·济把拢在袖中的手抽了出来，指尖朝着$N轻轻一点：「答不上来？」河心骤然漫起一层白雾，四下的水路全看不见了——「问渡」！</hio>");
        WORLD.XZ.buff(this, "xz_duji2", "渡津·急", 999999, { gj_per: 25, gjsd_per: 20, mz_per: 15 }, "渡津·急：问渡不成，摆渡人也急了");
        const env = this.environment;
        for (let it of (env ? env.items.slice() : [])) {
            if (it.is_player && it.hp > 0) {
                it.add_status({ id: "xz_mijin", name: "迷津", duration: 6000, downside: true, no_diff: true, override: 2, desc: "白雾漫河，辨不清方位：命中、普攻速度下降", prop: { mz_per: -25, gjsd_per: -25 }, start_msg: "$n忽然觉得脚下的河岸在转，四面都是雾，连自己站在哪里都记不清了。" });
            }
        }
    }
};
this.on_attack_over = function (target, par, sh) {
    if (!target || target.hp <= 0) return;
    this.gan_n = (this.gan_n || 0) + 1;
    if (this.gan_n % 3 === 0) {
        target.send_room("<hir>无舟客·济袖中忽然滑出一根看不见的篙，撑着水面往$N胸前一送！</hir>", this);
        target.damage2(Math.round(this.gj * 1.25), this);
        WORLD.COMBAT.killCheck(this, target);
        if (target.hp > 0) WORLD.XZ.debuff(target, "xz_chenshui", "沉水", 5000, { ds_per: -12, gjsd_per: -10 }, "沉水：被那一篙按进水里，身法、出手俱缓");
    }
};
this.set_drop(
    { obj: "res/yudu_mu", min: 4, max: 6, odds: 10000 },
    { obj: "eq/tianmen/ji", min: 1, max: 1, odds: 1600 },
    { obj: "eq/tianmen/yi", min: 1, max: 1, odds: 1600 },
    { obj: "eq/tianmen/xue", min: 1, max: 1, odds: 1200 },
    { obj: "eq/tianmen/huan", min: 1, max: 1, odds: 1200 },
    { obj: "book/book#qingyuan_shouxin_jue", min: 1, max: 1, odds: 900 },
    { obj: "book/book#tiaoyue_fenyun_qiang", min: 1, max: 1, odds: 900 },
    { obj: "st/wudaoshi", min: 3, max: 4, odds: 10000 },
    { obj: "st/xuanjing", min: 200, max: 260, odds: 4000 },
    { obj: "st/yuanjing", min: 1, max: 1, odds: 600 }
);
