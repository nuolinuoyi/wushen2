this.inherits(NPC);
this.set({
    name: "灰袍",
    desc: "灰塔无光层的石阶一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "灰塔无光层",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2397,
    max_hp: 43149,
    prop: { gj: 959, fy: 192, mz: 527, ds: 527 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
