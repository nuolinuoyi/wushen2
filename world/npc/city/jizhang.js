this.inherits(NPC);
this.set({
    name: "记账人",
    desc: "破局里唯一坐着的人。面前一张矮桌，桌上有一本很厚的册子，册子上的字密得像砂。",
    title: "砂城记录者",
    gender: 2,
    age: 34,
    per: 24,
    score: 10,
    family: FAMILIES.NONE,
    level: 1,
    max_mp: 500,
    max_hp: 1500,
    prop: { fy: 80 }
});
this.on_master = function (me) {
    return me.notify_fail("记账人头也不抬：我记的是死人，不记徒弟。");
}

this.set_ask("账", function (me) {
    return me.notify("「总账缺了三页。缺的那三页在地窖，在别人的金库里，在一条走到头才看得见的路上。」");
});
this.set_ask("总账", function (me) {
    return me.notify("「我记的是数，不是命。数对不上，人就白死了。」");
});
this.set_ask("死人", function (me) {
    return me.notify("记账人翻了一页册子：「名字划掉的，都是下墟没上来的。我记得他们，你记不住。」");
});
this.set_ask("墟", function (me) {
    return me.notify("「每一趟都有完成度。清不干净，等于没去。账上不给你记。」");
});
this.set_ask("境界", function (me) {
    return me.notify("「拾武人往上还有五层。你现在这层，名字还写在册子最前面。」");
});
this.set_ask("武录", function (me) {
    return me.notify("「书估卖字，我记名字。字可以买，名字得自己挣。」");
});
