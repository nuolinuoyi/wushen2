this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔塔顶的三层台一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "灰塔塔顶",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 789,
    max_hp: 20527,
    prop: { gj: 335, fy: 67, mz: 184, ds: 184 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
