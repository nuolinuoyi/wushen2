this.inherits(AREA);
this.set({
    name: "长御",
    id: "men_chang",
    first: "men/chang/men",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "men/chang/"
});
this.map = [
    { n: "内堂", id: "men/chang/tang", p: [0, -1], exits: ["s"] },
    { n: "门前", id: "men/chang/men", p: [0, 0], exits: ["n"] }
];
