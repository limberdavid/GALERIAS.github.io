const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const browseBtn = document.getElementById('browseBtn');
const gallery = document.getElementById('gallery');
const stats = document.getElementById('stats');
const totalImages = document.getElementById('totalImages');
const totalSize = document.getElementById('totalSize');
const clearAllBtn = document.getElementById('clearAllBtn');

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalInfo = document.getElementById('modalInfo');
const modalClose = document.getElementById('modalClose');

let images = [];

/* ===== UPLOAD ===== */
browseBtn.onclick = () => fileInput.click();

fileInput.onchange = e => handleFiles(e.target.files);

uploadArea.addEventListener('dragover', e => {
    e.preventDefault();
    uploadArea.classList.add('drag');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag');
});

uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    uploadArea.classList.remove('drag');
    handleFiles(e.dataTransfer.files);
});

/* ===== HANDLE FILES ===== */
function handleFiles(files) {
    [...files].forEach(file => {
        if (!file.type.startsWith('image')) return;

        const reader = new FileReader();
        reader.onload = () => {
            images.push({ name: file.name, size: file.size, src: reader.result });
            renderGallery();
        };
        reader.readAsDataURL(file);
    });
}

/* ===== RENDER ===== */
function renderGallery() {
    gallery.innerHTML = '';
    let size = 0;

    images.forEach(img => {
        size += img.size;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${img.src}">
            <span>${img.name}</span>
        `;
        card.onclick = () => openModal(img);
        gallery.appendChild(card);
    });

    totalImages.textContent = images.length;
    totalSize.textContent = (size / 1024).toFixed(1) + ' KB';
    stats.style.display = images.length ? 'flex' : 'none';
}

/* ===== MODAL ===== */
function openModal(img) {
    modal.classList.add('active');
    modalImage.src = img.src;
    modalInfo.textContent = `${img.name} · ${(img.size / 1024).toFixed(1)} KB`;
}

modalClose.onclick = () => modal.classList.remove('active');
modal.querySelector('.modal-overlay').onclick = () => modal.classList.remove('active');

/* ===== CLEAR ===== */
clearAllBtn.onclick = () => {
    images = [];
    renderGallery();
};

console.log('📸 LIMBER Gallery Pro listo');
