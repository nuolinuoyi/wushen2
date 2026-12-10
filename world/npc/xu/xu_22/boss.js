this.inherits(NPC);
this.set({
    name: "敲钟人",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在无声钟楼最深的地方，不喊，也不退。",
    title: "无声钟楼·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 525,
    max_hp: 21016,
    prop: { gj: 151, fy: 30, mz: 83, ds: 83 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
this.set_objects(["eq/t5/cloth", 1, 1]);
this.drop_list = ["book/book#man_tian", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
