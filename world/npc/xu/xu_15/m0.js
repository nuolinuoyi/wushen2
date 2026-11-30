this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "落雁马场里常见的东西。它一直在动，像被风推着。",
    title: "落雁马场",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 187,
    max_hp: 3749,
    prop: { gj: 75, fy: 15, mz: 41, ds: 41 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
