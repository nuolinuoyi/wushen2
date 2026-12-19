/* 抄书妪 —— 汗青小怪：在断简林里抄了一辈子残简的老妇人，抄错一个字，便要把那一页撕了重来。 */
this.inherits(MONSTER);
this.set({
    name: "抄书妪", gender: 2, score: 7,
    desc: "一个佝偻的老妇人盘腿坐在断简林中，膝上摊着一卷抄到一半的竹简，手边搁着一只缺口的青瓷笔洗，水已墨得看不出颜色。她抄得很慢，一笔一画，落笔时连呼吸都停住；抄到一处，忽然停下，把笔往洗里一涮，将刚写的那一片简整片抽出来，看也不看，往身后一丢。她身后这样的废简已堆成了一座小山。听见有人来，她不抬头，只哑着嗓子问：「你也来抄？抄错了可不许哭。」"
});
WORLD.XZ.monster(this, 4430, "normal");
this.skill_map(["force", 4430], ["parry", 4395], ["unarmed", 4395], ["taishang_buzheng_jing", 4420, "parry"], ["chunqiu_bixiao_zhang", 4430, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_chaoshu_cuo", name: "错字", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被她一笔点在破绽上：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>抄书妪手腕一抬，笔杆在$N护身劲气上轻轻一点：「这一笔，写错了。」$N只觉那一点处劲气一泄，护势竟松了一线。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/shanyu_jian", min: 1, max: 2, odds: 2400 },
    { obj: "eq/hanqing/dao", min: 1, max: 1, odds: 150 },
    { obj: "book/book#chunqiu_bixiao_zhang", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
