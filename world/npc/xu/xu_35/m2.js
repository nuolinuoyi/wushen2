this.inherits(NPC);
this.set({
    name: "断绳手",
    desc: "空渡天梯的浅滩一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "空渡天梯",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2028,
    max_hp: 52734,
    prop: { gj: 860, fy: 172, mz: 473, ds: 473 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
