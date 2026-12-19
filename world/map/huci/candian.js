this.inherits(ROOM);
this.set({
    name: "残殿",
    desc: "正殿的屋顶塌了半边，露出的椽子上挂着一串串褪色的幡。供桌尚在，桌上的香炉里插着三炷燃了半截的香，香头红得扎眼。桌后的神像被烧得面目全非，只剩下半张微微上扬的嘴角，像是在笑。殿角堆着几具纸扎的人偶，白脸上用朱砂点着腮红，你走近时，其中一具的头慢慢偏了一下。",
    exits: { north: "huci/humiange", south: "huci/qianting" }
});
this.set_npc("npc/huci/zhiren", "npc/huci/mixinhu");
