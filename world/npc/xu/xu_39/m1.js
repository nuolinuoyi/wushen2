this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁绝壁的旧船坞一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁绝壁",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3542,
    max_hp: 77922,
    prop: { gj: 1459, fy: 292, mz: 803, ds: 803 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
