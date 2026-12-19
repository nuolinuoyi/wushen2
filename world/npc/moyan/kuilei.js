/* 执笔傀儡 —— 玄丘墨魇小怪：握着秃笔的木头人。 */
this.inherits(MONSTER);
this.set({
    name: "执笔傀儡", gender: 1, score: 14,
    desc: "一具由旧书案木料拼成的人形傀儡，关节处用毛笔杆代替轴承，走一步便发出咯吱咯吱的轻响。它的右手握着一支与人同高的秃笔，笔毫早已磨平，笔尖却凝着一层浓墨，每写下一笔，空气里就多出一个悬空的黑字。"
});
WORLD.XZ.monster(this, 700, "normal");
this.skill_map(["bite", 700], ["parry", 660], ["wanjuan_shubi", 700, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.3) {
        let n = 0;
        if (target.query_status("seal_pfm") <= 0) n = 1;
        if (n) {
            target.add_status({ id: "seal_pfm", name: "封招", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被墨字封住招路：无法施展绝招" });
            target.send_room("<hiy>执笔傀儡凌空写下一个「封」字，墨字没入$N眉心，绝招一时施展不出来！</hiy>", this);
        }
    }
};
this.set_drop(
    { obj: "res/mopo", min: 1, max: 2, odds: 2800 },
    { obj: "eq/moyan/yi", min: 1, max: 1, odds: 460 },
    { obj: "eq/moyan/zhen", min: 1, max: 1, odds: 400 },
    { obj: "book/book#jiuyou_wuying_shen", min: 1, max: 1, odds: 160 }
);
