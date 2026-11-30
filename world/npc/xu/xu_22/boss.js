this.inherits(NPC);
this.set({
    name: "敲钟人",
    desc: "守在无声钟楼最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "无声钟楼·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 777,
    max_hp: 33003,
    prop: { gj: 223, fy: 45, mz: 123, ds: 123 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
this.set_objects(["eq/t5/cloth", 1, 1]);
this.drop_list = ["book/book#man_tian", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
