const stations = [
  {
    id: 1,
    name: "Nhà xe Thanh Nhung",
    address: "Trụ sở chính: 446 Xương Giang, P. Ngô Quyền, Tp. Bắc Giang, tỉnh Bắc Giang",
    image: "./img/1.png",
    alt: "Bến xe"
  },
  {
    id: 2,
    name: "Nhà xe Xuân Quỳnh",
    address: "Trụ sở chính: 38 Bùi Thị Xuân, P. Lê Thanh Nghị, Hải Phòng",
    image: "./img/2.png",
    alt: "Bến xe"
  },
  {
    id: 3,
    name: "Nhà xe Quang Giang (Quang Tuyến)",
    address: "Trụ sở chính: 101 Nguyễn Trãi, P. Nguyễn Trãi, TP. Hà Giang, Hà Giang",
    image: "./img/3.png",
    alt: "Bến xe"
  },
  {
    id: 4,
    name: "Nhà xe Văn Nam",
    address: "Trụ sở chính: X. Phượng Vĩ, H. Cẩm Khê, Phú Thọ",
    image: "./img/4.png",
    alt: "Bến xe"
  },
  {
    id: 5,
    name: "Nhà xe Chí Tâm",
    address: "Trụ sở chính: Thôn Tân Lập 4, X. Pơng Đrang, H. Krông Búk, Đắk Lắk",
    image: "./img/5.png",
    alt: "Bến xe"
  },
  {
    id: 6,
    name: "Nhà xe Hồng Thịnh",
    address: "Trụ sở chính: 62 Phạm Văn Đồng, Tổ 1, P. Hưng Thành, Tuyên Quang",
    image: "./img/6.png",
    alt: "Bến xe"
  },
  {
    id: 7,
    name: "Nhà xe Bình Hà",
    address: "Trụ sở chính: Quốc Lộ 21B, X. Hải Quang, H. Hải Hậu, Nam Định",
    image: "./img/7.png",
    alt: "Bến xe"
  },
  {
    id: 8,
    name: "Nhà xe Khang Phát",
    address: "Trụ sở chính: 238 Nguyễn Tất Thành, TT Krông Kmar, H. Krông Bông, Đắk Lắk",
    image: "./img/8.png",
    alt: "Bến xe"
  },
  {
    id: 9,
    name: "Nhà xe Minh Anh",
    address: "Trụ sở chính: 123 Lê Lợi, TP. Huế, Thừa Thiên Huế",
    image: "./img/1.png",
    alt: "Bến xe"
  },
  {
    id: 10,
    name: "Nhà xe Hoàng Long",
    address: "Trụ sở chính: 456 Trần Phú, TP. Đà Nẵng",
    image: "./img/2.png",
    alt: "Bến xe"
  },
  {
    id: 11,
    name: "Nhà xe Phúc Lộc",
    address: "Trụ sở chính: 789 Nguyễn Huệ, TP. Quy Nhơn, Bình Định",
    image: "./img/3.png",
    alt: "Bến xe"
  },
  {
    id: 12,
    name: "Nhà xe Thiên Phú",
    address: "Trụ sở chính: 101 Phạm Ngũ Lão, TP. Nha Trang, Khánh Hòa",
    image: "./img/4.png",
    alt: "Bến xe"
  },
  {
    id: 13,
    name: "Nhà xe Nam Phát",
    address: "Trụ sở chính: 321 Lý Thường Kiệt, TP. Vũng Tàu",
    image: "./img/5.png",
    alt: "Bến xe"
  },
  {
    id: 14,
    name: "Nhà xe Hương Giang",
    address: "Trụ sở chính: 654 Nguyễn Văn Cừ, TP. Cần Thơ",
    image: "./img/6.png",
    alt: "Bến xe"
  },
  {
    id: 15,
    name: "Nhà xe Tâm An",
    address: "Trụ sở chính: 987 Hai Bà Trưng, TP. Đà Lạt, Lâm Đồng",
    image: "./img/7.png",
    alt: "Bến xe"
  },
  {
    id: 16,
    name: "Nhà xe Việt Hùng",
    address: "Trụ sở chính: 147 Hùng Vương, TP. Pleiku, Gia Lai",
    image: "./img/8.png",
    alt: "Bến xe"
  },
  {
    id: 17,
    name: "Nhà xe Quang Minh",
    address: "Trụ sở chính: 258 Lê Duẩn, TP. Vinh",
    image: "./img/1.png",
    alt: "Bến xe"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const stationGrid = document.getElementById('station-grid');
  const pagination = document.getElementById('pagination');
  const itemsPerPage = 8;
  let currentPage = parseInt(localStorage.getItem('currentPage')) || 1;

  function displayStations(page) {
    // Xóa nội dung cũ trong stationGrid
    stationGrid.innerHTML = '';
    const start = (page - 1) * itemsPerPage;
    const end = Math.min(start + itemsPerPage, stations.length);

    // Lấy dữ liệu cho trang hiện tại
    const paginatedStations = stations.slice(start, end);

    // Hiển thị các mục trong stationGrid
    paginatedStations.forEach(station => {
      const stationCard = `
        <div class="station-card">
          <img src="${station.image}" alt="${station.alt}" />
          <div class="station-info">
            <h3>${station.name}</h3>
            <p>${station.address}</p>
          </div>
        </div>
      `;
      stationGrid.innerHTML += stationCard;
    });

    // Lưu dữ liệu của trang hiện tại vào localStorage
    localStorage.setItem('routePage', JSON.stringify(paginatedStations));
    localStorage.setItem('currentPage', page);

    // In dữ liệu của trang hiện tại ra console
    console.log({
      route: paginatedStations.map(station => ({
        id: station.id,
        name: station.name,
        address: station.address,
        alt: station.alt
      }))
    });
  }

  function setupPagination() {
    // Xóa nội dung cũ trong pagination
    pagination.innerHTML = '';

    const totalPages = Math.ceil(stations.length / itemsPerPage);

    // Thêm nút Previous
    const prevDisabled = currentPage === 1 ? 'disabled' : '';
    pagination.innerHTML += `
      <li class="page-item ${prevDisabled}">
        <a class="page-link" href="#" data-action="prev"><</a>
      </li>
    `;

    // Hiển thị tối đa 4 trang đầu, sau đó thêm dấu "..." và trang cuối
    for (let i = 1; i <= Math.min(totalPages, 4); i++) {
      pagination.innerHTML += `
        <li class="page-item">
          <a class="page-link ${i === currentPage ? 'active' : ''}" href="#" data-page="${i}">${i}</a>
        </li>
      `;
    }

    if (totalPages > 4) {
      pagination.innerHTML += `
        <li class="page-item">
          <a class="page-link" href="#">...</a>
        </li>
        <li class="page-item">
          <a class="page-link ${totalPages === currentPage ? 'active' : ''}" href="#" data-page="${totalPages}">${totalPages}</a>
        </li>
      `;
    }

    // Thêm nút Next
    const nextDisabled = currentPage === totalPages ? 'disabled' : '';
    pagination.innerHTML += `
      <li class="page-item ${nextDisabled}">
        <a class="page-link" href="#" data-action="next">></a>
      </li>
    `;

    // Thêm sự kiện click cho các nút phân trang
    const pageLinks = pagination.querySelectorAll('.page-link');
    pageLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();

        const action = link.getAttribute('data-action');
        const page = parseInt(link.getAttribute('data-page'));

        if (action === 'prev' && currentPage > 1) {
          currentPage--;
        } else if (action === 'next' && currentPage < totalPages) {
          currentPage++;
        } else if (page && !isNaN(page)) {
          currentPage = page;
        } else {
          return; // Không làm gì nếu nhấp vào "..."
        }

        displayStations(currentPage);
        setupPagination();
      });
    });
  }

  // Khởi tạo
  displayStations(currentPage);
  setupPagination();
});