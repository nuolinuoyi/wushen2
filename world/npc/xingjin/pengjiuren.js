/* 捧火人 —— 星烬原小怪：双手合拢捧着一捧火，走得很慢，怕风吹灭了它。 */
this.inherits(MONSTER);
this.set({
    name: "捧火人", gender: 1, score: 8,
    desc: "一个披着破蓑衣的老者，两手在胸前合拢成一个碗，碗里捧着一小团火。那火只有指甲盖大，颜色是极淡的橘，风从哪边来，他就微微转身替火挡一挡，挡得极自然，像做了一辈子。他手背上全是旧烫疤，一层叠着一层，新疤底下压着旧疤。走到你面前，他抬手让你看那团火：「它在，我就算没白走这一趟。」说着，合拢的十指缓缓张开，那团火顺着他的掌纹滑下来，落在掌心，旺了一下，化作一片扑向你的火光。",
});
WORLD.XZ.monster(this, 6090, "normal");
this.skill_map(["force", 6090], ["throwing", 6065], ["parry", 6060], ["baoyi_wending_jing", 6080, "force"], ["shijin_jue", 6080, "throwing"], ["tianxin_shoulu_jue", 6065, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0) {
        this.fire_n = (this.fire_n || 0) + 1;
        if (this.fire_n % 4 === 0) {
            target.send_room("<hir>捧火人双掌一开，掌心那团火忽然旺成一团橘红的火球，贴地滚到你脚边炸开，火星溅了$N满身——「捧火」！</hir>", this);
            target.damage2(Math.round(this.gj * 1.2), this);
            WORLD.COMBAT.killCheck(this, target);
            if (target.hp > 0) target.add_status({ id: "xz_pengjiu_huo", name: "余火", duration: 4000, downside: true, no_diff: true, override: 2, desc: "衣角被火星点了，腾不出手来拍：防御、闪避下降", prop: { fy_per: -10, ds_per: -10 } });
        }
    }
};
this.set_drop(
    { obj: "res/xingjin_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xingjin/xue", min: 1, max: 1, odds: 140 },
    { obj: "book/book#huijin_bu", min: 1, max: 1, odds: 70 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
