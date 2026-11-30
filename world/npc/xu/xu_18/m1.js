this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "砂海里常见的东西。它不主动，但你走近就动了。",
    title: "砂海",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 277,
    max_hp: 6656,
    prop: { gj: 114, fy: 23, mz: 63, ds: 63 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
