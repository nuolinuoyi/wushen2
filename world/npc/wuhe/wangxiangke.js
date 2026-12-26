/* 忘乡客 —— 无何乡小怪：无影街上走着的人，手里攥着一张写满字的纸，纸上却没有一个字是他认得出来的。 */
this.inherits(MONSTER);
this.set({
    name: "忘乡客", gender: 1, score: 7,
    desc: "无影街的铺面跟前站着个青衫人，手里攥着一张对折的纸，纸上密密写着字，他把纸凑到眼前，一个字一个字地念，念到第三个字就卡住了，只好从头再念。念了几遍，纸角都被他捏皱了。他看见你，眼睛忽然亮了一下：「你来得正好，帮我看看——这纸上写的，是不是我家乡的名字？」他把纸递过来，手却在半途一转，纸片像刀片一样旋着飞出来，旋过的地方，空气都被割出一道白痕。",
});
WORLD.XZ.monster(this, 6700, "normal");
this.skill_map(["force", 6700], ["throwing", 6680], ["sword", 6680], ["kongsang_yinsi_jing", 6695, "force"], ["shijin_jue", 6690, "throwing"], ["kongsang_jian", 6685, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_wangxiang_wang", name: "失念", duration: 4500, downside: true, no_diff: true, override: 2, desc: "被纸刃一划，心里空了一下：普攻速度、命中下降", prop: { gjsd_per: -10, mz_per: -10 } });
        target.send_room("<hiy>忘乡客手里的纸片旋回来，擦着$N的手背掠过，$N忽然想不起自己刚才是要做什么，招式使到一半竟停了停。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wuhe_chen", min: 1, max: 2, odds: 2400 },
    { obj: "eq/wuhe/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#kongsang_jian", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
