/* 缠藤妖 —— 西苑荒圃小怪：把园子长疯了的罪魁。 */
this.inherits(MONSTER);
this.set({
    name: "缠藤妖", gender: 1, score: 7,
    desc: "一大团绞在一起的青黑老藤，粗的地方有海碗口那么壮，细的梢头还顶着一朵将开未开的紫花。藤身间嵌着半块木牌，牌上「太医院」三字被新藤裹得只剩了个「太」字。它没有眼，却知道你在哪里——那条最粗的藤尖正缓缓抬起来，像一条探路的蛇。"
});
WORLD.XZ.monster(this, 1195, "normal");
this.skill_map(["force", 1195], ["whip", 1160], ["fuling_suofa", 1170, "whip"], ["youquan_fuling_suo", 1195, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_tengyao", name: "缠足", duration: 2000, is_busy: true, downside: true, no_diff: true, override: 2, start_msg: "几条细藤自地缝里窜出，缠住$n的脚踝往下一带。" });
    }
};
this.set_drop(
    { obj: "res/kuteng", min: 1, max: 2, odds: 2600 },
    { obj: "eq/xiyuan/xue", min: 1, max: 1, odds: 130 },
    { obj: "book/book#liuxing_zhuiyue_zhen", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
