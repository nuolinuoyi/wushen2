this.inherits(NPC);
this.set({
    name: "都尉",
    desc: "它不看你，看的是你身后。它守在长御营最深的地方，不喊，也不退。",
    title: "长御营·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 73,
    max_hp: 2938,
    prop: { gj: 21, fy: 4, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
this.set_objects(["eq/t1/cloth", 1, 1]);
this.drop_list = ["book/book#jiu_zhuang", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
