/* 回气丹 —— 补益内力的丹丸。 */
this.inherits(OBJ);
this.set({ name: "回气丹", desc: "以灵草液炼成的青色药丸，含着满口清凉，咽下后四肢百骸都松快。", unit: "颗", value: 1800, combined: true, transable: true, grade: 1 });
this.distime = 6000;
this.action_msg = "服";
this.on_use = function (me) {
    me.add_mp(Math.round(me.max_mp * 0.3) + 100);
    me.send_room("<hig>$N服下一颗回气丹，一股清凉自咽喉直落丹田，枯竭的玄息又充盈起来。</hig>");
};
