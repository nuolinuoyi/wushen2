/* 拾烬童 —— 星烬原小怪：余烬坡上捡火星的孩子，篮子里装的全是别人烧剩下的东西。 */
this.inherits(MONSTER);
this.set({
    name: "拾烬童", gender: 2, score: 6,
    desc: "余烬坡上一个七八岁模样的孩子，挽着一只豁了口的竹篮，篮底垫着干草，草上星星点点地躺着十几粒还亮着的星烬。她赤着脚，脚背被灰烫出一层薄痂也不在意，蹲在灰里一粒一粒地挑，挑到亮的就放进篮子，暗的随手一弹。听见有人来，她先抬头看看鞋，又看看手，才慢慢站起身：「你是来捡的，还是来丢的？」她这么问着，手里的灰已经扬了过来，灰粒在半空里自己亮起，像一群飞得极快的萤火。",
});
WORLD.XZ.monster(this, 6050, "normal");
this.skill_map(["force", 6050], ["throwing", 6030], ["parry", 6030], ["baoyi_wending_jing", 6045, "force"], ["shijin_jue", 6040, "throwing"], ["tianxin_shoulu_jue", 6035, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shijin_yang", name: "扬灰", duration: 4500, downside: true, no_diff: true, override: 2, desc: "眼里进了星灰，又酸又涩：命中下降", prop: { mz_per: -11 } });
        target.send_room("<hiy>拾烬童一扬篮底，细灰扑面而来，灰里混着几粒还烫的火星，$N眼前一糊，再睁眼时泪水已流了满脸。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingjin_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xingjin/huan", min: 1, max: 1, odds: 110 },
    { obj: "book/book#shijin_jue", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
