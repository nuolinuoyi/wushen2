this.inherits(ROOM);
this.set({
    name: "幽泉殿",
    desc: "一座不知何时盖起来的大殿，四角微微上翘，檐角挂着风干的毒虫串。殿中光线幽暗，正中的交椅上铺着一张黑貂皮，椅前摆着一只铜钵，钵里养着一只通体雪白的小蝎子。教主白阿九喜欢侧坐在那张椅上，手指轻轻敲着扶手，声音很轻，却能让殿里所有的虫鸣一齐停下来。",
    exits: { west: "youquan/yuankou" }
});
this.no_fight = true;
this.set_npc("npc/youquan/baiajiu");
