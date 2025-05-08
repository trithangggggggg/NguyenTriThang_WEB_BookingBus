document.addEventListener('DOMContentLoaded', function () {
  let editIndex = -1; // -1: thêm mới, >=0: chỉnh sửa tại chỉ số

  // Hàm render bảng xe
  function renderBuses() {
    let tbody = document.querySelector('#buses-table-body');
    tbody.innerHTML = '';
    buses.forEach((bus, index) => {
      let row = document.createElement('tr');
      row.innerHTML = `
                <td>${bus.busId}</td>
                <td>${bus.type}</td>
                <td>${bus.seats}</td>
                <td>${bus.driver}</td>
                <td>
                    <span class="status-badge status-${bus.status}">
                        <i class="${bus.status === 'active' ? 'fas fa-check-circle' : 'fas fa-tools'}"></i>
                        ${bus.status === 'active' ? 'Đang hoạt động' : 'Bảo trì'}
                    </span>
                </td>
                <td class="action-column">
                    <button class="edit-button" title="Sửa xe"><i class="fas fa-edit"></i></button>
                    <button class="delete-button" title="Xóa xe"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
      tbody.appendChild(row);
    });
  }

  // Modal logic
  let addBusButton = document.querySelector('#xe .add-button');
  let modalOverlay = document.querySelector('#add-bus-modal');
  let modalTitle = document.querySelector('#add-bus-modal #modal-title');
  let submitButton = document.querySelector('#add-bus-modal #submit-button');
  let closeButton = document.querySelector('#add-bus-modal #modal-close-button');
  let cancelButton = document.querySelector('#add-bus-modal #modal-cancel-button');
  let addBusForm = document.querySelector('#add-bus-form');

  function showModal() {
    modalOverlay.style.display = 'flex';
  }

  function hideModal() {
    modalOverlay.style.display = 'none';
    addBusForm.reset();
    clearErrorMessages();
    modalTitle.textContent = 'Thêm xe mới';
    submitButton.textContent = 'Thêm xe';
    editIndex = -1;
  }

  function clearErrorMessages() {
    const errorMessages = document.querySelectorAll('#add-bus-modal .error-message');
    errorMessages.forEach(error => error.textContent = '');
  }

  function validateForm() {
    let isValid = true;
    clearErrorMessages();

    const fields = [
      { id: 'bus-id', message: 'Vui lòng nhập mã xe / biển số' },
      { id: 'type', message: 'Vui lòng nhập loại xe' },
      { id: 'seats', message: 'Vui lòng nhập số ghế' },
      { id: 'driver', message: 'Vui lòng nhập tên tài xế' },
      { id: 'status', message: 'Vui lòng chọn trạng thái xe' }
    ];

    fields.forEach(field => {
      const input = document.querySelector(`#${field.id}`);
      const errorElement = document.querySelector(`#${field.id}-error`);
      if (!input.value.trim()) {
        errorElement.textContent = field.message;
        isValid = false;
      }
    });

    // Kiểm tra mã xe duy nhất
    const busId = document.querySelector('#bus-id').value.trim();
    if (editIndex === -1 && buses.some(bus => bus.busId === busId)) {
      document.querySelector('#bus-id-error').textContent = 'Mã xe / biển số đã tồn tại';
      isValid = false;
    }

    console.log('Validation result:', isValid);
    return isValid;
  }

  function editBus(index) {
    let bus = buses[index];
    editIndex = index;
    modalTitle.textContent = 'Sửa thông tin xe';
    submitButton.textContent = 'Lưu thay đổi';

    document.querySelector('#bus-id').value = bus.busId;
    document.querySelector('#type').value = bus.type;
    document.querySelector('#seats').value = bus.seats;
    document.querySelector('#driver').value = bus.driver;
    document.querySelector('#status').value = bus.status;

    showModal();
  }

  function deleteBus(index) {
    Swal.fire({
      title: 'Xác nhận xóa',
      text: `Bạn có chắc muốn xóa xe ${buses[index].busId}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Xóa',
      cancelButtonText: 'Hủy'
    }).then((result) => {
      if (result.isConfirmed) {
        buses.splice(index, 1);
        localStorage.setItem('buses', JSON.stringify(buses));
        renderBuses();
        Swal.fire({
          icon: 'success',
          title: 'Thành công',
          text: 'Xe đã được xóa!',
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  }

  addBusButton.onclick = function () {
    console.log('Add bus button clicked');
    modalTitle.textContent = 'Thêm xe mới';
    submitButton.textContent = 'Thêm xe';
    editIndex = -1;
    addBusForm.reset();
    clearErrorMessages();
    showModal();
  };

  closeButton.onclick = function () {
    hideModal();
  };

  cancelButton.onclick = function () {
    hideModal();
  };

  // Xóa thông báo lỗi khi người dùng nhập dữ liệu
  const inputs = document.querySelectorAll('#add-bus-form input, #add-bus-form select');
  inputs.forEach(input => {
    input.addEventListener('input', function () {
      const errorElement = document.querySelector(`#${input.id}-error`);
      if (errorElement) {
        errorElement.textContent = '';
      }
    });
  });

  addBusForm.onsubmit = function (event) {
    event.preventDefault();
    console.log('Form submitted');

    if (!validateForm()) {
      console.log('Validation failed');
      return;
    }

    let newBus = {
      busId: document.querySelector('#bus-id').value,
      type: document.querySelector('#type').value,
      seats: parseInt(document.querySelector('#seats').value),
      driver: document.querySelector('#driver').value,
      status: document.querySelector('#status').value
    };

    if (editIndex === -1) {
      buses.push(newBus);
      console.log('New bus added:', newBus);
    } else {
      buses[editIndex] = newBus;
      console.log('Bus updated:', newBus);
    }

    localStorage.setItem('buses', JSON.stringify(buses));
    console.log('Buses saved to localStorage:', buses);
    renderBuses();
    hideModal();
    Swal.fire({
      icon: 'success',
      title: 'Thành công',
      text: editIndex === -1 ? 'Xe đã được thêm!' : 'Thông tin xe đã được cập nhật!',
      timer: 1500,
      showConfirmButton: false
    });
  };

  // Thêm sự kiện cho nút chỉnh sửa và xóa trong bảng xe
  document.querySelector('#buses-table-body').addEventListener('click', function (event) {
    const target = event.target.closest('button');
    if (!target) return;
    const row = target.closest('tr');
    const index = Array.from(row.parentElement.children).indexOf(row);

    if (target.classList.contains('edit-button')) {
      editBus(index);
    } else if (target.classList.contains('delete-button')) {
      deleteBus(index);
    }
  });

  // Gọi render lần đầu
  renderBuses();
});