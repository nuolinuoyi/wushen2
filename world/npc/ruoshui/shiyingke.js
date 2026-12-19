/* 拾影客 —— 弱水小怪：沿着沉影滩走来走去，把别人沉下的影子一片片拾起来，揣进怀里。 */
this.inherits(MONSTER);
this.set({
    name: "拾影客", gender: 1, score: 7,
    desc: "一个披着破斗篷的瘦高个子，沿着滩边慢慢走，腰上系着一串大小不一的空布袋。每走几步，他便弯下腰，两指从灰白的沙上轻轻一夹，夹起一片薄薄的东西，端详片刻，便小心地塞进一只布袋里；那些布袋看着空空的，却一只只鼓着，沉甸甸地坠着他的腰。他抬头时冲你笑了笑，一只手往你脚边指了指：「你的掉地上了，要不要我替你拾起来？」"
});
WORLD.XZ.monster(this, 3680, "normal");
this.skill_map(["force", 3680], ["parry", 3640], ["staff", 3640], ["doubing_huitian_qiang", 3670, "staff"], ["kouguan_shouye_jue", 3660, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shiyingke_shou", name: "拾影", duration: 4000, downside: true, no_diff: true, override: 2, desc: "影子被揣走了一角：命中、闪避下降", prop: { mz_per: -10, ds_per: -10 } });
        target.send_room("<hiy>拾影客抽出一根拾影的长杆，杆头往$N脚下一探，$N只觉得身上轻了一下，像是少了点什么。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/ruoshui_jing", min: 1, max: 2, odds: 2400 },
    { obj: "eq/ruoshui/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#daohai_fanjiang_gun", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
