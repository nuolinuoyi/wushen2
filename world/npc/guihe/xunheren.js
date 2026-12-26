/* 驯鹤人 —— 归鹤岭小怪：旧松径上吹骨哨的人，哨音一起，天上的鹤便要应一声。 */
this.inherits(MONSTER);
this.set({
    name: "驯鹤人", gender: 1, score: 7,
    desc: "旧松径的大青石边站着个精瘦汉子，嘴里衔着一截磨得发亮的骨哨，哨身短短的，上头的纹路被牙咬得光滑。他一天只吹三声哨，早一声，午一声，晚一声；哨音又细又长，一吹起来，岭上的老松都要跟着晃一下。天上有鹤飞过，听见哨音便收翅打个旋，往北去了。汉子见有人来，把骨哨从嘴里取下来，在袖口上擦了擦：「鹤不认人，只认哨。」他把哨子往你面前晃了晃，手腕一翻，另一只手里已多了一根白羽削的短刺，刺尖对着你胸口。",
});
WORLD.XZ.monster(this, 6520, "normal");
this.skill_map(["force", 6520], ["dodge", 6495], ["throwing", 6495], ["kongsang_yinsi_jing", 6515, "force"], ["huijin_bu", 6510, "dodge"], ["shijin_jue", 6505, "throwing"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_xunhe_shao", name: "哨鸣", duration: 4500, downside: true, no_diff: true, override: 2, desc: "哨音穿耳，心神被牵：闪避、普攻速度下降", prop: { ds_per: -11, gjsd_per: -9 } });
        target.send_room("<hiz>驯鹤人忽然吹出一声短哨，哨音又尖又细，顺着耳道直钻进脑子里；$N脚下一乱，脚步竟不由自主地跟着哨音偏了半步。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/guihe_ling", min: 1, max: 2, odds: 2400 },
    { obj: "eq/guihe/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#guihe_zhang", min: 1, max: 1, odds: 25 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
