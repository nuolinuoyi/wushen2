this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "砂海里常见的东西。它一直在动，像被风推着。",
    title: "砂海",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 277,
    max_hp: 7765,
    prop: { gj: 118, fy: 24, mz: 65, ds: 65 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
