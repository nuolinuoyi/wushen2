this.inherits(ROOM);
this.set({
    name: "关楼",
    desc: "一座土石垒起来的关楼，楼身不高，却被风沙磨得四角圆钝，像一块被人握了很多年的石头。关门是两扇厚木板拼的，板面密密钉着旧甲片，甲片大大小小、颜色不一，有的是铁色，有的是铜色，钉得却很齐整，一看就是一匹一片从阵亡的人身上拆下来、又一片一片补上去的。门洞上方悬着一只破了的铜铃，铃舌只剩半截，风一吹，闷闷地响一声，又停住。楼下的墙根处堆着几捆晒干的旧衣，衣上补丁摞着补丁，最上面那件摊开着，领口磨得发白，却仍叠得方方正正。",
    exits: { north: "wuyiguan/gulei" }
});
this.set_npc("npc/wuyiguan/shuzu", "npc/wuyiguan/shuzu", "npc/wuyiguan/shuzu");