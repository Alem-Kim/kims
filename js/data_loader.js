/*
 * js/data_loader.js
 * JSON 데이터 파일을 비동기적으로 불러오는 모듈
 */

async function loadFamilyData() {
    const res = await fetch("data/family.json");
    return await res.json();
}


async function loadGalleryImages() {
    const res = await fetch("data/gallery.json");
    return await res.json();
}

function loadGalleryData() {
    return loadGalleryImages();
}


// **함수 외부에 노출 (export) 추가**
// export 시 이름 변경 가능
export { loadFamilyData, loadGalleryImages, loadGalleryImages as loadGalleryData };
