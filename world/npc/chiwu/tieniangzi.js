/* 铁娘子 —— 赤梧山熔炉坊的当家铁匠。 */
this.inherits(NPC);
this.set({
    name: "铁娘子", title: "赤梧熔炉坊主", gender: 2, age: 38, per: 21, score: 10,
    desc: "熔炉坊里火星四溅，铁娘子一手拎着一把比寻常铁锤大上一倍的巨锤，一手握铁钳从炉膛里夹出一块烧得通红的剑坯。她生得高大，一头短发被汗浸成一绺一绺贴在额角，眉眼却出奇地朗利。她把剑坯往砧上一搁，锤子「当」地落下：「看什么看？要买兵器就报名字，要聊天就帮我拉风箱。」"
});
this.set_goods(
    "eq/shiliandong/dao", "eq/shiliandong/yi", "eq/shiliandong/xue", "eq/shiliandong/huan",
    "eq/heifan/qiang", "eq/heifan/yi", "eq/heifan/xue", "eq/heifan/huan",
    "res/chitong_jing", "res/haichen_tie", "st/xuanjing"
);
