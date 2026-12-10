this.inherits(NPC);
this.set({
    name: "城骸",
    desc: "它走路没有声音，停下也没有。它守在沉城最深的地方，不喊，也不退。",
    title: "沉城·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1335,
    max_hp: 53398,
    prop: { gj: 384, fy: 77, mz: 211, ds: 211 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t7/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_hen", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
