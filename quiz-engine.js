import {OpenImageViewer} from './image-viewer/viewer.js'
//عندنا هون بيانات المواد بشكل عام لحتى نقدر نستخدمها بعمليات البحث و الطباعة
//هنا نقوم باضافة المواد الجدد
const subjectsData = [
  {
    value: "PahrmacyTechnology",
    title: "تكنولوجيا صيدلية",
    file: "DBMS/PharmacyTechnology.json",
    chapters: [
      { value: "الأقراص", label: "الأقراص" },
      { value: "الحثيرات", label: "الحثيرات" },
      { value: "الكبسولات", label: "الكبسولات" },
      { value: "المضغوطات ( د. أمين سويد)", label: "المضغوطات ( د. أمين سويد)" },
      { value: "أنواع المضغوطات", label: "أنواع المضغوطات" },
      { value: "disabled-chapter", label: "مراقبة المضغوطات" },
      { value: "التلبيس بالفيلم", label: "التلبيس بالفيلم" },
      { value: "سواغات التلبيس بالفيلم", label: "سواغات التلبيس بالفيلم" },
      { value: "المضغوطات (د. ديمة)", label: "المضغوطات (د. ديمة)" },
      { value: "إطالة تأثير الأدوية", label:"إطالة تأثير الأدوية" }
    ],
    years: [2026]
  },
  {
    value: "Biochemestry 2",
    title: "Biochemestry 2",
    file: "DBMS/Biochemestry2.json",
    chapters: [
      { value: "disabled-chapter", label: "Storage and Expression of Genetic Information" },
      { value: "Steps in DNA Synthesis", label: "Steps in DNA Synthesis" },
      { value: "RNA", label: "RNA" },
      { value: "Fatty Acid and Triacylglycerol Metabolism (including Cholesterol & Hormones)", label: "Fatty Acid and Triacylglycerol Metabolism" },
      { value: "Plasma Lipoproteins", label: "Plasma Lipoproteins" },
      { value: "Vitamins", label: "Vitamins" },
      { value: "disabled-chapter", label: "Metabolism of Dietary Lipids" },
      { value: "disabled-chapter", label: "Endocrine System" },
    ],
    years: [2026]
  },
  {
    value: "Pharmacology1",
    title: "فارماكولوجي 1",
    file: "not-exist",
    chapters: [],
    years: [2026,2025,2024]
  },
  {
    value: "Immunology",
    title: "مناعة",
    file: "DBMS/Immunology.json",
    chapters: [
      { value: "المناعة", label: "المناعة" },
      { value: "المناعة الطبيعية أو البدئية", label: "المناعة الطبيعية أو البدئية" },
      { value: "المناعة المكتسبة", label: "المناعة المكتسبة" },
      { value: "واسمات الذات", label: "واسمات الذات" },
      { value: "الأضداد والغلوبولينات المناعية", label: "الأضداد والغلوبولينات المناعية" },
      { value: "جهاز المتممة", label: "جهاز المتممة" },
      { value: "فرط الحساسية", label: "فرط الحساسية" },
      { value: "الاختبارات المناعية-الجزءالأول", label: "الاختبارات المناعية-الجزء الأول" },
      { value: "الاختبارات المناعية-الجزءالثاني", label: "الاختبارات المناعية-الجزء االثاني" },
      { value: "اضطرابات عوز المناعة", label: "اضطرابات عوز المناعة" },
      { value: "disabled-chapter", label: "زراعة الأعضاء" },

    ],
    years: [2026,2025,2024]
  },
  {
    value: "AnalyticalChemistry2.json",
    title: "كيمياء تحليلية 2",
    file: "DBMS/AnalyticalChemistry2.json",
    chapters: [
      { value: "قواعد العمل و الأمان في المخبر", label: "قواعد العمل و الأمان في المخبر" },
      { value: "مدخل إلى الكيمياء التحليلية 2", label: "مدخل إلى الكيمياء التحليلية 2" },
      { value: "مقياس الطيف الضوئي", label:"مقياس الطيف الضوئي" },
      { value: "معايرات التعقيد", label: "معايرات التعقيد" },
      { value: "disabled-chapter", label: "قساوة الماء" },
      { value: "الاستخلاص بالمذيبات لفصل الفلزات", label: "الاستخلاص بالمذيبات لفصل الفلزات" },
      { value: "التبادل الأيوني", label: "التبادل الأيوني" },
      { value: "disabled-chapter", label: "مدخل إلى طرائق الكروماتوغرافيا" },
      { value: "الكروماتوغرافيا المستوية", label: "الكروماتوغرافيا المستوية" },
      { value: "الكروماتوغرافيا الغازية", label: "الكروماتوغرافيا الغازية"},
      { value: "الكروماتوغرافيا السائلة عالية الأداء", label: "الكروماتوغرافيا السائلة عالية الأداء" },
      { value: "الرحلان الكهربائي", label: "الرحلان الكهربائي" }, 
    ],
    years: [2026]
  },
  {
    value: "Thech",
    title: "عقاقير",
    file: "not-exist",
    chapters: [
      { value: "Chapter1", label: "الفصل 1" },
      { value: "Chapter2", label: "الفصل 2" },
    ],
    years: [2022,2021]
  },
  {
    value: "Microbiology1",
    title: "أحياء دقيقة 1",
    file: "DBMS/Microbiology1.json",
    chapters: [
      { value: "مفصليات الأرجل", label: "مفصليات الأرجل" },
      { value: "الفطور", label: "الفطور" },
      { value: "الأمراض الفطرية", label: "الأمراض الفطرية" },
      { value: "الرشاشية", label: "الرشاشية" },
      { value: "داء المبيضات", label: "داء المبيضات" },
      { value: "ملحق محاضرة الفطريات", label: "ملحق محاضرة الفطريات" }
    ],
    years: []
  }
];

function ApplyPreventedRadios()
{
  //disable subjects radios
  const SubjectsToDisable =  document.querySelectorAll('input[data-file="not-exist"]');
  SubjectsToDisable.forEach((SubjectToDisable)=>{
    SubjectToDisable.setAttribute("disabled","true");
  })

  //disable chapter filter radios
  const ChaptersFilteringRadiosToDisable =  document.querySelectorAll(".chapter-not-exist");
  ChaptersFilteringRadiosToDisable.forEach((ChaptersFilteringRadioToDisable)=>{
    ChaptersFilteringRadioToDisable.setAttribute("disabled","true");
  })

  //disable year filter radios
    const YearsFilteringRadiosToDisable =  document.querySelectorAll(".year-not-exist");
    YearsFilteringRadiosToDisable.forEach((YearsFilteringRadioToDisable)=>{
    YearsFilteringRadioToDisable.setAttribute("disabled","true");
  })

}
//لتوليد القائمة الجانبية وجميع القوئم الفرعية داخلها حسب بيانات المواد
function renderSubjectsMenu(subjects) {
  const container = document.getElementById("SubjectNestedLists");
  if (!container) return;

    const subjectsHtml = subjects.map((subject, index) => {
    const subSubjectId = `Sub-MainSubject-${index}`;
    const chaptersCollapseId = `Sub-Sub-Chapters-${index}`;
    const yearsCollapseId = `Sub-Sub-Years-${index}`;

    const subjectRadioId = `subjectRadio-${index}`;
    const chapterModeId = `chapterMode-${index}`;
    const yearModeId = `yearMode-${index}`;

    const chaptersHtml = subject.chapters.map((ch, chIdx) => {
      const chId = `ch-${index}-${chIdx}`;
      return `
        <li class="list-group-item list-row option-item cursor-pointer">
          <input class="form-check-input me-1" type="checkbox" id="${chId}" value="${ch.value}" ${ch.value == "disabled-chapter"? "disabled = true":""} />&nbsp;&nbsp;<!--checked-->
          <label class="form-check-label ${subject.file == "DBMS/Biochemestry2.json"?"chapters-ltr":""}" for="${chId}">${ch.label}</label>
        </li>
      `;
    }).join("");

    const yearsHtml = subject.years.map((year, yIdx) => {
      const yId = `year-${index}-${yIdx}`;
      return `
        <li class="list-group-item list-row option-item cursor-pointer">
          <input class="form-check-input me-1" type="radio" name="examYear_${index}" id="${yId}" value="${year}" />&nbsp;&nbsp; 
          <label class="form-check-label" for="${yId}">دورة ${year}</label>
        </li>
      `;
    }).join("");

    return `
      <li class="list-group-item option-item cursor-pointer">
      <div class="list-row">
        <input class="form-check-input me-1" type="radio" name="subjectRadio" id="${subjectRadioId}" value="${subject.value}" data-file="${subject.file}">&nbsp;&nbsp;<!--${index === 0 ? "checked" : ""}-->
        <label class="form-check-label" data-bs-toggle="${(subject.file ==="not-exist")?"" : "collapse"}" data-bs-target="#${subSubjectId}" aria-expanded="false" aria-controls="${subSubjectId}" for="${subjectRadioId}">
          <span>${subject.title}</span>
          <img src="Images/Logos/dropdown.png" class= "dropdown-icon ${(subject.file == "not-exist") ? "d-none":""}" />
        </label>
      </div>

        <ul class="list-group collapse" id="${subSubjectId}">
          <!-- حسب كل فصل -->
          <li class="list-group-item option-item cursor-pointer">
            <div class="list-row">
              <input class="form-check-input me-1 ${(!Array.isArray(subject.chapters) || subject.chapters.length === 0)?"chapter-not-exist":""}" type="radio" name="filterMode_${index}" id="${chapterModeId}" value="chapters">&nbsp;&nbsp;<!--checked-->
              <label class="form-check-label" for="${chapterModeId}" data-bs-toggle="collapse" data-bs-target="#${chaptersCollapseId}" aria-expanded="false" aria-controls="${chaptersCollapseId}">
                <span>حسب كل فصل</span>
                <img src="Images/Logos/dropdown.png" class= "dropdown-icon ${(!Array.isArray(subject.chapters) || subject.chapters.length === 0)?"d-none":""}">
              </label>

            </div>

            <ul class="list-group  collapse" id="${chaptersCollapseId}">
              ${chaptersHtml}
            </ul>
          </li>

          <!-- دورات كاملة -->
          <li class="list-group-item option-item cursor-pointer">
            <div class ="list-row">
              <input class="form-check-input me-1 ${(!Array.isArray(subject.years) || subject.years.length === 0)?"year-not-exist":""}" type="radio" name="filterMode_${index}" id="${yearModeId}" value="years">&nbsp;&nbsp;
              <label class="form-check-label" for="${yearModeId}" data-bs-toggle="collapse" data-bs-target="#${yearsCollapseId}" aria-expanded="false" aria-controls="${yearsCollapseId}">
                <span>دورات كاملة</span>
                <img src="Images/Logos/dropdown.png" class= "dropdown-icon ${(!Array.isArray(subject.years) || subject.years.length === 0)?"d-none":""}">
              </label>
            </div>

            <ul class="list-group collapse" id="${yearsCollapseId}">
              ${yearsHtml}
            </ul>
          </li>
        </ul>
      </li>
    `;
  }).join("");

  container.innerHTML = `
    <h5 class = "list-row" data-bs-toggle="collapse" data-bs-target="#MainSubject" aria-expanded="false" aria-controls="MainSubject">
      <label class = "form-check-label">
          <span>اختر المادة</span>
          <img src="Images/Logos/dropdown.png" class= "dropdown-icon">
      </label>
    </h5>
    <ul class="list-group collapse" id="MainSubject">
      ${subjectsHtml}
    </ul>
  `;
  ApplyPreventedRadios();
}
renderSubjectsMenu(subjectsData);

//هذا من أجل إزالة التعليم عن الراديو بتن حتى ما يصيصر أخطاء
document.addEventListener("change", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLInputElement)) return;

  const subjectLi = target.closest("#MainSubject > li");
  if (!subjectLi) return;

  // إذا اختار المستخدم "حسب كل فصل" -> ألغِ تحديد أي دورة مختارة داخل هذه المادة
  if (target.matches('input[name^="filterMode_"][value="chapters"]')) {
    subjectLi.querySelectorAll('[id^="Sub-Sub-Years-"] input[type="radio"]').forEach(r => {
      r.checked = false;
    });
  }

  // إذا اختار المستخدم "دورات كاملة" -> لا نلغي الفصول بالضرورة، لكن زر "test" سيقرأ الوضع الصحيح
  // وإذا اختار دورة محددة مباشرة -> فعّل راديو "دورات كاملة" تلقائياً إن رغبت
  if (target.matches('[id^="Sub-Sub-Years-"] input[type="radio"]')) {
    const yearModeRadio = subjectLi.querySelector('input[name^="filterMode_"][value="years"]');
    if (yearModeRadio) yearModeRadio.checked = true;
  }
});

//لحتى نعمل فورمات للداتا الخاصة بالفصول والحصول عليها بشكل صحيح دون زوائد
function normalizeChapter(val) {
    const str = String(val ?? "").trim();
    const match = str.match(/\d+/);
    return match ? match[0] : str;
}

//لحتى نعمل فورمات لسنة الدورة تبع المادة والحصول عليها بشكل صحيح دون زوائد
function normalizeYear(val) {
    const str = String(val ?? "").trim();
    const match = str.match(/\b(19|20)\d{2}\b/);
    return match ? match[0] : str;
}

//للحصول على المادة التي تم اختيارها
function GetCheckedSubject() {
    return document.querySelector('input[name="subjectRadio"]:checked');
}

//للحصول على الفصول التي تم اختيارها
function GetSelectedChapter() {
    const checkedSubject = GetCheckedSubject();
    if (!checkedSubject) {
        return [];
    }

    const subjectLi = checkedSubject.closest("li");
    if (!subjectLi) {
        return [];
    }

    // نبحث داخل المادة المحددة فقط عن checkboxes الفصول المحددة
    const checkedBoxes = subjectLi.querySelectorAll('[id^="Sub-Sub-Chapters-"] input[type="checkbox"]:checked');
    const selectedChapters = [];

    for (let i = 0; i < checkedBoxes.length; i++) {
        selectedChapters.push({
            subject: checkedSubject.value,
            chapter: checkedBoxes[i].value.trim()
        });
    }

    return selectedChapters;
}

//للحصول على الدورة التي تم اختيارها
function getExamYear() {
    const checkedSubject = GetCheckedSubject();
    if (!checkedSubject) {
        return null;
    }

    const subjectLi = checkedSubject.closest("li");
    if (!subjectLi) {
        return null;
    }

    const subjectName = checkedSubject.value.trim();

    // نبحث داخل المادة المحددة فقط عن الدورة المختارة
    const checkedYearRadio = subjectLi.querySelector('[id^="Sub-Sub-Years-"] input[type="radio"]:checked');
    if (!checkedYearRadio) {
        return null;
    }

    const rawYearValue = checkedYearRadio.value.replace(/"/g, "").trim();
    const normalizedYear = normalizeYear(rawYearValue);

    if (!normalizedYear) {
        return null;
    }

    return {
        subject: subjectName,
        rawValue: rawYearValue,
        examYear: normalizedYear
    };
}
/**
 * @param {string} FileName - مسار ملف JSON
 * @param {object} filter - فلتر اختياري: { chapters?: Array, examYear?: string | number | object | null }
 */

//للحصول على الأسئلة حسب الفلتر المحدد
async function GetQuestions(FileName, filter = {}) {
    if (!FileName) {
        return [];
    }

    const chaptersInput = Array.isArray(filter) ? filter : (filter?.chapters ?? []);
    const rawExamYearInput = Array.isArray(filter)
        ? null
        : (typeof filter?.examYear === "object" && filter?.examYear !== null
            ? (filter.examYear.examYear ?? filter.examYear.ExamYear ?? filter.examYear.rawValue ?? null)
            : filter?.examYear);

    const hasChaptersFilter = Array.isArray(chaptersInput) && chaptersInput.length > 0;
    const targetYear = rawExamYearInput !== undefined && rawExamYearInput !== null && String(rawExamYearInput).trim() !== ""
        ? normalizeYear(rawExamYearInput)
        : null;

    // إذا لم يُحدد أي فلتر (لا فصول ولا دورة)، نُرجع مصفوفة فارغة لتجنب عرض كل شيء دون اختيار
    if (!hasChaptersFilter && !targetYear) {
        return [];
    }

    const allowedChapters = new Set();
    if (hasChaptersFilter) {
        for (let i = 0; i < chaptersInput.length; i++) {
            const sel = chaptersInput[i];
            const rawChapter = typeof sel === "object" && sel !== null
                ? (sel.chapterValue ?? sel.chapter ?? "")
                : sel;

            const normalizedChapter = normalizeChapter(rawChapter);
            if (normalizedChapter !== "") {
                allowedChapters.add(normalizedChapter);
            }
        }
    }
    
    const response = await fetch(FileName);

    if (!response.ok) {
        throw new Error(`تعذر تحميل ملف JSON: ${FileName}`);
    }

    const rawData = await response.json();
    if (!Array.isArray(rawData)) {
        throw new Error("تنسيق ملف JSON يجب أن يكون مصفوفة أسئلة []");
    }

    const questions = [];

    for (let i = 0; i < rawData.length; i++) {
        const item = rawData[i];
        if (!item || typeof item !== "object") continue;

        const id =
            item.id !== undefined && item.id !== null && String(item.id).trim() !== ""
                ? item.id
                : null;

        const chapter =
            item.chapter !== undefined && item.chapter !== null && String(item.chapter).trim() !== ""
                ? normalizeChapter(item.chapter)
                : null;

        const year =
            item.year !== undefined && item.year !== null && String(item.year).trim() !== ""
                ? (typeof item.year === "number" ? item.year : String(item.year).trim())
                : null;

        const normalizedItemYear = year !== null ? normalizeYear(year) : null;

        // تطبيق الفلتر: إما حسب الدورة المحددة أو حسب الفصول المحددة
        if (targetYear) {
            if (!normalizedItemYear || normalizedItemYear !== targetYear) continue;
        } else if (hasChaptersFilter) {
            if (!chapter || !allowedChapters.has(chapter)) continue;
        }

        const question =
            typeof item.question === "string" && item.question.trim() !== ""
                ? item.question.trim()
                : null;

        const options = Array.isArray(item.options)
            ? item.options.map(opt => String(opt).trim())
            : [];

        if (!question || options.length < 2) continue;

        const correctIndex =
            typeof item.correctIndex === "number" &&
            Number.isInteger(item.correctIndex) &&
            item.correctIndex >= 0 &&
            item.correctIndex < options.length
                ? item.correctIndex
                : -1;

        const pageInfo =
            typeof item.page === "string" && item.page.trim() !== ""
                ? item.page.trim()
                : null;

        const imagePath =
            typeof item.image === "string" && item.image.trim() !== ""
                ? item.image.trim()
                : null;

        questions.push({
            id,
            chapter,
            year,
            question,
            options,
            correctIndex,
            pageInfo,
            imagePath
        });
    }

    return questions;
}

function triggerPopovers()
{
  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
  const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))
}

function ShowImage()
{
  const icons = document.querySelectorAll(".open-image-btn")
  icons.forEach((icon)=>{
      const src = icon.dataset.imageSrc;
      if (!src || src === "null" || src === "undefined") return;
      
      icon.addEventListener("click",()=>{
          OpenImageViewer(src,icon.dataset.imageCaption || "")
      })
  })
    
}
//لطباعة الأسئلة
function PrintQuestions(Questions) {
    const QuestionList = document.getElementById("QuestionList");
    if (!QuestionList) return;

    QuestionList.innerHTML = "";

    Questions.forEach((question, qIndex) => {
        const groupName = `q_${question.id ?? qIndex + 1}`;
        const optionsHtml = question.options.map((opt, idx) => `
            <label class="form-check option-item border rounded-2 p-2 px-3 m-0 d-flex align-items-center gap-2 cursor-pointer" data-option-index="${idx}">
                <input class="form-check-input m-0" type="radio" name="${groupName}" value="${idx}" />
                <span class="card-option-span">${(idx + 1 + "- ") + opt}</span>
            </label>
        `).join("");

        QuestionList.innerHTML += `
        <div class="card question-card shadow-sm rounded-3 mb-3" data-correct-index="${question.correctIndex}">
            <div class="card-body p-4">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <span class="badge text-bg-light border">${qIndex + 1}</span>
                    ${question.year ? `<span class="badge text-bg-light border">${question.year}</span>` : ""}
                </div>
                <h5 class="card-title card-title-ltr fw-bold mb-3">
                    ${question.question}
                </h5>

                <div class="d-flex flex-column gap-4">
                    ${optionsHtml}
                </div>

                <div class="d-flex align-items-center gap-3 icons-container mt-3">
                    <img src=${JSON.parse(localStorage.getItem("theme-data")).Question_Icons[0]}
                    class="icon" type="button" data-bs-container="body" data-bs-toggle="popover"
                    data-bs-placement="right" data-bs-content="${question.pageInfo}">

                    <img src=${JSON.parse(localStorage.getItem("theme-data")).Question_Icons[1]}
                      type="button"
                      data-image-src="${question.imagePath}"
                      data-image-caption="صورة توضيحية-سؤال رقم ${qIndex + 1}"
                      class="icon open-image-btn">

                    <img src=${JSON.parse(localStorage.getItem("theme-data")).Question_Icons[2]}  class="icon opacity-25">                </div>
            </div>
        </div>
        `;
    });

    ShowImage();
    //trigger popover for each card
    triggerPopovers();
}

//للحصول على الاجابة التي اختارها المستخدم
function GetUserAnswer(cardElement) {
    if (!cardElement) return null;
    const checkedInput = cardElement.querySelector('input[type="radio"]:checked');
    if (!checkedInput) return null;
    const parsedIndex = Number(checkedInput.value);
    return Number.isInteger(parsedIndex) ? parsedIndex : null;
}

//التحقق من الإجابة
function CheckUserAnswer(selectedIndex, correctIndex) {
    return {
        isCorrect: selectedIndex === correctIndex,
        selectedIndex,
        correctIndex
    };
}

//عرض نتيجة السؤال
function ShowUserAnswerResult(cardElement, checkResult) {
    if (!cardElement || !checkResult) return;

    const { isCorrect, selectedIndex, correctIndex } = checkResult;
    const optionItems = cardElement.querySelectorAll(".option-item");

    optionItems.forEach((item) => {
        item.classList.remove("option-correct", "option-wrong");
    });

    if (correctIndex >= 0 && optionItems[correctIndex]) {
        optionItems[correctIndex].classList.add("option-correct");
    }

    if (!isCorrect && selectedIndex !== null && optionItems[selectedIndex]) {
        optionItems[selectedIndex].classList.add("option-wrong");
    }

    cardElement.classList.add("answered");
    cardElement.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
    });
}

//تطبيق التغييرات على قائمة الأسئلة المعروضة
const questionListContainer = document.getElementById("QuestionList");
if (questionListContainer) {
    questionListContainer.addEventListener("change", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) || target.type !== "radio") return;

        const cardElement = target.closest(".question-card");
        if (!cardElement || cardElement.classList.contains("answered")) return;

        const selectedIndex = GetUserAnswer(cardElement);
        if (selectedIndex === null) return;

        const correctIndex = Number(cardElement.dataset.correctIndex);
        const checkResult = CheckUserAnswer(selectedIndex, correctIndex);
        ShowUserAnswerResult(cardElement, checkResult);
    });
}

//للحصول على مسار ملف البيانات
function getSubjectFilePath() {
  const checkedSubject = document.querySelector('input[name="subjectRadio"]:checked');
  if (!checkedSubject) return null;

  // إذا كان data-file موجوداً نأخذه مباشرة، وإلا نركّبه من value
  return checkedSubject.dataset.file || `${checkedSubject.value}.json`;
}

//عرض النتائج
export async function ShowResult()
{
  const filePath = getSubjectFilePath();
  if (!filePath) {
    // console.warn("لم يتم اختيار مادة بعد.");
    return -1;
  }

  if(filePath == "DBMS/Biochemestry2.json")
  {
    localStorage.setItem("Questions-Lang","EN");
  }

  else
  {
      localStorage.setItem("Questions-Lang","AR");
  }

  const checkedSubject = GetCheckedSubject();

  const subjectLi = checkedSubject ? checkedSubject.closest("#MainSubject > li") : null;
  const selectedMode = subjectLi
    ? subjectLi.querySelector('input[name^="filterMode_"]:checked')?.value
    : null;

  const examYearInfo = getExamYear();
  const selectedChapters = GetSelectedChapter();

  if(selectedChapters.length == 0 && !examYearInfo)
  {
    // console.warn("يرجى اختيار فصول محددة أو دورة محددة من");
    return -2;
  }

  let filter = {};
  if (selectedMode === "years") {
    filter = examYearInfo ? { examYear: examYearInfo.examYear } : {};
  } else if (selectedMode === "chapters") {
    filter = { chapters: selectedChapters };
  } else {
    filter = examYearInfo
      ? { examYear: examYearInfo.examYear }
      : { chapters: selectedChapters };
  }

  const Questions = await GetQuestions(filePath, filter);
  console.log("الملف المستخدم:", filePath);
  console.log("الفلتر المستخدم:", filter);
  console.log("الأسئلة الناتجة:", Questions);
  PrintQuestions(Questions);

  return 1;
}



