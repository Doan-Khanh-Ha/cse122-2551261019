var TEN_THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

var elNam = document.getElementById("nam");
var elThang = document.getElementById("thang");
var elNgay = document.getElementById("ngay");
var elThu = document.getElementById("thu");
var elChao = document.getElementById("loi-chao");
var elThongBao = document.getElementById("thong-bao");
var form = document.getElementById("form-lich");
var nhapNgay = document.getElementById("nhap-ngay");
var nhapThang = document.getElementById("nhap-thang");
var nhapNam = document.getElementById("nhap-nam");

// Lời chào theo giờ thực tế của máy tính
function hienLoiChao() {
  var gio = new Date().getHours();
  var chao;
  if (gio < 12) {
    chao = "Chào buổi sáng!";
  } else if (gio < 18) {
    chao = "Chào buổi chiều!";
  } else {
    chao = "Chào buổi tối!";
  }
  elChao.textContent = chao;
}

// Tạo Date và kiểm tra ngày có tồn tại thật không (vd 31/02 là không hợp lệ)
function taoNgay(d, m, y) {
  var date = new Date(2000, 0, 1);
  date.setFullYear(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) {
    return null;
  }
  return date;
}

function inLich() {
  var d = parseInt(nhapNgay.value, 10);
  var m = parseInt(nhapThang.value, 10);
  var y = parseInt(nhapNam.value, 10);

  if (isNaN(d) || isNaN(m) || isNaN(y)) {
    elThongBao.textContent = "Vui lòng nhập đủ Ngày, Tháng, Năm.";
    return;
  }

  var date = taoNgay(d, m, y);
  if (!date) {
    elThongBao.textContent = "Ngày " + d + "/" + m + "/" + y + " không tồn tại.";
    return;
  }

  elThongBao.textContent = "";
  elNam.textContent = y;
  elThang.textContent = "Tháng " + m;
  elNgay.textContent = d;
  elThu.textContent = TEN_THU[date.getDay()];
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); // không tải lại trang
  inLich();
});

// Khởi tạo: điền ngày hôm nay và hiển thị
var homNay = new Date();
nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();
inLich();
hienLoiChao();
