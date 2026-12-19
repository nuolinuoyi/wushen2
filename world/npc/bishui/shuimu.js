/* 碧水母 —— 碧水沉钟小怪：悬在湖底半空的巨大水母，触须带麻。 */
this.inherits(MONSTER);
this.set({
    name: "碧水母", gender: 1, score: 8,
    desc: "一头半透明的巨大水母，伞盖有磨盘大小，在湖底的暗处缓缓一开一合，像一盏飘在水里的青纸灯。伞盖下垂着几十条细长触须，根根透着淡蓝色的光，飘过之处连石缝里的青苔都缩了一缩。它没有眼睛，却总朝着活人的方向去。"
});
WORLD.XZ.monster(this, 1375, "normal");
this.skill_map(["force", 1375], ["dodge", 1340], ["liuguang_yinxi_jue", 1375, "force"], ["talin_xunfeng_bu", 1340, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.24) {
        target.add_status({ id: "xz_mabi", name: "触须麻", duration: 1800, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "碧水母的一条触须扫过$n的手腕，一阵酸麻从指尖直窜到肘弯。" });
    }
};
this.set_drop(
    { obj: "res/chenzhong_tong", min: 1, max: 2, odds: 2800 },
    { obj: "eq/bishui/huan", min: 1, max: 1, odds: 140 },
    { obj: "book/book#dinghai_hunyuan_gun", min: 1, max: 1, odds: 60 },
    { obj: "st/wudaoshi", min: 1, max: 1, odds: 600 }
);
