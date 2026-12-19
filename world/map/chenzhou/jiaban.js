this.inherits(ROOM);
this.set({
    name: "沉船甲板",
    desc: "破船的甲板从水面斜斜地翘起来，木板被泡得发黑，走在上面咯吱咯吱地响。桅杆早已折断，只剩半截桩子，桩子上缠着一缕褪了色的红布。甲板中央的舱口敞着，黑洞洞的，往下望能看见一截湿漉漉的台阶浸在水里。船舷边垂着几根缆绳，绳子末端系着的东西，像是人的脚踝。",
    exits: { north: "chenzhou/dicang", south: "chenzhou/qiantan" }
});
this.set_npc("npc/chenzhou/lishi", "npc/chenzhou/nimin", "npc/chenzhou/shuishe");
