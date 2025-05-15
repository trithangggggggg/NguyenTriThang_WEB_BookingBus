// // ===== ĐĂNG KÝ =====
// const formRegister = document.getElementById("formRegister");
// const userName = document.getElementById("userName");
// const emailRegister = document.getElementById("emailRegister");
// const passwordRegister = document.getElementById("passwordRegister");
// const confirmPassword = document.getElementById("confirmPassword");

// const userNameError = document.getElementById("userNameError");
// const emailRegisterError = document.getElementById("emailRegisterError");
// const passwordRegisterError = document.getElementById("passwordRegisterError");
// const confirmError = document.getElementById("confirmError");

// let users = JSON.parse(localStorage.getItem("users")) || [];

// function validateEmail(email) {
//   const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   return regex.test(email);
// }

// formRegister.addEventListener("submit", (e) => {
//   e.preventDefault();
//   let isValid = true;

//   [userNameError, emailRegisterError, passwordRegisterError, confirmError].forEach(err => err.style.display = "none");

//   if (!userName.value.trim()) {
//     userNameError.textContent = "Vui lòng nhập tên";
//     userNameError.style.display = "block";
//     isValid = false;
//   }

//   if (!emailRegister.value) {
//     emailRegisterError.textContent = "Vui lòng nhập email";
//     emailRegisterError.style.display = "block";
//     isValid = false;
//   } else if (!validateEmail(emailRegister.value)) {
//     emailRegisterError.textContent = "Email không đúng định dạng";
//     emailRegisterError.style.display = "block";
//     isValid = false;
//   }

//   if (!passwordRegister.value) {
//     passwordRegisterError.textContent = "Vui lòng nhập mật khẩu";
//     passwordRegisterError.style.display = "block";
//     isValid = false;
//   } else if (passwordRegister.value.length < 6) {
//     passwordRegisterError.textContent = "Mật khẩu ít nhất 6 ký tự";
//     passwordRegisterError.style.display = "block";
//     isValid = false;
//   }

//   if (!confirmPassword.value || confirmPassword.value !== passwordRegister.value) {
//     confirmError.textContent = "Xác nhận mật khẩu không khớp";
//     confirmError.style.display = "block";
//     isValid = false;
//   }

//   if (isValid) {
//     const isExist = users.some(user => user.email === emailRegister.value);
//     if (isExist) {
//       emailRegisterError.textContent = "Email đã tồn tại";
//       emailRegisterError.style.display = "block";
//       return;
//     }

//     const newUser = {
//       userId: Date.now(),
//       userName: userName.value.trim(),
//       email: emailRegister.value,
//       password: passwordRegister.value, // Ghi chú: nên mã hóa trong thực tế
//     };

//     users.push(newUser);
//     localStorage.setItem("users", JSON.stringify(users));
//     Swal.fire("Thành công!", "Đăng ký thành công!", "success");
//     formRegister.reset();
//   }
// });

// // Xóa lỗi khi người dùng nhập lại
// [userName, emailRegister, passwordRegister, confirmPassword].forEach(input => {
//   input.addEventListener("input", () => {
//     document.getElementById(`${input.id}Error`).style.display = "none";
//   });
// });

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

  // Xóa các thông báo lỗi trước đó
  [userNameError, emailRegisterError, passwordRegisterError, confirmError].forEach(err => err.style.display = "none");

  // Lấy giá trị và loại bỏ khoảng trắng ở đầu/cuối
  const userNameValue = userName.value.trim();
  const emailValue = emailRegister.value.trim();
  const passwordValue = passwordRegister.value.trim();
  const confirmPasswordValue = confirmPassword.value.trim();

  // Kiểm tra trường userName
  if (!userNameValue) {
    userNameError.textContent = "Vui lòng nhập tên";
    userNameError.style.display = "block";
    isValid = false;
  }

  // Kiểm tra trường email
  if (!emailValue) {
    emailRegisterError.textContent = "Vui lòng nhập email";
    emailRegisterError.style.display = "block";
    isValid = false;
  } else if (!validateEmail(emailValue)) {
    emailRegisterError.textContent = "Email không đúng định dạng";
    emailRegisterError.style.display = "block";
    isValid = false;
  }

  // Kiểm tra trường password
  if (!passwordValue) {
    passwordRegisterError.textContent = "Vui lòng nhập mật khẩu";
    passwordRegisterError.style.display = "block";
    isValid = false;
  } else if (passwordValue.length < 6) {
    passwordRegisterError.textContent = "Mật khẩu ít nhất 6 ký tự";
    passwordRegisterError.style.display = "block";
    isValid = false;
  }

  // Kiểm tra trường xác nhận mật khẩu
  if (!confirmPasswordValue || confirmPasswordValue !== passwordValue) {
    confirmError.textContent = "Xác nhận mật khẩu không khớp";
    confirmError.style.display = "block";
    isValid = false;
  }

  if (isValid) {
    const isExist = users.some(user => user.email === emailValue);
    if (isExist) {
      emailRegisterError.textContent = "Email đã tồn tại";
      emailRegisterError.style.display = "block";
      return;
    }

    const newUser = {
      userId: Date.now(),
      userName: userNameValue, // Đã trim ở trên
      email: emailValue, // Đã trim ở trên
      password: passwordValue, // Đã trim ở trên
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    Swal.fire("Thành công!", "Đăng ký thành công!", "success");
    formRegister.reset();
  }
});

// Xóa lỗi khi người dùng nhập lại
[userName, emailRegister, passwordRegister, confirmPassword].forEach(input => {
  input.addEventListener("input", () => {
    document.getElementById(`${input.id}Error`).style.display = "none";
  });
});
// ===== ĐĂNG NHẬP =====
const formLogin = document.getElementById("formLogin");
const emailLoginInput = document.getElementById("emailLogin");
const passwordLoginInput = document.getElementById("passwordLogin");
const emailLoginError = document.getElementById("emailLoginError");
const passwordLoginError = document.getElementById("passwordLoginError");

// ===== ĐĂNG NHẬP =====
formLogin.addEventListener("submit", function (e) {
e.preventDefault();

const emailUser = emailLoginInput.value.trim();
const passwordUser = passwordLoginInput.value.trim();
let isValid = true;

emailLoginError.textContent = "";
passwordLoginError.textContent = "";
emailLoginError.style.display = "none";
passwordLoginError.style.display = "none";
emailLoginInput.style.border = "";
passwordLoginInput.style.border = "";

if (!emailUser) {
    emailLoginError.textContent = "Vui lòng nhập email";
    emailLoginError.style.display = "block";
    emailLoginInput.style.border = "1px solid red";
    isValid = false;
} else if (!validateEmail(emailUser)) {
    emailLoginError.textContent = "Email không đúng định dạng";
    emailLoginError.style.display = "block";
    emailLoginInput.style.border = "1px solid red";
    isValid = false;
}

if (!passwordUser) {
    passwordLoginError.textContent = "Vui lòng nhập mật khẩu";
    passwordLoginError.style.display = "block";
    passwordLoginInput.style.border = "1px solid red";
    isValid = false;
}

if (!isValid) return;

// ================ Role đăng nhập của admin =========================
const adminLocal = JSON.parse(localStorage.getItem("accounts")) || [];
const foundAdmin = adminLocal.find(admin =>
    admin.email === emailUser &&
    admin.password === passwordUser &&
    admin.role === "Admin chính" &&
    admin.status === "enabled"
);

if (foundAdmin) {
    // Lưu currentAdmin với username
    localStorage.setItem("currentAdmin", foundAdmin.username);
    console.log(`Đăng nhập Admin thành công, lưu currentAdmin: ${foundAdmin.username}`);

    Swal.fire({
        position: "center",
        icon: "success",
        title: "Đăng nhập Admin thành công!",
        showConfirmButton: false,
        timer: 1000
    });

    setTimeout(() => {
        window.location.href = "../auth_managerUser/admin.html";
    }, 1000);
    return;
}

// ================ Nhân viên bán vé =============================
const saleStaffLocal = JSON.parse(localStorage.getItem("accounts")) || [];
const foundSalestaffLocal = saleStaffLocal.find(saleStaff =>
    saleStaff.email === emailUser &&
    saleStaff.password === passwordUser &&
    saleStaff.role === "Nhân viên bán vé" &&
    saleStaff.status === "enabled"
);

if (foundSalestaffLocal) {
    // Lưu currentAdmin với username
    localStorage.setItem("currentAdmin", foundSalestaffLocal.username);
    console.log(`Đăng nhập Nhân viên bán vé thành công, lưu currentAdmin: ${foundSalestaffLocal.username}`);

    Swal.fire({
        position: "center",
        icon: "success",
        title: "Đăng nhập thành công!",
        showConfirmButton: false,
        timer: 1000
    });

    setTimeout(() => {
        window.location.href = "../auth_managerUser/saleStaff.html";
    }, 1000);
    return;
}

// =================== Kiểm tra người dùng thường =====================
const userLocal = JSON.parse(localStorage.getItem("users")) || [];
const foundUser = userLocal.find(user =>
    user.email === emailUser &&
    user.password === passwordUser
);

if (foundUser) {
    Swal.fire({
        position: "center",
        icon: "success",
        title: "Đăng nhập thành công!",
        showConfirmButton: false,
        timer: 500
    });

    setTimeout(() => {
        window.location.href = "../homaPage/homepage.html";
    }, 1000);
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

