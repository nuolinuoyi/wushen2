this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "落雁断崖里常见的东西。它一直在动，像被风推着。",
    title: "落雁断崖",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 574,
    max_hp: 11481,
    prop: { gj: 230, fy: 46, mz: 126, ds: 126 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
