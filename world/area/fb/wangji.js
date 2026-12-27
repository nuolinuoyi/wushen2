/* 副本 v0.6：忘机渚（5450–5600） */
this.inherits(AREA);
this.set({
    id: "wangji", name: "忘机渚", first: "wangji/shatou", is_copy: true, is_show: true,
    is_diffi: true, multi_opt: true, expend: 10, exp: 340000000000, pot: 340000000000, score: 100, room_path: "wangji/", ss_title: "忘机",
    desc: "照胆台再往北，铜气散尽，眼前忽然亮了起来——不是灯亮，是水亮。一带白茫茫的大水横在前头，水阔得望不见对岸，水面平得像一张摊开的白纸，风一吹，满纸细纹。水心托着一抹狭长的沙洲，洲上长着成片的白芦，芦花正开，风过处，漫天芦絮像落了半场早雪。水边浅滩上立着几块青石，石面被水汽养得温润，石上歇着几只白鸥，也不怕人，你走近了，它才慢悠悠地侧一侧头，看你一眼，像是懒得计较。岸头刻着一行字：「鸥鹭忘机」。",
    drops: ["book/book#wangji_oubu", "book/book#wangji_wuxin_zhang", "eq/wangji/zhang", "eq/wangji/yi", "eq/wangji/xue", "eq/wangji/huan", "res/wangji_yu", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "沙头", id: "wangji/shatou", p: [0, 3], exits: ["n"] },
    { n: "鸥盟滩", id: "wangji/oumengtan", p: [0, 2], exits: ["n", "s"] },
    { n: "忘机亭", id: "wangji/wangjiting", p: [0, 1], exits: ["n", "s"] },
    { n: "忘机心", id: "wangji/wangjixin", p: [0, 0], exits: [] }
];