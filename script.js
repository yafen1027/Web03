const menuBtn = document.getElementById("menuBtn");
const modal = document.getElementById("menuModal");
const closeBtn = document.querySelector(".close");

// 開啟菜單
menuBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

// 點擊 X 關閉
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// 點擊外部區域關閉
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// ESC 鍵關閉
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});