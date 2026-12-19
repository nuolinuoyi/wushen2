/* 炉渣蛟 —— 大冶小怪：炉渣堆里养出来的一条灰蛟，鳞是还没化尽的渣块，一翻身便簌簌掉火星。 */
this.inherits(MONSTER);
this.set({
    name: "炉渣蛟", gender: 1, score: 7,
    desc: "一条通体灰黑的蛟伏在炉渣坡上，身长不过三丈，鳞片却是一片一片烧残的渣块，边角还透着暗红。它不常动，身子大半埋在渣堆里，乍一看像一段隆起的焦土；只有尾巴尖偶尔一摆，拨开几块炉渣，露出底下埋着的一截没烧完的炭。有人从坡上过，它便缓缓把头抬起来，鼻孔里喷出两缕带着火星的热气，像炉膛风门被人拉开了一线。"
});
WORLD.XZ.monster(this, 4220, "normal");
this.skill_map(["force", 4220], ["bite", 4185], ["club", 4185], ["tunzi_shiyuan_jue", 4210, "bite"], ["bengshi_liebei_gun", 4210, "club"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_luzha_tang", name: "渣烫", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被溅起的炉渣烫了衣甲：防御下降", prop: { fy_per: -10 } });
        target.send_room("<hiy>炉渣蛟一摆尾，尾巴尖上几块暗红的渣块溅在$N身上，烫出一股焦味，护身衣甲松了一块。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/chixin_tie", min: 1, max: 2, odds: 2400 },
    { obj: "eq/daye/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#bailian_cuifeng_qiang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
