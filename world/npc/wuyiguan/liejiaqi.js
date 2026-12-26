/* 裂甲骑 —— 无衣关小怪：骨垒尽头披着满是裂纹的旧甲的骑兵，马没了，人还坐在鞍的姿势里往前冲。 */
this.inherits(MONSTER);
this.set({
    name: "裂甲骑", gender: 1, score: 8,
    desc: "一个身形魁梧的旧甲骑，胸甲上纵横交错着十几道深浅不一的刀痕，最深的那道裂口里塞着一块叠得很厚的粗布，布边用麻线密密缝住，像是缝甲的人缝到一半手就停了。他两手空着，没有兵刃，却始终半弯着腰，膝不直，像还跨在一匹看不见的马上。你靠近时，他脚跟猛地一蹬，沙地上扬起一溜烟尘，整个人低低地撞了过来，肩头一沉，直取你胸腹之间：「让开！关要破了，前头的人还等着！」",
});
WORLD.XZ.monster(this, 5280, "normal");
this.skill_map(["force", 5280], ["parry", 5245], ["staff", 5245], ["tongze_jue", 5275, "force"], ["duanbo_dinglang_qiang", 5265, "staff"], ["tianxin_shoulu_jue", 5260, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_liejia_zhuang", name: "冲阵", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被裂甲骑低头撞在胸口，气血翻涌：防御与命中下降", prop: { fy_per: -12, mz_per: -10 } });
        target.send_room("<hiy>裂甲骑肩头一沉，低着头直直撞进$N怀里，那股冲劲带着半身的风沙：「别挡道！」$N被撞得后退半步，胸口一阵发闷。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuyi_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuyiguan/dao", min: 1, max: 1, odds: 150 },
    { obj: "book/book#tongpao_dao", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);