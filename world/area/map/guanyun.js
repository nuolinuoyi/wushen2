/* 观云渡 —— 五方渡口，无根客与三碗亭所在，往东陆各处的门。 */
this.inherits(FAMILY_AREA);
this.set({
    id: "guanyun",
    name: "观云渡",
    desc: "观云渡临湫水而立，渡口石阶被千百年的船缆磨出深痕。三碗亭立着五方渡的旧碑，往北可上玉京峰，往西入朔风古道，往东是幽泉渊，三步之外犹有锁妖塔的铜铃在风里响。",
    sp: "无根客散修盟所在，不拜山门者皆可在此栖身",
    first: "guanyun/dukou",
    is_area: true,
    index: 4,
    room_path: "guanyun/",
    family: "NONE"
});
this.map = [
    { n: "观云渡口", id: "guanyun/dukou", p: [0, 2], exits: ["n", "e", "s", "w"] },
    { n: "观云长街", id: "guanyun/changjie", p: [0, 1], exits: ["n", "s", "w", "e"] },
    { n: "锁妖塔前", id: "guanyun/suoyaotaqian", p: [0, 0] },
    { n: "三碗亭", id: "guanyun/sanwanting", p: [1, 2] },
    { n: "五方渡", id: "guanyun/wufangdu", p: [0, 3], exits: ["n", "s", "w", "e"] },
    { n: "荒祠", id: "guanyun/huangci", p: [-1, 2] }
];
