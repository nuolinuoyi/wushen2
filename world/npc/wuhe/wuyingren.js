/* 无影人 —— 无何乡小怪：站在空白地上的人，脚下没有影子，说话前要先想一想自己是谁。 */
this.inherits(MONSTER);
this.set({
    name: "无影人", gender: 1, score: 6,
    desc: "空白地上站着一个人，衣裳、眉眼都看得清，唯独脚下空空的，没有影子。他低头看了看自己的脚，又抬头看你，像在确认什么：「你……看得见我？」他的手在半空里顿了一下，才慢慢落到身侧，「我在这儿站了很久了，走过来的人都说看不见我。你既然看得见，那你能不能告诉我——我原来，是谁？」他说这话时，手里已经多了一柄没有鞘的短匕，匕身反着白光，白光映在他脸上，脸上还是没有影子。",
});
WORLD.XZ.monster(this, 6670, "normal");
this.skill_map(["force", 6670], ["blade", 6650], ["dodge", 6645], ["kongsang_yinsi_jing", 6665, "force"], ["bailu_zhandao", 6660, "blade"], ["huijin_bu", 6655, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_wuying_hu", name: "忘影", duration: 4500, downside: true, no_diff: true, override: 2, desc: "连自己的影子都忽然想不起来：命中、闪避下降", prop: { mz_per: -11, ds_per: -9 } });
        target.send_room("<hiz>无影人匕尖从$N身侧划过，$N低头一看，脚下那道影子竟淡了一截，脑子里也跟着空了一小块。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/wuhe_chen", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuhe/huan", min: 1, max: 1, odds: 110 },
    { obj: "book/book#bailu_zhandao", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
