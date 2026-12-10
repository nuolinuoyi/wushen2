this.inherits(NPC);
this.set({
    name: "崖上影",
    desc: "落雁风场的浅滩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁风场",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1374,
    max_hp: 35726,
    prop: { gj: 583, fy: 117, mz: 320, ds: 320 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
