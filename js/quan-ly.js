
// Kiểm tra quyền Admin
function isAdmin() {
    try {
        const currentUser = JSON.parse(
            sessionStorage.getItem("currentUser")
        );

        return currentUser && currentUser.role === "admin";
    } catch (error) {
        return false;
    }
}

// Không cho người dùng thường truy cập trang quản lý
if (!isAdmin()) {
    alert("Bạn không có quyền truy cập trang quản lý!");
    window.location.href = "index.html";

} else {

    let foods = JSON.parse(localStorage.getItem("foodList")) || [];
    let editIndex = -1;

    // Hiển thị danh sách món ăn
    function displayFoods() {
        const foodList = document.getElementById("food-list");

        if (!foodList) return;

        foodList.innerHTML = "";

        foods.forEach((food, index) => {
            const item = document.createElement("div");
            item.className = "food-item";

            const name = document.createElement("h3");
            name.textContent = food.name;

            const region = document.createElement("p");
            region.textContent = "Vùng miền: " + food.region;

            const description = document.createElement("p");
            description.textContent = food.description;

            const editButton = document.createElement("button");
            editButton.textContent = "Sửa";
            editButton.onclick = () => editFood(index);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Xóa";
            deleteButton.onclick = () => deleteFood(index);

            item.append(name, region, description, editButton, deleteButton);

            if (food.image) {
                const image = document.createElement("img");
                image.src = food.image;
                image.alt = food.name;
                image.style.width = "120px";
                item.insertBefore(image, name);
            }

            foodList.appendChild(item);
        });
    }

    // Lưu danh sách món ăn
    function saveFoods() {
        if (!isAdmin()) {
            alert("Bạn không có quyền thực hiện thao tác này!");
            return;
        }

        localStorage.setItem("foodList", JSON.stringify(foods));
    }

    // Thêm hoặc cập nhật món ăn
    document.getElementById("food-form").addEventListener("submit", function(event) {
        event.preventDefault();

        if (!isAdmin()) {
            alert("Bạn không có quyền thêm hoặc sửa món ăn!");
            return;
        }

        const food = {
            name: document.getElementById("food-name").value.trim(),
            region: document.getElementById("food-region").value,
            image: document.getElementById("food-image").value.trim(),
            description: document.getElementById("food-description").value.trim()
        };

        if (editIndex === -1) {
            foods.push(food);
            alert("Đã thêm món ăn!");
        } else {
            foods[editIndex] = food;
            editIndex = -1;
            document.getElementById("submit-btn").textContent = "Thêm món ăn";
            alert("Đã cập nhật món ăn!");
        }

        saveFoods();
        displayFoods();
        this.reset();
    });

    // Sửa món ăn
    function editFood(index) {
        if (!isAdmin()) {
            alert("Bạn không có quyền sửa món ăn!");
            return;
        }

        const food = foods[index];

        document.getElementById("food-name").value = food.name;
        document.getElementById("food-region").value = food.region;
        document.getElementById("food-image").value = food.image || "";
        document.getElementById("food-description").value = food.description;

        editIndex = index;
        document.getElementById("submit-btn").textContent = "Lưu thay đổi";

        window.scrollTo(0, 0);
    }

    // Xóa món ăn
    function deleteFood(index) {
        if (!isAdmin()) {
            alert("Bạn không có quyền xóa món ăn!");
            return;
        }

        if (confirm("Bạn có chắc muốn xóa món ăn này không?")) {
            foods.splice(index, 1);
            saveFoods();
            displayFoods();
        }
    }

    // Hiển thị danh sách khi mở trang
    displayFoods();
}
