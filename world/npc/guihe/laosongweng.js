/* 老松翁 —— 归鹤岭小怪：振羽台边的老翁，会说鹤话，临崖站着，学一声鹤叫，天边便真的有鹤应他。 */
this.inherits(MONSTER);
this.set({
    name: "老松翁", gender: 1, score: 7,
    desc: "振羽台临崖的一角站着个须发皆白的老翁，穿一件宽大的旧松绿袍，袍角被山风掀起又落下，落得极稳。他不看人，只仰着头望北边，望一会儿，把双手拢在嘴边，从喉咙里滚出一声低低的鹤鸣；那声音一点也不像人，起调极长，收尾却陡然一沉，沉得像翅膀收拢。天边竟真的传来一声回应，又远又轻。老翁放下手，回头看你：「鹤认我，是因为我学了它五十年。」他垂下眼，两掌缓缓抬起，掌心朝下，像鹤翼收势，「你要学，先站住别动，看它收翅。」",
});
WORLD.XZ.monster(this, 6535, "normal");
this.skill_map(["force", 6535], ["unarmed", 6510], ["parry", 6505], ["chenglu_jianxin_jing", 6530, "parry"], ["baoyi_wending_jing", 6525, "force"], ["guihe_zhang", 6520, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_laosong_shouchi", name: "收翅", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被老翁那股收势压得抬不起手：防御、命中下降", prop: { fy_per: -12, mz_per: -10 } });
        target.send_room("<hiy>老松翁双掌缓缓下压，像鹤收翅一样压下来，$N只觉肩头一沉，刚提起的招式被硬生生按了回去。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/guihe_ling", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guihe/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#guihe_zhang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
