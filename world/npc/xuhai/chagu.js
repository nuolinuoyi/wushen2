/* 槎骨傀 —— 墟海小怪：沉槎上拆下的旧骨扎成的人形，至今还以为自己守着一班渡口。 */
this.inherits(MONSTER);
this.set({
    name: "槎骨傀", gender: 1, score: 6,
    desc: "一具由旧星槎龙骨扎成的人形，骨节处用浸过桐油的粗麻绳勒着，麻绳早已发黑发脆。它的头是一块半圆形的船首残片，残片内侧还贴着半张旧海图，图上的洋流早被雨水冲成了一团墨。虚潮一涌，它便咔哒咔哒地直起腰，把胳膊横过来，像是还在替谁守着渡口那道看不见的缆。"
});
WORLD.XZ.monster(this, 3040, "normal");
this.skill_map(["force", 3040], ["staff", 3000], ["dodge", 2990], ["duanbo_dinglang_qiang", 3040, "staff"], ["zoubi_linyuan_bu", 3030, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chagu_zhen", name: "槎骨震", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被龙骨干撞得虎口发麻：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>槎骨傀横过胳膊便是一撞，龙骨干磕在$N腕上，震得$N半边手臂都发了酸。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuchao_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuhai/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#zoubi_linyuan_bu", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
