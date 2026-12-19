/* 妖蛟 —— 锁妖塔小怪：被锁在塔里的蛟。 */
this.inherits(MONSTER);
this.set({
    name: "妖蛟", gender: 1, score: 8,
    desc: "一条碗口粗的蛟自阴影里探出半身，鳞片是暗青色的，每一片鳞的边沿都泛着湿冷的青光。它的头顶生着两只短短的角，角根处锁着一圈早已勒进肉里的铁环——那是当年镇塔时套上的。它吐着信子，喉间滚过一声压抑的低吟。"
});
WORLD.XZ.monster(this, 700, "normal");
this.skill_map(["bite", 700], ["dodge", 670], ["force", 650], ["staff", 700], ["lieyun_chuanxiao", 700, "staff"], ["qingming_tuna", 650, "force"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "jiao_chan", "蛟缠", 6000, { ds_per: -10 }, "被妖蛟的尾缠住腿：躲闪下降 10%");
        target.send_room("<hic>$N的脚踝被妖蛟的尾巴扫了一记，整个人踉跄了一下。</hic>", this);
        target.add_status({ id: "jiao_fu", name: "蛟缚", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被妖蛟咬住的伤口泛起青黑，气血回复受阻" });
    }
};
this.set_drop(
    { obj: "res/zhenya_suolian", min: 1, max: 2, odds: 2600 },
    { obj: "eq/suoyaota/xue", min: 1, max: 1, odds: 480 },
    { obj: "book/book#hantian_zhang", min: 1, max: 1, odds: 160 },
    { obj: "st/xuanjing", min: 15, max: 30, odds: 4000 }
);
