// Tạo biến đếm số lượng ban đầu là 0
let dem = 0;

// Hàm chạy khi bấm vào nút giỏ hàng
function themVaoGio(tenSanPham) {
    dem = dem + 1;
    
    // Đổi số trên góc màn hình
    document.getElementById("cart-count").innerText = dem;
    
    // Hiện thông báo
    alert("Đã thêm: " + tenSanPham);
}
