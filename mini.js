let success  = document.getElementById("success");
let error = document.getElementById("error");
let warning = document.getElementById("warning");
let info = document.getElementById("info");


function showToast(type, title, message) {
    const toast = document.createElement("div");
    toast.classList.add("toast", type);

    toast.innerHTML = `
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;


    document.getElementById("toast").appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}


success.onclick = () => {

    showToast("success" , "✅Thành Công", "Dữ liệu đã lưu");

}

error.onclick = () => {

    showToast("error" , "❌Có lỗi xảy ra" , "Không thể kết nối máy chủ.Vui lòng thử lại");

}
warning.onclick = () => {

    showToast("warning" , "❗Cảnh báo" , "Phiên đăng sắp hết hạn sau 5 phút ");

}
info.onclick = () => {

    showToast("info" , "⚠️Thông tin" , "Hệ thống sẽ bảo trì vào lúc 23:00 tối nay");

}



