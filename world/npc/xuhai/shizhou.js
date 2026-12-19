/* 蚀舟虫 —— 墟海小怪：蛀在旧船板里的虫，一手一口，把一条船慢慢吃成一捧灰。 */
this.inherits(MONSTER);
this.set({
    name: "蚀舟虫", gender: 1, score: 8,
    desc: "一头小牛犊大小的灰白肉虫，背甲是一层叠一层的旧船板，每一片都咬合得严丝合缝，边缘却全是被自己啃出来的缺口。它没有眼睛，嘴是一圈又一圈往里旋的细牙，爬过的地方木屑纷飞，留下一道亮闪闪的黏液。它不追人，只认发着木香和铁锈味的东西——你腰间的兵器、靴底的皮，在它闻来大约都算得上一条新船。"
});
WORLD.XZ.monster(this, 3080, "normal");
this.skill_map(["force", 3080], ["bite", 3020], ["dodge", 3020], ["huxiao_shihun", 3060, "bite"], ["zoubi_linyuan_bu", 3050, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shizhou_yuan", name: "船蛀", duration: 4000, downside: true, no_diff: true, override: 2, desc: "护具被蛀松了一角：防御下降", prop: { fy_per: -10 } });
        target.send_room("<hiy>蚀舟虫一口咬在$N衣角上，咽下去时发出令人牙酸的「咯吱」声，护具像被啃掉了一层漆。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xuchao_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xuhai/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zoubi_linyuan_bu", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
