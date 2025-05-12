let menuItems = document.querySelectorAll('.menu-item');
    let pageTitle = document.querySelector('.admin-page-title');
    let sections = document.querySelectorAll('.content-section');

    function hideAllSections() {
        for (let i = 0; i < sections.length; i++) {
            sections[i].style.display = 'none';
        }
    }

    function showSection(sectionId) {
        hideAllSections();
        let section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'block';
        }
    }

    function updatePageTitle(menu) {
        let menuText = menu.querySelector('span').innerText;
        pageTitle.innerText = menuText;
    }

    for (let i = 0; i < menuItems.length; i++) {
        menuItems[i].onclick = function (event) {
            event.preventDefault();
            let sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
            updatePageTitle(this);
        };
    }

    showSection('ve');
    let defaultMenu = document.querySelector('.menu-item[href="#ve"]');
    if (defaultMenu) {
        updatePageTitle(defaultMenu);
    }
