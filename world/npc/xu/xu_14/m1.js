this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "灰塔三层里常见的东西。它不主动，但你走近就动了。",
    title: "灰塔三层",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 158,
    max_hp: 3803,
    prop: { gj: 65, fy: 13, mz: 36, ds: 36 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
