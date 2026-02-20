document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('file-input');
    const dropZone = document.getElementById('drop-zone');
    const previewSection = document.getElementById('preview-section');
    const imagePreview = document.getElementById('image-preview');
    const predictBtn = document.getElementById('predict-btn');
    const resultSection = document.getElementById('result-section');
    const emotionLabel = document.getElementById('emotion-label');
    const confidenceLabel = document.getElementById('confidence-label');
    const resetBtn = document.getElementById('reset-btn');
    const loading = document.getElementById('loading');
    const uploadSection = document.querySelector('.upload-section');

    let currentFile = null;

    // Handle Drop Zone click
    dropZone.addEventListener('click', () => fileInput.click());

    // Handle File Selection
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFile(e.target.files[0]);
        }
    });

    // Drag and Drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drop-zone--over');
    });

    ['dragleave', 'dragend'].forEach(type => {
        dropZone.addEventListener(type, () => {
            dropZone.classList.remove('drop-zone--over');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
        dropZone.classList.remove('drop-zone--over');
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }
        currentFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            uploadSection.classList.add('hidden');
            previewSection.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }

    // Predict
    predictBtn.addEventListener('click', async () => {
        if (!currentFile) return;

        previewSection.classList.add('hidden');
        loading.classList.remove('hidden');

        const formData = new FormData();
        formData.append('file', currentFile);

        try {
            const response = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('Prediction failed');

            const result = await response.json();
            
            emotionLabel.textContent = result.emotion;
            confidenceLabel.textContent = `Confidence: ${result.confidence}`;
            
            loading.classList.add('hidden');
            resultSection.classList.remove('hidden');
        } catch (error) {
            alert('Error: ' + error.message);
            loading.classList.add('hidden');
            previewSection.classList.remove('hidden');
        }
    });

    // Reset
    resetBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        uploadSection.classList.remove('hidden');
        fileInput.value = '';
        currentFile = null;
    });
});
