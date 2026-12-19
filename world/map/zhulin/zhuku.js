this.inherits(ROOM);
this.set({
    name: "竹窟",
    desc: "竹林的正中原来是一个巨大的老竹桩，桩心被掏空了，露出一个黑洞洞的窟。窟口缠绕着无数灰白的根须，根须一屈一伸，竟像在呼吸。窟里铺着厚厚一层竹叶，叶下垫着些什么，轮廓鼓鼓囊囊的，你不愿细想。雾在这里不再流动，而是凝成一团一团的白，悬在窟顶，像是谁的眼睛。",
    exits: { south: "zhulin/wulin" }
});
this.set_npc("npc/zhulin/zhumu");
