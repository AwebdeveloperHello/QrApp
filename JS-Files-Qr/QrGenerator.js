function generateQRCode() {
    const link = document.getElementById('link').value;
    const qrcodeContainer = document.getElementById('qrcode');
    qrcodeContainer.innerHTML = ""; // Clear previous QR code
    
    QRCode.toCanvas(link, { errorCorrectionLevel: 'H' }, function (error, canvas) {
        if (error) {
            console.error(error);
            alert('Неверная ссылка, попробуйте ещё.');
            return;
        }
        qrcodeContainer.appendChild(canvas);
        document.getElementById('downloadBtn').style.display = 'block';
    });
}

function downloadQRCode() {
    const canvas = document.querySelector('#qrcode canvas');
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = 'qrcode.png';
    link.click();
}








//line

const line = document.getElementById("line");

let start = null;
const duration = 1200;

function easeInOut(t) {
    return t < 0.5
        ? 2 * t * t
        : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function animate(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = easeInOut(progress);

    line.style.transform = `scaleX(${eased})`;

    if (progress < 1) {
        requestAnimationFrame(animate);
    }
}

requestAnimationFrame(animate);