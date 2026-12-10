this.inherits(NPC);
this.set({
    name: "送葬者",
    desc: "无声巷的王座前一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声巷",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 66,
    max_hp: 1720,
    prop: { gj: 28, fy: 6, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
