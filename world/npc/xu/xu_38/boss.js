this.inherits(NPC);
this.set({
    name: "王座影",
    desc: "守在无声王座最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "无声王座·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7283,
    max_hp: 309530,
    prop: { gj: 2094, fy: 419, mz: 1152, ds: 1152 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t9/cloth", 1, 1]);
this.drop_list = ["book/book#man_tian", "eq/t9/jian", "eq/t9/wrist", "money/gold"];
