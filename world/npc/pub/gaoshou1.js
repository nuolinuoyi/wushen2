this.inherits(NPC);
this.set({
    name: "无名者",
    desc: "一个还没有留下名字的人。榜单上的位置空着，等谁来填。",
    title: "未录入",
    gender: 1,
    age: 25,
    per: 20,
    score: 10,
    family: FAMILIES.NONE,
    level: 1,
    max_mp: 500,
    max_hp: 1500,
    prop: { gj: 200, fy: 80, mz: 150 }
});
this.skill_map(["sword", 100], ["dodge", 100], ["parry", 100], ["force", 100]);
