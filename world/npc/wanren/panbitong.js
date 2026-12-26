/* 攀壁童 —— 万仞壁小怪：壁脚乱石堆里练攀岩的孩子；大人攀不上去的地方，他拿一根断棍垫着脚，偏要试试。 */
this.inherits(MONSTER);
this.set({
    name: "攀壁童", gender: 1, score: 6,
    desc: "乱石堆上蹲着个黑瘦的孩子，约莫十来岁，光着膀子，脊背上一层薄薄的石粉，像落了霜。他手里攥着一根比别人胳膊还粗的断棍，棍头圆得发亮，正拿它在面前一块大石上一下一下地磕，磕一会儿，就抬头看看头顶没入云里的绝壁，咽一口唾沫。你走近，他也不怕生，把棍子往地上一顿：「你上得去么？我上到这儿就上不去了。」他说着忽然咧嘴一笑，双手把棍子从地上一拎，贴着石堆横扫而来：「不过师父说，上不去的就是墙，上得去的才是路——你试试我这根棍子！」",
});
WORLD.XZ.monster(this, 5640, "normal");
this.skill_map(["force", 5640], ["club", 5605], ["dodge", 5605], ["tongze_jue", 5635, "force"], ["wanren_kaishan_gun", 5635, "club"], ["zoubi_linyuan_bu", 5620, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_panbi_qiao", name: "磕石", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被断棍磕在膝骨上，腿脚发麻：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>攀壁童把断棍往上一撩，正磕在$N膝骨上，像在石头上试锤：「这里软，从这里凿最省力！」$N膝头一麻，脚下慢了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wanren_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wanren/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#wanren_kaishan_gun", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);