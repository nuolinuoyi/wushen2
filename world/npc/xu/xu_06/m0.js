this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔一层的二层梯口一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "灰塔一层",
    gender: 0,
    age: 10,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 42,
    max_hp: 758,
    prop: { gj: 17, fy: 3, mz: 9, ds: 9 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
