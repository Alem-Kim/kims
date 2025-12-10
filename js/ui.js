/*
 * js/ui.js
 * UI 상호작용, 다크 모드 토글, 데이터 기반 동적 렌더링 및 애니메이션 구현
 */

// data_loader.js에서 데이터 로딩 함수 import
import { loadFamilyData, loadGalleryImages } from './data_loader.js';

// ❌ GSAP import 금지
// import { gsap } from 'https://cdnjs.cloudflare.com/.../gsap.min.js';   -- 삭제
// import { ScrollTrigger } from '...'  -- 이것도 삭제해야 함 (너는 이미 삭제했음)

/**
 * 가족 구성원 데이터를 기반으로 HTML 카드 렌더링
 */
function renderFamilyMembers(members) {
    const gridContainer = document.querySelector('.family-members-grid');
    if (!gridContainer || !members) return;

    gridContainer.innerHTML = '';

    members.forEach(member => {
        const cardHTML = `
            <article class="member-card">
                <img src="images/${member.image}" alt="${member.role} ${member.name} 사진">
                <h3>${member.role} (${member.name} 님)</h3>
                <p>${member.bio}</p>
            </article>
        `;
        gridContainer.insertAdjacentHTML('beforeend', cardHTML);
    });

    // 여기서는 글로벌 gsap 사용
    gsap.from(".member-card", {
        scrollTrigger: {
            trigger: "#family-roles",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out"
    });
}

// ui.js (수정)

// ... (이전 import 및 renderFamilyMembers 함수) ...

/**
 * 갤러리 데이터를 기반으로 전체 앨범 목록 및 Swiper 슬라이드 렌더링
 * @param {object} galleryData - gallery.json에서 로드된 데이터
 */
function renderGallery(galleryData, selectedIndex = 0) {
    const albumListContainer = document.getElementById('album-list');
    if (!albumListContainer || !galleryData || !galleryData.albums) return;

    albumListContainer.innerHTML = '';

    const album = galleryData.albums[selectedIndex];
    if (!album) return;

    // 앨범 그룹 wrapper
    const albumGroup = document.createElement('div');
    albumGroup.className = 'gallery-group';

    const titleElement = document.createElement('h3');
    titleElement.textContent = `${album.date} | ${album.title}`;
    albumGroup.appendChild(titleElement);

    // swiper 구조
    const swiperHTML = `
        <div class="swiper-container ${album.swiper_class}">
            <div class="swiper-wrapper"></div>
            <div class="swiper-pagination"></div>
            <div class="swiper-button-next"></div>
            <div class="swiper-button-prev"></div>
        </div>
    `;
    albumGroup.insertAdjacentHTML('beforeend', swiperHTML);
    albumListContainer.appendChild(albumGroup);

    const swiperWrapper = albumGroup.querySelector(`.${album.swiper_class} .swiper-wrapper`);

    // 이미지/비디오 생성
    if (album.images.length > 0) {
        album.images.forEach(item => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';

            let mediaTag = '';
            const isVideo = item.url.toLowerCase().endsWith('.mp4') || item.type === 'video';

            if (isVideo) {
                mediaTag = `
                    <video src="${item.url}" controls muted loop playsinline class="gallery-media">
                    </video>`;
            } else {
                mediaTag = `<img src="${item.url}" loading="lazy" class="gallery-media"/>`;
            }

            slide.innerHTML = `
                <figure class="gallery-slide-content">
                    ${mediaTag}
                    ${item.caption ? `<figcaption class="gallery-caption">${item.caption}</figcaption>` : ''}
                </figure>
            `;
            swiperWrapper.appendChild(slide);
        });
    } else {
        const emptySlide = document.createElement('div');
        emptySlide.className = 'swiper-slide empty-slide';
        emptySlide.innerHTML = '<p class="empty-message">😢 이 앨범에는 아직 사진이 없습니다.</p>';
        swiperWrapper.appendChild(emptySlide);
    }
}



// replace the existing renderGalleryTabs in js/ui.js with this version
function renderGalleryTabs(galleryData, initCallback) {
    const tabsContainer = document.getElementById('album-tabs');
    if (!tabsContainer || !galleryData || !Array.isArray(galleryData.albums)) return;

    tabsContainer.innerHTML = '';

    galleryData.albums.forEach((album, idx) => {
        const tab = document.createElement('button');
        tab.className = 'album-tab';
        tab.innerText = `${album.date}`;
        tab.dataset.albumIndex = idx;

        if (idx === 0) tab.classList.add('active');

        tab.addEventListener('click', () => {
            document.querySelectorAll('.album-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // 렌더 새 앨범
            renderGallery(galleryData, idx);

            // 앨범 렌더 후 콜백(예: swiper 초기화)이 제공되면 호출
            if (typeof initCallback === 'function') {
                initCallback();
            }
        });

        tabsContainer.appendChild(tab);
    });
}



export {
    renderGallery,
    renderGalleryTabs
};
