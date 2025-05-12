let stationData = [
  {
    "id": 1,
    "name": "Bến xe Gia Lâm",
    "address": "Hà Nội có nghĩa là được bao quanh bởi các con sông, tên gọi này phản ánh vị trí địa lý của nơi này. Vì đây là vùng đất được dòng sông Hồng và các nhánh phụ lưu bồi đắp qua mấy ngàn năm tạo nên.",
    "image": "./img/bx-gia-lam.png",
    "alt": "Bến xe Gia Lâm tại Hà Nội",
    "articleUrl": "http://127.0.0.1:5500/nhom_6_jpnb_2/html/Article/Article.html" // URL bài viết cho Bến xe Gia Lâm
  },
  {
    "id": 2,
    "name": "Bến xe Quảng Bình",
    "address": "Đây là tỉnh thuộc vùng Duyên Hải Bắc Trung Bộ, được nhiều người biết đến qua những địa điểm check in đẹp mắt và khám phá khung cảnh thiên nhiên qua từng hang động nổi tiếng như: Động Thiên Đường, Hang Én, Hang Sơn Đoòng, Sông Chày Hang Tối và không nên bỏ qua Động Phong Nha – Kẻ Bàng với vẻ đẹp được tạo nên bởi thiên nhiên, còn là một trong những di sản thiên nhiên Thế giới được UNESCO công nhận vào năm 2015.",
    "image": "./img/bx-quang-binh.png",
    "alt": "Bến xe Quảng Bình",
    "articleUrl": "http://127.0.0.1:5500/nhom_6_jpnb_2/html/Article/ArticleQB.html" // URL bài viết cho Bến xe Quảng Bình
  },
  {
    "id": 3,
    "name": "Bến xe Cần Thơ",
    "address": "Cần Thơ đang ngày càng phát triển và thay đổi về mọi mặt, theo đó ngành du lịch cũng phát triển nhanh chóng và những khu di tích như: khu nhà cổ Bình Thủy, Chùa Ông hay chợ nổi Cái Răng, làng du lịch Mỹ Khánh, hoặc các khu du lịch sinh thái vườn Cò Bằng Lăng, đảo ngọt Cù Lao,… luôn là những điểm đến thu hút hàng ngàn lượt khách du lịch đến với Cần Thơ – miền đất “gạo trắng nước trong” này.",
    "image": "./img/bx-can-tho.png",
    "alt": "Bến xe Cần Thơ",
    "articleUrl": "http://127.0.0.1:5500/nhom_6_jpnb_2/html/Article/ArticleCT.html" // URL bài viết cho Bến xe Cần Thơ
  },
  {
    "id": 4,
    "name": "Bến xe Vũng Tàu",
    "address": "Vũng Tàu là thành phố thuộc tỉnh Bà Rịa – Vũng Tàu, nằm ở vùng Đông Nam Bộ với khí hậu nhiệt đới gió mùa là tỉnh có tốc độ phát triển kinh tế nổi bật trong những năm gần đây, nhất là du lịch.",
    "image": "./img/bx-vung-tau.png",
    "alt": "Bến xe Vũng Tàu",
    "articleUrl": "http://127.0.0.1:5500/nhom_6_jpnb_2/html/Article/ArticleVT.html" // URL bài viết cho Bến xe Vũng Tàu
  },
  {
    id: 5,
    name: "Bến xe Hà Nội",
    address: "Hà Nội là một thành phố thủ đô sầm uất của Việt Nam, nói về Hà Nội khá nhiều du khách sẽ nghĩ đến những nét xưa cũ của các con phố cổ cùng nhiều di tích lịch sử gắn liền với triều đại phong kiến.",
    image: "./img/bx-gia-lam.png",
    alt: "Bến xe Mỹ Đình tại Hà Nội"
  },
  {
    id: 6,
    name: "Bến xe Thanh Hóa",
    address: "Thanh Hóa là vùng đất nổi tiếng với nhiều cảnh đẹp hùng vĩ, cũng là quê hương của những vị anh hùng giữ nước như Quang Trung, Bà Triệu,… Du khách đến đây không chỉ thu hút bởi bãi biển trong xanh, cát trắng, núi đồi mà còn bởi các khu du lịch nổi tiếng như: Cầu Hàm Rồng, Làng Cổ Đông Sơn,… cùng khí hậu ôn hòa, đặc biệt vào mùa hè dịu mát.",
    image: "./img/bx-quang-binh.png",
    alt: "Bến xe Thanh Hóa"
  },
  {
    id: 7,
    name: "Bến xe tiêu biểu hai miền Nam Bắc",
    address: "Từ lâu “bến xe khách” được biết đến là trung tâm kết nối giao thương giữa các vùng, nút giao quan trọng gắn liền với kinh tế, đời sống của người dân không chỉ trong việc đi lại hàng ngày, công tác tỉnh xa mà còn là nơi chuyên vận chuyển hàng hóa đi khắp mọi miền Tổ quốc.",
    image: "./img/bx-can-tho.png",
    alt: "Bến xe Quy Nhơn - Bình Định"
  },
  {
    id: 8,
    name: "Bến xe Quy Nhơn - Bình Định",
    address: "Bình Định thuộc vùng Duyên hải Nam Trung bộ có diện tích tự nhiên rộng lớn, tiếp giáp với nhiều tỉnh trọng điểm như Gia Lai, Phú Yên, Quảng Ngãi, Sài Gòn và cách Hà Nội khoảng 1.065km.",
    image: "./img/bx-vung-tau.png",
    alt: "Bến xe Miền Đông tại TP. Hồ Chí Minh"
  },
  {
    id: 9,
    name: "Bến xe Đà Nẵng",
    address: "201 Tôn Đức Thắng, Q. Liên Chiểu, Đà Nẵng",
    image: "./img/bx-gia-lam.png",
    alt: "Bến xe Đà Nẵng"
  },
  {
    id: 10,
    name: "Bến xe Miền Tây",
    address: "395 Kinh Dương Vương, Q. Bình Tân, TP. Hồ Chí Minh",
    image: "./img/bx-quang-binh.png",
    alt: "Bến xe Miền Tây tại TP. Hồ Chí Minh"
  },
  {
    id: 11,
    name: "Bến xe Nha Trang",
    address: "Số 1 Đ. 23/10, TP. Nha Trang, Khánh Hòa",
    image: "./img/bx-can-tho.png",
    alt: "Bến xe Nha Trang"
  },
  {
    id: 12,
    name: "Bến xe Đà Lạt",
    address: "Số 1 Đ. Tô Hiến Thành, TP. Đà Lạt, Lâm Đồng",
    image: "./img/bx-vung-tau.png",
    alt: "Bến xe Đà Lạt"
  },
  {
    id: 13,
    name: "Bến xe Pleiku",
    address: "Số 1 Đ. Trần Phú, TP. Pleiku, Gia Lai",
    image: "./img/bx-gia-lam.png",
    alt: "Bến xe Pleiku"
  },
  {
    id: 14,
    name: "Bến xe Buôn Ma Thuột",
    address: "Số 1 Đ. Nguyễn Tất Thành, TP. Buôn Ma Thuột, Đắk Lắk",
    image: "./img/bx-quang-binh.png",
    alt: "Bến xe Buôn Ma Thuột"
  },
  {
    id: 15,
    name: "Bến xe Vinh",
    address: "Số 1 Đ. Lê Lợi, TP. Vinh, Nghệ An",
    image: "./img/bx-can-tho.png",
    alt: "Bến xe Vinh"
  },
  {
    id: 16,
    name: "Bến xe Bắc Giang",
    address: "Số 1 Đ. Xương Giang, TP. Bắc Giang, Bắc Giang",
    image: "./img/bx-vung-tau.png",
    alt: "Bến xe Bắc Giang"
  },
  {
    id: 17,
    name: "Bến xe Long Xuyên",
    address: "Số 1 Đ. Hùng Vương, TP. Long Xuyên, An Giang",
    image: "./img/bx-gia-lam.png",
    alt: "Bến xe Long Xuyên"
  },
  {
    id: 18,
    name: "Bến xe Bến Tre",
    address: "Số 1 Đ. Nguyễn Thị Minh Khai, TP. Bến Tre, Bến Tre",
    image: "./img/bx-quang-binh.png",
    alt: "Bến xe Bến Tre"
  },
  {
    id: 19,
    name: "Bến xe Cà Mau",
    address: "Số 1 Đ. Nguyễn Tất Thành, TP. Cà Mau, Cà Mau",
    image: "./img/bx-can-tho.png",
    alt: "Bến xe Cà Mau"
  },
  {
    id: 20,
    name: "Bến xe Vĩnh Long",
    address: "Số 1 Đ. Nguyễn Huệ, TP. Vĩnh Long, Vĩnh Long",
    image: "./img/bx-vung-tau.png",
    alt: "Bến xe Vĩnh Long"
  },
  {
    id: 21,
    name: "Bến xe Tây Ninh",
    address: "Số 1 Đ. 30/4, TP. Tây Ninh, Tây Ninh",
    image: "./img/bx-gia-lam.png",
    alt: "Bến xe Tây Ninh"
  },
  {
    id: 22,
    name: "Bến xe Sóc Trăng",
    address: "Số 1 Đ. Lê Hồng Phong, TP. Sóc Trăng, Sóc Trăng",
    image: "./img/bx-quang-binh.png",
    alt: "Bến xe Sóc Trăng"
  },
  {
    id: 23,
    name: "Bến xe Kon Tum",
    address: "Số 1 Đ. Nguyễn Huệ, TP. Kon Tum, Kon Tum",
    image: "./img/bx-can-tho.png",
    alt: "Bến xe Kon Tum"
  },
  {
    id: 24,
    name: "Bến xe Tam Kỳ",
    address: "QL1A, TP. Tam Kỳ, Quảng Nam",
    image: "./img/bx-vung-tau.png",
    alt: "Bến xe Tam Kỳ"
  }
];

let itemsPerPage = 8;
let currentPage = parseInt(localStorage.getItem('currentPage')) || 1;
let stationList = document.querySelector(".station-grid");
let pagination = document.getElementById("pagination");

function displayStations(page) {
  stationList.innerHTML = "";
  let start = (page - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let paginatedStations = stationData.slice(start, end);

  paginatedStations.forEach(station => {
    let stationCard = `
      <div class="station-card" ${station.articleUrl ? `onclick="window.location.href='${station.articleUrl}'"` : ''} style="${station.articleUrl ? 'cursor: pointer;' : ''}">
        <img src="${station.image}" class="station-card-img" alt="${station.alt}" loading="lazy" />
        <div class="station-info">
          <h3>${station.name}</h3>
          <p>${station.address}</p>
        </div>
      </div>
    `;
    stationList.innerHTML += stationCard;
  });

  localStorage.setItem('currentPage', page);
  console.log({
    stations: paginatedStations.map(station => ({
      id: station.id,
      name: station.name,
      address: station.address,
      alt: station.alt
    }))
  });
}

function setupPagination() {
  pagination.innerHTML = "";
  let totalPages = Math.ceil(stationData.length / itemsPerPage);

  pagination.innerHTML += `
    <a class="pagination-btn ${currentPage === 1 ? 'disabled' : ''}" href="#" id="prev-btn"><i class="fas fa-angle-left"></i></a>
  `;

  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);

  if (startPage > 1) {
    pagination.innerHTML += `<a class="pagination-btn" href="#">1</a>`;
    if (startPage > 2) pagination.innerHTML += `<span class="pagination-ellipsis">...</span>`;
  }

  for (let i = startPage; i <= endPage; i++) {
    pagination.innerHTML += `
      <a class="pagination-btn ${i === currentPage ? 'active' : ''}" href="#">${i}</a>
    `;
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) pagination.innerHTML += `<span class="pagination-ellipsis">...</span>`;
    pagination.innerHTML += `<a class="pagination-btn" href="#">${totalPages}</a>`;
  }

  pagination.innerHTML += `
    <a class="pagination-btn ${currentPage === totalPages ? 'disabled' : ''}" href="#" id="next-btn"><i class="fas fa-angle-right"></i></a>
  `;

  let pageLinks = pagination.querySelectorAll(".pagination-btn");
  pageLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      let text = link.textContent;
      if (link.id === "prev-btn" && currentPage > 1) {
        currentPage--;
      } else if (link.id === "next-btn" && currentPage < totalPages) {
        currentPage++;
      } else if (!isNaN(parseInt(text))) {
        currentPage = parseInt(text);
      }
      displayStations(currentPage);
      setupPagination();
    });
  });
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

displayStations(currentPage);
setupPagination();