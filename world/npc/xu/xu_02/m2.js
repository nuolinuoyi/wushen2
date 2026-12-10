this.inherits(NPC);
this.set({
    name: "巷中鬼",
    desc: "枯井巷的仓底一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "枯井巷",
    gender: 0,
    age: 12,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 27,
    max_hp: 711,
    prop: { gj: 12, fy: 2, mz: 6, ds: 6 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
this.drop_list = ["res/bone", "money/gold"];
