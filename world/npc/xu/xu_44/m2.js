this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "无字墟的钟楼下一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无字墟",
    gender: 0,
    age: 12,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 13540,
    max_hp: 352042,
    prop: { gj: 5741, fy: 1148, mz: 3158, ds: 3158 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
