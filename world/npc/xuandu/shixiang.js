/* 镇门石像 —— 玄都外城小怪：守门石像成了精。 */
this.inherits(MONSTER);
this.set({
    name: "镇门石像", gender: 1, score: 8,
    desc: "一尊一人半高的石像，本应是镇在门口的石兽，如今却立在街角，底座早不知去向。石兽的双眼被换成了两粒幽蓝的晶石，随着呼吸一明一灭。它身上爬满了裂纹，裂纹里渗着蓝光，动起来时，碎石一块块地从肩头剥落。"
});
WORLD.XZ.monster(this, 960, "normal");
this.skill_map(["bite", 960], ["parry", 920], ["force", 900], ["blade", 960], ["duanyue_liedao", 960, "blade"], ["chiwu_liantijue", 900, "force"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && this.query_status("shixiang_jia") <= 0 && Math.random() < 0.3) {
        WORLD.XZ.buff(this, "shixiang_jia", "石躯", 6000, { diff_sh: 22 }, "镇门石像的裂纹重新合拢：受到伤害减免 22%");
    }
};
this.set_drop(
    { obj: "res/xuhe", min: 1, max: 2, odds: 2800 },
    { obj: "eq/xuandu/yi", min: 1, max: 1, odds: 460 },
    { obj: "eq/xuandu/huan", min: 1, max: 1, odds: 420 },
    { obj: "book/book#xueyue_wuhen", min: 1, max: 1, odds: 140 }
);
