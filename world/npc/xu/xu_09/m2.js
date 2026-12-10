this.inherits(NPC);
this.set({
    name: "撑船人",
    desc: "空渡桥下的风口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "空渡桥下",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 60,
    max_hp: 1566,
    prop: { gj: 26, fy: 5, mz: 14, ds: 14 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
