/* 宿枝客 —— 空桑林小怪：在桑树上过夜的人，衣裳里层层层缠着青丝，暖得像揣了一床被子。 */
this.inherits(MONSTER);
this.set({
    name: "宿枝客", gender: 1, score: 7,
    desc: "蚕眠径边的一棵歪桑上蹲着个人，身上裹着好几层青丝，丝缠得松而不散，看上去像披了一床薄被。他头发睡得乱翘，眼角还带着困意，手里却攥着一柄没有鞘的青木短剑，剑身薄得能透光，光下看得见木纹里渗出来的青色。他说这林里的桑认人，谁在枝上睡过，谁再来就爬不上去了——不是树不认，是树把你缠得太舒服，舍不得走。他打了个长长的哈欠，把短剑横在膝前：「借一步，让我再眯一会儿。」哈欠还没收尾，剑已经贴着你的肩头滑了下来。",
});
WORLD.XZ.monster(this, 6220, "normal");
this.skill_map(["force", 6220], ["sword", 6200], ["unarmed", 6200], ["baoyi_wending_jing", 6215, "force"], ["kongsang_jian", 6210, "sword"], ["kongzhi_zhang", 6200, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_suzhi_kun", name: "困", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被那股困意带得眼皮发沉：命中、普攻速度下降", prop: { mz_per: -11, gjsd_per: -9 } });
        target.send_room("<hiy>宿枝客又打了个哈欠，一带一带地，竟把$N也带得眼皮发沉，脑子里嗡嗡的，像裹着一层厚丝。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kongsang_si", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kongsang/yi", min: 1, max: 1, odds: 130 },
    { obj: "book/book#kongsang_jian", min: 1, max: 1, odds: 80 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
