this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁马场的浅滩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁马场",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 133,
    max_hp: 2925,
    prop: { gj: 55, fy: 11, mz: 30, ds: 30 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
