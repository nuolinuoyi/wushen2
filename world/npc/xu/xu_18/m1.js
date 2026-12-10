this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂海的浅坑一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "砂海",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 192,
    max_hp: 4222,
    prop: { gj: 79, fy: 16, mz: 43, ds: 43 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
