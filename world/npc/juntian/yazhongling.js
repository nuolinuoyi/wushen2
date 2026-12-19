/* 哑钟灵 —— 钧天阙小怪：没被敲响的钟，自己闷出了性子，专往人耳边送它那些没响出来的声。 */
this.inherits(MONSTER);
this.set({
    name: "哑钟灵", gender: 1, score: 8,
    desc: "一口半人高的旧铜钟，钟口生着一圈铜绿，悬在无声殿的半空里，不靠绳也不靠架。它本是有舌的钟，钟舌早锈断了，可它自己并不甘心哑着——一有活人走近，它便轻轻一晃，把那口从未响过的声音直直送进人耳里：先是一阵极低的嗡鸣，继而像有千百口钟同时在颅骨深处一齐叩响。它不会说话，只会用钟声问人：你听清了吗？"
});
WORLD.XZ.monster(this, 3520, "normal");
this.skill_map(["force", 3520], ["club", 3480], ["parry", 3480], ["kouzhong_yangqi_pian", 3510, "force"], ["kouguan_shouye_jue", 3500, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_yazhong_ming", name: "哑鸣", duration: 4000, downside: true, no_diff: true, override: 2, desc: "颅骨深处嗡嗡作响：命中、普攻速度下降", prop: { mz_per: -12, gjsd_per: -10 } });
        target.send_room("<hiy>哑钟灵贴着$N耳畔一晃，那口从未响过的钟声直灌进$N脑子里，震得$N眼前一阵发花。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wushe_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/juntian/yi", min: 1, max: 1, odds: 150 },
    { obj: "book/book#kouzhong_yangqi_pian", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
