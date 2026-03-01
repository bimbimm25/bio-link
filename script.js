/**
 * Script untuk menyalin link ke clipboard
 */

const actionlinks = document.querySelectorAll(".link-card .link-action");

actionlinks.forEach((action) => {
    action.addEventListener("click", (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(action.parentElement.getAttribute("href"));

/**
 * script untuk menampilkan notifikasi toast
 */

        document.getElementById("toast").innerHTML = `
            <div class="toast-container">
                <p> ✔️ Link <strong>${action.parentElement.innerText}</strong> berhasil disalin!</p>
            </div>
        `;
/**
 * script untuk menghilangkan notifikasi toast
 */
        setTimeout(() => {
            document.querySelector("#toast .toast-container")
            .classList.add("toast-gone");
        }, 300);

        setTimeout(() => {
            document.querySelector("#toast .toast-container").remove();
        }, 2000);
    });
});

/**
 * Animasi text saat scroll
 */

/**document.addEventListener("scroll", (e) => {
    console.log("scroll : ",  window.scrollY);
    document.querySelector(".bg-text").style.transform = `translateX(${window.scrollY / 3}px)`;
}); */

/**
 * Menyesuaikan viewport agar web responsif di Android
 */
if (!document.querySelector('meta[name="viewport"]')) {
    const meta = document.createElement('meta');
    meta.name = "viewport";
    meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
    document.head.appendChild(meta);
}

/**
 * Deteksi jika dibuka di Android dan tambahkan class khusus
 */
if (/Android/i.test(navigator.userAgent)) {
    document.body.classList.add("android-device");
}
if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    document.body.classList.add("ios-device");
}