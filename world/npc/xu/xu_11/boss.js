this.inherits(NPC);
this.set({
    name: "城相",
    desc: "它走路没有声音，停下也没有。它守在砂下城最深的地方，不喊，也不退。",
    title: "砂下城·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 122,
    max_hp: 4892,
    prop: { gj: 35, fy: 7, mz: 19, ds: 19 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#rang_shou", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
