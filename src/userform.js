function newsSubmit(e) {
  e.preventDefault();
  const formValue = {
    itemId: e.target.materialId.value,
    num: e.target.popupNum.value,
  };
  if (!formValue.itemId) return;
  if (formValue.num <= 0 && formValue.num > 10) return;

  const targetItem = itemGetter(formValue.itemId);
  window.game.addMessage(
    putupMessage(-1, formValue.itemId, targetItem.basePrice, formValue.num, 0)
  );
  resetFormValue();
}

function resetFormValue() {
  document.getElementById("popup-num").value = 0;
  document.getElementById("popup-materialId").value = "";
}
