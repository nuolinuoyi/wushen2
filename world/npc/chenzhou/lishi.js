/* 沉船力士 —— 湫水沉舟小怪：当年船上的扛货力夫，如今还守着货。 */
this.inherits(MONSTER);
this.set({
    name: "沉船力士", gender: 1, score: 10,
    desc: "一具泡得发涨的高大身形，肩上还搭着当年扛货用的粗麻肩带，肩带深深勒进了肉里。他的皮肤被水泡成了青白色，手指却死死攥着一根船桅断下来的粗木，木头上还钉着生锈的铁钉。他不吼也不叫，只是闷着头，一步一步朝你压过来。"
});
WORLD.XZ.monster(this, 140, "normal");
this.skill_map(["bite", 140], ["parry", 120], ["force", 120], ["sword", 140], ["qingming_jianjue", 140, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (sh > 0 && target.hp > 0 && Math.random() < 0.18 && target.force_skill) {
        WORLD.XZ.debuff(target, "chenzhong", "沉身", 6000, { ds_per: -8 }, "肩上如压沉木：躲闪下降 8%");
        target.send_room("<hiy>$N被沉船力士的粗木扫中膝盖，腿脚一沉。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/chenmu", min: 2, max: 3, odds: 3000 },
    { obj: "eq/chenzhou/yi", min: 1, max: 1, odds: 500 },
    { obj: "eq/chenzhou/dao", min: 1, max: 1, odds: 420 }
);
