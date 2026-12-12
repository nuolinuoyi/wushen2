this.inherits(AREA);
this.set({
    name: "矾楼",
    id: "men_fan",
    first: "men/fan/men",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "men/fan/"
});
this.map = [
    { n: "内堂", id: "men/fan/tang", p: [0, -1], exits: ["s"] },
    { n: "门前", id: "men/fan/men", p: [0, 0], exits: ["n"] }
];
