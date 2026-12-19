/* 幽泉渊 —— 万毒所钟，幽泉教祖庭。 */
this.inherits(FAMILY_AREA);
this.set({
    id: "youquan",
    name: "幽泉渊",
    desc: "幽泉渊深不见底，渊壁终年渗着暗紫的水，滴进渊底时连回声都是闷的。渊口搭着木栈道，栈道尽头一座黑漆大殿歪歪斜斜地立在雾气里，门楣上写着「幽泉」二字。",
    sp: "幽冥为家，万毒为友，噬诀、索法与毒掌",
    first: "youquan/yuankou",
    is_area: true,
    index: 3,
    room_path: "youquan/",
    family: "YOUQUAN"
});
this.map = [
    { n: "幽泉渊口", id: "youquan/yuankou", p: [0, 1], exits: ["n", "e"] },
    { n: "血莲栈道", id: "youquan/xuelianzhandao", p: [0, 0] },
    { n: "幽泉殿", id: "youquan/youquandian", p: [1, 1] }
];
