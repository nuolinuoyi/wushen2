this.inherits(AREA);
this.set({
    name: "无声",
    id: "men_wu",
    first: "men/wu/men",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "men/wu/"
});
this.map = [
    { n: "内堂", id: "men/wu/tang", p: [0, -1], exits: ["s"] },
    { n: "门前", id: "men/wu/men", p: [0, 0], exits: ["n"] }
];
