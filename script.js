const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let originalImage = null;

const filters = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    hue: 0
};

const presets = {
    normal: { brightness: 100, contrast: 100, saturation: 100, blur: 0, hue: 0 },
    grayscale: { brightness: 100, contrast: 100, saturation: 0, blur: 0, hue: 0 },
    sepia: { brightness: 110, contrast: 90, saturation: 80, blur: 0, hue: 20 },
    vintage: { brightness: 95, contrast: 110, saturation: 70, blur: 1, hue: 15 },
    cold: { brightness: 105, contrast: 105, saturation: 120, blur: 0, hue: 200 },
    warm: { brightness: 110, contrast: 100, saturation: 130, blur: 0, hue: 30 },
    dramatic: { brightness: 90, contrast: 150, saturation: 120, blur: 0, hue: 0 },
    invert: { brightness: 100, contrast: 100, saturation: 100, blur: 0, hue: 180 }
};

document.getElementById('uploadBtn').addEventListener('click', () => {
    document.getElementById('fileInput').click();
});

document.getElementById('fileInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = new Image();
            img.onload = function() {
                originalImage = img;
                canvas.width = img.width;
                canvas.height = img.height;
                document.getElementById('editorContainer').classList.add('active');
                applyFilters();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

['brightness', 'contrast', 'saturation', 'blur', 'hue'].forEach(filter => {
    const slider = document.getElementById(filter);
    slider.addEventListener('input', function() {
        filters[filter] = this.value;
        document.getElementById(filter + 'Value').textContent = this.value;
        applyFilters();
        updatePresetButtons();
    });
});

document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const preset = this.getAttribute('data-preset');
        applyPreset(preset);
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

document.getElementById('resetBtn').addEventListener('click', resetFilters);
document.getElementById('downloadBtn').addEventListener('click', downloadImage);

function applyFilters() {
    if (!originalImage) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) blur(${filters.blur}px) hue-rotate(${filters.hue}deg)`;
    ctx.drawImage(originalImage, 0, 0);
}

function applyPreset(preset) {
    const values = presets[preset];
    Object.keys(values).forEach(key => {
        filters[key] = values[key];
        document.getElementById(key).value = values[key];
        document.getElementById(key + 'Value').textContent = values[key];
    });
    applyFilters();
}

function updatePresetButtons() {
    document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
}

function resetFilters() {
    applyPreset('normal');
    document.querySelectorAll('.preset-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.preset-btn').classList.add('active');
}

function downloadImage() {
    const link = document.createElement('a');
    link.download = 'filtered-image.png';
    link.href = canvas.toDataURL();
    link.click();
}
