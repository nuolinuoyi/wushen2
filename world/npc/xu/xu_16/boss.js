this.inherits(NPC);
this.set({
    name: "双影",
    desc: "守在无声镜厅最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "无声镜厅·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 355,
    max_hp: 15076,
    prop: { gj: 102, fy: 20, mz: 56, ds: 56 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#wu_sheng", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
