const fileInput = document.getElementById('fileInput');
const uploadBox = document.getElementById('uploadBox');
const fileName = document.getElementById('fileName');
const convertBtn = document.getElementById('convertBtn');
const statusBox = document.getElementById('status');
const downloadLink = document.getElementById('downloadLink');

let selectedFile = null;
let downloadUrl = null;

if (window.pdfjsLib) {
  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

// Handle file selection
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  handleFile(file);
});

// Handle drag and drop
uploadBox.addEventListener('dragover', (e) => {
  e.preventDefault();
  e.stopPropagation();
  uploadBox.style.borderColor = '#007bff';
});

uploadBox.addEventListener('dragleave', () => {
  uploadBox.style.borderColor = '#aaa';
});

uploadBox.addEventListener('drop', (e) => {
  e.preventDefault();
  e.stopPropagation();
  uploadBox.style.borderColor = '#aaa';

  const file = e.dataTransfer.files[0];
  handleFile(file);
});

// Handle file validation and UI updates
function handleFile(file) {
  if (!file) {
    fileName.textContent = '';
    convertBtn.disabled = true;
    selectedFile = null;
    return;
  }

  const isPdf =
    file.type === 'application/pdf' ||
    file.name.toLowerCase().endsWith('.pdf');

  if (!isPdf) {
    selectedFile = null;
    alert('Please upload a valid PDF file.');
    fileInput.value = '';
    fileName.textContent = '';
    convertBtn.disabled = true;
    return;
  }

  selectedFile = file;
  fileName.textContent = file.name;
  convertBtn.disabled = false;
  statusBox.textContent = '';
  downloadLink.hidden = true;
}

// Handle conversion
convertBtn.addEventListener('click', async () => {
  if (!selectedFile) {
    alert('Please select a PDF file first.');
    return;
  }

  convertBtn.disabled = true;
  statusBox.textContent = 'Converting...';
  downloadLink.hidden = true;
  let pdf = null;

  try {
    if (!window.pdfjsLib || !window.docx) {
      throw new Error('Required conversion libraries did not load.');
    }

    const pdfData = await selectedFile.arrayBuffer();
    pdf = await window.pdfjsLib.getDocument({ data: pdfData }).promise;
    const paragraphs = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => item.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      if (pageText) {
        paragraphs.push(new window.docx.Paragraph({ text: pageText }));
      }

      if (i < pdf.numPages) {
        paragraphs.push(new window.docx.Paragraph({ text: '' }));
      }
    }

    if (paragraphs.length === 0) {
      throw new Error('No selectable text was found in this PDF.');
    }

    const doc = new window.docx.Document({
      sections: [{
        properties: {},
        children: paragraphs
      }]
    });

    const docBlob = await window.docx.Packer.toBlob(doc);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }
    downloadUrl = URL.createObjectURL(docBlob);

    downloadLink.href = downloadUrl;
    downloadLink.download = selectedFile.name.replace(/\.pdf$/i, '.docx');
    downloadLink.textContent = 'Download converted Word document';
    downloadLink.hidden = false;

    statusBox.textContent = 'Conversion complete!';
    convertBtn.disabled = false;
  } catch (error) {
    statusBox.textContent = `Error converting file: ${error.message || 'Please try again.'}`;
    console.error('Conversion error:', error);
    convertBtn.disabled = false;
  } finally {
    if (pdf && typeof pdf.destroy === 'function') {
      await pdf.destroy();
    }
  }
});

window.addEventListener('beforeunload', () => {
  if (downloadUrl) {
    URL.revokeObjectURL(downloadUrl);
  }
});
