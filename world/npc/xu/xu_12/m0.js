this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "铁鸦巢里常见的东西。它一直在动，像被风推着。",
    title: "铁鸦巢",
    gender: 0,
    age: 10,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 120,
    max_hp: 2396,
    prop: { gj: 48, fy: 10, mz: 26, ds: 26 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
