this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁断崖的断崖边一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "落雁断崖",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 387,
    max_hp: 10051,
    prop: { gj: 164, fy: 33, mz: 90, ds: 90 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
