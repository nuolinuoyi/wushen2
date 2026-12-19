/* 虚灵 —— 渡虚台小怪：台上残存的一点念头，聚成人形，风一吹便散，风一停又聚回来。 */
this.inherits(MONSTER);
this.set({
    name: "虚灵", gender: 1, score: 7,
    desc: "一团淡得几乎看不见的人形，边缘像被水化开的墨。它不动时，透过它还能看见身后的云海；它一动，空气里便起一圈极细的涟漪，涟漪荡开的声响细细的，像是有人在很远的地方叹了口气。它没有五官，可你望着它，总觉得它正在很认真地记你的样子。"
});
WORLD.XZ.monster(this, 2860, "normal");
this.skill_map(["force", 2860], ["dodge", 2820], ["throwing", 2820], ["wanxiang_xingluo_qi", 2860, "throwing"], ["xingyun_huanying_bu", 2820, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.25) {
        WORLD.XZ.debuff(target, "xz_xuling_kong", "空落", 5000, { fy_per: -12 }, "空落：被虚灵透体而过，护体气散了一半");
        target.send_room("<hiy>虚灵轻轻一晃，半边身子穿过了$N的肩头，$N只觉肩上一轻，护着周身的劲气竟无声无息散了一半。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xukong_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/duxu/yi", min: 1, max: 1, odds: 150 },
    { obj: "eq/duxu/xue", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
