document.addEventListener("click",(e)=>{

    var Row_Subject_Label = e.target.closest(".list-row .form-check-label");

    if(!Row_Subject_Label) return;

    const DropdownIcon = Row_Subject_Label.querySelector(".dropdown-icon");

    if(!DropdownIcon) return;
        
    DropdownIcon.classList.toggle("rotated");

})

// const Row_Subjects = document.querySelectorAll('.subject-row')

// Row_Subjects.forEach((Row_Subject)=>{

//     Row_Subject_Label.addEventListener("click",()=>{

//          const DropDownIcon = e.target.closest(".dropdown-icon");

//          if(!DropDownIcon) return;

//          DropDownIcon.classList.toggle("rotated");

//     })
// })

