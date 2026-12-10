this.inherits(NPC);
this.set({
    name: "落水客",
    desc: "空渡旧港的桥墩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "空渡旧港",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 669,
    max_hp: 14718,
    prop: { gj: 276, fy: 55, mz: 152, ds: 152 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
