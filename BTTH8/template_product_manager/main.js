const form = document.getElementById("product-form");
const codeInput = document.getElementById("product-code");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const tbody = document.getElementById("product-tbody");

const formatPrice = (price) => {
  return Number(price).toLocaleString("vi-VN") + " đ";
};

const updateSTT = () => {
  const rows = tbody.querySelectorAll("tr");
  rows.forEach((row, index) => {
    row.children[0].innerText = index + 1;
  });
};

const isDuplicateCode = (code) => {
  const rows = tbody.querySelectorAll("tr");
  for (let row of rows) {
    const existingCode = row.children[1].innerText;
    if (existingCode === code) {
      return true;
    }
  }
  return false;
};

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const code = codeInput.value.trim();
  const name = nameInput.value.trim();
  const price = priceInput.value.trim();

  if (code === "") {
    alert("Mã sản phẩm không được để trống!");
    return;
  }

  if (isDuplicateCode(code)) {
    alert("Mã sản phẩm đã tồn tại!");
    return;
  }

  if (name === "") {
    alert("Tên sản phẩm không được để trống!");
    return;
  }

  if (name.length < 3) {
    alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
    return;
  }

  if (price === "") {
    alert("Giá sản phẩm không được để trống!");
    return;
  }

  if (isNaN(price) || Number(price) < 1000) {
    alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
    return;
  }

  const row = document.createElement("tr");

  row.innerHTML = `
        <td></td>
        <td>${code}</td>
        <td>${name}</td>
        <td>${formatPrice(price)}</td>
        <td>
            <div class="action-buttons">
                <button class="btn-edit">Sửa</button>
                <button class="btn-delete">Xóa</button>
            </div>
        </td>
    `;

  tbody.appendChild(row);

  updateSTT();

  form.reset();

  alert("Thêm sản phẩm thành công!");
});
