/*
 * js/main.js
 * 메인 로직, 라이브러리 초기화 및 다크 모드 토글
 */

// ui.js와 data_loader.js는 이미 모듈로 설정되어 있다고 가정
import { loadFamilyData, loadGalleryImages } from "./data_loader.js";
import { renderGallery, renderGalleryTabs } from "./ui.js";


// 다크 모드 토글 함수
function setupDarkModeToggle() {
    const toggleButton = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // 초기 상태 설정
    const isDarkMode = localStorage.getItem('darkMode') === 'true' || body.classList.contains('dark-mode');
    if (isDarkMode) {
        body.classList.add('dark-mode');
        toggleButton.innerText = '🌙'; // 어두운 모드일 때 달 아이콘
        localStorage.setItem('darkMode', 'true');
    } else {
        body.classList.remove('dark-mode');
        toggleButton.innerText = '☀️'; // 밝은 모드일 때 해 아이콘
        localStorage.setItem('darkMode', 'false');
    }

    toggleButton.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isCurrentlyDark = body.classList.contains('dark-mode');
        
        // 아이콘 업데이트
        toggleButton.innerText = isCurrentlyDark ? '🌙' : '☀️'; 

        // 로컬 스토리지에 상태 저장
        localStorage.setItem('darkMode', isCurrentlyDark);
    });
}


document.addEventListener("DOMContentLoaded", async () => {
    setupDarkModeToggle();

    // 1. json 로드
    const gallery = await loadGalleryImages();

    // 2. 탭 생성
    // ⭐️ 변경: initAllSwipers 함수를 인수로 전달합니다.
    renderGalleryTabs(gallery, initAllSwipers);

    // 3. 첫 앨범 렌더링
    await renderGallery(gallery, 0);

    // 4. 스와이퍼 초기화 (렌더 후!)
    initAllSwipers();
});

// js/main.js 파일 내용

function initAllSwipers() {
    // 갤러리 내 모든 swiper-container를 찾습니다.
    const swiperContainers = document.querySelectorAll('.gallery-container .swiper-container');

    // ⭐️ 변경: setTimeout을 사용하여 DOM 교체 및 렌더링 후 초기화되도록 지연시킵니다.
    setTimeout(() => {
        swiperContainers.forEach(container => {
            // 이미 초기화된 Swiper 인스턴스가 있다면 파괴합니다.
            if (container.swiper) {
                container.swiper.destroy(true, true);
            }

            // 새 슬라이더 초기화
            const slideCount = container.querySelectorAll('.swiper-slide').length;
            
            // 슬라이드가 1개 이상일 때만 초기화하여 오류를 방지합니다.
            if (slideCount > 0) {
                 new Swiper(container, {
                    effect: 'coverflow',
                    grabCursor: true,
                    centeredSlides: true,
                    slidesPerView: 'auto',
                    coverflowEffect: {
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    },
                    loop: slideCount > 1, // 슬라이드가 2개 이상일 때만 루프
                    pagination: {
                        el: ".swiper-pagination",
                        clickable: true,
                    },
                    navigation: {
                        nextEl: ".swiper-button-next",
                        prevEl: ".swiper-button-prev",
                    },
                });
            }
        });
    }, 0); // 0ms 지연
}