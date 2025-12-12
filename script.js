//Java script
const houseData = {
  gryffindor: {
    name: 'Gryffindor',
    color: '#8B0000',
    desc: 'Gryffindor is one of Hogwarts\' four houses, known for bravery, daring, nerve, and chivalry, valuing courage and standing up for what\'s right, symbolized by the lion, scarlet, and gold.'
  },

  ravenclaw: {
    name: 'Ravenclaw',
    color: '#0b3d91',
    desc: 'Ravenclaw is a Hogwarts house valuing wit, wisdom, creativity, and learning, founded by Rowena Ravenclaw, with an eagle as its symbol, blue and bronze as colors, and the Grey Lady as its ghost, attracting students who are sharp, original, curious, and enjoy a good riddle to enter their tower common room.'
  },

  hufflepuff: {
    name: 'Hufflepuff',
    color: '#d4af37',
    desc: 'Hufflepuff is one of the four Hogwarts houses, founded by Helga Hufflepuff, that values hard work, patience, loyalty, and fairness. Members are known for being kind, dedicated, and trustworthy, often humble and fair-minded, and less focused on individual achievement than on friendship and teamwork.'
  },

  slytherin: {
    name: 'Slytherin',
    color: '#1e6f3a',
    desc: 'Slytherin is a house at Hogwarts known for traits like ambition, cunning, resourcefulness, and determination. While the house has a reputation for dark magic and sometimes for being malicious, it also values loyalty and brotherhood among its members, and its members can be just as brave and good as those in any other house.'
  }
};

const houseLogos = {
  gryffindor: "https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/88361/91122/Harry-Potter-Gryffindor-Crest-Official-wall-mounted-cardboard-cutout-buy-now-at-star__95823.1507640354.jpg?c=2",
  ravenclaw: "https://i.pinimg.com/736x/7c/b2/6b/7cb26ba5add70e373f6959896d1aa0f7.jpg",
  hufflepuff: "https://i.ebayimg.com/images/g/THIAAOSw9kxZ3Ndd/s-l1200.jpg",
  slytherin: "https://spirit.scene7.com/is/image/Spirit/01657279-a?$Detail$"
};

const houseResultAudio = {
  gryffindor: "gaudio.mp3",
  ravenclaw: "raudio.mp3",
  slytherin: "saudio.mp3",
  hufflepuff: "haudio.mp3"
};

//Sorting hat sound effect
function playSortingSound() {
  const audio = new Audio("Comp 1.mp3");
  audio.volume = 0.7;
  audio.play();
  return audio;
}

//Background music
function playMusic() {
  const audio = new Audio("Hedwig's Theme.mp3");
  audio.loop = true;
  audio.volume = 0.3;
  audio.play();
}

//Determines house
function determineHouse(answers){
  const counts = {gryffindor:0, ravenclaw:0, hufflepuff:0, slytherin:0};
  answers.forEach(a=>{ if(a in counts) counts[a]++ });

  const max = Math.max(...Object.values(counts));
  const tied = Object.keys(counts).filter(k => counts[k]===max);
  if(tied.length===1) return tied[0];

  return tied[Math.floor(Math.random()*tied.length)];
}

//Submitting form
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('sortingForm');
  const startBtn = document.getElementById('startAudio');
  startBtn?.addEventListener('click', ()=>{
    playMusic();
    sessionStorage.setItem('musicPlaying', 'true');
    startBtn.textContent='Music Playing';
    startBtn.disabled=true
  });

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const f = e.target;
      const answers = [
        f.q1.value, f.q2.value, f.q3.value
      ];
      const house = determineHouse(answers);

      sessionStorage.setItem('sortedHouse', house);

      const sound = playSortingSound();
      sound.onended = () => {
        window.location.href = 'result.html';
      };
    });
  }

  //Result page
  const houseNameEl = document.getElementById('houseName');
  if(houseNameEl){
    if (sessionStorage.getItem('musicPlaying') === 'true') {
      playMusic();
    }

    const houseKey = sessionStorage.getItem('sortedHouse') || 'gryffindor';
    const info = houseData[houseKey];
    const main = document.getElementById('resultMain');
    document.body.style.background = info.color;
    main.style.background = 'rgba(0,0,0,0.22)';
    document.getElementById('houseLogo').src = houseLogos[houseKey];
    houseNameEl.textContent = info.name;
    document.getElementById('houseDesc').textContent = info.desc;

    const resultAudio = new Audio(houseResultAudio[houseKey]);
    resultAudio.volume = 0.9;
    resultAudio.play();

    document.getElementById('backBtn').addEventListener('click', ()=>{
      sessionStorage.removeItem('sortedHouse');
      sessionStorage.removeItem('musicPlaying');
      window.location.href = 'index.html';
    });
  }
});
