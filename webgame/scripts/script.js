//localStorage.setItem(key, value);
//localStorage.getitem(key);
//localStorage.removeItem(key);
//localStorage.clear();

//const user = {name: 'John Doe', age: 30};
//localStorage.setItem('user', JSON.stringify(user));
//const getUser = JSON.parse(localStorage.getItem('user'));
//console.log(getUser.name);
const weapons = [
    {
        id: 1,
        name:'Nothing',
        smallname:'Nothing',
        description:'Your bare fists.',
        attack:1,
        defense:0,
        right:'yes',
        twohand:'no',
        level:0,
        image:'images/nothing.png'
    },
    {
        id: 2,
        name:'Wooden Dagger',
        smallname:'Dagger',
        description:'A small wooden dagger. It is easily swung around, though it is not very strong.',
        attack:5,
        defense:0,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/dagger-med.png'
    },
    {
        id: 3,
        name:'Wooden Sword',
        smallname:'Sword',
        description:'A small wooden sword. It is only slightly better than a dagger.',
        attack:7,
        defense:0,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 4,
        name:'Wooden Shield',
        smallname:'Shield',
        description:'A small wooden shield. It is used for defense instead of attack.',
        attack:0,
        defense:5,
        right:'no',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 5,
        name:'Wooden Club',
        smallname:'Club',
        description:'A small wooden club. A glorified stick.',
        attack:4,
        defense:1,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 6,
        name:'Wooden Greatsword',
        smallname:'Greatsword',
        description:'A large wooden greatsword.',
        attack:12,
        defense:0,
        right:'yes',
        twohand:'yes',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 7,
        name:'Iron Dagger',
        smallname:'Dagger',
        description:'An iron dagger. Better than wood.',
        attack:15,
        defense:0,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/dagger-med.png'
    },
    {
        id: 8,
        name:'Iron Sword',
        smallname:'Sword',
        description:'An iron sword. Monsters fear its edge.',
        attack:20,
        defense:0,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 9,
        name:'Iron Shield',
        smallname:'Shield',
        description:'An iron shield. Some actual protection.',
        attack:0,
        defense:15,
        right:'no',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 10,
        name:'Iron Greatsword',
        smallname:'Greatsword',
        description:'A large iron greatsword. This must be heavy.',
        attack:40,
        defense:0,
        right:'yes',
        twohand:'yes',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 11,
        name:'Celestial Dagger',
        smallname:'Dagger',
        description:'A blessed dagger. One must wonder where a monster got it.',
        attack:50,
        defense:5,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/dagger-med.png'
    },
    {
        id: 12,
        name:'Forest Sword',
        smallname:'Sword',
        description:'The power of nature is in this sword.',
        attack:45,
        defense:20,
        right:'yes',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 13,
        name:'Steadfast Shield',
        smallname:'Shield',
        description:'This shield almost has a will of its own, moving to protect its wielder.',
        attack:0,
        defense:50,
        right:'no',
        twohand:'no',
        level:1,
        image:'images/sword-med.png'
    },
    {
        id: 14,
        name:'Reaver Greatsword',
        smallname:'Greatsword',
        description:'A large demonic greatsword.',
        attack:150,
        defense:0,
        right:'yes',
        twohand:'yes',
        level:1,
        image:'images/sword-med.png'
    }
]
const monsters = [
    {
        id: 1,
        name:'Goblin Scout',
        description:'A small, weak goblin. Relies on slashing attacks.',
        attack:1,
        defense:1,
        crush:0,
        slash:100,
        pierce:0,
        health:5,
        level:1,
        drop:3,
        chance:10
    },
    {
        id: 2,
        name:'Goblin Duelist',
        description:'A small, weak goblin. Relies on piercing attacks.',
        attack:1,
        defense:1,
        crush:0,
        slash:0,
        pierce:100,
        health:5,
        level:1,
        drop:3,
        chance:10
    },
    {
        id: 3,
        name:'Goblin Brute',
        description:'A small, weak goblin. Relies on crushing attacks.',
        attack:1,
        defense:1,
        crush:100,
        slash:0,
        pierce:0,
        health:5,
        level:1,
        drop:5,
        chance:10
    }
]
if (localStorage.getItem('first') == 1) {
    
}else {
    reset();
}
if (localStorage.getItem('current') != null) {

}else {
    monsterPicker();
}
function weaponMain(weapon) {
    return `<div class="equipped">
                <img src="${weapon.image}">
                <p>${weapon.smallname}</p>
            </div>`
}
function weaponInv(weapon) {
    return `<div class="item">
                <div class="itemequip">
                    <h3>${weapon.name}</h3>
                    <button class="equip" data-id="${weapon.id}">Equip</button>
                </div>
                <p>${weapon.description}</p>
            </div>`
}
function monsterTemplate(monster) {
    return `<h3>${monster.name}</h3>
            <p id="encounter-p">${monster.description}</p>
            <div class="barr">
                <p id="encounter-hp">0/0</p>
                <div class="bar"><div id="mhp" class="fill"></div></div>
            </div>`
}
function combat(damage, defense) {
    if (damage - defense >= 0) {
        return damage - defense;
    }else {
        return 0;
    }
}
function monstchoice(monster) {
    const crush = monster.crush;
    const slash = monster.slash;
    const rand = Math.random() * 100;
    if (rand < crush) {
        return "crush";
    }else if (rand < crush + slash) {
        return "slash";
    }else {
        return "pierce";
    }
}
function found() {
    const list = JSON.parse(localStorage.getItem('weaponList'));
    const find = weapons.filter(function(item) {
        return list[item.id] == 'yes';
    })
    return find;
}
function equipped() {
    const equip = JSON.parse(localStorage.getItem('equipped'));
    const find = weapons.filter(function(item) {
        if (equip.right == 1 && equip.left == 1) {
            return item.id == equip.right;
        }else if (equip.right == 1) {
            return item.id == equip.left;
        }else if (equip.left == 1) {
            return item.id == equip.right;
        }else {
            return item.id == equip.right || item.id == equip.left;
        }
    })
    return find;
}
function equipmentTemplate(weapon) {
    return `<img src="${weapon.image}">`
}
function monsterPicker() {
    const current = Math.floor(Math.random() * 3 + 1);
    localStorage.setItem('current', current);
    const monst = monsters[current - 1];
    const health = monst.health;
    localStorage.setItem('mMaxHP', health);
    localStorage.setItem('mNowHP', health);
}
function currentMonster() {
    const current = localStorage.getItem('current');
    const monst = monsters[current - 1];
    return monst;
}
function reset() {
    const weaponlist = {1: 'yes', 2: 'yes', 3: 'no', 4: 'no', 5: 'no', 6: 'no', 7: 'no', 8: 'no', 9: 'no', 10: 'no', 11: 'no', 12: 'no', 13: 'no', 14: 'no'};
    const equip = {right: 1, left: 1};
    localStorage.setItem('weaponList', JSON.stringify(weaponlist));
    localStorage.setItem('equipped', JSON.stringify(equip));
    localStorage.setItem('pMaxHP', 30);
    localStorage.setItem('pNowHP', 30);
    localStorage.setItem('pMaxMP', 5);
    localStorage.setItem('pNowMP', 5);
    localStorage.setItem('first', 1)
    monsterPicker();
    monstDisplay();
    mHPDisplay();
    pHPDisplay();
    MPDisplay();
    mainWeapon();
}
function monsterDrop() {
    const current = currentMonster();
    const drop = current.drop;
    const wpnlist = JSON.parse(localStorage.getItem('weaponList'));
    if (wpnlist[drop] == 'yes') {
    }else {
        const math = Math.floor(Math.random() * current.chance + 1);
        if (math == 1) {
            wpnlist[drop] = 'yes';
            localStorage.setItem('weaponList', JSON.stringify(wpnlist));
        }else {
        }
    }
}
function monstDisplay() {
    const mainMonst = document.querySelector("#encounter");
    const active = currentMonster();
    mainMonst.innerHTML = monsterTemplate(active);
}
function weaponAttack() {
    const equip = JSON.parse(localStorage.getItem('equipped'));
    const active = currentMonster();
    let damage = 0;
    if (equip.left == 1 && equip.right != 1) {
        damage = weapons[equip.right - 1].attack;
    }else if (equip.right == 1 && equip.left != 1){
        damage = weapons[equip.left - 1].attack;
    }else {
        damage = parseInt(weapons[equip.right - 1].attack, 10) + parseInt(weapons[equip.left - 1].attack, 10);
    }
    return damage - active.defense;
}
function weaponDefense() {
    const equip = JSON.parse(localStorage.getItem('equipped'));
    const defense = parseInt(weapons[equip.right - 1].defense, 10) + parseInt(weapons[equip.left - 1].defense, 10);
    return defense;
}
function mainWeapon() {
    const mainHTML = equipped().map(weaponMain).join("");
    const mainWeap = document.querySelector("#equipment");
    if (mainWeap) {
        mainWeap.innerHTML = `<h3>Equipped:</h3>` + mainHTML;
    }
}
function monsterDamage(atk) {
    const health = JSON.parse(localStorage.getItem('mNowHP'));
    const trueHP = health - atk;
    if (trueHP <= 0) {
        monsterDrop();
        monsterPicker();
        monstDisplay();
        mHPDisplay();
    }else {
        localStorage.setItem('mNowHP', trueHP);
    }
}
function playerDamage(atk) {
    const health = JSON.parse(localStorage.getItem('pNowHP'));
    const trueHP = health - atk;
    localStorage.setItem('pNowHP', trueHP);
    if (trueHP <= 0) {
        reset();
    }
}
function barCalc(selected, now, max) {
    const bar = document.querySelector(selected);
    const math = Math.max(0, Math.min(100, (now / max) * 100));
    bar.style.width = `${math}%`;
}
function mHPDisplay() {
    const mHP = document.querySelector('#encounter-hp');
    const now = JSON.parse(localStorage.getItem('mNowHP'));
    const max = JSON.parse(localStorage.getItem('mMaxHP'));
    const display = `${now}/${max}`;
    mHP.innerHTML = display;
    barCalc('#mhp', now, max);
}
function pHPDisplay() {
    const pHP = document.querySelector('#player-hp');
    const now = JSON.parse(localStorage.getItem('pNowHP'));
    const max = JSON.parse(localStorage.getItem('pMaxHP'));
    const display = `${now}/${max}`;
    pHP.innerHTML = display;
    barCalc('#php', now, max);
}
function MPDisplay() {
    const pMP = document.querySelector('#player-mp');
    const now = JSON.parse(localStorage.getItem('pNowMP'));
    const max = JSON.parse(localStorage.getItem('pMaxMP'));
    const display = `${now}/${max}`;
    pMP.innerHTML = display;
    barCalc('#pmp', now, max);

}
function MPCalculation(val) {
    const MP = JSON.parse(localStorage.getItem('pNowMP'));
    const mMP = JSON.parse(localStorage.getItem('pMaxMP'));
    const nMP = MP + val;
    if (nMP > mMP) {
    }else {
        localStorage.setItem('pNowMP', nMP)
        MPDisplay();
    }
}
const current = localStorage.getItem('current');
const attackBtn = document.querySelector("#attackBtn");
const dodgeBtn = document.querySelector("#dodgeBtn");
const defendBtn = document.querySelector("#defendBtn");
if (attackBtn) {
    attackBtn.addEventListener("click", function() {
        const active = currentMonster();
        const monstattack = monstchoice(active);
        const mDmg = active.attack;
        const wpnAtk = weaponAttack();
        const wpnDef = weaponDefense();
        let trueAtk = 0;
        let mAtk = 0;
        if (monstattack == "crush"){
            trueAtk = wpnAtk * 2;
            mAtk = Math.floor((mDmg - wpnDef) / 2);
        }else {
            trueAtk = wpnAtk;
            mAtk = (mDmg - wpnDef);
        }
        const MP = JSON.parse(localStorage.getItem('pNowMP'));
        if (MP != 0) {
            monsterDamage(trueAtk);
            playerDamage(mAtk);
            MPCalculation(-1);
            pHPDisplay();
            monstDisplay();
            mHPDisplay();
        }
    })
}
if (dodgeBtn) {
    dodgeBtn.addEventListener("click", function() {
        const active = currentMonster();
        const monstattack = monstchoice(active);
        const mDmg = active.attack;
        const wpnAtk = weaponAttack();
        const wpnDef = weaponDefense();
        let trueAtk = 0;
        let mAtk = 0;
        if (monstattack == "crush"){
            trueAtk = wpnAtk;
            mAtk = (mDmg - wpnDef);
        }else if (monstattack == "slash"){
            trueAtk = Math.floor(wpnAtk / 2);
            mAtk = (mDmg - wpnDef) * 2;
        }else {
            trueAtk = wpnAtk * 2;
            mAtk = Math.floor((mDmg - wpnDef) / 2);
        }
        monsterDamage(trueAtk);
        playerDamage(mAtk);
        pHPDisplay();
        monstDisplay();
        mHPDisplay();
    })
}
if (defendBtn) {
    defendBtn.addEventListener("click", function() {
        const active = currentMonster();
        const monstattack = monstchoice(active);
        const mDmg = active.attack;
        const wpnAtk = weaponAttack();
        const wpnDef = weaponDefense();
        let trueAtk = 0;
        let mAtk = 0;
        if (monstattack == "slash"){
            trueAtk = wpnAtk * 2;
            mAtk = Math.floor((mDmg - wpnDef) / 2);
        }else {
            trueAtk = Math.floor(wpnAtk / 2);
            mAtk = (mDmg - wpnDef) * 2;
        }
        monsterDamage(trueAtk);
        playerDamage(mAtk);
        MPCalculation(1);
        pHPDisplay();
        monstDisplay();
        mHPDisplay();
    })
}
const invHTML = found().map(weaponInv).join("");
const invWeap = document.querySelector("#inventory");
const mainMonst = document.querySelector("#encounter");
const dialog = document.querySelector("#equipping");
mainWeapon();
if (invWeap) {
    invWeap.innerHTML = invHTML;
    let equipWeapon;
    const message = document.querySelector("#message");
    invWeap.querySelectorAll(".equip").forEach(function(button) {
        button.addEventListener("click", function(event) {
            equipWeapon = event.currentTarget.dataset.id;
            weaponAttack();
            dialog.showModal();
            const weapId = weapons[equipWeapon - 1];
            if (weapId.twohand == 'yes') {
                message.textContent = "This weapon can only be wielded in both hands.";
            }
            const equip = JSON.parse(localStorage.getItem('equipped'));
            const left = document.querySelector("#left");
            const right = document.querySelector("#right");
            const lefty = weapons[equip.left - 1];
            const righty = weapons[equip.right - 1];
            left.innerHTML = equipmentTemplate(lefty);
            right.innerHTML = equipmentTemplate(righty);
        });
    });
    document.querySelector("#right").addEventListener("click", function() {
        const weapId = weapons[equipWeapon - 1];
        if (weapId.right == 'no') {
            message.textContent = "You cannot equip this in your right hand.";
        }else if (weapId.twohand == 'yes'){
            const equip = {right: equipWeapon, left: equipWeapon};
            localStorage.setItem('equipped', JSON.stringify(equip));
            message.textContent = "Choose a hand to equip this weapon in.";
            dialog.close();
        }else {
            const equip = JSON.parse(localStorage.getItem('equipped'));
            equip.right = equipWeapon;
            const twoCheck = weapons[equip.left - 1]
            if (twoCheck.twohand == 'yes') {
                equip.left = 1;
            };
            if (equip.left == equipWeapon) {
                equip.left = 1;
            };
            localStorage.setItem('equipped', JSON.stringify(equip));
            message.textContent = "Choose a hand to equip this weapon in.";
            dialog.close();
        }
    })
    document.querySelector("#left").addEventListener("click", function() {
        const weapId = weapons[equipWeapon - 1];
        if (weapId.twohand == 'yes') {
            const equip = {right: equipWeapon, left: equipWeapon};
            localStorage.setItem('equipped', JSON.stringify(equip));
            message.textContent = "Choose a hand to equip this weapon in.";
            dialog.close();
        }else {
            const equip = JSON.parse(localStorage.getItem('equipped'));
            equip.left = equipWeapon;
            const twoCheck = weapons[equip.right - 1]
            if (twoCheck.twohand == 'yes') {
                equip.right = 1;
            };
            if (equip.right == equipWeapon) {
                equip.right = 1;
            };
            localStorage.setItem('equipped', JSON.stringify(equip));
            message.textContent = "Choose a hand to equip this weapon in.";
            dialog.close();
        }
    })
    document.querySelector("#close").addEventListener("click", function() {
        message.textContent = "Choose a hand to equip this weapon in.";
        dialog.close();
    })
}
if (mainMonst) {
    monstDisplay();
    mHPDisplay();
    pHPDisplay();
    MPDisplay();
}