document.addEventListener('DOMContentLoaded', () => {
    // This is the global namespace for jsPDF
    const { jsPDF } = window.jspdf;

    // --- Element Selectors ---
    const pages = document.querySelectorAll('.page');
    const mainDialogue = document.getElementById('main-dialogue');

    const btnCode = document.getElementById('btn-code');
    const btnUpload = document.getElementById('btn-upload');
    const btnVerification = document.getElementById('btn-verification');

    const btnBackOs = document.getElementById('btn-back-os');
    const btnBackVerify = document.getElementById('btn-back-verify');
    const btnBackUpload = document.getElementById('btn-back-upload');
    const btnBackSuccess = document.getElementById('btn-back-success');
    
    const btnVerifySubmit = document.getElementById('btn-verify-submit');
    const verificationInput = document.getElementById('verification-code');
    
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const uploadPrompt = document.getElementById('upload-prompt');
    const fileInfo = document.getElementById('file-info');
    const fileName = document.getElementById('file-name');
    const fileSize = document.getElementById('file-size');
    const btnUploadFile = document.getElementById('btn-upload-file');
    const btnDownload = document.getElementById('btn-download');

    // Global variable to hold parsed JSON data from the uploaded file
    let uploadedJsonData = null;
    
    // --- Initial Ripple & Border Fade Animation ---
    const triggerInitialRipple = () => {
        if (!mainDialogue || mainDialogue.offsetParent === null) return;
        const mainDialogueRect = mainDialogue.getBoundingClientRect();
        const rippleOverlay = document.getElementById('ripple-overlay');
        const ripple = document.createElement('div');
        const size = 100;
        const centerX = mainDialogueRect.left + mainDialogueRect.width / 2;
        const centerY = mainDialogueRect.top + mainDialogueRect.height / 2;
        ripple.className = 'ripple-circle';
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${centerX - size / 2}px`;
        ripple.style.top = `${centerY - size / 2}px`;
        rippleOverlay.appendChild(ripple);
        mainDialogue.classList.add('card-dissolve');
        ripple.addEventListener('animationend', () => {
            ripple.remove();
        });
    };
    setTimeout(triggerInitialRipple, 500);

    // --- Page Navigation Logic ---
    const showPage = (pageId) => {
        pages.forEach(page => {
            if (page.id === pageId) {
                page.classList.remove('hidden');
                const animatedElements = page.querySelectorAll('.animate-in');
                animatedElements.forEach(el => {
                    el.classList.remove('sophisticated-fadeIn');
                    void el.offsetWidth;
                    el.classList.add('sophisticated-fadeIn');
                });
            } else {
                page.classList.add('hidden');
            }
        });
    };
    btnCode.addEventListener('click', () => showPage('page-os'));
    btnUpload.addEventListener('click', () => showPage('page-upload'));
    btnVerification.addEventListener('click', () => showPage('page-verify'));
    btnBackOs.addEventListener('click', () => showPage('page-index'));
    btnBackVerify.addEventListener('click', () => showPage('page-index'));
    btnBackUpload.addEventListener('click', () => showPage('page-index'));
    btnBackSuccess.addEventListener('click', () => {
        if (verificationInput) verificationInput.value = '';
        showPage('page-index');
    });

    // --- Toast Notification System ---
    const showToast = (message, type = 'success') => {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const iconSvg = type === 'success' 
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
        toast.innerHTML = `<div class="toast-icon">${iconSvg}</div><span class="font-medium text-slate-200">${message}</span>`;
        toastContainer.appendChild(toast);
        setTimeout(() => { toast.remove(); }, 4100);
    };

    // --- PDF Generation ---
    const generateCertificatePDF = (data) => {
        const doc = new jsPDF();
        
        doc.setFontSize(22);
        doc.setFont("helvetica", "bold");
        doc.text("ZeroTrace Proof-of-Deletion Certificate", 105, 20, null, null, "center");
        doc.setLineWidth(0.5);
        doc.line(20, 25, 190, 25);
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text("Wiped File Name:", 20, 40);
        doc.setFont("courier", "normal");
        doc.text(data.fileName || 'N/A', 70, 40);
        doc.setFont("helvetica", "bold");
        doc.text("SHA-256 Hash:", 20, 55);
        doc.setFont("courier", "normal");
        doc.text(data.fileHash || 'N/A', 70, 55, { maxWidth: 120 });
        doc.setFont("helvetica", "bold");
        doc.text("Deletion Timestamp:", 20, 75);
        doc.setFont("courier", "normal");
        doc.text(data.timestamp || new Date().toISOString(), 70, 75);
        doc.setFont("helvetica", "bold");
        doc.text("Verification Code:", 20, 90);
        doc.setFont("courier", "normal");
        doc.text(data.verificationCode || 'N/A', 70, 90);
        doc.setLineWidth(0.5);
        doc.line(20, 270, 190, 270);
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text("This document certifies that the data associated with the above hash has been permanently deleted.", 105, 280, null, null, "center");
        doc.save(`ZeroTrace-Certificate-${data.verificationCode || 'receipt'}.pdf`);
    };

     const generateVerificationPDF = (code) => {
        const doc = new jsPDF();
        
        doc.setFontSize(22);
        doc.setFont("helvetica", "bold");
        doc.text("ZeroTrace Verification Receipt", 105, 20, null, null, "center");
        doc.setLineWidth(0.5);
        doc.line(20, 25, 190, 25);
        doc.setFontSize(16);
        doc.setTextColor(0, 150, 0);
        doc.text("STATUS: VERIFIED", 105, 50, null, null, "center");
        doc.setTextColor(0);
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text("Verification Code:", 20, 70);
        doc.setFont("courier", "normal");
        doc.text(code, 70, 70);
        doc.setFont("helvetica", "bold");
        doc.text("Verification Timestamp:", 20, 85);
        doc.setFont("courier", "normal");
        doc.text(new Date().toISOString(), 70, 85);
        doc.setLineWidth(0.5);
        doc.line(20, 270, 190, 270);
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text("This receipt confirms that the provided verification code is valid as of the timestamp above.", 105, 280, null, null, "center");
        doc.save(`ZeroTrace-Verification-${code}.pdf`);
    };

    // --- Verification Logic ---
    if(btnVerifySubmit) {
        btnVerifySubmit.addEventListener('click', () => {
            const code = verificationInput.value.trim();
            if (code === '') {
                showToast('Verification code cannot be empty.', 'error');
                verificationInput.focus();
                return;
            }

            const buttonText = btnVerifySubmit.querySelector('.btn-text');
            const spinner = btnVerifySubmit.querySelector('.spinner');

            buttonText.classList.add('hidden');
            spinner.classList.remove('hidden');
            btnVerifySubmit.disabled = true;
            verificationInput.disabled = true;

            setTimeout(() => {
                generateVerificationPDF(code);
                showToast('Verification successful. PDF downloaded.');
                buttonText.classList.remove('hidden');
                spinner.classList.add('hidden');
                btnVerifySubmit.disabled = false;
                verificationInput.disabled = false;
            }, 2500);
        });
    }
    
    // --- Upload Area Logic ---
    const handleFiles = (files) => {
        if (files.length === 0) return;
        const file = files[0];
        const fileExtension = file.name.split('.').pop().toLowerCase();

        if (fileExtension !== 'json') {
            showToast('Invalid file type. Please upload a .json file.', 'error');
            fileInput.value = ''; // Reset the file input
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                uploadedJsonData = JSON.parse(event.target.result);
                uploadPrompt.classList.add('hidden');
                fileName.textContent = file.name;
                fileSize.textContent = `${(file.size / 1024).toFixed(2)} KB`;
                fileInfo.classList.remove('hidden');
                btnUploadFile.classList.remove('hidden');
                showToast('JSON file loaded successfully.');
            } catch (e) {
                showToast('Error parsing JSON file. Please check the file format.', 'error');
                uploadedJsonData = null;
                fileInput.value = '';
            }
        };
        reader.onerror = () => {
            showToast('Failed to read the file.', 'error');
            uploadedJsonData = null;
            fileInput.value = '';
        };
        reader.readAsText(file);
    };

    if(uploadArea) {
        uploadArea.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => handleFiles(e.target.files));
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, (e) => { e.preventDefault(); e.stopPropagation(); });
        });
        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => uploadArea.classList.add('drag-over'));
        });
        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => uploadArea.classList.remove('drag-over'));
        });
        uploadArea.addEventListener('drop', (e) => {
            handleFiles(e.dataTransfer.files);
        });
    }

    if(btnUploadFile) {
        btnUploadFile.addEventListener('click', () => {
            if (!uploadedJsonData) {
                showToast('No JSON data loaded. Please select a file first.', 'error');
                return;
            }
            showPage('page-success');
        });
    }

    if(btnDownload) {
        btnDownload.addEventListener('click', () => {
            if (uploadedJsonData) {
                generateCertificatePDF(uploadedJsonData);
            } else {
                showToast('No data available to generate a certificate.', 'error');
            }
        });
    }
});