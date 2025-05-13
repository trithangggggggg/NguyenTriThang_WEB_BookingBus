let busData = [
  {
    id: 1,
    name: "Nhà xe Thanh Nhung",
    address: "Trụ sở chính: 446 Xương Giang, P. Ngô Quyền, Tp. Bắc Giang, tỉnh Bắc Giang",
    image: "./imgae/nha-xe-thanh-nhung-bac-giang-lao-cai-414x297.jpg.png",
    alt: "Nhà xe Thanh Nhung - Bắc Giang to Lào Cai"
  },
  {
    id: 2,
    name: "Nhà xe Xuân Quỳnh",
    address: "Trụ sở chính: 38 Bùi Thị Xuân, P. Lê Thanh Nghị, Hải Phòng",
    image: "./imgae/nha-xe-xuan-quynh-e1732075961539-414x297.jpg.png",
    alt: "Nhà xe Xuân Quỳnh - Hải Phòng"
  },
  {
    id: 3,
    name: "Nhà xe Quang Giang (Quang Tuyến)",
    address: "Trụ sở chính: 101 Nguyễn Trãi, P. Nguyễn Trãi, TP. Hà Giang, Hà Giang",
    image: "./imgae/nha-xe-quang-giang-1-414x297.jpg (1).png",
    alt: "Nhà xe Quang Giang - Hà Giang"
  },
  {
    id: 4,
    name: "Nhà xe Văn Nam",
    address: "Trụ sở chính: X. Phượng Vĩ, H. Cẩm Khê, Phú Thọ",
    image: "./imgae/nha-xe-van-nam-414x298.jpg (1).png",
    alt: "Nhà xe Văn Nam - Phú Thọ"
  },
  {
    id: 5,
    name: "Nhà xe Chí Tâm",
    address: "Trụ sở chính: Thôn Tân Lập 4, X. Pơng Đrang, H. Krông Búk, Đắk Lắk",
    image: "./imgae/nha-xe-chi-tam-414x297.jpg.png",
    alt: "Nhà xe Chí Tâm - Đắk Lắk"
  },
  {
    id: 6,
    name: "Nhà xe Hồng Thịnh",
    address: "Trụ sở chính: 62 Phạm Văn Đồng, Tổ 1, P. Hưng Thành, Tuyên Quang",
    image: "./imgae/nha-xe-hong-thinh-1-e1732000217142-414x298.jpg.png",
    alt: "Nhà xe Hồng Thịnh - Tuyên Quang"
  },
  {
    id: 7,
    name: "Nhà xe Bình Hà",
    address: "Trụ sở chính: Quốc Lộ 21B, X. Hải Quang, H. Hải Hậu, Nam Định",
    image: "./imgae/nha-xe-binh-ha-nam-dinh-vinh-phuc-414x297.jpg.png",
    alt: "Nhà xe Bình Hà - Nam Định"
  },
  {
    id: 8,
    name: "Nhà xe Khang Phát",
    address: "Trụ sở chính: 238 Nguyễn Tất Thành, TT Krông Kmar, H. Krông Bông, Đắk Lắk",
    image: "./imgae/nha-xe-van-nam-414x298.jpg (2).png",
    alt: "Nhà xe Khang Phát - Đắk Lắk"
  },
  {
    id: 9,
    name: "Nhà xe Minh Anh",
    address: "Trụ sở chính: 123 Lê Lợi, TP. Huế, Thừa Thiên Huế",
    image: "./imgae/nha-xe-chi-tam-414x297.jpg.png",
    alt: "Nhà xe Minh Anh - Huế"
  },
  {
    id: 10,
    name: "Nhà xe Hoàng Long",
    address: "Trụ sở chính: 456 Trần Phú, TP. Đà Nẵng",
    image: "./imgae/nha-xe-hong-thinh-1-e1732000217142-414x298.jpg.png",
    alt: "Nhà xe Hoàng Long - Đà Nẵng"
  },
  {
    id: 11,
    name: "Nhà xe Phúc Lộc",
    address: "Trụ sở chính: 789 Nguyễn Huệ, TP. Quy Nhơn, Bình Định",
    image: "./imgae/nha-xe-binh-ha-nam-dinh-vinh-phuc-414x297.jpg.png",
    alt: "Nhà xe Phúc Lộc - Quy Nhơn"
  },
  {
    id: 12,
    name: "Nhà xe Thiên Phú",
    address: "Trụ sở chính: 101 Phạm Ngũ Lão, TP. Nha Trang, Khánh Hòa",
    image: "./imgae/nha-xe-van-nam-414x298.jpg (2).png",
    alt: "Nhà xe Thiên Phú - Nha Trang"
  },
  {
    id: 13,
    name: "Nhà xe Nam Phát",
    address: "Trụ sở chính: 321 Lý Thường Kiệt, TP. Vũng Tàu",
    image: "./imgae/nha-xe-thanh-nhung-bac-giang-lao-cai-414x297.jpg.png",
    alt: "Nhà xe Nam Phát - Vũng Tàu"
  },
  {
    id: 14,
    name: "Nhà xe Hương Giang",
    address: "Trụ sở chính: 654 Nguyễn Văn Cừ, TP. Cần Thơ",
    image: "./imgae/nha-xe-xuan-quynh-e1732075961539-414x297.jpg.png",
    alt: "Nhà xe Hương Giang - Cần Thơ"
  },
  {
    id: 15,
    name: "Nhà xe Tâm An",
    address: "Trụ sở chính: 987 Hai Bà Trưng, TP. Đà Lạt, Lâm Đồng",
    image: "./imgae/nha-xe-quang-giang-1-414x297.jpg (1).png",
    alt: "Nhà xe Tâm An - Đà Lạt"
  },
  {
    id: 16,
    name: "Nhà xe Việt Hùng",
    address: "Trụ sở chính: 147 Hùng Vương, TP. Pleiku, Gia Lai",
    image: "./imgae/nha-xe-van-nam-414x298.jpg (1).png",
    alt: "Nhà xe Việt Hùng - Pleiku"
  },
  {
    id: 17,
    name: "Nhà xe Quang Minh",
    address: "Trụ sở chính: 258 Lê Duẩn, TP. Vinh, Nghệ An",
    image: "./imgae/nha-xe-thanh-nhung-bac-giang-lao-cai-414x297.jpg.png",
    alt: "Nhà xe Quang Minh - Vinh"
  },
  {
    id: 18,
    name: "Nhà xe Hòa Bình",
    address: "Trụ sở chính: 369 Lý Thái Tổ, TP. Bắc Ninh",
    image: "./imgae/nha-xe-xuan-quynh-e1732075961539-414x297.jpg.png",
    alt: "Nhà xe Hòa Bình - Bắc Ninh"
  },
  {
    id: 19,
    name: "Nhà xe An Phát",
    address: "Trụ sở chính: 741 Trần Hưng Đạo, TP. Long Xuyên, An Giang",
    image: "./imgae/nha-xe-quang-giang-1-414x297.jpg (1).png",
    alt: "Nhà xe An Phát - Long Xuyên"
  },
  {
    id: 20,
    name: "Nhà xe Thắng Lợi",
    address: "Trụ sở chính: 852 Nguyễn Chí Thanh, TP. Bến Tre",
    image: "./imgae/nha-xe-van-nam-414x298.jpg (1).png",
    alt: "Nhà xe Thắng Lợi - Bến Tre"
  },
  {
    id: 21,
    name: "Nhà xe Kim Anh",
    address: "Trụ sở chính: 963 Phạm Hùng, TP. Cà Mau",
    image: "./imgae/nha-xe-chi-tam-414x297.jpg.png",
    alt: "Nhà xe Kim Anh - Cà Mau"
  },
  {
    id: 22,
    name: "Nhà xe Thành Công",
    address: "Trụ sở chính: 147 Nguyễn Thị Minh Khai, TP. Vĩnh Long",
    image: "./imgae/nha-xe-hong-thinh-1-e1732000217142-414x298.jpg.png",
    alt: "Nhà xe Thành Công - Vĩnh Long"
  },
  {
    id: 23,
    name: "Nhà xe Hạnh Phúc",
    address: "Trụ sở chính: 258 Lê Hồng Phong, TP. Tây Ninh",
    image: "./imgae/nha-xe-binh-ha-nam-dinh-vinh-phuc-414x297.jpg.png",
    alt: "Nhà xe Hạnh Phúc - Tây Ninh"
  },
  {
    id: 24,
    name: "Nhà xe Đại Lợi",
    address: "Trụ sở chính: 369 Võ Văn Tần, TP. Sóc Trăng",
    image: "./imgae/nha-xe-van-nam-414x298.jpg (2).png",
    alt: "Nhà xe Đại Lợi - Sóc Trăng"
  }
];

let itemsPerPage = 8;
let currentPage = parseInt(localStorage.getItem('currentPage')) || 1;
let busList = document.querySelector(".bus-grid");
let pagination = document.getElementById("pagination");

function displayBuses(page) {
  busList.innerHTML = "";
  let start = (page - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let paginatedBuses = busData.slice(start, end);

  paginatedBuses.forEach(bus => {
    let busCard = `
      <div class="bus-card">
        <img src="${bus.image}" class="bus-card-img" alt="${bus.alt}" loading="lazy" />
        <div class="bus-info">
          <h3>${bus.name}</h3>
          <p>${bus.address}</p>
        </div>
      </div>
    `;
    busList.innerHTML += busCard;
  });

  localStorage.setItem('currentPage', page);
  console.log({
    busOperator: paginatedBuses.map(bus => ({
      id: bus.id,
      name: bus.name,
      address: bus.address,
      alt: bus.alt
    }))
  });
}

function setupPagination() {
  pagination.innerHTML = "";
  let totalPages = Math.ceil(busData.length / itemsPerPage);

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
      displayBuses(currentPage);
      setupPagination();
    });
  });
}

displayBuses(currentPage);
setupPagination();

function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}