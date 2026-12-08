const characters = [
  {
    name: "曹操",
    courtesy: "孟德",
    faction: "魏",
    role: "魏王 · 政治家、軍事家",
    summary: "挾天子以令諸侯，奠定曹魏基業。",
    description: "曹操在東漢末年崛起，以「治世之能臣，亂世之奸雄」聞名。他善於用兵、尚計謀，結束北方割據局面，為曹魏政權奠定基礎，也是一位詩文兼長的文人。",
    birth: "155年",
    achievement: "官渡之戰"
  },
  {
    name: "劉備",
    courtesy: "玄德",
    faction: "蜀",
    role: "蜀漢昭烈帝",
    summary: "以仁義為號召，建立蜀漢政權。",
    description: "劉備以中山靖王之後自許，四處招攬英雄，與關羽、張飛結為兄弟。三顧茅廬請出諸葛亮後逐步成就霸業，建立蜀漢並成為亂世中的仁義象徵。",
    birth: "161年",
    achievement: "建立蜀漢"
  },
  {
    name: "孫權",
    courtesy: "仲謀",
    faction: "吳",
    role: "吳大帝 · 江東君主",
    summary: "守住江東，奠定三分天下之局。",
    description: "孫權繼承父兄基業，在赤壁之戰聯曹、劉擊敗曹操，鞏固江東。其能任用周瑜、魯肅、陸遜等文武名臣，並在稱帝後建立東吳政權。",
    birth: "182年",
    achievement: "赤壁之戰"
  },
  {
    name: "諸葛亮",
    courtesy: "孔明",
    faction: "蜀",
    role: "丞相 · 軍師",
    summary: "鞠躬盡瘁，忠心輔佐蜀漢。",
    description: "諸葛亮以卓越的治國與軍事才能著稱。受劉備託孤後輔佐後主，平定南中、北伐中原，成為智慧與忠義的代表。他將心力奉獻給蜀漢，直至病逝五丈原。",
    birth: "181年",
    achievement: "六出祁山"
  },
  {
    name: "關羽",
    courtesy: "雲長",
    faction: "蜀",
    role: "前將軍",
    summary: "忠義勇武，威震華夏。",
    description: "關羽與劉備、張飛情同手足，以忠義、武勇聞名。曾斬華雄、過五關斬六將，水淹七軍一度威震天下。後世將其尊為武聖，象徵忠勇與信義。",
    birth: "約160年",
    achievement: "水淹七軍"
  },
  {
    name: "司馬懿",
    courtesy: "仲達",
    faction: "魏",
    role: "魏臣 · 晉王朝奠基者",
    summary: "韜光養晦，終成魏國權臣。",
    description: "司馬懿以深謀遠慮著稱，成功抵禦諸葛亮北伐，並平定曹爽勢力。他深沉的政治手腕為西晉建立鋪平道路，成為三國時代後期最具影響力的人物之一。",
    birth: "179年",
    achievement: "平定曹爽"
  },
  {
    name: "周瑜",
    courtesy: "公瑾",
    faction: "吳",
    role: "大都督",
    summary: "赤壁指揮名將，文武兼備。",
    description: "周瑜年少任職吳國，受孫策器重，後輔佐孫權。他容貌俊朗、精通音律，並在赤壁之戰中以火攻擊敗曹操大軍，是東吳最耀眼的將領之一。",
    birth: "175年",
    achievement: "赤壁火攻"
  },
  {
    name: "張飛",
    courtesy: "翼德",
    faction: "蜀",
    role: "車騎將軍",
    summary: "勇冠三軍，長坂一聲震敵。",
    description: "張飛與劉備、關羽結義，性情豪放，勇猛無雙。長坂坡當陽橋一戰聲名大振；他同時也是治軍嚴明的將領，但因性急而遭部下所害。",
    birth: "約167年",
    achievement: "當陽長阪"
  },
  {
    name: "吕布",
    courtesy: "奉先",
    faction: "其他",
    role: "戰將",
    summary: "人中吕布，馬中赤兔。",
    description: "呂布武藝超群，先後效力丁原、董卓，又自立為雄據徐州。雖然驍勇善戰，卻反覆無常、優柔寡斷，最終在與曹操、劉備聯軍的對抗中兵敗遭擒。",
    birth: "156年",
    achievement: "虎牢關之戰"
  }
];

const factionStyles = {
  "魏": { background: "linear-gradient(150deg, #9aa5ad, #596774)", color: "#657887", tag: "#6f7f91" },
  "蜀": { background: "linear-gradient(150deg, #c5a58e, #8a4d43)", color: "#8d554b", tag: "#9e4a3f" },
  "吳": { background: "linear-gradient(150deg, #abb3a0, #66785f)", color: "#60755b", tag: "#5f7d5a" },
  "其他": { background: "linear-gradient(150deg, #b1a89a, #716d63)", color: "#77705f", tag: "#77705f" }
};

const grid = document.getElementById("character-grid");
const search = document.getElementById("search");
const filters = document.querySelectorAll(".filter");
const dialog = document.getElementById("character-dialog");
const dialogContent = document.getElementById("dialog-content");
let activeFaction = "全部";

function renderCharacters() {
  const term = search.value.trim().toLowerCase();
  const filtered = characters.filter((character) => {
    const matchesFaction = activeFaction === "全部" || character.faction === activeFaction;
    const searchable = `${character.name} ${character.courtesy} ${character.faction} ${character.role}`.toLowerCase();
    return matchesFaction && searchable.includes(term);
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">沒有找到符合條件的人物。</div>';
    return;
  }

  grid.innerHTML = filtered.map((character, index) => {
    const style = factionStyles[character.faction];
    return `
      <article class="character-card" tabindex="0" role="button" data-index="${characters.indexOf(character)}"
        aria-label="查看${character.name}的詳細介紹">
        <div class="portrait" style="--portrait-bg:${style.background}; --portrait-color:${style.color}">
          <span class="faction-tag" style="--tag-color:${style.tag}">${character.faction}</span>
          <span class="portrait-initial">${character.name.charAt(0)}</span>
        </div>
        <div class="card-info">
          <h3>${character.name}</h3>
          <span class="courtesy">字 ${character.courtesy} · ${character.role}</span>
          <p>${character.summary}</p>
        </div>
      </article>
    `;
  }).join("");
}

function openCharacter(character) {
  const style = factionStyles[character.faction];
  dialogContent.innerHTML = `
    <header class="dialog-header" style="--dialog-color:${style.tag}">
      <div>
        <h2>${character.name}</h2>
        <p>字 ${character.courtesy} · ${character.role}</p>
      </div>
    </header>
    <div class="dialog-body">
      <p>${character.description}</p>
      <div class="dialog-meta">
        <div><strong>勢力</strong><span>${character.faction}</span></div>
        <div><strong>生年</strong><span>${character.birth}</span></div>
        <div><strong>代表事蹟</strong><span>${character.achievement}</span></div>
        <div><strong>人物定位</strong><span>${character.role}</span></div>
      </div>
    </div>
  `;
  dialog.showModal();
}

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".character-card");
  if (card) openCharacter(characters[Number(card.dataset.index)]);
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".character-card");
  if (card) {
    event.preventDefault();
    openCharacter(characters[Number(card.dataset.index)]);
  }
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFaction = button.dataset.faction;
    renderCharacters();
  });
});

search.addEventListener("input", renderCharacters);

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

renderCharacters();
