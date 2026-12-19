this.inherits(ROOM);
this.set({
    name: "天元",
    desc: "棋枰正中那一点。平日天元从不落子，此刻那一点上却悬着一枚白子，转得极慢极慢，像一轮被冻住的月亮。子下是一小块温润的夜，夜上坐着一个人，膝前摆着黑白两罐棋子，罐口都空着，仿佛这一局从没真正开始过。你踏上这一点的瞬间，四下十九道星线一齐亮了一亮，又缓缓暗下去——整盘棋，在等你坐。",
    exits: { south: "tianyuan/zhongfu" }
});
this.set_npc("npc/tianyuan/yi");
