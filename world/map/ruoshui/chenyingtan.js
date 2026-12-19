this.inherits(ROOM);
this.set({
    name: "沉影滩",
    desc: "滩上的沙子是灰白的，干得像粉，一脚踩下去，脚下先陷出半个脚印，随即自己慢慢平复。这里的黑水只到膝弯，可水里站着的「人」却很多：有挑着担子的货郎、有背着书箱的后生、有拄着拐的老妇，一个个低着头，只在水里露出半截身子，侧脸都在看着岸边，谁也没有出声。若你低头看自己的倒影，那影子会比你慢上半拍，慢着慢着，就慢慢沉进了黑水里。",
    exits: { north: "ruoshui/fumo", south: "ruoshui/ruoshuijin" }
});
this.set_npc("npc/ruoshui/shiyingke", "npc/ruoshui/shiyingke", "npc/ruoshui/niyingshou");
