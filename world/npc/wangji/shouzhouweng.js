/* 守洲翁 —— 忘机渚小怪：沙头补网的老人；网破了他就补，补好了又舍不得下水，说水里的东西早忘了怎么被网。 */
this.inherits(MONSTER);
this.set({
    name: "守洲翁", gender: 1, score: 6,
    desc: "沙嘴尽头蹲着个戴旧斗笠的老人，斗笠编得极粗，笠沿垂着几缕散了的水草，被风吹得贴在额前。他膝上摊着半张破网，网眼大得能漏过巴掌大的鱼，他却补得一针不苟，手里的木梭穿过来穿过去，沙地上落着一圈碎线头。你站在他面前，他才停了手，把梭子往网里一别，抬起斗笠底下那双被水光养得极亮的眼睛：「这滩上的鸥，喂了它们三十年，没一只认得我。也好，认得就生分了。」话音未落，他手里那根补网的木梭忽然脱手飞出，梭尖带着一截湿线，贴着水面直取你脚踝。",
});
WORLD.XZ.monster(this, 5490, "normal");
this.skill_map(["force", 5490], ["dodge", 5455], ["whip", 5455], ["taiqing_ningxi_jing", 5485, "force"], ["wangji_oubu", 5480, "dodge"], ["tianxian_suo", 5480, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shouzhou_chan", name: "湿线", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被湿线缠住脚踝，步法一滞：闪避下降", prop: { ds_per: -12 } });
        target.send_room("<hiy>守洲翁手里木梭一带，一截湿漉漉的网线在$N脚踝上绕了半圈，线细得几乎看不见，却带着水的坠劲：「网破了，线还在。」$N脚下一滞，步子顿时迟了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wangji_yu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wangji/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#wangji_oubu", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);