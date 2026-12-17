import { ShowResult } from './quiz-engine.js';

function PaintThemeTransition(color, clickEvent) {
    if (!clickEvent) return;

    const navbar = document.querySelector("nav .navbar") || document.querySelector(".navbar");
    if (!navbar) return;

    const rect = navbar.getBoundingClientRect();
    const x = (clickEvent.clientX ?? rect.left + rect.width / 2) - rect.left;
    const y = (clickEvent.clientY ?? rect.top + rect.height / 2) - rect.top;

    const maxRadius = Math.hypot(
        Math.max(x, rect.width - x),
        Math.max(y, rect.height - y)
    );

    const overlay = document.createElement("div");
    overlay.className = "theme-paint-overlay";
    overlay.style.backgroundColor = color;
    overlay.style.setProperty("--x", `${x}px`);
    overlay.style.setProperty("--y", `${y}px`);
    overlay.style.setProperty("--r", `${Math.ceil(maxRadius)}px`);

    navbar.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.classList.add("is-expanding");
    });

    setTimeout(() => {
        overlay.classList.add("is-fading");
        setTimeout(() => overlay.remove(), 260);
    }, 520);
}

const Themes = {
    Blue: {
        Theme_Color: "Blue",
        MetaTheme_Color: "#0d6efd",
        ChangeMode_Icon: "Images/Logos/Pink-Mode.png",
        GoTop_Icon:"Images/Logos/Top-Blue.png",
        logo: "Images/Logos/PH-Logo-Blue.png",
        Gender_Logo: "Images/Logos/PH-Blue.png",
        ShowSideBar_Logo: "Images/Logos/Lines-Blue.png",
        Question_Icons: [
            "Images/Logos/Info-Blue.png",
            "Images/Logos/Image-Blue.png",
            "Images/Logos/Dots-Blue.png"
        ]
    },
    Pink: {
        Theme_Color: "Pink",
        MetaTheme_Color: "#d63384",
        ChangeMode_Icon: "Images/Logos/Blue-Mode.png",
        GoTop_Icon:"Images/Logos/Top-Pink.png",
        logo: "Images/Logos/PH-Logo-Pink.png",
        Gender_Logo: "Images/Logos/PH-Pink.png",
        ShowSideBar_Logo: "Images/Logos/Lines-Pink.png",
        Question_Icons: [
            "Images/Logos/Info-Pink.png",
            "Images/Logos/Image-Pink.png",
            "Images/Logos/Dots-Pink.png"
        ]
    }
};

const logo = document.getElementById("logo");
const run_sidebar = document.getElementById("run-sidebar");
const PH_Gender = document.getElementById("PH-Gender");
const ChangeModeIcon = document.getElementById("ChangeMode");
const GoTop = document.getElementById("GoTop");

function setMetaThemeColor(hexColor) {
  let metaThemeColor = document.querySelector('meta[name="theme-color"]');
  // إنشاء الوسم تلقائياً إذا لم يكن موجوداً في <head>
  if (!metaThemeColor) {
    metaThemeColor = document.createElement('meta');
    metaThemeColor.name = 'theme-color';
    document.head.appendChild(metaThemeColor);
  }

  metaThemeColor.setAttribute('content', hexColor);
}
function ChangeModeTo(Mode, clickEvent = null) {
   
    const selectedTheme = Themes[Mode] || Themes.Pink;

    const paintColor = selectedTheme.Theme_Color === "Blue"
        ? "#0d6dfd81"
        : "#d6338470";
    PaintThemeTransition(paintColor, clickEvent);

    localStorage.setItem("theme-data", JSON.stringify(selectedTheme));
    document.documentElement.setAttribute("theme-color", selectedTheme.Theme_Color);

    logo.src = selectedTheme.logo;
    run_sidebar.src = selectedTheme.ShowSideBar_Logo;
    PH_Gender.src = selectedTheme.Gender_Logo;
    ChangeModeIcon.src = selectedTheme.ChangeMode_Icon;
    GoTop.src = selectedTheme.GoTop_Icon;
    setMetaThemeColor(selectedTheme.MetaTheme_Color)
    
    const resultsContainer = document.getElementById("QuestionList");

    if(resultsContainer && resultsContainer.children.length > 0)
    {
        let Cards = document.querySelectorAll(".question-card");
        Cards.forEach((Card)=>{
            let CardBody = Card.querySelector(".card-body");
            let images = CardBody.querySelectorAll(".icons-container img.icon")
            
            images.forEach((image,index)=>{
                image.src = selectedTheme.Question_Icons[index];
            })
        })
        observeQuestionCards();
    }
    
}

ChangeModeIcon.addEventListener("click", (e) => {
    if (document.documentElement.getAttribute("theme-color") == "Pink")
    {
        ChangeModeTo("Blue", e);        
    }
     else
    {
        ChangeModeTo("Pink", e);        
    }
});

function observeQuestionCards() {
    const cards = document.querySelectorAll(".question-card:not(.appear)");

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("appear");
                    // إيقاف مراقبة هذه البطاقة بعد ظهورها لتوفير الأداء
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.30, // تظهر عندما يدخل نحو 30% من البطاقة للشاشة
            rootMargin: "0px 0px -20px 0px"
        }
    );

    cards.forEach((card) => observer.observe(card));
}

function ChangeQuestionListDirectionTo(direction = "ltr")
    {
        if(direction == "ltr")
        {
            document.getElementById("QuestionList").setAttribute("dir","ltr");
            const CardsTitle = document.getElementById("QuestionList").querySelectorAll('.card .card-body .card-title');
            CardsTitle.forEach((CardTitle)=>{
             CardTitle.classList.add("card-title-ltr");
            })
        }

        else if(direction == "rtl")
        {
            document.getElementById("QuestionList").removeAttribute("dir");
            const CardsTitle = document.getElementById("QuestionList").querySelectorAll('.card .card-body .card-title');
            CardsTitle.forEach((CardTitle)=>{
             CardTitle.classList.remove("card-title-ltr");
            })
        }

}

function AlertMessage(Title, Content) {
  const existingModal = document.getElementById("quizAlertModal");
  if (existingModal) existingModal.remove();

  const MessageTemplate = `
    <div class="quiz-modal-backdrop" id="quizAlertModal" role="dialog" aria-modal="true">
      <div class="quiz-modal-card">
        <div class="quiz-modal-title" id="quizAlertTitle">${Title}</div>
        <p class="quiz-modal-text" id="quizAlertMessage">${Content}</p>
        <div class="quiz-modal-actions">
          <button type="button" class="quiz-modal-ok-btn" id="quizAlertOkBtn">OK</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", MessageTemplate);

  const quizAlertModal = document.getElementById("quizAlertModal");
  const quizAlertOkBtn = document.getElementById("quizAlertOkBtn");

  if (quizAlertOkBtn && quizAlertModal) {
    quizAlertOkBtn.addEventListener("click", () => {
      quizAlertModal.remove();
    });
  }
}

const ShowResult_btn = document.getElementById("ShowResult-btn")
ShowResult_btn.addEventListener("click",async()=>{

    const QuestionList = document.getElementById("QuestionList");
    QuestionList.innerHTML = "";
    const spinner = document.getElementById("spinner");
    
    if(QuestionList.children.length === 0)
    {
        spinner.style.display = "block";
    }
    ShowResult_btn.disabled  = true;

    //show result
    const Result =  await ShowResult();
    setTimeout(async ()=>{
        if(Result === -1)
        {
            AlertMessage("تنبيه!","لم يتم اختيار  المادة بعد!");
        }
        else if(Result === -2)
        {
            AlertMessage("تنبيه!","يرجى اختيار فصول محددة أو دورة محددة");
        }
        else if (Result === 1)
        {
            observeQuestionCards();
        }
    
    
        spinner.style.display = "none";
        ShowResult_btn.disabled  = false;

    },100)

    //for english content
    if(localStorage.getItem("Questions-Lang") == "EN")
    {
        ChangeQuestionListDirectionTo("ltr");
    }
    else
    {
        ChangeQuestionListDirectionTo("rtl");
    }
});

function Show_HideGoTopIcon()
{
    
    window.addEventListener("scroll",()=>{
        if(window.scrollY > 300)
        {
            GoTop.style.display = "block";
        }
        else
        {
             GoTop.style.display = "none";
        }
    })
}



window.onload = ()=>{

    if(!localStorage.getItem("theme-data"))
    {
        ChangeModeTo("Pink");
    }
    else
    {
        ChangeModeTo(JSON.parse(localStorage.getItem("theme-data")).Theme_Color)
    }
    Show_HideGoTopIcon();
    localStorage.setItem("Questions-Lang","AR");
}




