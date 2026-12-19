/* 司阶甲士 —— 钧天阙小怪：一级台阶一个人，数错了阶便拿铜锤来数。 */
this.inherits(MONSTER);
this.set({
    name: "司阶甲士", gender: 1, score: 7,
    desc: "一个矮壮的甲士，穿着以铜片缀成的旧甲，铜片被拍得上亮下暗，像是常常有人站在这一级，拿掌心去拍台阶上的灰。他手里提着一柄短柄铜锤，锤头不大，却沉得异样，锤面上刻着一个「阶」字。他站在第九级玉阶上，眼睛却一直数着脚下那一横一横的纹路，嘴唇无声地动着；走到他面前，他才抬起头，认真地说：「你踏错了一级。」"
});
WORLD.XZ.monster(this, 3500, "normal");
this.skill_map(["force", 3500], ["club", 3450], ["parry", 3450], ["bengshi_liebei_gun", 3490, "club"], ["kouguan_shouye_jue", 3480, "parry"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_sijie_zheng", name: "阶震", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被台阶传来的震动震得胸闷：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>司阶甲士一锤磕在玉阶上，震波顺着石阶直窜到$N膝头，$N只觉得胸口一闷。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/wushe_tong", min: 1, max: 2, odds: 2400 },
    { obj: "eq/juntian/xue", min: 1, max: 1, odds: 150 },
    { obj: "book/book#qianxing_yinchao_suo", min: 1, max: 1, odds: 170 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
