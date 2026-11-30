this.inherits(NPC);
this.set({
    name: "门人",
    desc: "砂城里的一个普通人，身上带着一点练过的痕迹。",
    title: "门人",
    gender: 1,
    age: 24,
    per: 22,
    score: 5,
    family: FAMILIES.NONE,
    level: 1,
    max_mp: 300,
    max_hp: 1000,
    prop: { gj: 120, fy: 60, mz: 100 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80], ["force", 80]);
