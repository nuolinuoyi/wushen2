/* 洗心妪 —— 照胆台小怪：洗心池边替人舀水的老妪；她舀了一辈子水，自己却从不往池里照一照。 */
this.inherits(MONSTER);
this.set({
    name: "洗心妪", gender: 2, score: 7,
    desc: "洗心池边的石阶上坐着个老婆子，身量矮小，袖子松松地挽过肘，脚边搁着一只豁了口的木瓢，瓢把被手磨得又光又黑，像上了一层漆。她舀起一瓢池水，也不递给谁，只是慢慢倾斜，看水从瓢沿一线一线淌回池里；淌完了，再舀一瓢，一遍又一遍，水声在这方开敞的池边格外清冷。你走近，她才抬起眼，眼白浑浊，看人时却像能看到人心里去：「来洗心的？坐吧。水凉，忍一忍。」她说着把木瓢在池沿一磕，瓢里的水竟凝成一条细练，随手就朝你甩过来。",
});
WORLD.XZ.monster(this, 5390, "normal");
this.skill_map(["force", 5390], ["dodge", 5355], ["whip", 5355], ["kouzhong_yangqi_pian", 5385, "force"], ["xingcha_duhai_bu", 5375, "dodge"], ["zhaodan_suo", 5385, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_xixin_liang", name: "洗心", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被池水溅在额上，心神一清反生怯意：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>洗心妪木瓢一甩，一练池水泼在$N额上，凉意直透眉心；$N脑中一清，身上那股锐气却跟着泄了一半，出手顿时慢了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/zhaodan_guang", min: 1, max: 2, odds: 2400 },
    { obj: "eq/zhaodan/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#zhaodan_suo", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);