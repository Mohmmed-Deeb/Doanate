// ====== QR Code Generator ======
function generateQRCode(address, elementId) {
    let qrcodeContainer = document.getElementById(elementId);
    qrcodeContainer.innerHTML = ""; // تفريغ أي QR قديم
    new QRCode(qrcodeContainer, {
        text: address,
        width: 200,
        height: 200,
        colorDark: "#300a6aff",  // لون الباركود الأخضر
        colorLight: "transparent", // خلفية شفافة
        correctLevel: QRCode.CorrectLevel.H
    });
}

// ====== Copy Address to Clipboard ======
function copyAddress() {
    const walletText = document.getElementById("wallet-address").textContent;
    if (!walletText) {
        alert("لا يوجد عنوان لنسخه!");
        return;
    }
    navigator.clipboard.writeText(walletText)
        .then(() => alert("تم نسخ العنوان بنجاح!"))
        .catch(err => alert("حدث خطأ أثناء النسخ: " + err));
}

// ====== Initialize Modal & QR Code ======
document.addEventListener("DOMContentLoaded", function () {
    const walletAddress = "0xA1B2C3D4E5F6G7H8"; // ضع هنا عنوان USDT الحقيقي
    const walletElement = document.getElementById("wallet-address");
    walletElement.textContent = walletAddress;

    const usdtModal = document.getElementById("usdtModal");

    // توليد QR Code عند فتح المودال
    usdtModal.addEventListener("shown.bs.modal", function () {
        generateQRCode(walletAddress, "qrcode");
    });
});

// ====== Social Media Links ======
const socialLinks = {
    facebook: "https://facebook.com/khairChallenge",
    instagram: "https://instagram.com/kha_irchallenge",
    tiktok: "https://tiktok.com/@khairchallenge",
    youtube: "https://www.youtube.com/@alkhairchallenge",
    twitter: "https://x.com/kha_irchallenge"
};

document.querySelectorAll(".social-link").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        let platform = "";
        if (link.classList.contains("social-facebook")) platform = "facebook";
        if (link.classList.contains("social-instagram")) platform = "instagram";
        if (link.classList.contains("social-tiktok")) platform = "tiktok";
        if (link.classList.contains("social-youtube")) platform = "youtube";
        if (link.classList.contains("social-twitter")) platform = "twitter";

        if (socialLinks[platform]) {
            window.open(socialLinks[platform], "_blank");
        }
    });
});

// ====== Language Selector ======
const languageSelector = document.getElementById("languageSelect");
if (languageSelector) {
    languageSelector.addEventListener("change", function() {
        alert("تم اختيار اللغة: " + this.value);
    });
}
