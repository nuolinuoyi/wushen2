this.inherits(AREA);
this.set({
    name: "落雁",
    id: "men_luo",
    first: "men/luo/men",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "men/luo/"
});
this.map = [
    { n: "内堂", id: "men/luo/tang", p: [0, -1], exits: ["s"] },
    { n: "门前", id: "men/luo/men", p: [0, 0], exits: ["n"] }
];
