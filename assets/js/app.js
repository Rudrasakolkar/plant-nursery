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


//Add

function onPlantAdd() {
    let plantName = plantNameControl.value.trim();
    let category = categoryControl.value;
    let price = priceControl.value;
    let quantity = quantityControl.value;
    let wateringFrequency = wateringFrequencyControl.value;
    if (!plantName || !category || !price || quantity === "" || !wateringFrequency) {
        alert("Please fill all fields!");
        return;
    }
        if (Number(price) <= 0 || Number(quantity) < 0) {
            alert("Please enter valid price and quantity!");
            return;
        }
        let plantObj = {
            plantName,
            category,
            price: Number(price),
            quantity: Number(quantity),
            wateringFrequency,
            plantId: crypto.randomUUID()
        };
        plantArr.unshift(plantObj);
        saveToLocalStorage();
        createList(plantArr);
        plantForm.reset();
        onModalHide();
        alert("Plant Added Successfully!");
    }
    

        
//edit
    function onEdit(ele) {

        editId = ele.closest("tr").id;
    
        let editObj = plantArr.find(plant => {
            return plant.plantId === editId;
        });
    
        if (!editObj) {
            alert("Plant not found!");

        return;

    }

    plantNameControl.value = editObj.plantName;

    categoryControl.value = editObj.category;

    priceControl.value = editObj.price;

    quantityControl.value = editObj.quantity;

    wateringFrequencyControl.value = editObj.wateringFrequency;

    onModalShow();

}


//update

function onPlantUpdate() {

    let plantName = plantNameControl.value.trim();
    let category = categoryControl.value;
    let price = priceControl.value;
    let quantity = quantityControl.value;
    let wateringFrequency = wateringFrequencyControl.value;

    if (!plantName || !category || !price || quantity === "" || !wateringFrequency) {

        alert("Please fill all fields!");

        return;

    }

    if (Number(price) <= 0 || Number(quantity) < 0) {

        alert("Please enter valid price and quantity!");

        return;

    }

    let editObj = plantArr.find(plant => {
        return plant.plantId === editId;
    });

    if (!editObj) {

        alert("Plant not found!");

        return;

    }

    editObj.plantName = plantName;

    editObj.category = category;

    editObj.price = Number(price);

    editObj.quantity = Number(quantity);

    editObj.wateringFrequency = wateringFrequency;

    saveToLocalStorage();

    createList(plantArr);

    plantForm.reset();

    editId = null;

    onModalHide();

    alert("Plant Updated Successfully!");

}



//Remove Functionality

function onDelete(ele) {

    let removeId = ele.closest("tr").id;

    let result = confirm("Are you sure you want to delete this plant?");

    if (result) {

        let index = plantArr.findIndex(plant => {
            return plant.plantId === removeId;
        });

        if (index !== -1) {

            plantArr.splice(index, 1);

        }

        if (editId === removeId) {

            editId = null;

            plantForm.reset();

            onModalHide();

        }

        saveToLocalStorage();

        createList(plantArr);

        alert("Plant Deleted Successfully!");

    }

}















addPlantBtn.addEventListener("click", onPlantShow);
savePlantBtn.addEventListener("click", function () {
    if (editId === null) {
        onPlantAdd();
  } else{
    onPlantUpdate();
  }
  });
