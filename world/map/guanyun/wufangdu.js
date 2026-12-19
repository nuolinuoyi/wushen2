this.inherits(ROOM);
this.set({
    name: "五方渡",
    desc: "一面巨大的青石照壁横在渡口中央，壁上刻着东陆舆图：玉京在北，幽泉在东，朔风在西，玄都在云更深处的北尽头。石壁下停着四辆往来的驿车，车夫们凑在一处掷骰子赌茶钱。此处四通八达，往北回观云渡口，往北面驿道可上玉京峰，往西是朔风古道口，往东是幽泉渊口。",
    exits: { north: "guanyun/dukou", south: "yuqing/shanmen", west: "shuofeng/gudaokou", east: "youquan/yuankou" }
});
this.no_fight = true;
