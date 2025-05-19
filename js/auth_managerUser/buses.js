
document.addEventListener('DOMContentLoaded', function () {
  let buses = JSON.parse(localStorage.getItem('buses') || '[]');
  let editIndex = -1; // -1: thêm mới, >=0: chỉnh sửa tại chỉ số

  // DOM elements
  const tbody = document.getElementById('buses-table-body');
  const addBusButton = document.getElementById('add-bus-button');
  const modalOverlay = document.getElementById('add-bus-modal');
  const modalTitle = document.getElementById('bus-modal-title');
  const modalClose = document.getElementById('bus-modal-close-button');
  const modalCancel = document.getElementById('bus-modal-cancel-button');
  const submitButton = document.getElementById('bus-submit-button');
  const form = document.getElementById('add-bus-form');

  // Render buses table
  function renderBuses() {
    tbody.innerHTML = '';
    buses.forEach((bus, index) => {
      const row = document.createElement('tr');
      row.setAttribute('data-index', index); // Gắn index vào tr
      row.innerHTML = `
        <td>${bus.busId}</td>
        <td>${bus.busCompany ? bus.busCompany : ''}</td>
        <td>${bus.type}</td>
        <td>${bus.seats}</td>
        <td>${bus.driver}</td>
        <td>
          <span class="status-badge status-${bus.status}">
            <i class="${bus.status === 'active' ? 'fas fa-check-circle' : 'fas fa-tools'}"></i>
            ${bus.status === 'active' ? 'Hoạt động' : 'Bảo trì'}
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

  // Show modal
  function showModal() {
    modalOverlay.style.display = 'flex';
    clearErrorMessages();
  }

  // Hide modal
  function hideModal() {
    modalOverlay.style.display = 'none';
    form.reset();
    clearErrorMessages();
    modalTitle.textContent = 'Thêm xe mới';
    submitButton.textContent = 'Thêm xe';
    editIndex = -1;
  }

  // Clear error messages
  function clearErrorMessages() {
    const errorMessages = document.querySelectorAll('#add-bus-form .error-message');
    errorMessages.forEach(error => error.textContent = '');
  }

  // Validate form
  function validateForm(busId, isEdit) {
    let isValid = true;
    clearErrorMessages();

    const fields = [
      { id: 'bus-id', message: 'Vui lòng nhập mã xe / biển số' },
      { id: 'bus-company', message: 'Vui lòng nhập tên nhà xe' },
      { id: 'bus-type', message: 'Vui lòng nhập loại xe' },
      { id: 'bus-seats', message: 'Vui lòng nhập số ghế' },
      { id: 'bus-driver', message: 'Vui lòng nhập tên tài xế' },
      { id: 'bus-status', message: 'Vui lòng chọn trạng thái xe' }
    ];

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const errorElement = document.getElementById(`${field.id}-error`);
      if (!input.value.trim()) {
        errorElement.textContent = field.message;
        isValid = false;
      }
    });

    // Check for duplicate busId when adding new bus
    if (!isEdit) {
      const busIdInput = document.getElementById('bus-id');
      const busIdError = document.getElementById('bus-id-error');
      if (buses.some(bus => bus.busId === busIdInput.value.trim())) {
        busIdError.textContent = 'Mã xe / biển số đã tồn tại';
        isValid = false;
      }
    }

    // Validate seats is a positive number
    const seatsInput = document.getElementById('bus-seats');
    const seatsError = document.getElementById('bus-seats-error');
    if (seatsInput.value.trim() && parseInt(seatsInput.value) <= 0) {
      seatsError.textContent = 'Số ghế phải lớn hơn 0';
      isValid = false;
    }

    return isValid;
  }

  // Edit bus
  function editBus(index) {
    const bus = buses[index];
    editIndex = index;
    modalTitle.textContent = 'Sửa thông tin xe';
    submitButton.textContent = 'Lưu thay đổi';

    // Populate form with bus data
    document.getElementById('bus-id').value = bus.busId;
    document.getElementById('bus-company').value = bus.busCompany || '';
    document.getElementById('bus-type').value = bus.type;
    document.getElementById('bus-seats').value = bus.seats;
    document.getElementById('bus-driver').value = bus.driver;
    document.getElementById('bus-status').value = bus.status;

    showModal();
  }

  // Delete bus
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
        window.dispatchEvent(new Event('busesUpdated'));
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

  // Event listeners
  if (addBusButton) {
    addBusButton.addEventListener('click', () => {
      modalTitle.textContent = 'Thêm xe mới';
      submitButton.textContent = 'Thêm xe';
      editIndex = -1;
      form.reset();
      clearErrorMessages();
      showModal();
    });
  } else {
    console.error('Add bus button not found');
  }

  modalClose.addEventListener('click', hideModal);
  modalCancel.addEventListener('click', hideModal);

  // Clear error messages on input
  const inputs = document.querySelectorAll('#add-bus-form input, #add-bus-form select');
  inputs.forEach(input => {
    input.addEventListener('input', function () {
      const errorElement = document.getElementById(`${input.id}-error`);
      if (errorElement) {
        errorElement.textContent = '';
      }
    });
  });

  // Form submission
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const isEdit = editIndex !== -1;
    if (!validateForm(document.getElementById('bus-id').value.trim(), isEdit)) {
      return;
    }

    const newBus = {
      busId: document.getElementById('bus-id').value.trim(),
      busCompany: document.getElementById('bus-company').value.trim(),
      type: document.getElementById('bus-type').value.trim(),
      seats: parseInt(document.getElementById('bus-seats').value),
      driver: document.getElementById('bus-driver').value.trim(),
      status: document.getElementById('bus-status').value
    };

    if (!isEdit) {
      buses.push(newBus);
      Swal.fire({
        icon: 'success',
        title: 'Thành công',
        text: 'Xe mới đã được thêm!',
        timer: 1500,
        showConfirmButton: false
      });
    } else {
      buses[editIndex] = newBus;
      Swal.fire({
        icon: 'success',
        title: 'Thành công',
        text: 'Thông tin xe đã được cập nhật!',
        timer: 1500,
        showConfirmButton: false
      });
    }

    localStorage.setItem('buses', JSON.stringify(buses));
    window.dispatchEvent(new Event('busesUpdated'));
    renderBuses();
    hideModal();
  });

  // Table action buttons
  tbody.addEventListener('click', function (e) {
    const target = e.target.closest('button');
    if (!target) return;
    const row = target.closest('tr');
    if (!row) return;
    const index = parseInt(row.getAttribute('data-index'));

    if (target.classList.contains('edit-button')) {
      editBus(index);
    } else if (target.classList.contains('delete-button')) {
      deleteBus(index);
    }
  });

  // Initial render
  renderBuses();
});