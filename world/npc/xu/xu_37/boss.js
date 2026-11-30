this.inherits(NPC);
this.set({
    name: "关主",
    desc: "守在长御天关最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "长御天关·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 6157,
    max_hp: 261693,
    prop: { gj: 1770, fy: 354, mz: 974, ds: 974 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t9/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t9/jian", "eq/t9/wrist", "money/gold"];
