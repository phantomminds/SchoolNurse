const illnesses = [
    "fake", "cold", "bump", "fever", "scrape", "stuckear"
];
const descriptionpatient = [
    "I- Uh i really didn't feel well can i have a lollypop and go home?",
    "My nose is runny and i'm really cold, i also have a sneeze",
    "I hit my head on the slide it really hurts and it's bumpy",
    "Im very very sweaty, is the heat on?",
    "I slipped and fell!",
    "Johnny dared me to put a rock in my ear I think it's stuck"
]
const cures = {
    cold: ["meds", "tissue", "lollypop"],
    fake: ["lollypop"],
    bump: ["ice", "lollypop"],
    fever: ["hydration", "ice", "meds", "lollypop"],
    scrape: ["bandaid", "lollypop"],
    stuckear: ["twezzers", "lollypop"]

};
const item  = [
    document.getElementById("layer1"),
    document.getElementById("layer2"),
    document.getElementById("layer3"),
    document.getElementById("layer4"),
    document.getElementById("layer5"),
];
const srcimgitem = [
    {src:"image/bandaid.png"},
    {src:"image/ice.png"},
    {src:"image/lollipop.png"},
    {src:"image/meds.png"},
    {src:"image/tissue.png"},
    {src:"image/tweazerss.png"},
    {src: "image/water.png"}
];
const kids = [
    "image/timmy.png", "image/Theo.png", "image/Tuck.png", "image/martha.png", "image/Kennady.png",
    "image/Lucy.png"
];

const kidimg = document.getElementById("stu")

const rep = document.getElementById("rep");
const keepodd = document.getElementById("keepodd");
const mon = document.getElementById("money");
const kidhelp = document.getElementById("kidh");

const descript = document.getElementById("patientdesc");
const startbut = document.getElementById("start")

let npcillnes;

let layer = 0;

let isstarted = false;

let playercure = [];

let npcsicknesscure = [];

let reputation = 0;
let keepjobodds = 10;
let money = 0; 
let kidshelped = 0;

const montot = document.getElementById("moneytot")
const reptot = document.getElementById("reptot")
const kidtot = document.getElementById("kidtot")
const gamovers = document.getElementById("gameoversign")

function start() {
    isstarted = true;
    startbut.style.backgroundColor = "transparent";
    startbut.textContent = "";

    illnessgen();
}

function gameover() {
    clearit()
    descript.textContent = "";
    montot.textContent = "Money Total: " + money;
    reptot.textContent = "Reputation: " + reputation;
    kidtot.textContent = "Kids Helped: " + kidshelped;
    gamovers.textContent = "Game Over!";
    isstarted = false;
    startbut.style.backgroundColor = "#CF9D95";
    startbut.textContent = "Try Again?";
    reputation = 0;
    keepjobodds = 10;
    money = 0;
    kidshelped = 0;
    return;
}

function stats(repu, monet, kidhelped, jobodd) {
    if (isstarted === false) return;
    rep.textContent = "Reputation: " + repu;
    keepodd.textContent = "Keep Job Odds: " + jobodd + "%";
    mon.textContent = "Money Amount: " + monet;
    kidhelp.textContent = "Kids Helped: " + kidhelped;
}

function clearit() {
    if (isstarted === false) return;
    layer = 0;
    playercure = [];
    npcsicknesscure = [];
    npcillnes; 
    kidimg.style.display = "none";
    kidimg.src = ""
    for(let i = 0; i < 5; i++) {
        item[i].src = "";
        item[i].style.display = "none";
    }
}

function newpatient() {
    if (isstarted === false) return;
    let newnum = Math.floor(Math.random() * kids.length);

    kidimg.style.display = "block";
    kidimg.src = kids[newnum];

}

function illnessgen() {
    if (isstarted === false) return;

    if(keepjobodds === 0) {
        gameover();
        return;
    }

    clearit()
    newpatient()
    let rannum = Math.floor(Math.random() * illnesses.length);

    npcillnes = illnesses[rannum];
    npcsicknesscure = cures[npcillnes];
    descript.textContent = descriptionpatient[rannum];
}

function itemchecksrc(img, srcinput) {
    if (isstarted === false) return;
    img.style.display = "block";
    img.src = srcinput.src;
}


function additem(button, idnum) {
    if (isstarted === false) return;
   if (layer < item.length ) {
    playercure.push(button.id);
    itemchecksrc(item[layer], srcimgitem[idnum]);
    layer++;
   }

}

function administer() {
    if (isstarted === false) return;
    if (playercure.length !== npcsicknesscure.length) {
            reputation-=10;
            keepjobodds-=2;
            stats(reputation, money, kidshelped, keepjobodds);
            illnessgen();
            return;
        }
    for(let i = 0; i < npcsicknesscure.length; i++) {
        if (playercure[i] !== npcsicknesscure[i]) {
            reputation-=10;
            keepjobodds-=2;
            stats(reputation, money, kidshelped, keepjobodds);
            illnessgen();
            return;
        }

    }

    reputation+=10;
    keepjobodds+=4;
    money++;
    kidshelped++;
    stats(reputation, money, kidshelped, keepjobodds);
    illnessgen();

}