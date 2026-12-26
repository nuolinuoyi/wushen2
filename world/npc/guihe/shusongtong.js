/* 守松童 —— 归鹤岭小怪：鹤栖坡上数松果的孩子，竹竿一敲，满坡松针都要跟着响。 */
this.inherits(MONSTER);
this.set({
    name: "守松童", gender: 1, score: 6,
    desc: "鹤栖坡的老松底下蹲着个十来岁的孩子，穿一件打了好几块补丁的灰夹袄，腰里别着一根细竹竿，竿头削出个小小的叉，叉里正叉着一枚松果。他把松果举到眼前晃晃，听见果核在里面「哗啦」响，才满意地放进脚边的布袋；布袋已经半满，袋口拿草绳系着，绳上挤着几根不知从哪儿捡来的白羽。见你走近，他把竹竿一横：「坡上的松果是给鹤留过冬的，一颗也不能少。」说着竹竿一抖，松针被带得满天飞起来，扑了人一脸。",
});
WORLD.XZ.monster(this, 6500, "normal");
this.skill_map(["force", 6500], ["staff", 6480], ["parry", 6480], ["baoyi_wending_jing", 6495, "force"], ["bailu_chuanlin_qiang", 6490, "staff"], ["tianxin_shoulu_jue", 6485, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_shusong_zhen", name: "松针迷眼", duration: 4500, downside: true, no_diff: true, override: 2, desc: "满眼都是细松针，又扎又痒：命中下降", prop: { mz_per: -11 } });
        target.send_room("<hiy>守松童竹竿一抖，满竿松针劈头盖脸扫下来，$N眼里进了几根，又扎又痒，眼泪都出来了。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/guihe_ling", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guihe/huan", min: 1, max: 1, odds: 110 },
    { obj: "book/book#guihe_zhang", min: 1, max: 1, odds: 20 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
