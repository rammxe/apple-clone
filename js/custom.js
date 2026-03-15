$(function () {
  const $menuItems = $('.container01 > li[data-menu]');
  const $flyout = $('.nav-flyout');
  const $megaMenus = $('.mega-menu');
  const $backdrop = $('.nav-backdrop');

  let activeMenu = null;
  let closeTimer = null;

  function openMenu($menu) {
    if (activeMenu && activeMenu.is($menu)) return;

    $megaMenus.removeClass('active');
    $menu.addClass('active');
    activeMenu = $menu;

    // 🔹 메뉴 높이만 계산
    const menuHeight = $menu.find('.mega-inner').outerHeight();

    // 🔹 flyout만 메뉴 높이에 맞춤
    $flyout.css('height', menuHeight + 'px');

    // 🔹 blur는 화면 전체용 → 높이 조작 ❌
    $backdrop.addClass('active');
  }

  function closeMenu() {
    $megaMenus.removeClass('active');
    $flyout.css('height', '0px');
    $backdrop.removeClass('active');
    activeMenu = null;
  }

  $menuItems.each(function () {
    const $item = $(this);
    const key = $item.data('menu');
    const $menu = $(`.mega-menu[data-menu="${key}"]`);

    if (!$menu.length) return;

    $item.on('mouseenter', function () {
      clearTimeout(closeTimer);
      openMenu($menu);
    });

    $item.on('mouseleave', function () {
      closeTimer = setTimeout(closeMenu, 150);
    });

    $menu.on('mouseenter', function () {
      clearTimeout(closeTimer);
    });

    $menu.on('mouseleave', function () {
      closeTimer = setTimeout(closeMenu, 150);
    });
  });

  $('.gnb').on('mouseleave', function () {
    closeTimer = setTimeout(closeMenu, 150);
  });
});

// 스크롤 버튼
$(document).ready(function () {
  const containers = [
    '.container04',
    '.container06',
    '.container07',
    '.container08',
  ];

  containers.forEach((containerClass) => {
    const $container = $(containerClass);
    const $list = $container.find('.item_container');
    const $prevBtn = $container.find('.scroll-btn.prev');
    const $nextBtn = $container.find('.scroll-btn.next');

    if (!$list.length || !$prevBtn.length || !$nextBtn.length) return;

    const $card = $list.find('li').first();
    if (!$card.length) return;

    const gap = 20;
    const cardWidth = $card.outerWidth() + gap;

    const moveAmount =
      containerClass === '.container08'
        ? cardWidth
        : containerClass === '.container04'
          ? cardWidth * 2
          : cardWidth;

    function updateButtons() {
      const scrollLeft = $list.scrollLeft();
      const scrollWidth = $list[0].scrollWidth;
      const clientWidth = $list[0].clientWidth;

      $prevBtn.prop('disabled', scrollLeft <= 1);

      // 🔥 정확하게! (여유 10px만)
      $nextBtn.prop('disabled', scrollLeft >= scrollWidth - clientWidth - 10);
    }
    // 🔥 animate()로 부드럽게 스크롤!
    $nextBtn.on('click', function () {
      if ($nextBtn.prop('disabled')) return;

      const currentScroll = $list.scrollLeft();
      $list.animate({ scrollLeft: currentScroll + moveAmount }, 400); // 0.4초 애니메이션

      setTimeout(updateButtons, 450); // 애니메이션 후 버튼 업데이트
    });

    $prevBtn.on('click', function () {
      if ($prevBtn.prop('disabled')) return;

      const currentScroll = $list.scrollLeft();
      $list.animate({ scrollLeft: currentScroll - moveAmount }, 400);

      setTimeout(updateButtons, 450);
    });

    $list.on('scroll', updateButtons);
    updateButtons();
  });
});

// 각 카드 모달창 띄우기
// 모달 열기
document.querySelectorAll('.card-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const modalId = link.dataset.modal; // data-modal 값 가져오기
    const modal = document.getElementById(modalId);

    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // 배경 스크롤 막기
    }
  });
});

// X 버튼으로 모달 닫기
document.querySelectorAll('.modal-close').forEach((btn) => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // 스크롤 복원
  });
});

// 배경(overlay) 클릭으로 모달 닫기
document.querySelectorAll('.modal-overlay').forEach((overlay) => {
  overlay.addEventListener('click', () => {
    const modal = overlay.closest('.modal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // 스크롤 복원
  });
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const activeModal = document.querySelector('.modal.active');
    if (activeModal) {
      activeModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});

// container09이미지
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach((item, index) => {
  const header = item.querySelector('.accordion-header');
  const content = item.querySelector('.accordion-content');
  const icon = header.querySelector('i');

  header.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    if (isActive) {
      // 다음으로 이동
      const nextIndex = (index + 1) % accordionItems.length;
      const nextItem = accordionItems[nextIndex];
      const nextContent = nextItem.querySelector('.accordion-content');
      const nextIcon = nextItem.querySelector('.accordion-header i');

      // 현재 닫기
      content.style.height = content.scrollHeight + 'px';
      setTimeout(() => {
        content.style.height = '0';
      }, 10);
      item.classList.remove('active');
      icon.classList.remove('fa-chevron-up');
      icon.classList.add('fa-chevron-down');

      const currentImage = document.querySelector(
        `.accordion-image[data-for="${item.dataset.image}"]`,
      );
      if (currentImage) currentImage.classList.remove('active');

      // 다음 열기
      nextContent.style.height = '0';
      nextItem.classList.add('active');
      setTimeout(() => {
        nextContent.style.height = nextContent.scrollHeight + 'px'; // 👈 전체 높이
      }, 10);
      nextIcon.classList.remove('fa-chevron-down');
      nextIcon.classList.add('fa-chevron-up');

      const nextImage = document.querySelector(
        `.accordion-image[data-for="${nextItem.dataset.image}"]`,
      );
      if (nextImage) nextImage.classList.add('active');
    } else {
      // 이것만 열기
      accordionItems.forEach((otherItem) => {
        const otherContent = otherItem.querySelector('.accordion-content');
        const otherIcon = otherItem.querySelector('.accordion-header i');

        otherContent.style.height = otherContent.scrollHeight + 'px';
        setTimeout(() => {
          otherContent.style.height = '0';
        }, 10);
        otherItem.classList.remove('active');
        otherIcon.classList.remove('fa-chevron-up');
        otherIcon.classList.add('fa-chevron-down');
      });

      content.style.height = '0';
      item.classList.add('active');
      setTimeout(() => {
        content.style.height = content.scrollHeight + 'px'; // 👈 전체 높이
      }, 10);
      icon.classList.remove('fa-chevron-down');
      icon.classList.add('fa-chevron-up');

      // 이미지 전환
      const allImages = document.querySelectorAll('.accordion-image');
      allImages.forEach((img) => img.classList.remove('active'));

      const targetImage = document.querySelector(
        `.accordion-image[data-for="${item.dataset.image}"]`,
      );
      if (targetImage) targetImage.classList.add('active');
    }
  });
});

// 첫 번째 초기화
if (accordionItems.length > 0) {
  accordionItems[0].classList.add('active');
  const firstContent = accordionItems[0].querySelector('.accordion-content');
  const firstIcon = accordionItems[0].querySelector('.accordion-header i');

  firstContent.style.height = firstContent.scrollHeight + 'px'; // 👈 전체 높이
  firstIcon.classList.remove('fa-chevron-down');
  firstIcon.classList.add('fa-chevron-up');

  const firstImage = document.querySelector(
    `.accordion-image[data-for="${accordionItems[0].dataset.image}"]`,
  );
  if (firstImage) firstImage.classList.add('active');
}

// 첫 번째 초기화
if (accordionItems.length > 0) {
  accordionItems[0].classList.add('active');
  const firstContent = accordionItems[0].querySelector('.accordion-content');
  const firstInner = accordionItems[0].querySelector('.accordion-inner'); // 👈 추가
  const firstIcon = accordionItems[0].querySelector('.accordion-header i');

  // 👇 수정
  if (window.innerWidth <= 1068) {
    firstContent.style.height = firstInner.scrollHeight + 'px';
  } else {
    firstContent.style.height = firstContent.scrollHeight + 'px';
  }

  firstIcon.classList.remove('fa-chevron-down');
  firstIcon.classList.add('fa-chevron-up');

  const firstImage = document.querySelector(
    `.accordion-image[data-for="${accordionItems[0].dataset.image}"]`,
  );
  if (firstImage) firstImage.classList.add('active');
}

$(document).ready(function () {
  const $container = $('.container03');
  const $list = $container.find('ul');
  const $prevBtn = $container.find('.con03-scroll-btn.prev');
  const $nextBtn = $container.find('.con03-scroll-btn.next');

  if (!$list.length) return;

  const gap = 20;
  const $card = $list.find('li').first();
  const cardWidth = $card.outerWidth() + gap;

  function updateButtons() {
    const scrollLeft = $list.scrollLeft();
    const scrollWidth = $list[0].scrollWidth;
    const clientWidth = $list[0].clientWidth;
    const maxScroll = scrollWidth - clientWidth;

    // 아이템이 넘치지 않으면 버튼 숨김
    if (scrollWidth <= clientWidth) {
      $prevBtn.hide();
      $nextBtn.hide();
      return;
    } else {
      $prevBtn.show();
      $nextBtn.show();
    }

    // 왼쪽 버튼
    if (scrollLeft <= 0) {
      $prevBtn.css({ opacity: 0, 'pointer-events': 'none' });
    } else {
      $prevBtn.css({ opacity: 1, 'pointer-events': 'auto' });
    }

    // 오른쪽 버튼
    if (scrollLeft >= maxScroll - 5) {
      $nextBtn.css({ opacity: 0, 'pointer-events': 'none' });
    } else {
      $nextBtn.css({ opacity: 1, 'pointer-events': 'auto' });
    }
  }

  // 한 번에 5장 이동
  const moveAmount = cardWidth * 5;

  $nextBtn.on('click', function () {
    if ($(this).css('pointer-events') === 'none') return;
    $list.animate(
      { scrollLeft: $list.scrollLeft() + moveAmount },
      400,
      updateButtons,
    );
  });

  $prevBtn.on('click', function () {
    if ($(this).css('pointer-events') === 'none') return;
    $list.animate(
      { scrollLeft: $list.scrollLeft() - moveAmount },
      400,
      updateButtons,
    );
  });

  $list.on('scroll', updateButtons);
  updateButtons();
});

// 햄버거 메뉴
$(document).ready(function () {
  const $menuToggle = $('.menu-toggle');
  const $hamburger = $('.hamburger');
  const $mobileMenu = $('.mobile-menu');
  const $mainPanel = $('.main-panel');

  // 햄버거 토글
  $menuToggle.on('click', function () {
    $hamburger.toggleClass('active');
    $mobileMenu.toggleClass('active');

    if ($mobileMenu.hasClass('active')) {
      // 메뉴 열 때
      $('body').css('overflow', 'hidden');
      $('.container01').addClass('menu-open'); // 클래스 추가

      // 아이콘 숨기기
      $('.container01 > li:first-child').addClass('hidden');
      $('.container01 > li:nth-last-child(3)').addClass('hidden');
      $('.container01 > li:nth-last-child(2)').addClass('hidden');
    } else {
      // 메뉴 닫을 때
      $('body').css('overflow', '');
      $('.container01').removeClass('menu-open');

      // 아이콘 보이기
      $('.container01 > li:first-child').removeClass('hidden');
      $('.container01 > li:nth-last-child(3)').removeClass('hidden');
      $('.container01 > li:nth-last-child(2)').removeClass('hidden');

      // 리셋
      setTimeout(() => {
        $('.sub-panel').removeClass('active');
        $mainPanel.removeClass('slide-left');
      }, 400);
    }
  });

  //  서브메뉴 열기
  $('.submenu-trigger').on('click', function (e) {
    e.preventDefault();
    const panelName = $(this).data('panel');
    const $subPanel = $(`.sub-panel[data-panel="${panelName}"]`);

    $subPanel.addClass('active');
  });

  //  뒤로 가기
  $('.back-btn').on('click', function () {
    const $subPanel = $(this).closest('.sub-panel');

    $subPanel.removeClass('active');
  });

  //  메뉴 닫을 때 리셋에서도 제거
  setTimeout(() => {
    $('.sub-panel').removeClass('active');
  }, 400);
});

// Footer 아코디언
document.querySelectorAll('.directory-title-button').forEach((button) => {
  button.addEventListener('click', function () {
    const directory = this.closest('.directory');
    const isExpanded = this.getAttribute('aria-expanded') === 'true';

    // aria-expanded 속성 토글
    this.setAttribute('aria-expanded', !isExpanded);

    // expanded 클래스 토글
    directory.classList.toggle('expanded');
  });
});
