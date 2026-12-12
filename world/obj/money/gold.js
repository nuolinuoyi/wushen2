this.inherits(OBJ);
this.set({
    unit: "枚",
    name: "砂金",
    desc: "砂城通用的钱。一小片，薄得能透过光。",
    grade: 1,
    value: 100
});

// 允许出售：卖 all 时会把砂金兑成钱
this.transable = true;
