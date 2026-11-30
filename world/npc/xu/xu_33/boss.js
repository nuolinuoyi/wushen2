this.inherits(NPC);
this.set({
    name: "船主",
    desc: "守在矾楼浮船最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "矾楼浮船·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3519,
    max_hp: 149539,
    prop: { gj: 1012, fy: 202, mz: 556, ds: 556 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t8/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_bai", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
