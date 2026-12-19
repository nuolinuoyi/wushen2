/* 说书翁 —— 忘言小怪：在止水台边讲了一辈子书的老翁，逢人便要讲一段，讲到最后总「啪」地一拍醒木，把人从故事里惊醒。 */
this.inherits(MONSTER);
this.set({
    name: "说书翁", gender: 1, score: 7,
    desc: "一个提着醒木的老翁，坐在止水台沿上，面前没有听客，他照样讲得口沫横飞。讲到要紧处，他把手里那块醒木「啪」地一拍——水面上连一圈波纹都不起，他自己却先怔一顿，仿佛也被自己这一拍惊着了。他讲的书多是没头没尾的，讲到一半忽然停住，盯着听的人：「后事如何？……你自己心里，不是早就有个说法了么？」"
});
WORLD.XZ.monster(this, 4780, "normal");
this.skill_map(["force", 4780], ["parry", 4745], ["club", 4745], ["kouguan_shouye_jue", 4770, "parry"], ["dangtou_banghe_gun", 4780, "club"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_xingmu_zhen", name: "惊堂", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被醒木一惊，出手节奏乱了：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>说书翁把醒木「啪」地一拍：「且听下回分解！」这一拍震得$N耳边一响，出手的节奏竟被它打断了一截。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangyan/bang", min: 1, max: 1, odds: 150 },
    { obj: "book/book#nianhua_yixiao_zhang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
