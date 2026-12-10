this.inherits(NPC);
this.set({
    name: "砂背兽",
    desc: "一头背上长着砂壳的兽，四肢很短，走起来像一块会动的石头。它的眼睛埋在壳里，看不清。",
    title: "落砂坳的兽",
    gender: 0,
    age: 8,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1,
    str: 8,
    con: 8,
    dex: 8,
    max_mp: 80,
    max_hp: 110,
    prop: { gj: 4, fy: 6, mz: 20, ds: 10 }
});
this.skill_map(
    ["unarmed", 10],
    ["dodge", 10],
    ["parry", 10]
);
this.set_objects(["eq/t0/cloth", 1, 1]);
this.drop_list = ["res/bone", "eq/t0/jian", "money/gold"];
