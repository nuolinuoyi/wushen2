/* 司律 —— 天律台小怪：律门前执秤的司律，凡过门者，先要上秤，秤不看轻重，只看「合」与「不合」。 */
this.inherits(MONSTER);
this.set({
    name: "司律", gender: 1, score: 6,
    desc: "一个穿青色法衣的中年人，腰间挂着那只小秤，手里捧着一册薄薄的律本，封面早已翻得起了毛。他立于门内石道正中，见人入门，便翻开律本，也不抬头：「姓名、来处、所犯何条？」问完了才抬眼，目光落在你身上，像在称一样东西：「不必答。你一进门，秤已经称过了。」说罢，他把秤杆从腰间取下，往前平平一递——那秤杆在掌中，竟也是一件兵刃。"
});
WORLD.XZ.monster(this, 4840, "normal");
this.skill_map(["force", 4840], ["parry", 4805], ["whip", 4805], ["kouguan_shouye_jue", 4830, "parry"], ["weibian_sanjue_suo", 4830, "whip"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_silv_cheng", name: "称量", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被秤杆点了一记，气血一沉：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>司律把秤杆往$N腕上一搭，像在称一件货物：「轻了。」秤杆轻轻一压，$N只觉护身劲气被压得沉稳了一截。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/tianlv_jin", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianlv/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#tianlv_feigui", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
