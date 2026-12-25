var man = [
    {
        id: 1,
        name: "Áo sơ mi nam dài tay",
        code: "TC1025011BA",
        price: "250.000",
        image: "images1.jpg"
    },
    {
        id: 2,
        name: "Quần jean nam xanh đậm",
        code: "TC1025011BA",
        price: "398.000",
        image: "images2.jpg"
    },
    {
        id: 3,
        name: "Áo polo nam basic",
        code: "TC1025011BA",
        price: "300.000",
        image: "images3.jpg"
    },
    {
        id: 4,
        name: "Quần short kaki nam",
        code: "TC1025011BA",
        price: "300.000",
        image: "images4.jpg"
    }
];

var woment = [
    {
        id: 1,
        name: "Quần jean nữ",
        code: "TC1025011BA",
        price: "250.000",
        image: "images5.jpg"
    },
    {
        id: 2,
        name: "Áo khoác nữ",
        code: "TC1025011BA",
        price: "398.000",
        image: "images6.jpg"
    },
    {
        id: 3,
        name: "Áo phông nữ",
        code: "TC1025011BA",
        price: "300.000",
        image: "images7.jpg"
    }
];

function listProducts() {
    for (let i = 0; i <= man.length - 1; i++) {
        var demo = '<div class="product-card">';
        demo += '<img src="' + man[i].image + '">';
        demo += '<div class="product-info">';
        demo += '<h3>' + man[i].name + '</h3>';
        demo += '<p>Mã sản phẩm: ' + man[i].code + '</p>';
        demo += '<p>Giá: ' + man[i].price + ' VNĐ</p>';
        demo += '<button onclick="oder()">Đặt mua</button>';
        demo += '</div>';
        demo += '</div>';
        document.getElementById("man-list").innerHTML += demo;
    }

    for (let i = 0; i <= woment.length - 1; i++) {
        var demo = '<div class="product-card">';
        demo += '<img src="' + woment[i].image + '">';
        demo += '<div class="product-info">';
        demo += '<h3>' + woment[i].name + '</h3>';
        demo += '<p>Mã sản phẩm: ' + woment[i].code + '</p>';
        demo += '<p>Giá: ' + woment[i].price + ' VNĐ</p>';
        demo += '<button onclick="oder()">Đặt mua</button>';
        demo += '</div>';
        demo += '</div>';
        document.getElementById("woment-list").innerHTML += demo;
    }
}

function oder() {
    alert("thank you your order ");
}
