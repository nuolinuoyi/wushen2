this.inherits(NPC);
this.set({
    name: "闭目僧",
    desc: "灰塔一层的井道一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "灰塔一层",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 42,
    max_hp: 926,
    prop: { gj: 17, fy: 3, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
