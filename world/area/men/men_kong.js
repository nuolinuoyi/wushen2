this.inherits(AREA);
this.set({
    name: "空渡",
    id: "men_kong",
    first: "men/kong/men",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "men/kong/"
});
this.map = [
    { n: "内堂", id: "men/kong/tang", p: [0, -1], exits: ["s"] },
    { n: "门前", id: "men/kong/men", p: [0, 0], exits: ["n"] }
];
