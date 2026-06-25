const plans = [
    {
        id: 1,
        title: "codialga darsga borish",
        isDone: true
    },
    {
        id: 209,
        title: "kitob o'qish",
        isDone: true
    },
];

const form = document.querySelector("form");
const ol = document.querySelector("ol");
const inputt = document.querySelector(".input");

// Ma'lumotlarni chiqarish (har bir reja uchun data-id qo'shildi)
function writeData(data) {
    ol.innerHTML = "";
    data.forEach((item) => {
        // To'g'ri HTML struktura: ol ichida faqat li
        ol.innerHTML += `
            <li class="row" data-id="${item.id}">
                <span>${item.title}</span>
                <div class="col">
                    <input type="checkbox" ${item.isDone ? "checked" : ""}>
                    <button class="delete-btn">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </li>
        `;
    });
}

writeData(plans);


form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = inputt.value.trim();
    if (title === "") return;

    const obj = {
        id: Math.floor(Math.random() * 9999999),
        title: title,
        isDone: false
    };
    plans.push(obj);
    writeData(plans);
    inputt.value = ""; 
});


ol.addEventListener("click", (e) => {
    
    const deleteButton = e.target.closest(".delete-btn");
    if (!deleteButton) return;

    
    const row = deleteButton.closest(".row");
    if (!row) return;

    const id = parseInt(row.dataset.id);
    const index = plans.findIndex(plan => plan.id === id);
    if (index !== -1) {
        plans.splice(index, 1); 
        writeData(plans);     
    }
});