/* 妄念 —— 问天崖·心魔劫小怪：你自以为对的那条路。 */
this.inherits(MONSTER);
this.set({
    name: "妄念", gender: 1, score: 10,
    desc: "一个披着华服的人影，衣袂曳地，周身的云气都为它让开一条路。它的脸上一直挂着一种笃定的笑，那笑让你觉得荒谬——又让你隐隐有些羡慕。它抬手一指，指尖所指处，云气自动凝成一条金光大道，道的尽头隐约有万丈霞光。"
});
WORLD.XZ.monster(this, 980, "normal");
this.skill_map(["bite", 980], ["parry", 940], ["force", 940], ["sword", 980], ["qingming_wentian_jian", 980, "sword"], ["taiwei_wenxin_pian", 940, "force"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.35) {
        target.add_status({ id: "wangnian", name: "妄念", duration: 6000, downside: true, no_diff: true, override: 2, desc: "被妄念所惑：无法凝聚心神施展绝招" });
        target.send_room("<hiz>妄念指向那条金光大道：「随我来，这一条路不用吃苦。」$N一时竟有些迈不动步。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/daoxin", min: 1, max: 1, odds: 2400 },
    { obj: "res/xuhe", min: 1, max: 2, odds: 3000 },
    { obj: "st/xuanjing", min: 30, max: 50, odds: 4000 }
);
