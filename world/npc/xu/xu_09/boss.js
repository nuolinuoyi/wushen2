this.inherits(NPC);
this.set({
    name: "拾武人",
    desc: "它守着一样东西，那样东西早就不在了。它守在空渡桥下最深的地方，不喊，也不退。",
    title: "空渡桥下·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 96,
    max_hp: 3854,
    prop: { gj: 28, fy: 6, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#sui_sha", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
