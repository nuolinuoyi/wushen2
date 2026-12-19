/* 空手客 —— 渡虚台小怪：早先走到台前又退回去的人，赤手空拳折返，只因当年怎么也没敢踏上最后一步。 */
this.inherits(MONSTER);
this.set({
    name: "空手客", gender: 1, score: 8,
    desc: "一个身形清瘦的中年人，一身风尘仆仆的旧袍，两手空空，连一柄木剑也没带。他的步子沉稳，呼吸绵长，看得出底子极厚。只是那双眼睛不大对劲：明明站在云海之上，目光却总往脚下缩，好像脚下这块台子是空的。他见你走近，先退半步，才摆开架势，掌风却一点不含糊。"
});
WORLD.XZ.monster(this, 2910, "normal");
this.skill_map(["force", 2910], ["unarmed", 2870], ["parry", 2870], ["hantian_zhang", 2910, "unarmed"], ["buzhou_yutian_jue", 2910, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        target.add_status({ id: "xz_kongshou_zhen", name: "震掌", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被空手客的掌风震得胸口气血翻涌：普攻速度下降", prop: { gjsd_per: -14 } });
        target.send_room("<hiy>空手客一掌拍空，掌风却隔空震在$N胸口，$N只觉气骨一酥，出招收势都慢了半拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xukong_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/duxu/xue", min: 1, max: 1, odds: 150 },
    { obj: "eq/duxu/huan", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
