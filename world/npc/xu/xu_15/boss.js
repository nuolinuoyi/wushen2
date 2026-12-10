this.inherits(NPC);
this.set({
    name: "驯马人",
    desc: "它守着一样东西，那样东西早就不在了。它守在落雁马场最深的地方，不喊，也不退。",
    title: "落雁马场·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 213,
    max_hp: 8510,
    prop: { gj: 61, fy: 12, mz: 34, ds: 34 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#yi_dao_hen", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
