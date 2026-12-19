this.inherits(ROOM);
this.set({
    name: "将军冢",
    desc: "坟冢的正中塌陷出一口黑洞，洞里的寒气逼人，四壁凝着厚厚的霜花。洞底是一方石室，室心立着一尊披甲的俑，甲片已锈成暗青，肩甲上还凝着几片没化的雪。俑的手中握着一杆比人还高的长戟，戟尖点着地。你走近时，那层覆在甲上的霜「咔」地裂开一道纹，俑的手指缓缓收紧了戟杆。",
    exits: { south: "shuanghaigu/fengxueguan" }
});
this.set_npc("npc/shuanghaigu/hanji");
