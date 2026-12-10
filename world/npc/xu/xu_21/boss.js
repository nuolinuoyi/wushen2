this.inherits(NPC);
this.set({
    name: "烽帅",
    desc: "它守着一样东西，那样东西早就不在了。它守在长御烽台最深的地方，不喊，也不退。",
    title: "长御烽台·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 447,
    max_hp: 17867,
    prop: { gj: 128, fy: 26, mz: 71, ds: 71 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
this.set_objects(["eq/t5/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
