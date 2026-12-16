//localStorage.setItem(key, value);
//localStorage.getitem(key);
//localStorage.removeItem(key);
//localStorage.clear();

//const user = {name: 'John Doe', age: 30};
//localStorage.setItem('user', JSON.stringify(user));
//const getUser = JSON.parse(localStorage.getItem('user'));
//console.log(getUser.name);
let click = 'y';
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
        description:'A small wooden dagger. It is not very strong.',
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
        image:'images/shield-med.png'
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
        image:'images/club-med.png'
    },
    {
        id: 6,
        name:'Wooden Greatsword',
        smallname:'Greatsword',
        description:'A large wooden greatsword.',
        attack:6,
        defense:0,
        right:'yes',
        twohand:'yes',
        level:1,
        image:'images/greatsword-med.png'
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
        image:'images/shield-med.png'
    },
    {
        id: 10,
        name:'Iron Greatsword',
        smallname:'Greatsword',
        description:'A large iron greatsword. This must be heavy.',
        attack:20,
        defense:0,
        right:'yes',
        twohand:'yes',
        level:1,
        image:'images/greatsword-med.png'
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
        description:'This shield has a will of its own, moving to protect its wielder.',
        attack:0,
        defense:50,
        right:'no',
        twohand:'no',
        level:1,
        image:'images/shield-med.png'
    },
    {
        id: 14,
        name:'Reaver Greatsword',
        smallname:'Greatsword',
        description:'A large demonic greatsword.',
        attack:80,
        defense:0,
        right:'yes',
        twohand:'yes',
        level:1,
        image:'images/greatsword-med.png'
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
        chance:100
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
        chance:100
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
        chance:100
    },
    {
        id: 4,
        name:'Goblin Warrior',
        description:'A small, weak goblin. It boasts surprising defense.',
        attack:1,
        defense:3,
        crush:10,
        slash:60,
        pierce:30,
        health:10,
        level:2,
        drop:4,
        chance:100
    },
    {
        id: 5,
        name:'Goblin Stalker',
        description:'A small, weak goblin. It strikes from the shadows.',
        attack:3,
        defense:1,
        crush:0,
        slash:30,
        pierce:70,
        health:8,
        level:2,
        drop:3,
        chance:100
    },
    {
        id: 6,
        name:'Goblin Berserker',
        description:'A small, weak goblin. Wields a large greatsword.',
        attack:5,
        defense:0,
        crush:10,
        slash:90,
        pierce:0,
        health:15,
        level:2,
        drop:6,
        chance:100
    },
    {
        id: 7,
        name:'Goblin Chief',
        description:'This is a large goblin. To call it weak would be a lie.',
        attack:5,
        defense:3,
        crush:50,
        slash:50,
        pierce:0,
        health:30,
        level:25,
        drop:6,
        chance:0
    },
    {
        id: 8,
        name:'Goblin Chief',
        description:'This is a large goblin. To call it weak would be a lie.',
        attack:5,
        defense:3,
        crush:50,
        slash:50,
        pierce:0,
        health:30,
        level:25,
        drop:6,
        chance:0
    },
    {
        id: 9,
        name:'Goblin Chief',
        description:'This is a large goblin. To call it weak would be a lie.',
        attack:5,
        defense:3,
        crush:50,
        slash:50,
        pierce:0,
        health:30,
        level:25,
        drop:6,
        chance:0
    },
    {
        id: 10,
        name:'Orc Grunt',
        description:'A smaller orc, trained in basic fighting tactics.',
        attack:5,
        defense:2,
        crush:10,
        slash:60,
        pierce:30,
        health:15,
        level:4,
        drop:8,
        chance:100
    },
    {
        id: 11,
        name:'Orc Shell',
        description:'A smaller orc, wielding a heavy iron shield.',
        attack:3,
        defense:6,
        crush:60,
        slash:40,
        pierce:0,
        health:15,
        level:4,
        drop:9,
        chance:100
    },
    {
        id: 12,
        name:'Orc Brawler',
        description:'A smaller orc, fit for close combat.',
        attack:6,
        defense:1,
        crush:0,
        slash:40,
        pierce:60,
        health:15,
        level:4,
        drop:7,
        chance:100
    },
    {
        id: 13,
        name:'Orc Champion',
        description:'A larger orc. It wields a heavy iron greatsword.',
        attack:10,
        defense:2,
        crush:30,
        slash:70,
        pierce:0,
        health:25,
        level:5,
        drop:10,
        chance:100
    },
    {
        id: 14,
        name:'Orc Prizefighter',
        description:'A larger orc. It excels at small skirmishes and duels.',
        attack:8,
        defense:3,
        crush:20,
        slash:40,
        pierce:40,
        health:25,
        level:5,
        drop:7,
        chance:100
    },
    {
        id: 15,
        name:'Orc Immortal',
        description:'A large orc. They do not go down easily.',
        attack:4,
        defense:5,
        crush:80,
        slash:20,
        pierce:0,
        health:35,
        level:5,
        drop:9,
        chance:100
    },
    {
        id: 16,
        name:'Orc Leader',
        description:'A large orc. It boasts incredible attack and defense.',
        attack:10,
        defense:5,
        crush:40,
        slash:35,
        pierce:25,
        health:75,
        level:102,
        drop:5,
        chance:0
    },
    {
        id: 17,
        name:'Orc Leader',
        description:'A large orc. It boasts incredible attack and defense.',
        attack:10,
        defense:5,
        crush:40,
        slash:35,
        pierce:25,
        health:75,
        level:102,
        drop:5,
        chance:0
    },
    {
        id: 18,
        name:'Orc Leader',
        description:'A large orc. It boasts incredible attack and defense.',
        attack:10,
        defense:5,
        crush:40,
        slash:35,
        pierce:25,
        health:75,
        level:102,
        drop:5,
        chance:0
    },
    {
        id: 19,
        name:'Shade',
        description:'A shadow is all that remains of what this creature once was.',
        attack:15,
        defense:0,
        crush:100,
        slash:0,
        pierce:0,
        health:50,
        level:7,
        drop:11,
        chance:100
    },
    {
        id: 20,
        name:'Corrupted Orc',
        description:'This orc has been corrupted by an unknown power.',
        attack:12,
        defense:5,
        crush:40,
        slash:35,
        pierce:25,
        health:60,
        level:7,
        drop:5,
        chance:0
    },
    {
        id: 21,
        name:'Walking Tree',
        description:'The sap of this tree is pitch black.',
        attack:15,
        defense:5,
        crush:50,
        slash:35,
        pierce:15,
        health:75,
        level:7,
        drop:12,
        chance:100
    },
    {
        id: 22,
        name:'Shadow Monster',
        description:'Very large. Very dangerous. It would be wise to defeat this creature quickly.',
        attack:10,
        defense:10,
        crush:50,
        slash:0,
        pierce:50,
        health:100,
        level:9,
        drop:5,
        chance:0
    },
    {
        id: 23,
        name:'Steadfast Soldier',
        description:'Its large shield blocks most attacks.',
        attack:8,
        defense:15,
        crush:60,
        slash:30,
        pierce:10,
        health:75,
        level:9,
        drop:13,
        chance:100
    },
    {
        id: 24,
        name:'Demon Soldier',
        description:'This demon wields a greatsword, glowing red.',
        attack:20,
        defense:5,
        crush:30,
        slash:60,
        pierce:10,
        health:75,
        level:9,
        drop:14,
        chance:100
    },
    {
        id: 25,
        name:'Lord of the Abyss',
        description:'This creature has risen from the depths to challenge you.',
        attack:30,
        defense:20,
        crush:20,
        slash:35,
        pierce:45,
        health:200,
        level:260,
        drop:5,
        chance:0
    },
    {
        id: 26,
        name:'Lord of the Abyss',
        description:'This creature has risen from the depths to challenge you.',
        attack:30,
        defense:20,
        crush:20,
        slash:35,
        pierce:45,
        health:200,
        level:260,
        drop:5,
        chance:0
    },
    {
        id: 27,
        name:'Lord of the Abyss',
        description:'This creature has risen from the depths to challenge you.',
        attack:30,
        defense:20,
        crush:20,
        slash:35,
        pierce:45,
        health:200,
        level:260,
        drop:5,
        chance:0
    },
    {
        id: 28,
        name:'Beyond Creature',
        description:'It seems you have broken through beyond your realm... these creatures are all that remain.',
        attack:35,
        defense:25,
        crush:50,
        slash:25,
        pierce:25,
        health:150,
        level:300,
        drop:5,
        chance:0
    },
    {
        id: 29,
        name:'Beyond Creature',
        description:'It seems you have broken through beyond your realm... these creatures are all that remain.',
        attack:35,
        defense:25,
        crush:25,
        slash:50,
        pierce:25,
        health:150,
        level:300,
        drop:5,
        chance:0
    },
    {
        id: 30,
        name:'Beyond Creature',
        description:'It seems you have broken through beyond your realm... these creatures are all that remain.',
        attack:35,
        defense:25,
        crush:25,
        slash:25,
        pierce:50,
        health:150,
        level:300,
        drop:5,
        chance:0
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
                <img src="${weapon.image}" alt="image of ${weapon.name}">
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
function level(amount) {
    const exto = JSON.parse(localStorage.getItem('exToLvl'));
    let curex = JSON.parse(localStorage.getItem('nowXP'));
    curex += amount;
    if (curex >= exto) {
        const rem = curex - exto;
        localStorage.setItem('nowXP', rem);
        if (amount != 0) {
            outputAdd(`You gained ${amount} experience.`)
        }
        levelUp();
        const newEx = Math.floor(exto * 1.6);
        localStorage.setItem('exToLvl', newEx);
        level(0);
    }else {
        localStorage.setItem('nowXP', curex);
        if (amount != 0) {
            outputAdd(`You gained ${amount} experience.`)
        }
    }
}
function levelUp() {
    const hp = JSON.parse(localStorage.getItem('pMaxHP'));
    const mp = JSON.parse(localStorage.getItem('pMaxMP'));
    const lvl = JSON.parse(localStorage.getItem('pLvl'));
    if (lvl <= 10) {
        localStorage.setItem('pLvl', lvl + 1);
    }
    const newHP = hp + 5;
    const newMP = mp + 1;
    localStorage.setItem('pNowHP', newHP);
    localStorage.setItem('pMaxHP', newHP);
    localStorage.setItem('pNowMP', newMP);
    localStorage.setItem('pMaxMP', newMP);
    pHPDisplay();
    MPDisplay();
    outputAdd(`You leveled up! Your HP increased to ${newHP} and your MP increased to ${newMP}.`)
}
function monstchoice(monster) {
    const crush = monster.crush;
    const slash = monster.slash;
    const rand = Math.random() * 100;
    if (rand <= crush) {
        localStorage.setItem('choice', 'crushing');
        return "crush";
    }else if (rand <= crush + slash) {
        localStorage.setItem('choice', 'slashing');
        return "slash";
    }else {
        localStorage.setItem('choice', 'piercing');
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
    return `<img src="${weapon.image}" alt="image of ${weapon.name}">`
}
function monsterPicker() {
    const level = JSON.parse(localStorage.getItem('pLvl'));
    const current = Math.floor(Math.random() * 3 + 1) + ((level - 1) * 3);
    localStorage.setItem('current', current);
    const monst = monsters[current - 1];
    const health = monst.health;
    localStorage.setItem('mMaxHP', health);
    localStorage.setItem('mNowHP', health);
    outputAdd(`A ${monst.name} appeared.`);
}
function outputAdd(addition) {
    const output = document.querySelector('#output-box');
    const add = `<p>${addition}</p>`;
    output.innerHTML += add;
    output.scrollTop = output.scrollHeight;
    let inner = localStorage.getItem('inner') || '';
    inner += add;
    localStorage.setItem('inner', inner);
}
function currentMonster() {
    const current = localStorage.getItem('current');
    const monst = monsters[current - 1];
    return monst;
}
function reset() {
    localStorage.clear();
    const weaponlist = {1: 'yes', 2: 'yes', 3: 'no', 4: 'no', 5: 'no', 6: 'no', 7: 'no', 8: 'no', 9: 'no', 10: 'no', 11: 'no', 12: 'no', 13: 'no', 14: 'no'};
    const equip = {right: 1, left: 1};
    const output = document.querySelector('#output-box');
    output.innerHTML = ``;
    outputAdd('Welcome!');
    localStorage.setItem('weaponList', JSON.stringify(weaponlist));
    localStorage.setItem('equipped', JSON.stringify(equip));
    localStorage.setItem('pMaxHP', 30);
    localStorage.setItem('pNowHP', 30);
    localStorage.setItem('pMaxMP', 5);
    localStorage.setItem('pNowMP', 5);
    localStorage.setItem('nowXP', 0);
    localStorage.setItem('exToLvl', 10);
    localStorage.setItem('pLvl', 1);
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
            outputAdd(`The ${current.name} dropped a ${weapons[drop - 1].name}`)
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
    const active = currentMonster();
    if (trueHP <= 0) {
        outputAdd(`You hit the ${active.name} for ${atk} damage, killing it.`)
        level(active.level);
        monsterDrop();
        monsterPicker();
        monstDisplay();
        mHPDisplay();
    }else {
        localStorage.setItem('mNowHP', trueHP);
        outputAdd(`You hit the ${active.name} for ${atk} damage.`)
    }
}
function playerDamage(atk) {
    const health = JSON.parse(localStorage.getItem('pNowHP'));
    const trueHP = health - atk;
    const active = currentMonster();
    const choice = localStorage.getItem('choice');
    localStorage.setItem('pNowHP', trueHP);
    outputAdd(`The ${active.name} hit you with a ${choice} attack for ${atk} damage.`)
    if (trueHP <= 0) {
        reset();
    }
    return trueHP;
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
        if (click == 'y') {
            click = 'n';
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
            if (trueAtk < 0) {
                trueAtk = 0;
            }
            if (mAtk < 0) {
                mAtk = 0;
            }
            const MP = JSON.parse(localStorage.getItem('pNowMP'));
            if (MP != 0) {
                MPCalculation(-1);
                setTimeout(function () {
                    const dead = playerDamage(mAtk);
                    if (dead <= 0) {
                    }else {
                        setTimeout(function () {
                            monsterDamage(trueAtk);
                            pHPDisplay();
                            monstDisplay();
                            mHPDisplay();
                            click = 'y';
                        }, 500)
                    }
            }, 100)
            }
        }
    })
}
if (dodgeBtn) {
    dodgeBtn.addEventListener("click", function() {
        if (click == 'y') {
            click = 'n';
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
            if (trueAtk < 0) {
                trueAtk = 0;
            }
            if (mAtk < 0) {
                mAtk = 0;
            }
            setTimeout(function () {
                const dead = playerDamage(mAtk);
                if (dead <= 0) {
                }else {
                    setTimeout(function () {
                        monsterDamage(trueAtk);
                        pHPDisplay();
                        monstDisplay();
                        mHPDisplay();
                        click = 'y';
                    }, 500)
                }
            }, 100)
        }
    })
}
if (defendBtn) {
    defendBtn.addEventListener("click", function() {
        if (click == 'y') {
            click = 'n';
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
            if (trueAtk < 0) {
                trueAtk = 0;
            }
            if (mAtk < 0) {
                mAtk = 0;
            }
            setTimeout(function () {
                const dead = playerDamage(mAtk);
                if (dead <= 0) {
                }else {
                    setTimeout(function () {
                        MPCalculation(1);
                        monsterDamage(trueAtk);
                        pHPDisplay();
                        monstDisplay();
                        mHPDisplay();
                        click = 'y';
                    }, 500)
                }
            }, 100)
        }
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
    const inner = localStorage.getItem('inner');
    const output = document.querySelector('#output-box');
    output.innerHTML = inner;
    output.scrollTop = output.scrollHeight;
}