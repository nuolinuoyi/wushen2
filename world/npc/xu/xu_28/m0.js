this.inherits(NPC);
this.set({
    name: "灰袍",
    desc: "灰塔塔顶的石阶一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "灰塔塔顶",
    gender: 0,
    age: 10,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 789,
    max_hp: 14211,
    prop: { gj: 316, fy: 63, mz: 174, ds: 174 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
