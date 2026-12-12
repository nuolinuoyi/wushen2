this.inherits(AREA);
this.set({
    name: "砂城",
    id: "city",
    desc: "九垠之一，被砂埋过三次又挖出来三次的城。",
    first: "yz/guangchang",
    is_show: true,
    is_copy: false,
    not_fb: true,
    room_path: "yz/"
});
this.map = [
    { n: "广场", id: "yz/guangchang", p: [0, 0], exits: ["east", "west", "south"] },
    { n: "旧庙", id: "yz/wumiao", p: [-1, 0], exits: ["east", "north"] },
    { n: "长街", id: "yz/dajie", p: [1, 0], exits: ["west", "east", "north", "south"] },
    { n: "破局", id: "yz/poju", p: [1, 1], exits: ["east", "south"] },
    { n: "客舍", id: "yz/kedian", p: [0, -1], exits: ["north"] },
    { n: "墟口", id: "yz/xukou", p: [2, 0], exits: ["west", "east"] },
    { n: "势力巷", id: "yz/menxiang", p: [3, 0], exits: ["west"] }
];
