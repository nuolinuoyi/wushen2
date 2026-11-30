this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "落雁风场里常见的东西。它一直在动，像被风推着。",
    title: "落雁风场",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2079,
    max_hp: 41588,
    prop: { gj: 832, fy: 166, mz: 457, ds: 457 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
