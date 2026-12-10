this.inherits(NPC);
this.set({
    name: "双影",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在无声镜厅最深的地方，不喊，也不退。",
    title: "无声镜厅·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 249,
    max_hp: 9948,
    prop: { gj: 72, fy: 14, mz: 39, ds: 39 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#wu_sheng", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
