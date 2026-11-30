this.inherits(OBJ);
this.set({
    name: "阅历",
    desc: "一段走过来的路，压缩成可以拿在手里的东西。",
    unit: "点",
    value: 0,
    grade: 1
});
this.on_receive = function (me) {
    if (!this.count) return false;
    me.add_exp(this.count, this.count);
}
