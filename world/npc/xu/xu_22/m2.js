this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声钟楼的碑林一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声钟楼",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 8538,
    prop: { gj: 139, fy: 28, mz: 77, ds: 77 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
