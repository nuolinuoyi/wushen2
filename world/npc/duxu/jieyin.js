/* 接引使 —— 渡虚台小怪：桥头接人的使者，接的是客，问的却是「你走完了吗」。 */
this.inherits(MONSTER);
this.set({
    name: "接引使", gender: 1, score: 6,
    desc: "一个提着白纸灯笼的人形，一身素白云纹袍，袍摆垂到脚面以下，看不见鞋。他站在影子桥头，灯笼里的光是青的，不照脚下，只照着来人的脸。每有脚步声近，他便微微欠身，把手里的灯笼往前一递，声音又轻又平：「走到了？走完了么？」"
});
WORLD.XZ.monster(this, 2840, "normal");
this.skill_map(["force", 2840], ["parry", 2800], ["sword", 2800], ["qingming_wentian_jian", 2840, "sword"], ["buzhou_yutian_jue", 2840, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_jieyin_zhao", name: "青灯照", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被青灯照着，心里的事全浮了上来：命中下降", prop: { mz_per: -15 } });
        target.send_room("<hiy>接引使把青纸灯笼往$N脸前一送，青光一照，$N心底那些没走完的路一齐浮上来，一时间心神乱了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xukong_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/duxu/yi", min: 1, max: 1, odds: 120 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
