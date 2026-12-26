this.inherits(ROOM);
this.set({
    name: "洗心池",
    desc: "廊子尽头豁然开敞，是一方低洼的池子，池水极清，清得看得见池底铺的每一块卵石；水面上却浮着一层极淡的灰白雾气，雾气贴着水面走，走到池边便散了。池沿垒着几级浸在水里的石阶，阶面被水泡得发滑，每级上都有反复踩踏磨出的浅窝。池心立着一块半人高的石碑，碑面朝上，刻着两个字：「洗心」。字口里积着水，水满不溢，映着头顶灰白的天；你俯身去看，碑上的水镜里映出的脸，竟比方才在镜门里见的那个，要年轻几分。",
    exits: { north: "zhaodan/zhaodanxin", south: "zhaodan/zhaoyinglang" }
});
this.set_npc("npc/zhaodan/jianxinke", "npc/zhaodan/xixinpo", "npc/zhaodan/zhaoyingmei");