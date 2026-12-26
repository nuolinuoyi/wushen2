/* 裁叶客 —— 白露汀小怪：腰插一寸宽的薄竹刀，贴着芦叶半寸削过去，霜花落了，叶却完好。 */
this.inherits(MONSTER);
this.set({
    name: "裁叶客", gender: 1, score: 7,
    desc: "沾露滩边站着个瘦高个儿，衣摆卷到膝盖，腰间别着一把一寸宽的竹刀，刀身薄得像纸，刃上凝着一线水光。他侧着身对着一丛芦苇，起手极慢，竹刀贴着芦叶半寸滑过去，「嗒」的一声轻响，叶面上那层薄霜齐根断开，断口平得像用尺子比过；芦叶颤了颤，仍旧立着，叶面上一道痕也没有。他收了刀，用指腹在叶面上抹了一下，抹完才回头看你：「刀要薄，心要直，手要停得住。」说着，手里竹刀一翻，刀光已朝你这边贴了过来。",
});
WORLD.XZ.monster(this, 6370, "normal");
this.skill_map(["force", 6370], ["blade", 6350], ["parry", 6345], ["baoyi_wending_jing", 6365, "force"], ["bailu_zhandao", 6360, "blade"], ["chenglu_jianxin_jing", 6355, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_caiye_shuang", name: "裁霜", duration: 5000, downside: true, no_diff: true, override: 2, desc: "护身霜气被削断一层：防御、减伤下降", prop: { fy_per: -12, diff_sh_per: -8 } });
        target.send_room("<hiy>裁叶客竹刀贴着你护身半寸处滑过，「嗒」的一声轻响，$N只觉身上那层护身劲气像被齐根裁去一截，薄了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/bailu_zhu", min: 1, max: 2, odds: 2400 },
    { obj: "eq/bailu/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#bailu_zhandao", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
