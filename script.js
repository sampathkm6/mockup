const desktopUrlInput = document.getElementById('desktopUrlInput');
const mobileUrlInput = document.getElementById('mobileUrlInput');
const previewBtn = document.getElementById('previewBtn');
const shareBtn = document.getElementById('shareBtn');

const desktopFrame = document.getElementById('desktopFrame');
const mobileFrame = document.getElementById('mobileFrame');
const mobileDevice = document.querySelector('.mobile');

// URL Parameter Handling
function getParams() {
    const params = new URLSearchParams(window.location.search);
    const config = params.get('c');
    if (config) {
        try {
            const data = JSON.parse(atob(config));
            if (data.d) desktopUrlInput.value = data.d;
            if (data.m) mobileUrlInput.value = data.m;
            updatePreview();
        } catch (e) {
            console.error('Invalid share link');
        }
    }
}

function updatePreview() {
    let dUrl = desktopUrlInput.value.trim();
    let mUrl = mobileUrlInput.value.trim();

    if (dUrl && !dUrl.startsWith('http')) dUrl = 'https://' + dUrl;
    if (mUrl && !mUrl.startsWith('http')) mUrl = 'https://' + mUrl;

    desktopUrlInput.value = dUrl;
    mobileUrlInput.value = mUrl;

    previewBtn.innerText = 'Updating...';
    previewBtn.disabled = true;

    let loaded = 0;
    const total = 2;

    const onFrameLoad = () => {
        loaded++;
        if (loaded === total) {
            previewBtn.innerText = 'Update All';
            previewBtn.disabled = false;
        }
    };

    desktopFrame.onload = onFrameLoad;
    mobileFrame.onload = onFrameLoad;

    desktopFrame.src = dUrl;
    mobileFrame.src = mUrl;
}

previewBtn.addEventListener('click', updatePreview);

const shareModal = document.getElementById('shareModal');
const closeModal = document.querySelector('.close-modal');
const shareUrlInput = document.getElementById('shareUrlInput');
const copyShareUrl = document.getElementById('copyShareUrl');

shareBtn.addEventListener('click', () => {
    const config = {
        d: desktopUrlInput.value.trim(),
        m: mobileUrlInput.value.trim()
    };
    const encoded = btoa(JSON.stringify(config));
    const shareUrl = `${window.location.origin}${window.location.pathname}?c=${encoded}`;

    shareUrlInput.value = shareUrl;
    shareModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    shareModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === shareModal) {
        shareModal.classList.remove('active');
    }
});

copyShareUrl.addEventListener('click', () => {
    shareUrlInput.select();
    navigator.clipboard.writeText(shareUrlInput.value).then(() => {
        const originalText = copyShareUrl.innerText;
        copyShareUrl.innerText = 'Copied!';
        setTimeout(() => {
            copyShareUrl.innerText = originalText;
        }, 2000);
    });
});

[desktopUrlInput, mobileUrlInput].forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') updatePreview();
    });
});

// Run on load
getParams();
if (!window.location.search) updatePreview();

// Update mobile clock
function updateClock() {
    const now = new Date();
    const timeElement = document.querySelector('.status-bar .time');
    if (timeElement) {
        timeElement.innerText = now.getHours().toString().padStart(2, '0') + ':' +
            now.getMinutes().toString().padStart(2, '0');
    }
}
setInterval(updateClock, 1000);
updateClock();
