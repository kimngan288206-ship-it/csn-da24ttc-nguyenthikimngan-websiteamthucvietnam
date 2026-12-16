
// DỮ LIỆU CHI TIẾT CÁC MÓN ĂN
const foodData = {
    "pho": {
        name: "Phở Hà Nội",
        region: "Miền Bắc",
        image: "images/pho-bo.jpg",
        description: "Phở Hà Nội là món ăn truyền thống nổi tiếng với nước dùng trong, thơm ngon, bánh phở mềm và thịt bò hoặc thịt gà.",
        ingredients: "Bánh phở, thịt bò, xương bò, hành lá, gừng, quế, hồi và các loại gia vị.",
        method: "Ninh xương trong nhiều giờ để tạo nước dùng. Chuẩn bị bánh phở, thịt bò thái mỏng, hành lá và rau thơm. Sau đó chan nước dùng nóng lên bánh phở và thịt."
    },

    "bun-cha": {
        name: "Bún Chả",
        region: "Miền Bắc",
        image: "images/bun-cha.jpg",
        description: "Bún chả là đặc sản nổi tiếng của Hà Nội, hấp dẫn bởi thịt lợn nướng thơm ngon ăn cùng bún tươi và nước chấm chua ngọt.",
        ingredients: "Thịt ba chỉ, thịt nạc vai, bún tươi, nước mắm, tỏi, ớt, đu đủ xanh và rau sống.",
        method: "Thịt được tẩm ướp gia vị, sau đó nướng trên than hoa. Pha nước chấm chua ngọt, chuẩn bị bún và rau sống để thưởng thức."
    },

    "banh-da-cua": {
        name: "Bánh Đa Cua",
        region: "Miền Bắc",
        image: "images/banh-da-cua.jpg",
        description: "Bánh đa cua là đặc sản trứ danh của Hải Phòng, gây thương nhớ bởi sợi bánh đa đỏ tươi dẻo dai chan cùng nước dùng cua đồng ngọt thanh, điểm gạch cua béo ngậy. Bát ngon thường có thêm chả lá lốt, chả cá, tôm, rau muống, rau nhút và rắc hành phi vàng giòn.",
        ingredients: "Bánh đa, cua đồng, xương heo, các loại rau, gia vị.",
        method: "Chần xương ống cho sạch rồi ninh với hành tím nướng để lấy nước dùng ngọt; cua đồng xay lọc lấy nước, đun cho thịt cua nổi thành tảng thì vớt ra để riêng, gạch cua phi thơm với hành, xào cà chua cho lên màu, rồi chan nước ninh xương vào nêm vừa miệng. Trụng bánh đa trong nồi nước sôi riêng, xếp ra bát cùng thịt cua, chả lá lốt, rau muống, hành phi rồi chan nước dùng nóng."
    },

    "bun-bo-hue": {
        name: "Bún Bò Huế",
        region: "Miền Trung",
        image: "images/bun-bo-hue.jpg",
        description: "Bún bò Huế là đặc sản nổi tiếng của cố đô Huế, có nước dùng đậm đà, thơm mùi sả và vị cay đặc trưng.",
        ingredients: "Bún, thịt bò, giò heo, sả, mắm ruốc Huế, ớt và các loại rau ăn kèm.",
        method: "Ninh xương và thịt để lấy nước dùng. Nêm gia vị, sả và mắm ruốc để tạo hương vị đặc trưng. Cuối cùng cho bún, thịt và nước dùng vào tô."
    },

    "mi-quang": {
        name: "Mì Quảng",
        region: "Miền Trung",
        image: "images/mi-quang.jpg",
        description: "Mì Quảng là món ăn đặc trưng của Quảng Nam, nổi bật với sợi mì vàng, nước dùng đậm vị, rau sống và bánh tráng nướng.",
        ingredients: "Sợi mì Quảng, tôm, thịt heo, trứng cút, đậu phộng, bánh tráng và rau sống.",
        method: "Tôm và thịt được chế biến cùng gia vị để tạo phần nước nhân đậm đà. Sau đó cho mì vào tô, thêm nhân, nước dùng, rau sống và bánh tráng."
    },

    "banh-beo": {
        name: "Bánh Bèo",
        region: "Miền Trung",
        image: "images/banh-beo.jpg",
        description: "Bánh bèo là món ăn dân dã nổi tiếng ở miền Trung, đặc biệt là Huế. Bánh có lớp bột mềm mịn, ăn cùng nhân tôm và nước mắm.",
        ingredients: "Bột gạo, bột năng, tôm tươi, hành lá, dầu ăn, nước mắm và gia vị.",
        method: "Pha bột gạo với nước, đổ vào chén nhỏ và hấp chín. Chuẩn bị nhân tôm, hành phi rồi cho lên bánh và dùng cùng nước mắm."
    },

    "bun_nuoc_leo": {
        name: "Bún nước lèo",
        region: "Miền Nam",
        image: "images/bun_nuoc_leo.jpg",
        description:"Bún nước lèo là món ăn đặc sản nổi tiếng của miền Tây Nam Bộ, đặc biệt phổ biến ở Sóc Trăng và Trà Vinh. Món ăn gây ấn tượng với nước lèo được nấu từ mắm cá linh hoặc mắm cá sặc, có hương vị đậm đà, thơm đặc trưng.",
        ingredients: "Nguyên liệu làm bún nước lèo gồm bún tươi, mắm cá linh hoặc mắm cá sặc, cá lóc, tôm, thịt heo quay, sả, ngải bún, các loại rau sống và gia vị..",
        method: "Nấu mắm cá với nước rồi lọc lấy nước dùng. Cho sả, ngải bún vào nấu để tạo mùi thơm, nêm gia vị vừa ăn. Sau đó, cho cá và tôm vào nấu chín. Khi ăn, chan nước lèo nóng vào tô bún, thêm thịt heo quay và rau sống.."
    },
    

    "ca-loc-nuong": {
        name: "Cá Lóc Nướng",
        region: "Miền Nam",
        image: "images/ca-loc-nuong.jpg",
        description: "Cá lóc nướng là món ăn đặc trưng của miền Nam, nổi bật với cá được nướng thơm lừng, ăn kèm với rau sống và nước mắm.",
        ingredients: "Cá lóc, tỏi, ớt, lá chanh, hành lá, nước mắm và các loại gia vị.",
        method: "Cá lóc được làm sạch, ướp gia vị rồi nướng trên than hồng cho đến khi chín và thơm. Khi ăn, cho cá lên đĩa và ăn kèm với rau sống và nước mắm."
    },

    "nem-chua": {
        name: "Nem Chua",
        region: "Miền Nam",
        image: "images/nem-chua.jpg",
        description:" Nem chua Lai Vung là đặc sản nổi tiếng của vùng đất Lai Vung, Đồng Tháp. Món ăn hấp dẫn bởi màu hồng đỏ đẹp mắt, vị chua dịu, ngọt nhẹ, kết hợp với độ dai giòn của da heo và hương thơm của tỏi, tiêu, ớt. Nem thường được gói trong lá chuối thành từng chiếc nhỏ, vừa tiện lợi vừa mang đậm nét ẩm thực truyền thống miền Tây Nam Bộ.",
        ingredients: "Nguyên liệu làm nem chua Lai Vung gồm thịt heo nạc tươi, da heo, thính gạo, tỏi, ớt, tiêu hạt cùng các loại gia vị như muối, đường, bột ngọt. Ngoài ra, còn có lá chuối và dây để gói nem.",
        method: "Thịt heo nạc được làm sạch, xay hoặc giã nhuyễn, da heo luộc chín rồi thái sợi nhỏ. Trộn đều thịt với da heo, thính gạo, tỏi, ớt, tiêu và các loại gia vị. Sau đó, chia thành từng phần nhỏ, gói kín bằng lá chuối và để lên men trong điều kiện vệ sinh, nhiệt độ phù hợp cho đến khi nem đạt độ chua đặc trưng.."
    }
};

// HIỂN THỊ CHI TIẾT MÓN ĂN
function displayFoodDetail() {
    const params = new URLSearchParams(window.location.search);
    const foodId = params.get("mon");

    const food = foodData[foodId];

    if (!food) {
        document.getElementById("food-name").innerText =
            "Không tìm thấy món ăn";

        document.getElementById("food-region").innerText = "";
        document.getElementById("food-description").innerText =
            "Vui lòng quay lại danh sách đặc sản và chọn món ăn.";
        document.getElementById("food-ingredients").innerText = "";
        document.getElementById("food-method").innerText = "";

        return;
    }

    document.getElementById("food-name").innerText = food.name;
    document.getElementById("food-region").innerText = food.region;
    document.getElementById("food-description").innerText = food.description;
    document.getElementById("food-ingredients").innerText = food.ingredients;
    document.getElementById("food-method").innerText = food.method;

    const image = document.getElementById("food-image");
    image.src = food.image;
    image.alt = food.name;
}

// TỰ ĐỘNG CHẠY KHI MỞ TRANG
displayFoodDetail();

// Biến lưu số sao được chọn
let selectedRating = 0;

// Lấy tên món ăn từ đường dẫn
const params = new URLSearchParams(window.location.search);
const foodId = params.get("mon");

// Chọn số sao đánh giá
function rateFood(rating) {
    selectedRating = rating;

    const stars = document.querySelectorAll(".stars span");

    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });

    document.getElementById("rating-result").innerText =
        "Bạn đã đánh giá " + rating + "/5 sao";
}

// Lấy danh sách bình luận
function getComments() {
    return JSON.parse(localStorage.getItem("comments_" + foodId) || "[]");
}

// Gửi bình luận
function addComment() {
    const input = document.getElementById("comment-input");
    const content = input.value.trim();

    if (selectedRating === 0) {
        alert("Bạn hãy chọn số sao đánh giá!");
        return;
    }

    if (content === "") {
        alert("Bạn hãy nhập nội dung bình luận!");
        return;
    }

    const comments = getComments();

    comments.push({
        rating: selectedRating,
        content: content
    });

    localStorage.setItem("comments_" + foodId, JSON.stringify(comments));

    input.value = "";
    selectedRating = 0;

    document.querySelectorAll(".stars span").forEach(star => {
        star.classList.remove("active");
    });

    document.getElementById("rating-result").innerText =
        "Bạn chưa đánh giá món ăn.";

    displayComments();
}

// Hiển thị bình luận
function displayComments() {
    const commentList = document.getElementById("comment-list");
    const comments = getComments();

    commentList.innerHTML = "";

    comments.forEach(comment => {
        const item = document.createElement("div");
        const rating = document.createElement("p");
        const content = document.createElement("p");

        rating.textContent = "Đánh giá: " + "★".repeat(comment.rating);
        content.textContent = comment.content;

        item.appendChild(rating);
        item.appendChild(content);

        commentList.appendChild(item);
    });
}

// Hiển thị bình luận khi mở trang
displayComments();
