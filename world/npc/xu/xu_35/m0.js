this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "空渡天梯里常见的东西。它一直在动，像被风推着。",
    title: "空渡天梯",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3077,
    max_hp: 61531,
    prop: { gj: 1231, fy: 246, mz: 677, ds: 677 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
