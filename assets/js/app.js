
let plantArr = [];
let editId = null;


// Local Storage

if (localStorage.getItem("plantArr")) {
    plantArr = JSON.parse(localStorage.getItem("plantArr"));
}

function saveToLocalStorage() {
    localStorage.setItem("plantArr", JSON.stringify(plantArr));
}


// Modal Open

function onModalShow() {
    plantModal.classList.add("show");
    plantModal.style.display = "block";
    plantModal.removeAttribute("aria-hidden");
    plantModal.setAttribute("aria-modal", "true");
    document.body.classList.add("modal-open");
}


function onModalHide() {
    plantModal.classList.remove("show");
    plantModal.style.display = "none";
    plantModal.setAttribute("aria-hidden", "true");
    plantModal.removeAttribute("aria-modal");
    document.body.classList.remove("modal-open");
    document.querySelectorAll(".modal-backdrop").forEach(ele => {
        ele.remove();
    });

}


// Create List

function createList(arr) {
    let result = "";
    arr.forEach((ele, i) => {

        result += `
        <tr id="${ele.plantId}">
            <td>${i + 1}</td>
            <td>${ele.plantName}</td>
            <td>${ele.category}</td>
            <td>₹${ele.price}</td>
            <td>${ele.quantity}</td>
            <td>${ele.wateringFrequency}</td>
            <td>
                ${ele.quantity <= 5
                    ? `<span class="badge bg-danger">Low Stock</span>`
                    : `<span class="badge bg-success">In Stock</span>`
                }
            </td>

            <td>
                <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)">
                    Edit
                </button>
            </td>

            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)">
                    Delete
                </button>
            </td>

        </tr>
        `;

    });

    plantTableBody.innerHTML = result;
    totalPlants.innerHTML = plantArr.length;
    lowStock.innerHTML = plantArr.filter(ele => {
        return ele.quantity <= 5;
    }).length;

}

createList(plantArr);