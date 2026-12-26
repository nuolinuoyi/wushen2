/* 司鼎 —— 问鼎台小怪：鼎门前掌铜刷的司鼎；九尊大鼎他日日拂拭，刷毛磨秃了一把又一把。 */
this.inherits(MONSTER);
this.set({
    name: "司鼎", gender: 1, score: 6,
    desc: "鼎门最外侧那尊鼎脚下，蹲着个穿灰色短褐的汉子，手里捏着一把磨秃了毛的铜刷，正蘸着水擦鼎足上那层青锈。他擦得很细，擦一下，就用指腹摸一摸，摸完再擦，像在给什么东西把脉。听见你走上石道，他也不回头，只把刷子在鼎身上轻轻一磕：「这九尊鼎，我守了半辈子。它们不载人，也不盛物，只管听——谁从门前过，鼎里响一声，是轻是重，我这一双耳朵听得明明白白。」说着，他把铜刷往腰后一别，起身时顺手从鼎沿摸起两枚旧铜钮，指间一磕，「铛」的一声，铜钮已到了你面门。",
});
WORLD.XZ.monster(this, 5840, "normal");
this.skill_map(["force", 5840], ["club", 5805], ["parry", 5805], ["baoyi_wending_jing", 5835, "force"], ["wanren_kaishan_gun", 5835, "club"], ["tianxin_shoulu_jue", 5830, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_siding_ming", name: "鼎鸣", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被铜钮一磕，耳中嗡鸣不止：命中下降", prop: { mz_per: -12 } });
        target.send_room("<hiy>司鼎两指一弹，铜钮在$N耳畔相击，「铛」的一声清响，$N耳中嗡嗡作响，半晌听不真切：「这一声，轻了。」</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wending_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wending/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#baoyi_wending_jing", min: 1, max: 1, odds: 35 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);