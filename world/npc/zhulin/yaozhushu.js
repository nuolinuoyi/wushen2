/* 妖化竹鼠 —— 雾吞竹林小怪：吃竹笋吃到妖化的大竹鼠。 */
this.inherits(MONSTER);
this.set({
    name: "妖化竹鼠", gender: 1, score: 12,
    desc: "一只肥得滚圆的大竹鼠，皮毛被雾浸成了青灰色，两颗门牙泛着瓷一样的光。它蹲在竹根下啃食什么东西，听见动静便扭过头来，黑豆似的眼睛里透着股不属于兽类的机警。"
});
WORLD.XZ.monster(this, 55, "normal");
this.skill_map(["bite", 55], ["dodge", 40], ["qingluan_bu", 55, "dodge"]);
this.set_drop(
    { obj: "res/qingzhu_xin", min: 1, max: 2, odds: 2200 },
    { obj: "eq/zhulin/xue", min: 1, max: 1, odds: 400 },
    { obj: "eq/zhulin/huan", min: 1, max: 1, odds: 350 }
);
