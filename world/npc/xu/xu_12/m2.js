this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "铁鸦巢里常见的东西。它一直在动，像被风推着。",
    title: "铁鸦巢",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 120,
    max_hp: 3354,
    prop: { gj: 51, fy: 10, mz: 28, ds: 28 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
