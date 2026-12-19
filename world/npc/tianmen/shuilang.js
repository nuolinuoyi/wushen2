/* 渡河狼 —— 天门渡小怪：河滩芦苇里蹲着的东西，毛是湿的，牙是白的。 */
this.inherits(MONSTER);
this.set({
    name: "渡河狼", gender: 1, score: 8,
    desc: "一头灰青色的大狼，背上毛色湿成一片，走一步就甩下几滴水珠，像刚从河里泅过来。它的鼻子被水泡得发白，一双眼睛却亮得骇人，盯人的时候一动不动，只把前爪在滩泥里慢慢刨着，刨出一道越来越深的沟。"
});
WORLD.XZ.monster(this, 2060, "normal");
this.skill_map(["force", 2060], ["dodge", 2020], ["bite", 2040], ["huxiao_shihun", 2060, "bite"], ["huifeng_luoyan_bu", 2030, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_shuilang_xuan", name: "水眩", duration: 3000, downside: true, no_diff: true, override: 2, desc: "湿毛甩了满脸水珠：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>渡河狼猛地一甩背毛，一片冰凉的河水兜头泼在$N脸上，溅得$N眼前一花。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/yudu_mu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianmen/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tiaoyue_fenyun_qiang", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
