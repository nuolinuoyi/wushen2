this.inherits(NPC);
this.set({
    name: "影",
    desc: "守在无声巷最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "无声巷·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 137,
    max_hp: 5823,
    prop: { gj: 39, fy: 8, mz: 22, ds: 22 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#san_dian_yu", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
