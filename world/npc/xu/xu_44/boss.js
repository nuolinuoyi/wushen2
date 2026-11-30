this.inherits(NPC);
this.set({
    name: "无字",
    desc: "守在无字墟最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "无字墟·守",
    gender: 0,
    age: 90,
    score: 400,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 33000,
    max_hp: 1402509,
    prop: { gj: 9488, fy: 1898, mz: 5218, ds: 5218 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t12/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_bai", "eq/t12/jian", "eq/t12/wrist", "money/gold"];
