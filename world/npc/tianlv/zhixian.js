/* 执宪 —— 天律台小怪：问律阶上执法的铁面人，不问缘由，只问「犯没犯」。 */
this.inherits(MONSTER);
this.set({
    name: "执宪", gender: 1, score: 8,
    desc: "一个铁面执宪，脸被一张无悲无喜的青铜面具遮得严严实实，只露出一双没有温度的眼睛。他立在问律阶中段，一手持着一柄短矩，矩上刻度分明；一手按在阶旁石柱上，柱上每一道刻痕，都是一条曾被执过的律。见人登阶，他把短矩往前一横：「止步。问律。」若答得慢了，他便把那短矩往石上一磕，「铛」的一声，石阶上落下一道新痕，随后短矩笔直朝人递来，落处极准，不打别处，只打「不该动的地方」。"
});
WORLD.XZ.monster(this, 4940, "normal");
this.skill_map(["force", 4940], ["parry", 4905], ["club", 4905], ["dangtou_banghe_gun", 4935, "club"], ["taishang_buzheng_jing", 4930, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_zhixian_ju", name: "矩打", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被短矩打中关节，出手一滞：普攻速度与闪避下降", prop: { gjsd_per: -10, ds_per: -8 } });
        target.send_room("<hiy>执宪短矩一横，准准打在$N膝弯上：「此处不该动。」$N腿一软，脚下顿时慢了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/tianlv_jin", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianlv/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#taishang_buzheng_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
