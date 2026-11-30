this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "灰塔无光层里常见的东西。它一直在动，像被风推着。",
    title: "灰塔无光层",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3639,
    max_hp: 72779,
    prop: { gj: 1456, fy: 291, mz: 801, ds: 801 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
