this.inherits(NPC);
this.set({
    name: "药童",
    desc: "长街边摆着一只矮凳，凳上放着几包药，用草绳捆着。药童蹲在旁边，见人来了才站起来。",
    title: "砂城药童",
    gender: 1,
    age: 16,
    per: 20,
    score: 4,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 100,
    max_hp: 600,
    prop: { fy: 30 }
});
this.set_goods("med/hui_hp", "med/hui_mp");
this.on_master = function (me) {
    return me.notify_fail("药童摆手：我只卖药，不教人。");
}

this.set_ask("药", function (me) {
    return me.notify("「还砂散止血，回气散回气。都是三十个点，不多。」");
});
this.set_ask("伤", function (me) {
    return me.notify("「墟里出来的伤，先压住，再慢慢养。硬扛的人，最后都躺到记账人那儿去了。」");
});
this.set_ask("砂金", function (me) {
    return me.notify("「砂金能卖成钱，钱能买药。别嫌砂金薄。」");
});
