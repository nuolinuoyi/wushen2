this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "砂海里常见的东西。它一直在动，像被风推着。",
    title: "砂海",
    gender: 0,
    age: 10,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 277,
    max_hp: 5547,
    prop: { gj: 111, fy: 22, mz: 61, ds: 61 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
