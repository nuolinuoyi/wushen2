this.inherits(ROOM);
this.set({
    name: "御河桥",
    desc: "一座单孔石拱桥横在御河上，桥栏烧塌了大半，只剩北侧还立着两截望柱，柱头蹲着的小石狮子被火烤得裂开了嘴。桥下的河水是看不见的——河床早已烧干，只剩一层厚厚的灰，灰里埋着些说不清是什么的东西，偶尔有一星暗火从灰缝里跳出来，又很快黯下去。过了桥，远远便能望见宫城那两扇被烧得只剩门轴的宫门。",
    exits: { north: "huozhong/gongmen", south: "huozhong/yujin" }
});
this.set_npc("npc/huozhong/jiaoji", "npc/huozhong/jiaoji", "npc/huozhong/huikui");
