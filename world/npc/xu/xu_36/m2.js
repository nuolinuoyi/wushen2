this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔无光层的三层台一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔无光层",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2397,
    max_hp: 62326,
    prop: { gj: 1016, fy: 203, mz: 559, ds: 559 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
