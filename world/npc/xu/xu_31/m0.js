this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御皇陵的校场一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "长御皇陵",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1163,
    max_hp: 20939,
    prop: { gj: 465, fy: 93, mz: 256, ds: 256 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
