/* 叛教弟子 —— 幽泉血莲池小怪：守着莲池不回头的旧人。 */
this.inherits(MONSTER);
this.set({
    name: "叛教弟子", gender: 1, score: 8,
    desc: "一个穿着洗得发白的幽泉教服的男人，教服左胸的「幽」字被人用刀划去，留下一道歪斜的疤。他脸色蜡黄，两只眼睛却亮得吓人，嘴里念念有词，翻来覆去只一句：「莲子熟了，莲子熟了……」"
});
WORLD.XZ.monster(this, 780, "normal");
this.skill_map(["bite", 780], ["parry", 740], ["huxiao_shihun", 780, "bite"], ["langbei_shifa", 780, "parry"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && this.hp <= this.max_hp * 0.5 && !this.pan && this.environment) {
        this.pan = true;
        this.send_room("<hir>叛教弟子忽然大笑起来：「莲子熟了！」他的血管一根根暴起，皮肤泛起不祥的暗红！</hir>");
        WORLD.XZ.buff(this, "pan_xue", "血沸", 15000, { gj_per: 30 }, "血沸：攻击提高 30%");
    }
};
this.set_drop(
    { obj: "res/xuelian_zi", min: 1, max: 2, odds: 2800 },
    { obj: "eq/xuelian/huan", min: 1, max: 1, odds: 480 },
    { obj: "book/book#canyue_shixin_dao", min: 1, max: 1, odds: 160 }
);
