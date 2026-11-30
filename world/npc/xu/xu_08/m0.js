this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "落雁渡里常见的东西。它一直在动，像被风推着。",
    title: "落雁渡",
    gender: 0,
    age: 10,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 65,
    max_hp: 1295,
    prop: { gj: 26, fy: 5, mz: 14, ds: 14 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
