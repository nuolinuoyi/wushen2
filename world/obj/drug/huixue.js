/* 回血丹 —— 青芜药铺常备的伤药。 */
this.inherits(OBJ);
this.set({ name: "回血丹", desc: "青芜药铺柳三娘亲手搓的药丸，褐如泥土，入口微甜，能迅速收拢翻腾的气血。", unit: "颗", value: 1500, combined: true, transable: true, grade: 1 });
this.distime = 6000;
this.action_msg = "服";
this.on_use = function (me) {
    let v = Math.round(me.max_hp * 0.35) + 200;
    me.do_recover(v);
    me.send_room("<hig>$N服下一颗回血丹，一股暖意自丹田化开，翻腾的气血渐渐平复。</hig>");
};
