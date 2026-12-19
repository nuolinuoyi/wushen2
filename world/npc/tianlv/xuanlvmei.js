/* 悬律魅 —— 天律台小怪：悬律廊里勾人情思的魅影，最善拿「你差一点就合了规矩」来诱惑人。 */
this.inherits(MONSTER);
this.set({
    name: "悬律魅", gender: 2, score: 7,
    desc: "一个悬在素绢之间的女子，一袭素衣，衣带与绢条缠在一起，仿佛她也是律条的一部分。她的眉眼很柔，看人时总笑盈盈的，一只手指勾着一条垂下来的素绢，绢上写着一行小字，她把绢轻轻一抖，那行字便像活了一样，朝人眼前飘去——那上面写的，正是你此刻心里最想听的那一句。她也不逼近，只悬在那里，轻声细语：「你差的，只是这一条。低头，就当没看见，就过去了。」"
});
WORLD.XZ.monster(this, 4890, "normal");
this.skill_map(["force", 4890], ["parry", 4855], ["whip", 4855], ["taishang_buzheng_jing", 4880, "parry"], ["tianxian_suo", 4880, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_xuanlv_huo", name: "律惑", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被那句轻声细语扰了心神：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>悬律魅素绢一抖，那行字在$N眼前一晃，$N耳边便响起一句极轻的：「就这样吧。」心一软，出手便偏了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/tianlv_jin", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianlv/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#xuanlv_duanzui_qiang", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
