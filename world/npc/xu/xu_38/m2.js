this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声王座的钟室一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无声王座",
    gender: 0,
    age: 12,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2996,
    max_hp: 77897,
    prop: { gj: 1270, fy: 254, mz: 699, ds: 699 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
