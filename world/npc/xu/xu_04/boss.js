this.inherits(NPC);
this.set({
    name: "仓守",
    desc: "守在旧仓最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "旧仓·守",
    gender: 0,
    age: 30,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 200,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 50,
    max_hp: 2126,
    prop: { gj: 14, fy: 3, mz: 8, ds: 8 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.set_objects(["eq/t0/cloth", 1, 1]);
this.drop_list = ["book/book#kang_sha", "eq/t0/jian", "eq/t0/wrist", "money/gold"];
