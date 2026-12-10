this.inherits(NPC);
this.set({
    name: "老将",
    desc: "它不看你，看的是你身后。它守在长御旧垒最深的地方，不喊，也不退。",
    title: "长御旧垒·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 157,
    max_hp: 6265,
    prop: { gj: 45, fy: 9, mz: 25, ds: 25 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#san_dian", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
