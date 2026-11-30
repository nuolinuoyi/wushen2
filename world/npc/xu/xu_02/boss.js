this.inherits(NPC);
this.set({
    name: "井底人",
    desc: "守在枯井巷最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "枯井巷·守",
    gender: 0,
    age: 30,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 42,
    max_hp: 1798,
    prop: { gj: 12, fy: 2, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.set_objects(["eq/t0/cloth", 1, 1]);
this.drop_list = ["book/book#tui_sha", "eq/t0/jian", "eq/t0/wrist", "money/gold"];
