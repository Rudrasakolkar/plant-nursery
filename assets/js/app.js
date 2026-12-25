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
