document.addEventListener("click",(e)=>{

    const DropDownIcon = e.target.closest(".dropdown-icon");

    if(!DropDownIcon) return;

    DropDownIcon.classList.toggle("rotated");
})



