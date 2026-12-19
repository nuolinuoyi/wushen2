/* 沉尸客 —— 天门渡小怪：河心里捞起来又自己走回去的渡客，身上还挂着水草。 */
this.inherits(MONSTER);
this.set({
    name: "沉尸客", gender: 1, score: 7,
    desc: "一个浑身湿透的人形，衣袍吸饱了水，沉甸甸地贴在身上，每走一步脚下便留一滩水渍，水渍里还游着几丝极细的水草。他的脸色发青，嘴唇紧闭，唯独两只手一直朝前伸着，掌心向上，像还捧着一枚早已化在水里的铜板。"
});
WORLD.XZ.monster(this, 2080, "normal");
this.skill_map(["force", 2080], ["dodge", 2040], ["unarmed", 2040], ["bengyue_zhang", 2070, "unarmed"], ["huifeng_luoyan_bu", 2040, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        WORLD.XZ.debuff(target, "xz_chenshi_han", "沉寒", 5000, { gjsd_per: -12, fy_per: -8 }, "沉寒：被河底寒气一激，手脚慢了半拍");
        target.send_room("<hiy>沉尸客伸出的双手贴上了$N的手腕，一股河底的寒气顺着脉门钻了进去。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/yudu_mu", min: 1, max: 2, odds: 2800 },
    { obj: "eq/tianmen/xue", min: 1, max: 1, odds: 180 },
    { obj: "eq/tianmen/huan", min: 1, max: 1, odds: 180 },
    { obj: "book/book#qingyuan_shouxin_jue", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 280 }
);
