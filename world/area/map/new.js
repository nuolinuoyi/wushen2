this.inherits(AREA);
this.set({
    name: "入门",
    id: "newbie",
    first: "new/new1",
    is_show: false,
    is_copy: false,
    not_fb: true,
    room_path: "new/"
});
this.map = [
    { n: "入门室", id: "new/new1", p: [0, 0], exits: ["east"] },
    { n: "授录室", id: "new/new2", p: [1, 0], exits: ["west", "east"] },
    { n: "砂门口", id: "new/new3", p: [2, 0], exits: ["west"] }
];
