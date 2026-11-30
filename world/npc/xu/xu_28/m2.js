this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "灰塔塔顶里常见的东西。它一直在动，像被风推着。",
    title: "灰塔塔顶",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1188,
    max_hp: 33271,
    prop: { gj: 504, fy: 101, mz: 277, ds: 277 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
