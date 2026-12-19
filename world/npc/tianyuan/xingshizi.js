/* 星石子 —— 天元局小怪：捡了三百年棋子的老童，身上挂满旧子，走一步响一声。 */
this.inherits(MONSTER);
this.set({
    name: "星石子", gender: 1, score: 6,
    desc: "一个身形矮小的老童，脖子上、腰上、袖口里挂满了各式各样的旧棋子，走一步便叮叮当当地响。他低着头在星坪上来回走，看见落单的星屑便蹲下去捡，捡起来在袖子上郑重地擦两下，再小心翼翼地挂回身上。听见有人走近，他抬起那张被星光照得发白的小脸，把一枚棋子往你面前一递：「你的掉地上了。」不等你答，手已经缩了回去。"
});
WORLD.XZ.monster(this, 4040, "normal");
this.skill_map(["force", 4040], ["throwing", 4005], ["dodge", 4000], ["yizi_luotian", 4040, "throwing"], ["zoubi_linyuan_bu", 4030, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_xingshizi_yao", name: "星子晃眼", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被一把星子晃花了眼：命中下降", prop: { mz_per: -14 } });
        target.send_room("<hiy>星石子把手里的棋子劈头盖脸撒过来，一蓬碎星似的亮光晃得$N眼前发花，竟一时看不清人。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/xingzi_shi", min: 1, max: 2, odds: 2400 },
    { obj: "eq/tianyuan/yi", min: 1, max: 1, odds: 120 },
    { obj: "book/book#yizi_luotian", min: 1, max: 1, odds: 60 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);
