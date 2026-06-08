const NPC_DATA = [
    {
        name: "Aldric Fumblestaff",
        subtitle: "Human · Wizard",
        role: "INTERNS Liaison Officer, Guild Headquarters",
        location: "Midanthis",
        guildMember: true,
        metByPlayers: true,
        description: "A lanky, perpetually dishevelled wizard who manages the Quest Board and assigns missions to the INTERNS. He has survived more catastrophic adventures than anyone at the guild can remember — entirely by running away from them at the right moment. His motto: 'Someone has to do it. Statistically, that someone is you.'",
        image: "images/Aldric.png"
    },
    {
        name: "Birka Snowmantle",
        subtitle: "", role: "", location: "",
        guildMember: false, metByPlayers: false, description: "", image: ""
    },
    {
        name: "Bobo",
        subtitle: "Baboon",
        role: "Performing Baboon, The Dark Horse Theatre",
        location: "Midanthis",
        guildMember: false, metByPlayers: true,
        description: "A rambunctious member of the clowning troop who both caused trouble and helped you at the Annual Midanthis Open Talent Competition.",
        image: "images/Bobo.png"
    },
    {
        name: "Buttons the Cat",
        subtitle: "Cat",
        role: "Resident Cat, Frowshief's Fineries",
        location: "Midanthis",
        guildMember: false, metByPlayers: true,
        description: "The resident cat at Frowshief's Fineries. Fat, ginger, green-eyed, and entirely unbothered by whatever is happening around her.",
        image: "images/Buttons.png"
    },
    {
        name: "Caelum Ashward",
        subtitle: "Half-Orc · Ranger",
        role: "Guild Operative, Mkali Peaks",
        location: "",
        guildMember: true, metByPlayers: false,
        description: "Quiet, methodical, and genuinely unbothered by the volcanic activity surrounding his post. He has survived worse, and will tell you so if pressed — once you've managed to get him talking, which takes a while.",
        image: "images/caelum-ashward.png"
    },
    {
        name: "Copperjaw Dun",
        subtitle: "Torttle · Ranger",
        role: "Guild Scout, Umida Hall",
        location: "Kupika Desert",
        guildMember: true, metByPlayers: false,
        description: "A slow-speaking, deeply observant scout who knows every water source, shortcut, and terrible idea between here and the dunes. He delivers information at his own pace. The pace is deliberate. The information is always correct.",
        image: "images/copperjaw-dun.png"
    },
    {
        name: "Cordelia Finch-Prentiss",
        subtitle: "High Elf · Bard",
        role: "Diplomatic & Social Arts, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A woman of such refined bearing that simply being looked at by her makes you want to apologise for your posture. She has trained diplomats, councillors, and at least one minor royal, and regards the INTERNS programme as her most ambitious charitable undertaking to date.",
        image: "images/Cordelia.png"
    },
    {
        name: "Dagma Rolt",
        subtitle: "Dwarf · Rogue",
        role: "Guild Intelligence Consultant, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A broad, beaming, extravagantly bearded woman who greets everyone like a long-lost friend and tells stories with her whole body. She once spent three weeks embedded in a foreign court entirely because everyone assumed someone that cheerful couldn't possibly be paying attention.",
        image: "images/Dagna.png"
    },
    {
        name: "Felicity & Felix Frowshief",
        subtitle: "Elf",
        role: "Co-owners, Frowshief's Fineries",
        location: "Midanthis",
        guildMember: false, metByPlayers: true,
        description: "Flamboyant Felicity is an expert dressmaker and designer; fastidious Felix is a fine artisan jeweller. Between them, they can outfit anyone for any occasion — though Felix does have strong opinions about button placement.",
        image: "images/Frowshiefs.png"
    },
    {
        name: "Fenwick",
        subtitle: "Halfling · Barbarian",
        role: "Strength & Athletics, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "An extremely small man who has heard every joke about his size, is completely unbothered by all of them, and whose response to any expression of doubt about his qualifications is to simply pick up whatever is nearest and wait for the conversation to move on. It always does.",
        image: "images/Fenwick.png"
    },
    {
        name: "Gerald",
        subtitle: "Donkey",
        role: "Delivery Donkey, HERO Guild",
        location: "",
        guildMember: true,
        metByPlayers: true,
        description: "A donkey who makes regular rounds between Guild halls, pulling whatever needs pulling at a pace that could generously be described as considered. He has opinions about most things and has chosen, largely, to keep them to himself. He is not in on it. He just can't be bothered, because this sort of thing happens to him all the time.",
        image: "images/Gerald.png"
    },
    {
        name: "Grimoire",
        subtitle: "Kenku · Wizard",
        role: "Guild Archivist, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: false,
        description: "A quietly watchful crow-person who speaks only in sounds and phrases collected from years of archival work — meaning all guidance arrives as a patchwork of previous researchers' voices. Disorienting until you realise it is also extremely accurate. The archive is his domain. He has a three-token question system and is not negotiating.",
        image: "images/Grimoire.png"
    },
    {
        name: "Halvar Grimkin",
        subtitle: "", role: "", location: "",
        guildMember: false, metByPlayers: false, description: "", image: ""
    },
    {
        name: "Leyla Peridot",
        subtitle: "Sprite",
        role: "Leader of the Sprites, Frowshief's Fineries",
        location: "",
        guildMember: false, metByPlayers: true,
        description: "Leyla leads the Sprites and often makes scouting runs to gather tiny decorating supplies. She has the energy of someone who finds everything interesting and the focus of someone who very much has a plan.",
        image: "images/Leyla.png"
    },
    {
        name: "Moth",
        subtitle: "Blink Dog · Fey",
        role: "All Around Good Boy, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A large, silver-patched blink dog who appears and disappears mid-sentence with the cheerful unpredictability of someone who has never once considered that this might be disorienting for others. Their entire teaching philosophy is based on the principle that the best way to learn something is to be chased by someone who already can do it.",
        image: "images/Moth.png"
    },
    {
        name: "Nill",
        subtitle: "Ghost · Former Child",
        role: "Resident Ghost, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A small, faintly glowing child of completely unknown historical origin who has haunted the Guild Hall since before anyone currently employed was born. She finds the whole business of stealth training genuinely delightful, and is — despite appearances — the most technically accomplished hider anyone in the Guild has ever encountered.",
        image: "images/Nill.png"
    },
    {
        name: "Ol' Crackers",
        subtitle: "Awakened Tortoise",
        role: "Guild Cook, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A legendarily ancient tortoise who has been the Guild's cook since before anyone can remember. He moves at a pace that makes you question whether the stew will be ready before you die of old age, but his meals have kept adventurers alive through things that probably should have killed them.",
        image: "images/Ol-Crackers.png"
    },
    {
        name: "Osric Floodmark",
        subtitle: "Sea Elf · Fighter",
        role: "Community Liaison, Fantasian Ocean",
        location: "",
        guildMember: true, metByPlayers: false,
        description: "A former naval officer who retired from the fleet, joined the Guild, and has since had considerably more fun. He knows the coastal waters better than anyone — and is quietly delighted to be doing something about what he finds there.",
        image: "images/osric-floodmark.png"
    },
    {
        name: "Paulo Swinefeld",
        subtitle: "Half-Elf",
        role: "Theatre Manager, The Dark Horse Theatre",
        location: "Midanthis",
        guildMember: false, metByPlayers: true,
        description: "The manager of The Dark Horse Theatre — portly, magnificent in bearing, and possessed of the particular confidence that comes from having convinced an audience of absolutely anything on more than one occasion.",
        image: "images/Paolo.png"
    },
    {
        name: "Perpetua Gong",
        subtitle: "Human · Monk",
        role: "Lost Property, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A tiny, serene grandmother who runs the Guild's lost property office as her primary role. She has never once mentioned her fighting career — unless you count the framed championship belts she uses as tea trays. Nobody counts them, because everyone is afraid to.",
        image: "images/Perpetua.png"
    },
    {
        name: "Rodree Fenchurch",
        subtitle: "Human · Acolyte",
        role: "Follower of Himaya, Shared a Very Bad Day",
        location: "Mellow Valley",
        guildMember: false, metByPlayers: true,
        description: "A hiker captured by gnolls three days before the party found him, with limited healing abilities and bruises that tell a clear story. Quiet, grateful, and very ready to leave.",
        image: "images/Rodree.png"
    },
    {
        name: "Sedge Haledigger",
        subtitle: "Gnome",
        role: "Usher & Paulo's Right Hand, The Dark Horse Theatre",
        location: "Midanthis",
        guildMember: false, metByPlayers: true,
        description: "A tiny elderly gnome in a grey uniform who runs the front-of-house operation at The Dark Horse Theatre with an efficiency that the rest of the building is still trying to catch up to.",
        image: "images/Sedge.png"
    },
    {
        name: "Senna of the Long Road",
        subtitle: "Air Genasi · Monk",
        role: "Guild Operative, Jabali Tundra",
        location: "Jabali Tundra",
        guildMember: true, metByPlayers: false,
        description: "Walks the entire Tundra circuit twice a year regardless of weather, which the locals find either inspiring or deeply suspicious depending on the month. She considers this a reasonable interpretation of her job description.",
        image: "images/senna.png"
    },
    {
        name: "Sergeant Edda Flint",
        subtitle: "Dwarf · Fighter",
        role: "Guild Veteran, Grim Expanse",
        location: "Grim Expanse",
        guildMember: true, metByPlayers: false,
        description: "Retired from the war that left the Grim Expanse its name, and stayed on to make sure nobody forgets why it's called that. She is the reason several bad ideas have remained ideas.",
        image: "images/edda-flint.png"
    },
    {
        name: "The Azimuth (Zimmy)",
        subtitle: "Ancient Entity · Celestial",
        role: "Elowyn's Warlock Patron",
        location: "",
        guildMember: false, metByPlayers: true,
        description: "An ancient navigation entity, once vast and all-seeing, now rebuilding its power through its bond with Elowyn. It has taken up residence in the gem of her staff. At seven, Elowyn wandered into a restricted library section and said hello to an empty room. The room said hello back. She called it Zimmy. It has never once pointed her the wrong way.",
        image: "images/Zimmy.png"
    },
    {
        name: "Vessel Jorn",
        subtitle: "", role: "", location: "",
        guildMember: false, metByPlayers: false, description: "", image: ""
    },
    {
        name: "Vesper",
        subtitle: "Tabaxi · Wizard",
        role: "Research Archivist, Guild Headquarters",
        location: "Midanthis",
        guildMember: true, metByPlayers: true,
        description: "A sleek, silver-furred cat-person of mercurial focus who can locate any document in the archive within thirty seconds and then become completely distracted by an unrelated one for forty-five minutes. Her knowledge is genuinely encyclopaedic, if you can keep her attention long enough to access it.",
        image: "images/Vesper.png"
    },
    {
        name: "Vex Morrain",
        subtitle: "Tiefling · Warlock",
        role: "Community Liaison, Mkali Peaks & Grim Expanse",
        location: "Grim Expanse",
        guildMember: true, metByPlayers: false,
        description: "Has an unsettlingly good relationship with the things that live in the Grim Expanse, which the Guild finds occasionally useful and mostly worrying. She does not explain how she got them to cooperate. Nobody has pushed.",
        image: "images/vex-morrain.png"
    },
    {
        name: "Winifred \"Win\" Mosscroft",
        subtitle: "Elf · Druid",
        role: "Proprietor, Mosscroft's (Mostly) Miraculous Mixtures",
        location: "Mellow Valley",
        guildMember: false, metByPlayers: true,
        description: "Hazel Picklebrine's oldest friend, with a dry wit and very little patience for mystical framing. She runs a small, formidably well-stocked apothecary and will send you away with six herbal preparations you didn't ask for and very firm instructions you won't follow.",
        image: "images/Winifred.png"
    },
    {
        name: "Zahra Emberveil",
        subtitle: "", role: "", location: "",
        guildMember: false, metByPlayers: false, description: "", image: ""
    }
];






// ── AVATAR COLOURS ──
const PALETTE = [
    ["#5c3d2e", "#a0522d"], ["#1e3a5f", "#2e6da4"], ["#2d4a1e", "#4a7c3f"],
    ["#4a2a5c", "#7a4a9c"], ["#5c2a1e", "#9c4a3e"], ["#1e4a4a", "#3e8a8a"],
    ["#3a3a1e", "#6a6a2e"], ["#4a1e3a", "#8a3a6a"], ["#1e2d4a", "#3e5a8a"],
    ["#3d2a1e", "#7a5a3e"], ["#2a4a2a", "#5a8a5a"], ["#4a3a1e", "#8a6a3e"],
];
function avatarColors(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return PALETTE[h % PALETTE.length];
}
function initials(name) {
    const parts = name.replace(/['"()]/g, '').split(/[\s&]+/).filter(Boolean);
    return parts.length >= 2
        ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
        : name.slice(0, 2).toUpperCase();
}

// ── MODAL ──
const backdrop = document.getElementById('modalBackdrop');
const modalImg = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');

function openModal(src, name) {
    modalImg.src = src;
    modalImg.alt = name;
    modalName.textContent = name;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { modalImg.src = ''; }, 200);
}

document.getElementById('modalClose').addEventListener('click', e => {
    e.stopPropagation(); closeModal();
});
backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

// ── RENDER ──
const grid = document.getElementById('npcGrid');
const search = document.getElementById('search');
const count = document.getElementById('count');

const MET = NPC_DATA
    .filter(n => n.metByPlayers)
    .sort((a, b) => a.name.localeCompare(b.name));

MET.forEach(n => {
    n._search = [n.name, n.subtitle, n.role, n.location, n.description]
        .join(' ').toLowerCase();
});

function buildCard(npc) {
    const [dark, mid] = avatarColors(npc.name);
    const inits = initials(npc.name);
    const placeholder = 'linear-gradient(160deg,#4a2a5c,#7a4a9c)';

    const tags = [];
    if (npc.guildMember) tags.push(`<span class="tag tag-guild">Guild Member</span>`);
    if (npc.location) tags.push(`<span class="tag tag-loc">${npc.location}</span>`);

    let imageHtml;
    if (npc.image) {
        imageHtml = `
      <div class="card-image" data-src="${npc.image}" data-name="${npc.name}">
        <img src="${npc.image}" alt="${npc.name}"
          onerror="var p=this.parentNode; p.style.background='${placeholder}'; p.removeAttribute('data-src'); p.innerHTML='<div class=\\'card-image-placeholder\\'>${inits}</div>';">
      </div>`;
    } else {
        imageHtml = `
      <div class="card-image" style="background:${placeholder}">
        <div class="card-image-placeholder">${inits}</div>
      </div>`;
    }

    const subtitleLine = [npc.role].filter(Boolean).join(' · ');
    const descBlock = npc.description
        ? `<div class="card-desc">${npc.description}</div>` : '';

    return `
  <div class="npc-card">
    ${imageHtml}
    <div class="card-body">
      <div class="npc-name">${npc.name}</div>
      ${subtitleLine ? `<div class="npc-subtitle">${subtitleLine}</div>` : ''}
      <div class="card-tags">${tags.join('')}</div>
      ${descBlock}
    </div>
  </div>`;
}

// Delegate click handling for card images
grid.addEventListener('click', e => {
    const img = e.target.closest('.card-image[data-src]');
    if (img) openModal(img.dataset.src, img.dataset.name);
});

function render(query) {
    const q = query.toLowerCase().trim();
    grid.innerHTML = '';
    const visible = q ? MET.filter(n => n._search.includes(q)) : MET;

    if (MET.length === 0) {
        grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📜</div>
        <h3>No introductions on record yet.</h3>
        <p>The ledger is empty — but not for long.<br>
           Characters will appear here as the party encounters them.</p>
      </div>`;
        count.textContent = ''; return;
    }
    if (visible.length === 0) {
        grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>No one found.</h3>
        <p>Try a different name or location —<br>they may be using an alias.</p>
      </div>`;
        count.textContent = 'No results.'; return;
    }

    let lastLetter = '';
    visible.forEach(npc => {
        const letter = npc.name[0].toUpperCase();
        // if (!q && letter !== lastLetter) {
        //   grid.insertAdjacentHTML('beforeend',
        //     `<div class="alpha-divider-wrap"><div class="alpha-divider"><span>${letter}</span></div></div>`);
        //   lastLetter = letter;
        // }
        grid.insertAdjacentHTML('beforeend', buildCard(npc));
    });

    const total = MET.length;
    count.textContent = q
        ? `${visible.length} of ${total} character${total !== 1 ? 's' : ''}`
        : `${total} character${total !== 1 ? 's' : ''} encountered so far`;
}

search.addEventListener('input', e => render(e.target.value));
render('');