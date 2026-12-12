this.inherits(AREA);
this.set({
    name: "野地",
    id: "ye",
    first: "ye/shatan",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "ye/"
});
this.map = [
    { n: "砂海滩", id: "ye/shatan", p: [0, 0], exits: ["n", "e"] },
    { n: "断桥外", id: "ye/duanqiao", p: [1, 0], exits: ["w", "e"] },
    { n: "旧驿", id: "ye/jiuyi", p: [2, 0], exits: ["w"] }
];
