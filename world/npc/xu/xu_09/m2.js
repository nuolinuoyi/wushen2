this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "空渡桥下里常见的东西。它一直在动，像被风推着。",
    title: "空渡桥下",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 77,
    max_hp: 2144,
    prop: { gj: 32, fy: 6, mz: 18, ds: 18 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
