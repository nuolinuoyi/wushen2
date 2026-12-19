/* 淬火傀 —— 大冶小怪：泡在淬池里的铁人，出池时身上还挂着一层白汽，走一步，石板便留下一只湿脚印。 */
this.inherits(MONSTER);
this.set({
    name: "淬火傀", gender: 1, score: 8,
    desc: "一具从淬池里爬出来的铁人，通体乌蓝，胸口正中有一道从肩到腰的旧裂缝，裂缝里还沁着水珠。它走得很慢，每一步落下去，脚下便「嗤」的一声腾起一小团白汽；它抬起手，五指并拢如刃，指缝里还往下滴着淬过它的冷水，水滴落地，砸出一个个针尖大的小坑。它不说话，只是朝来人缓缓地、一寸一寸地合拢双臂，像把一块烧红的铁重新夹回砧上。"
});
WORLD.XZ.monster(this, 4250, "normal");
this.skill_map(["force", 4250], ["parry", 4215], ["staff", 4215], ["tianxin_shoulu_jue", 4240, "parry"], ["duanbo_dinglang_qiang", 4240, "staff"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_cuihuo_han", name: "淬寒", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被淬池冷水激了一下：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>淬火傀一掌贴着$N手臂擦过，掌心那点冷水溅在$N脉门上，$N只觉半边身子一激灵，手都慢了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/chixin_tie", min: 1, max: 2, odds: 2400 },
    { obj: "eq/daye/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tianxin_shoulu_jue", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
