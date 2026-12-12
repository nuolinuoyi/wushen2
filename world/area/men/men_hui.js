this.inherits(AREA);
this.set({
    name: "灰塔",
    id: "men_hui",
    first: "men/hui/men",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "men/hui/"
});
this.map = [
    { n: "内堂", id: "men/hui/tang", p: [0, -1], exits: ["s"] },
    { n: "门前", id: "men/hui/men", p: [0, 0], exits: ["n"] }
];
