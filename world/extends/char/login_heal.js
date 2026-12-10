// 上线补满气血：原版存档会保留残血，隔天上线只剩一丝血，出门就被打死。
// 这里在登录时先重算一遍属性，再把活着的人补满气血与内力，死亡状态不处理。
(function () {
    var old_login = WORLD.on_user_login;
    WORLD.on_user_login = function (user) {
        if (old_login) old_login.call(WORLD, user);
        if (!user || !user.is_player) return;
        if (user.recount) user.recount();
        if (user.hp <= 0) return;
        if (user.max_hp > 0) user.hp = user.max_hp;
        if (user.max_mp > 0) user.mp = user.max_mp;
    };
})();
