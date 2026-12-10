this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "砂眼的浅坑一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂眼",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1716,
    max_hp: 44624,
    prop: { gj: 728, fy: 146, mz: 400, ds: 400 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
