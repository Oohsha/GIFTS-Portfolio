const myProjects = [
    {
        title: "terminal-dungeon",
        desc: "정규식 커맨드로 보스를 격파하고 치트 가차로 커널을 해킹하는 터미널 콘솔 로그 RPG 게임.",
        link: "./projects/terminal-dungeon/index.html"
    },
    {
        title: "Code_Role_Analyzer",
        desc: "JS 코드를 붙여넣으면 함수, 이벤트, DOM 조작, 저장소 사용 여부를 분석하고 각 코드 블럭의 역할을 시각적으로 정리해주는 정적 코드 분석 도구.",
        link: "./projects/cyber-compiler/index.html"
    },
    {
        title: "Memory_Card_Match",
        desc: "Vanilla JS의 타이머와 그리드 레이아웃을 활용해 구현한 가상 램 조각 모음 최적화 웹게임.",
        link: "./projects/ram-defrag/index.html"
    },
    {
        title: "Timezone_Dashboard",
        desc: "JS Date 객체를 기반으로 서울, 뉴욕, 런던, 모스크바의 시간을 밀리초 단위까지 추적하는 글로벌 사이버 전쟁 관제 시계.",
        link: "./projects/cyber-clock/index.html"
    },
    {
        title: "NEON_REVENANT",
        desc: "Phaser.js와 코드 생성 픽셀 스프라이트로 구현한 사이버 액션 게임. 이동, 더블 점프, 대시, 패링, 스킬, 적 AI, 보스전, 레트로룸 iframe 대응을 포함합니다.",
        link: "./projects/neon-revenant/index.html"
    },
    {
        title: "retro-room-3d",
        desc: "Three.js 기반 가상 3D 개발자 작업실 디오라마. 각 프로젝트 데스크에 접근하면 포트폴리오 작업물이 iframe으로 인젝션되는 인터랙티브 3D 룸.",
        link: "./projects/retro-room-3d/index.html"
    }
];

const loaderMessages = {
    "terminal-dungeon": "Opening Terminal Dungeon...",
    "Code_Role_Analyzer": "Compiling Code Role Analyzer...",
    "Memory_Card_Match": "Initializing Defrag Protocol...",
    "Timezone_Dashboard": "Interceptors Intersecting Matrix Clock...",
    "NEON_REVENANT": "Booting Neon Revenant...",
    "retro-room-3d": "Booting Retro Room 3D..."
};

function handleScroll() {
    const scrollTop = window.scrollY;
    const viewHeight = window.innerHeight;

    if (scrollTop <= viewHeight) {
        document.documentElement.style.setProperty("--scroll-percentage", scrollTop);
    }
}

function renderProjects() {
    const gridA = document.getElementById("grid-a");
    const gridB = document.getElementById("grid-b");

    if (!gridA || !gridB) return;

    gridA.innerHTML = "";
    gridB.innerHTML = "";

    const firstFolderProjects = myProjects.slice(0, 3);
    const secondFolderProjects = myProjects.slice(3, 6);

    firstFolderProjects.forEach((project) => {
        gridA.appendChild(createProjectCard(project));
    });

    secondFolderProjects.forEach((project) => {
        gridB.appendChild(createProjectCard(project));
    });

    if (secondFolderProjects.length < 3) {
        gridB.appendChild(createEmptySlot());
    }
}

function createProjectCard(project) {
    const card = document.createElement("div");
    card.className = "project-card";

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.desc;

    const button = document.createElement("a");
    button.href = project.link;
    button.className = "btn-launch";
    button.textContent = project.link === "#" ? "Coming Soon" : "Open File";
    button.dataset.link = project.link;
    button.dataset.title = project.title;

    if (project.link === "#") {
        button.classList.add("disabled");
        button.setAttribute("aria-disabled", "true");
    }

    content.appendChild(title);
    content.appendChild(desc);

    card.appendChild(content);
    card.appendChild(button);

    return card;
}

function createEmptySlot() {
    const emptyCard = document.createElement("div");
    emptyCard.className = "project-card empty-slot";

    const label = document.createElement("span");
    label.textContent = "[ EMPTY SLOT FOR NEXT PROJECT ]";

    emptyCard.appendChild(label);

    return emptyCard;
}

function getLoaderMessage(title) {
    return loaderMessages[title] || `Opening ${title}...`;
}

function openWithLoading(event, link, title) {
    if (event) event.preventDefault();

    if (!link || link === "#") return;

    const loader = document.getElementById("page-loader");

    if (!loader) {
        window.location.href = link;
        return;
    }

    const loaderText = loader.querySelector(".loader-text");

    if (loaderText) {
        loaderText.innerText = getLoaderMessage(title);
    }

    loader.classList.add("active");

    setTimeout(() => {
        window.location.href = link;
    }, 1500);
}

document.addEventListener("click", (event) => {
    const launchButton = event.target.closest(".btn-launch");

    if (!launchButton) return;

    openWithLoading(
        event,
        launchButton.dataset.link,
        launchButton.dataset.title
    );
});

window.addEventListener("scroll", handleScroll);

window.addEventListener("DOMContentLoaded", () => {
    window.scrollTo(0, 0);
    renderProjects();
});
