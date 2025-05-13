const stations = [
  {
    id: 1,
    name: "Đặt vé xe tuyến Bến xe Ngã Tư Ga đi Bắc Giang",
    address: "Bạn đang tìm kiếm một chuyến xe chất lượng cao từ Bến xe Ngã Tư...",
    image: "./img/1.png",
    alt: "Tuyến đường"
  },
  {
    id: 2,
    name: "Đặt vé xe tuyến Sài Gòn đi Rạch Giá – Kiên Giang",
    address: "Bạn đang tìm kiếm phương tiện di chuyển thuận tiện và nhanh chóng giữa Sài Gòn và Kiên Giang",
    image: "./img/2.png",
    alt: "Tuyến đường"
  },
  {
    id: 3,
    name: "Tuyến Sài Gòn đi Cam Ranh Khánh Hòa",
    address: "Top 10 nhà xe tuyến Sài Gòn đi Cam Ranh Khánh Hòa được đánh giá...",
    image: "./img/3.png",
    alt: "Tuyến đường"
  },
  {
    id: 4,
    name: "Đặt vé xe Bình Thuận đi Cam Ranh – Khánh Hòa",
    address: "Bạn đang tìm kiếm chuyến xe chất lượng trên tuyến đường Bình Thuận...",
    image: "./img/4.png",
    alt: "Tuyến đường"
  },
  {
    id: 5,
    name: "Top 8 nhà xe từ Bến xe Gia Lai đi Sài Gòn",
    address: "Bạn đang tìm kiếm một chuyến xe chất lượng cao từ Bến xe Ngã Tư...",
    image: "./img/5.png",
    alt: "Tuyến đường"
  },
  {
    id: 6,
    name: "Vé xe từ bến xe phía nam Buôn Ma Thuột đi Sài Gòn",
    address: "Bạn đang tìm kiếm phương tiện di chuyển thuận tiện và nhanh chóng giữa Sài Gòn và Kiên Giang",
    image: "./img/6.png",
    alt: "Tuyến đường"
  },
  {
    id: 7,
    name: "Đặt vé xe tuyến Hà Nội đi Vân Đồn – Quảng Ninh ",
    address: "Top 10 nhà xe tuyến Sài Gòn đi Cam Ranh Khánh Hòa được đánh giá...",
    image: "./img/7.png",
    alt: "Tuyến xe"
  },
  {
    id: 8,
    name: "Đặt vé xe từ Vũng Tàu đi Sân bay Tân Sơn Nhất",
    address: "Bạn đang tìm kiếm chuyến xe chất lượng trên tuyến đường Bình Thuận...",
    image: "./img/8.png",
    alt: "Tuyến xe"
  },
    {
    id: 9,
    name: "Đặt vé xe Nhà xe Minh Anh đi các tỉnh miền Trung",
    address: "Trụ sở chính: 123 Lê Lợi, TP. Huế, Thừa Thiên Huế. Nhà xe Minh Anh chuyên các tuyến cố định đi các tỉnh miền Trung với chất lượng dịch vụ cao.",
    image: "./img/1.png",
    alt: "Bến xe"
  },
  {
    id: 10,
    name: "Đặt vé xe Nhà xe Hoàng Long đi các tuyến Bắc – Nam",
    address: "Trụ sở chính: 456 Trần Phú, TP. Đà Nẵng. Hoàng Long là một trong những nhà xe uy tín chạy tuyến Bắc – Nam với nhiều chuyến mỗi ngày.",
    image: "./img/2.png",
    alt: "Bến xe"
  },
  {
    id: 11,
    name: "Đặt vé xe Nhà xe Phúc Lộc đi Quy Nhơn – Sài Gòn",
    address: "Trụ sở chính: 789 Nguyễn Huệ, TP. Quy Nhơn, Bình Định. Nhà xe Phúc Lộc phục vụ hành khách tuyến đường Quy Nhơn – TP. HCM với tiện nghi hiện đại.",
    image: "./img/3.png",
    alt: "Bến xe"
  },
  {
    id: 12,
    name: "Đặt vé xe Nhà xe Thiên Phú tuyến Nha Trang – Đà Lạt",
    address: "Trụ sở chính: 101 Phạm Ngũ Lão, TP. Nha Trang, Khánh Hòa. Thiên Phú chuyên tuyến đường Nha Trang đi Đà Lạt và ngược lại với thời gian linh hoạt.",
    image: "./img/4.png",
    alt: "Bến xe"
  },
  {
    id: 13,
    name: "Đặt vé xe Nhà xe Nam Phát đi Vũng Tàu – TP.HCM",
    address: "Trụ sở chính: 321 Lý Thường Kiệt, TP. Vũng Tàu. Nhà xe Nam Phát mang đến trải nghiệm thoải mái cho tuyến Vũng Tàu – TP. HCM.",
    image: "./img/5.png",
    alt: "Bến xe"
  },
  {
    id: 14,
    name: "Đặt vé xe Nhà xe Hương Giang tuyến Cần Thơ – Sài Gòn",
    address: "Trụ sở chính: 654 Nguyễn Văn Cừ, TP. Cần Thơ. Hương Giang phục vụ hành khách với nhiều chuyến mỗi ngày từ Cần Thơ đến TP. HCM.",
    image: "./img/6.png",
    alt: "Bến xe"
  },
  {
    id: 15,
    name: "Đặt vé xe Nhà xe Tâm An đi Đà Lạt – Nha Trang",
    address: "Trụ sở chính: 987 Hai Bà Trưng, TP. Đà Lạt, Lâm Đồng. Nhà xe Tâm An cung cấp dịch vụ xe giường nằm chất lượng trên tuyến Đà Lạt – Nha Trang.",
    image: "./img/7.png",
    alt: "Bến xe"
  },
  {
    id: 16,
    name: "Đặt vé xe Nhà xe Việt Hùng tuyến Gia Lai – TP. HCM",
    address: "Trụ sở chính: 147 Hùng Vương, TP. Pleiku, Gia Lai. Việt Hùng là lựa chọn uy tín cho hành khách đi lại giữa Pleiku và Sài Gòn.",
    image: "./img/8.png",
    alt: "Bến xe"
  },
  {
    id: 17,
    name: "Đặt vé xe Nhà xe Quang Minh đi TP. Vinh – Hà Nội",
    address: "Trụ sở chính: 258 Lê Duẩn, TP. Vinh. Nhà xe Quang Minh cung cấp dịch vụ xe giường nằm cao cấp trên tuyến Vinh – Hà Nội.",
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