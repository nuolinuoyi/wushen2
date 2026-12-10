this.inherits(NPC);
this.set({
    name: "崖上影",
    desc: "落雁渡的崖底一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁渡",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 52,
    max_hp: 1364,
    prop: { gj: 22, fy: 4, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
