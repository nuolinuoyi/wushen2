/* 守阙人 —— 太虚阙小怪：阙门石人之间的那个人，日日在门洞里站着，每逢有人来，都要先问一句「你带了什么来」。 */
this.inherits(MONSTER);
this.set({
    name: "守阙人", gender: 1, score: 6,
    desc: "阙门门洞的一侧站着个人，站得笔直，衣裳是玉色的，跟身后的汉白玉几乎是同一种颜色，不细看还以为是阙的一部分。他手里没有兵刃，只有一块巴掌大的玉牌，牌上光洁，没有字；他用拇指一遍一遍地摩挲玉面，摩得很慢。见你走近，他抬眼看你，眼神很静：「进阙的人，都要把一样东西留在门外。有人留下名字，有人留下来路，有人留下一口气——你带了什么来？」他把玉牌往你面前一递，牌面光亮得照出你的脸，「留不下东西的，就留下来替阙看门。」话说完，玉牌忽然横切过来，牌缘薄得像一片冰。",
});
WORLD.XZ.monster(this, 6900, "normal");
this.skill_map(["force", 6900], ["sword", 6880], ["parry", 6880], ["baoyi_wending_jing", 6895, "force"], ["kongsang_jian", 6890, "sword"], ["tianxin_shoulu_jue", 6885, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shouque_liu", name: "留物", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被玉牌一照，心口空了一瞬：命中下降", prop: { mz_per: -11 } });
        target.send_room("<hiy>守阙人把玉牌一亮，牌面照得$N眼神一花；恍惚间，$N像是忘了自己手里拿着什么，招式递到半途竟顿了顿。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/taixu_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/taixu/huan", min: 1, max: 1, odds: 110 },
    { obj: "book/book#taixu_baoyi_jing", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
