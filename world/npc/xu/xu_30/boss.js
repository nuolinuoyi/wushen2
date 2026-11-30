this.inherits(NPC);
this.set({
    name: "送葬者",
    desc: "守在无声墓园最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "无声墓园·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2378,
    max_hp: 101071,
    prop: { gj: 684, fy: 137, mz: 376, ds: 376 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t7/cloth", 1, 1]);
this.drop_list = ["book/book#man_tian", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
