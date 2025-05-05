// ===== ĐĂNG KÝ =====
const formRegister = document.getElementById("formRegister");
const userName = document.getElementById("userName");
const emailRegister = document.getElementById("emailRegister");
const passwordRegister = document.getElementById("passwordRegister");
const confirmPassword = document.getElementById("confirmPassword");

const userNameError = document.getElementById("userNameError");
const emailRegisterError = document.getElementById("emailRegisterError");
const passwordRegisterError = document.getElementById("passwordRegisterError");
const confirmError = document.getElementById("confirmError");

let users = JSON.parse(localStorage.getItem("users")) || [];

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

formRegister.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  [userNameError, emailRegisterError, passwordRegisterError, confirmError].forEach(err => err.style.display = "none");

  if (!userName.value.trim()) {
    userNameError.textContent = "Vui lòng nhập tên";
    userNameError.style.display = "block";
    isValid = false;
  }

  if (!emailRegister.value) {
    emailRegisterError.textContent = "Vui lòng nhập email";
    emailRegisterError.style.display = "block";
    isValid = false;
  } else if (!validateEmail(emailRegister.value)) {
    emailRegisterError.textContent = "Email không đúng định dạng";
    emailRegisterError.style.display = "block";
    isValid = false;
  }

  if (!passwordRegister.value) {
    passwordRegisterError.textContent = "Vui lòng nhập mật khẩu";
    passwordRegisterError.style.display = "block";
    isValid = false;
  } else if (passwordRegister.value.length < 6) {
    passwordRegisterError.textContent = "Mật khẩu ít nhất 6 ký tự";
    passwordRegisterError.style.display = "block";
    isValid = false;
  }

  if (!confirmPassword.value || confirmPassword.value !== passwordRegister.value) {
    confirmError.textContent = "Xác nhận mật khẩu không khớp";
    confirmError.style.display = "block";
    isValid = false;
  }

  if (isValid) {
    const isExist = users.some(user => user.email === emailRegister.value);
    console.log(isExist);
    if (isExist) {
      emailRegisterError.textContent = "Email đã tồn tại";
      emailRegisterError.style.display = "block";
      return;
    }

    const newUser = {
      userId: Date.now(),
      userName: userName.value.trim(),
      email: emailRegister.value,
      password: passwordRegister.value, // Ghi chú: cần mã hóa nếu dùng thực tế
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Đăng ký thành công!");
    formRegister.reset();
    // document.getElementById("chk").checked = false; // chuyển về login
  }
});

// Clear lỗi khi người dùng bắt đầu nhập lại
[userName, emailRegister, passwordRegister, confirmPassword].forEach(input => {
  input.addEventListener("input", () => {
    document.getElementById(`${input.id}Error`).style.display = "none";
  });
});


// đăng nhập
// Lấy elements từ DOM
const formLogin = document.getElementById("formLogin");
const emailLoginInput = document.getElementById("emailLogin");
const passwordLoginInput = document.getElementById("passwordLogin");
const emailLoginError = document.getElementById("emailLoginError");
const passwordLoginError = document.getElementById("passwordLoginError");

// Xử lý sự kiện submit form
formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    // Lấy giá trị từ input
    const emailUser = emailLoginInput.value.trim();
    const passwordUser = passwordLoginInput.value.trim();
    let isValid = true;

    // Reset lỗi
    emailLoginError.textContent = "";
    passwordLoginError.textContent = "";
    emailLoginError.style.display = "none";
    passwordLoginError.style.display = "none";
    emailLoginInput.style.border = "";
    passwordLoginInput.style.border = "";

    // Validate email
    if (!emailUser) {
        emailLoginError.textContent = "Vui lòng nhập email";
        emailLoginError.style.display = "block";
        emailLoginInput.style.border = "1px solid red";
        isValid = false;
    }

    // Validate password
    if (!passwordUser) {
        passwordLoginError.textContent = "Vui lòng nhập mật khẩu";
        passwordLoginError.style.display = "block";
        passwordLoginInput.style.border = "1px solid red";
        isValid = false;
    }

    if (!isValid) return;

    // Lấy dữ liệu người dùng từ localStorage
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];

    // Tìm user trùng khớp
    const foundUser = userLocal.find(user =>
        user.email === emailUser &&
        user.password === passwordUser
    );

    if (foundUser) {
        // Lưu thông tin đăng nhập
        localStorage.setItem("currentUser", JSON.stringify(foundUser));

        // Thông báo thành công
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Login success!",
            showConfirmButton: false,
            timer: 500
        });

        // Chuyển hướng sau 1s
        // setTimeout(() => {
        //     window.location.href = "";
        // }, 1000);
    } else {
        passwordLoginError.textContent = "Email hoặc mật khẩu không chính xác";
        passwordLoginError.style.display = "block";
        passwordLoginInput.style.border = "1px solid red";
    }
});

// Ẩn lỗi khi người dùng nhập lại
emailLoginInput.addEventListener("input", () => {
    emailLoginError.style.display = "none";
    emailLoginInput.style.border = "";
});

passwordLoginInput.addEventListener("input", () => {
    passwordLoginError.style.display = "none";
    passwordLoginInput.style.border = "";
});
