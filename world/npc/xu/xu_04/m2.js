this.inherits(NPC);
this.set({
    name: "搬货人",
    desc: "旧仓的仓底一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "旧仓",
    gender: 0,
    age: 12,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 200,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 31,
    max_hp: 793,
    prop: { gj: 13, fy: 3, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
this.drop_list = ["res/bone", "money/gold"];
