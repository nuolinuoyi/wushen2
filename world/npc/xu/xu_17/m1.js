this.inherits(NPC);
this.set({
    name: "柜后手",
    desc: "矾楼金库的梯口一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "矾楼金库",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 164,
    max_hp: 3604,
    prop: { gj: 67, fy: 13, mz: 37, ds: 37 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
