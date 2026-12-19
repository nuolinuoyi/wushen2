/* 无晓客 —— 长夜小怪：在无晓街上走了太久的人，忘了自己从哪一头来，只记得还要往前走。 */
this.inherits(MONSTER);
this.set({
    name: "无晓客", gender: 1, score: 7,
    desc: "一个形容枯槁的旅人，背着一只旧褡裢，腰间别着一柄卷了刃的短刀。他在无晓街上来回走，走过去，又走回来，脚底的旧鞋磨得只剩半层底；每走到街尽头便停下，抬头望望那块不见一颗星的天，再转过身来，继续走。他不认得人，只管迎面走来就搭话：「借问一声，前头……可曾见过天亮？」问完了也不等你答，像是早知没有答案，只是话已出口，收不回去。"
});
WORLD.XZ.monster(this, 4515, "normal");
this.skill_map(["force", 4515], ["parry", 4480], ["blade", 4480], ["kouguan_shouye_jue", 4510, "parry"], ["shouye_zhangeng_dao", 4515, "blade"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_wuxiao_pi", name: "疲旅", duration: 4000, downside: true, no_diff: true, override: 2, desc: "像是走了太久的路，脚下一沉：闪避下降", prop: { ds_per: -14 } });
        target.send_room("<hiy>无晓客低头一撞，那一撞带着一股走了太久的疲乏，撞得$N脚下一沉，连闪避都慢了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/changye_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/changye/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#shouye_zhangeng_dao", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
