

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















