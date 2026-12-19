/* 旧乐正 —— 钧天阙小怪：听了一辈子旧谱的老人，耳朵早听不见了，却比谁都清楚哪一声响错了。 */
this.inherits(MONSTER);
this.set({
    name: "旧乐正", gender: 1, score: 7,
    desc: "一个枯瘦的老者，穿着一身早已褪成灰白色的旧乐官袍，腰上还系着一条断过的革带，结打得很别扭。他背对着来人站在编钟前，掌心轻轻搭在最大那口钟的钟沿上，随着钟声一下一下地打拍子；他的耳朵干瘪内陷，显然早已听不见任何声音，可每一回钟声响完，他都会准确地叹一口气，低声念：「又错了一分。」有人踏进殿来，他头也不回，只把停在钟沿的那只手缓缓抬起。"
});
WORLD.XZ.monster(this, 3550, "normal");
this.skill_map(["force", 3550], ["unarmed", 3510], ["dodge", 3510], ["chuanxiao_lieyun_shou", 3540, "unarmed"], ["zoubi_linyuan_bu", 3530, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_yuezheng_pai", name: "拍板", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被旧乐正的节拍打乱了出手：普攻速度下降", prop: { gjsd_per: -12 } });
        target.send_room("<hiy>旧乐正一掌拍在钟沿上，那一声「嗡」顺着空气压过来，把$N正欲递出的招式生生打乱了一拍。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wushe_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/juntian/huan", min: 1, max: 1, odds: 120 },
    { obj: "book/book#qianxing_yinchao_suo", min: 1, max: 1, odds: 150 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
