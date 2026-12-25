
const cl = console.log;

const plantForm = document.getElementById("plantForm");

const plantNameControl = document.getElementById("plantName");
const categoryControl = document.getElementById("category");
const priceControl = document.getElementById("price");
const quantityControl = document.getElementById("quantity");
const wateringFrequencyControl = document.getElementById("wateringFrequency");

const plantTableBody = document.getElementById("plantTableBody");
const totalPlants = document.getElementById("totalPlants");
const lowStock = document.getElementById("lowStock");

const addPlantBtn = document.getElementById("addPlantBtn");
const savePlantBtn = document.getElementById("savePlantBtn");

const plantModal = document.getElementById("plantModal");



























addPlantBtn.addEventListener("click", onPlantShow);
savePlantBtn.addEventListener("click", function () {
    if (editId === null) {
        onPlantAdd();
    }
    else {
        onPlantUpdate();
    }
});
