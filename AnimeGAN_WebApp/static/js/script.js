// document.addEventListener('DOMContentLoaded', () => {
//     const fileInput = document.getElementById('fileInput');
//     const fileNameDisplay = document.getElementById('fileName');
//     const uploadForm = document.getElementById('uploadForm');
//     const submitBtn = document.getElementById('submitBtn');
//     const loadingDiv = document.getElementById('loadingDiv');
//     const resultsSection = document.getElementById('resultsSection');
//     const originalImg = document.getElementById('originalImg');
//     const resultImg = document.getElementById('resultImg');
//     const downloadBtn = document.getElementById('downloadBtn');

//     // Update file name when selected
//     fileInput.addEventListener('change', (e) => {
//         if (e.target.files.length > 0) {
//             fileNameDisplay.textContent = e.target.files[0].name;
//             fileNameDisplay.style.color = '#6c5ce7';
//             fileNameDisplay.style.fontWeight = '600';
//         } else {
//             fileNameDisplay.textContent = 'Choose an image...';
//             fileNameDisplay.style.color = 'inherit';
//             fileNameDisplay.style.fontWeight = 'normal';
//         }
//     });

//     // Handle form submission
//     uploadForm.addEventListener('submit', async (e) => {
//         e.preventDefault();

//         if (fileInput.files.length === 0) {
//             alert('Please select a file first.');
//             return;
//         }

//         // UI updates
//         submitBtn.disabled = true;
//         loadingDiv.style.display = 'block';
//         resultsSection.style.display = 'none';

//         const formData = new FormData();
//         formData.append('file', fileInput.files[0]);

//         try {
//             const response = await fetch('/process', {
//                 method: 'POST',
//                 body: formData
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.error || 'Something went wrong processing the image.');
//             }

//             // Update images
//             // Append timestamp to prevent caching
//             const timestamp = new Date().getTime();
//             originalImg.src = `${data.original}?t=${timestamp}`;
//             resultImg.src = `${data.result}?t=${timestamp}`;
//             downloadBtn.href = `${data.result}?t=${timestamp}`;

//             // Show results
//             resultsSection.style.display = 'flex';
//         } catch (error) {
//             console.error('Error:', error);
//             alert(`Error: ${error.message}`);
//         } finally {
//             // Restore UI
//             submitBtn.disabled = false;
//             loadingDiv.style.display = 'none';
//         }
//     });
// });

// === AnimeGANv3 Modern UI — Full interactivity, drag & drop, premium toasts ===
// Core logic unchanged: /process endpoint, formData, same result handling
// Enhanced with modern UX, previews, animations, without breaking original functionality

document.addEventListener('DOMContentLoaded', () => {
    // DOM elements (existing IDs preserved)
    const fileInput = document.getElementById('fileInput');
    const fileNameSpan = document.getElementById('fileName');
    const uploadForm = document.getElementById('uploadForm');
    const submitBtn = document.getElementById('submitBtn');
    const loadingDiv = document.getElementById('loadingDiv');
    const resultsSection = document.getElementById('resultsSection');
    const originalImg = document.getElementById('originalImg');
    const resultImg = document.getElementById('resultImg');
    const downloadBtn = document.getElementById('downloadBtn');
    
    // new UI elements
    const dropArea = document.getElementById('dropArea');
    const uploadZone = document.getElementById('uploadZone');
    const browseLink = document.getElementById('browseLink');
    const localPreviewContainer = document.getElementById('imagePreviewContainer');
    const localPreviewImg = document.getElementById('localPreview');
    const fileInfoDiv = document.getElementById('fileInfo');
    
    let currentSelectedFile = null;
    
    // Helper: show toast notifications (replaces alerts for modern feel)
    function showToast(message, type = 'info') {
        // remove any existing toast
        const existingToast = document.querySelector('.toast-notify');
        if(existingToast) existingToast.remove();
        
        const toast = document.createElement('div');
        toast.className = `toast-notify ${type}`;
        const icon = type === 'error' ? '<i class="fas fa-exclamation-circle"></i>' : (type === 'success' ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-info-circle"></i>');
        toast.innerHTML = `${icon} <span>${message}</span>`;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }
    
    // update filename + local preview
    function updateFileUI(file) {
        if (file) {
            fileNameSpan.textContent = file.name;
            fileNameSpan.style.color = '#c084fc';
            // local image preview
            const reader = new FileReader();
            reader.onload = function(e) {
                localPreviewImg.src = e.target.result;
                localPreviewContainer.style.display = 'flex';
                localPreviewContainer.style.justifyContent = 'center';
            };
            reader.readAsDataURL(file);
            fileInfoDiv.style.opacity = '1';
        } else {
            fileNameSpan.textContent = 'No file selected';
            fileNameSpan.style.color = '#94a3b8';
            localPreviewContainer.style.display = 'none';
            localPreviewImg.src = '';
        }
    }
    
    // sync file input when file is selected (via drag/drop or browse)
    function setFile(file) {
        if (!file) return;
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        fileInput.files = dataTransfer.files;
        currentSelectedFile = file;
        updateFileUI(file);
        // trigger change event manually for any extra listeners
        const changeEvent = new Event('change', { bubbles: true });
        fileInput.dispatchEvent(changeEvent);
    }
    
    // browse click triggers file input
    browseLink.addEventListener('click', (e) => {
        e.preventDefault();
        fileInput.click();
    });
    
    // drop zone drag & drop styling & logic
    dropArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropArea.classList.add('drag-over');
    });
    
    dropArea.addEventListener('dragleave', () => {
        dropArea.classList.remove('drag-over');
    });
    
    dropArea.addEventListener('drop', (e) => {
        e.preventDefault();
        dropArea.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                setFile(file);
                showToast(`✓ ${file.name} loaded`, 'success');
            } else {
                showToast('Please drop a valid image (JPEG/PNG)', 'error');
            }
        }
    });
    
    // file input change event
    fileInput.addEventListener('change', (e) => {
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            currentSelectedFile = file;
            updateFileUI(file);
        } else {
            currentSelectedFile = null;
            updateFileUI(null);
        }
    });
    
    // Form submission - exactly same backend logic but with toast + UI enhancements
    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!fileInput.files || fileInput.files.length === 0) {
            showToast('Please select an image first', 'error');
            return;
        }
        
        const file = fileInput.files[0];
        const formData = new FormData();
        formData.append('file', file);
        
        // UI state: disable button, show loading, hide results, add animation effect
        submitBtn.disabled = true;
        loadingDiv.style.display = 'block';
        resultsSection.style.display = 'none';
        
        // subtle scroll to loading
        loadingDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        try {
            const response = await fetch('/process', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.error || 'Processing failed. Please try again.');
            }
            
            // Update images with cache-busting timestamp
            const timestamp = new Date().getTime();
            originalImg.src = `${data.original}?t=${timestamp}`;
            resultImg.src = `${data.result}?t=${timestamp}`;
            downloadBtn.href = `${data.result}?t=${timestamp}`;
            
            // Fancy reveal results with fade animation
            resultsSection.style.display = 'flex';
            resultsSection.style.animation = 'none';
            resultsSection.offsetHeight; // reflow
            resultsSection.style.animation = 'fadeScaleUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.2) forwards';
            
            showToast('Anime transformation complete!', 'success');
            
            // scroll to results smoothly
            setTimeout(() => {
                resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            
        } catch (error) {
            console.error('AnimeGAN error:', error);
            showToast(error.message || 'Something went wrong while processing', 'error');
        } finally {
            submitBtn.disabled = false;
            loadingDiv.style.display = 'none';
        }
    });
    
    // optional: click on drop area also triggers browse
    dropArea.addEventListener('click', (e) => {
        // avoid triggering if clicking on browseLink already handled
        if (e.target === browseLink || browseLink.contains(e.target)) return;
        fileInput.click();
    });
    
    // small enhancement: if results are shown, add zoom effect on images
    const styleZoom = document.createElement('style');
    styleZoom.textContent = `
        .image-wrapper img {
            transition: transform 0.3s ease;
        }
        .image-wrapper:hover img {
            transform: scale(1.02);
        }
    `;
    document.head.appendChild(styleZoom);
    
    // (optional) keep original functionality 100% intact: the download and images work exactly same.
    // Additional feature: reset results section when new file is selected? optional elegance
    fileInput.addEventListener('change', () => {
        if (resultsSection.style.display === 'flex') {
            // optionally fade out results but not required for logic, just ux refinement
            resultsSection.style.opacity = '0.6';
            setTimeout(() => {
                if (fileInput.files.length > 0) resultsSection.style.opacity = '1';
            }, 200);
        }
    });
    
    // preflight: remove any potential conflict, ensure that local preview does not interfere with form.
    console.log('✨ AnimeGANv3 UI — high-end interactive mode ready');
});

// ========== NEW FEATURE: Style Selection, History, Slider, Export ==========
(function() {
    // Wait for DOM and existing scripts to be ready
    document.addEventListener('DOMContentLoaded', () => {
        // Get elements (may be null if not yet added)
        const advancedOptions = document.getElementById('advancedOptions');
        const styleSelect = document.getElementById('styleSelect');
        const qualitySlider = document.getElementById('qualitySlider');
        const qualityValue = document.getElementById('qualityValue');
        const comparisonContainer = document.getElementById('comparisonContainer');
        const compareOriginal = document.getElementById('compareOriginal');
        const compareAnime = document.getElementById('compareAnime');
        const comparisonSlider = document.getElementById('comparisonSlider');
        const historyPanel = document.getElementById('historyPanel');
        const historyList = document.getElementById('historyList');
        const clearHistoryBtn = document.getElementById('clearHistoryBtn');
        const shareExportBar = document.getElementById('shareExportBar');
        const shareBtn = document.getElementById('shareBtn');
        const downloadPngBtn = document.getElementById('downloadPngBtn');
        const downloadWebpBtn = document.getElementById('downloadWebpBtn');
        const copyLinkBtn = document.getElementById('copyLinkBtn');

        // Store current result URL for export/share
        let currentResultUrl = '';
        let currentOriginalUrl = '';

        // ===== SHOW/HIDE ADVANCED OPTIONS (toggle) =====
        // You can add a button in the upload area to toggle this; for now, we'll auto-show
        if (advancedOptions) advancedOptions.style.display = 'flex';

        // ===== QUALITY SLIDER UPDATE =====
        if (qualitySlider && qualityValue) {
            qualitySlider.addEventListener('input', () => {
                qualityValue.textContent = Math.round(qualitySlider.value * 100) + '%';
            });
        }

        // ===== EXTEND FORM SUBMISSION TO SEND STYLE =====
        const originalSubmitHandler = document.getElementById('uploadForm')?.onsubmit;
        // We'll wrap the existing submit to also add style param
        const uploadForm = document.getElementById('uploadForm');
        if (uploadForm) {
            const originalSubmit = uploadForm.onsubmit;
            uploadForm.onsubmit = async function(e) {
                e.preventDefault();
                // Add style and quality to FormData
                const formData = new FormData(uploadForm);
                if (styleSelect && styleSelect.value) {
                    formData.append('style', styleSelect.value);
                }
                if (qualitySlider) {
                    formData.append('quality', qualitySlider.value);
                }
                // Call the original submit logic but with our modified FormData
                // Since the original uses fetch with its own formData, we need to override.
                // We'll re-implement the fetch with our enriched data, but preserve the existing UI updates.
                // To avoid duplication, we can temporarily replace the global function.
                // Safer: call the original but with our formData? Not possible directly.
                // So we'll copy the original logic and add our extra data.
                
                // The existing script already defines a submit handler; we'll replace it completely
                // but replicate the original behavior plus our additions.
                // We'll use the same loading/results logic but add style param.
                
                // --- Start of enhanced submit (mimics original but with extras) ---
                const fileInput = document.getElementById('fileInput');
                const submitBtn = document.getElementById('submitBtn');
                const loadingDiv = document.getElementById('loadingDiv');
                const resultsSection = document.getElementById('resultsSection');
                const originalImg = document.getElementById('originalImg');
                const resultImg = document.getElementById('resultImg');
                const downloadBtn = document.getElementById('downloadBtn');

                if (!fileInput.files.length) {
                    alert('Please select a file first.');
                    return;
                }

                submitBtn.disabled = true;
                loadingDiv.style.display = 'block';
                resultsSection.style.display = 'none';
                if (comparisonContainer) comparisonContainer.style.display = 'none';
                if (shareExportBar) shareExportBar.style.display = 'none';

                const fd = new FormData();
                fd.append('file', fileInput.files[0]);
                if (styleSelect) fd.append('style', styleSelect.value);
                if (qualitySlider) fd.append('quality', qualitySlider.value);

                try {
                    const response = await fetch('/process', { method: 'POST', body: fd });
                    const data = await response.json();
                    if (!response.ok) throw new Error(data.error || 'Processing failed');

                    const timestamp = Date.now();
                    const origUrl = `${data.original}?t=${timestamp}`;
                    const resUrl = `${data.result}?t=${timestamp}`;
                    originalImg.src = origUrl;
                    resultImg.src = resUrl;
                    downloadBtn.href = resUrl;

                    currentResultUrl = resUrl;
                    currentOriginalUrl = origUrl;

                    resultsSection.style.display = 'flex';
                    if (shareExportBar) shareExportBar.style.display = 'flex';
                    
                    // Save to history
                    saveToHistory(origUrl, resUrl, timestamp);
                    
                    // Setup before/after slider
                    setupComparisonSlider(origUrl, resUrl);
                    
                    // Show comparison container
                    if (comparisonContainer) comparisonContainer.style.display = 'block';
                    
                    // Scroll to results
                    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                } catch (err) {
                    console.error(err);
                    alert(`Error: ${err.message}`);
                } finally {
                    submitBtn.disabled = false;
                    loadingDiv.style.display = 'none';
                }
            };
        }

        // ===== BEFORE/AFTER SLIDER LOGIC =====
        function setupComparisonSlider(origUrl, animeUrl) {
            if (!comparisonContainer || !compareOriginal || !compareAnime || !comparisonSlider) return;
            compareOriginal.src = origUrl;
            compareAnime.src = animeUrl;
            const overlay = document.querySelector('.comparison-overlay');
            if (overlay) {
                overlay.style.width = comparisonSlider.value + '%';
                comparisonSlider.oninput = function() {
                    overlay.style.width = this.value + '%';
                };
            }
        }

        // ===== HISTORY MANAGEMENT (localStorage) =====
        function saveToHistory(origUrl, resultUrl, timestamp) {
            let history = JSON.parse(localStorage.getItem('animegan_history') || '[]');
            history.unshift({ origUrl, resultUrl, timestamp, date: new Date().toLocaleString() });
            // Keep only last 10 items
            if (history.length > 10) history.pop();
            localStorage.setItem('animegan_history', JSON.stringify(history));
            renderHistory();
        }

        function renderHistory() {
            if (!historyList) return;
            const history = JSON.parse(localStorage.getItem('animegan_history') || '[]');
            historyList.innerHTML = '';
            history.forEach((item, idx) => {
                const div = document.createElement('div');
                div.className = 'history-item';
                div.innerHTML = `<img src="${item.resultUrl}" alt="history"><span>${new Date(item.timestamp).toLocaleTimeString()}</span>`;
                div.addEventListener('click', () => {
                    // Load this history item's result into the main view
                    const originalImg = document.getElementById('originalImg');
                    const resultImg = document.getElementById('resultImg');
                    const downloadBtn = document.getElementById('downloadBtn');
                    if (originalImg && resultImg) {
                        originalImg.src = item.origUrl;
                        resultImg.src = item.resultUrl;
                        downloadBtn.href = item.resultUrl;
                        currentResultUrl = item.resultUrl;
                        currentOriginalUrl = item.origUrl;
                        setupComparisonSlider(item.origUrl, item.resultUrl);
                        document.getElementById('resultsSection').style.display = 'flex';
                        document.getElementById('shareExportBar').style.display = 'flex';
                        document.getElementById('comparisonContainer').style.display = 'block';
                        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
                    }
                });
                historyList.appendChild(div);
            });
            if (historyPanel) historyPanel.style.display = history.length ? 'block' : 'none';
        }

        if (clearHistoryBtn) {
            clearHistoryBtn.addEventListener('click', () => {
                localStorage.removeItem('animegan_history');
                renderHistory();
            });
        }

        // ===== EXPORT FUNCTIONS =====
        function downloadImage(url, format) {
            fetch(url)
                .then(res => res.blob())
                .then(blob => {
                    let mime = format === 'png' ? 'image/png' : 'image/webp';
                    let ext = format;
                    // If original is jpg and we want png, we need to convert via canvas
                    if (format !== 'png' && format !== 'webp') format = 'png';
                    const img = new Image();
                    img.crossOrigin = 'Anonymous';
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        canvas.width = img.width;
                        canvas.height = img.height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0);
                        canvas.toBlob(blob => {
                            const link = document.createElement('a');
                            link.href = URL.createObjectURL(blob);
                            link.download = `anime_result.${format}`;
                            link.click();
                            URL.revokeObjectURL(link.href);
                        }, `image/${format}`, 0.95);
                    };
                    img.src = url;
                });
        }

        if (downloadPngBtn) {
            downloadPngBtn.addEventListener('click', () => {
                if (currentResultUrl) downloadImage(currentResultUrl, 'png');
                else alert('No result to download');
            });
        }
        if (downloadWebpBtn) {
            downloadWebpBtn.addEventListener('click', () => {
                if (currentResultUrl) downloadImage(currentResultUrl, 'webp');
                else alert('No result to download');
            });
        }
        
        // ===== SHARE (Web Share API) =====
        if (shareBtn) {
            shareBtn.addEventListener('click', async () => {
                if (!currentResultUrl) {
                    alert('No image to share yet.');
                    return;
                }
                try {
                    const blob = await fetch(currentResultUrl).then(r => r.blob());
                    const file = new File([blob], 'anime_result.png', { type: blob.type });
                    if (navigator.share) {
                        await navigator.share({
                            title: 'My AnimeGANv3 Art',
                            text: 'Check out this anime style transformation!',
                            files: [file]
                        });
                    } else {
                        alert('Web Share API not supported, you can download and share manually.');
                    }
                } catch (err) {
                    console.warn('Share failed', err);
                }
            });
        }
        
        // ===== COPY LINK =====
        if (copyLinkBtn) {
            copyLinkBtn.addEventListener('click', () => {
                if (currentResultUrl) {
                    navigator.clipboard.writeText(window.location.origin + currentResultUrl);
                    alert('Image link copied to clipboard!');
                } else {
                    alert('No result image available');
                }
            });
        }

        // ===== INITIAL RENDER HISTORY =====
        renderHistory();
    });
})();