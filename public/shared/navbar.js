/* ================================================
   CivicConnect — Dynamic Navbar
   Loads correct links based on login state.
   
   NOT logged in:  Home | About | Login | Contact
   Logged in:      Home | About | Complaint | Dashboard | Contact | Logout
   
   Usage: <script src="../shared/navbar.js"></script>
   Place after <nav class="navbar"> element.
   ================================================ */

(function () {

    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem("civicUser") || "null");
    const isLoggedIn = !!user;

    // Get current page to highlight active link
    const path = window.location.pathname;
    const currentPage =
        path.includes("/home/") ? "home" :
            path.includes("/about/") ? "about" :
                path.includes("/login/") ? "login" :
                    path.includes("/register/") ? "register" :
                        path.includes("/complaint/") ? "complaint" :
                            path.includes("/dashboard/") ? "dashboard" :
                                path.includes("/contact/") ? "contact" : "";

    // Define nav links based on login state
    let links = [];

    if (isLoggedIn) {
        links = [
            { label: "Home", href: "../home/home.html", key: "home" },
            { label: "About", href: "../about/about.html", key: "about" },
            { label: "Complaint", href: "../complaint/complaint.html", key: "complaint" },
            { label: "Dashboard", href: "../dashboard/dashboard.html", key: "dashboard" },
            { label: "Contact", href: "../contact/contact.html", key: "contact" },
        ];
    } else {
        links = [
            { label: "Home", href: "../home/home.html", key: "home" },
            { label: "About", href: "../about/about.html", key: "about" },
            { label: "Login", href: "../login/login.html", key: "login" },
            { label: "Contact", href: "../contact/contact.html", key: "contact" },
        ];
    }

    // Build the <ul> inner HTML
    let html = "";

    links.forEach(link => {
        const activeClass = link.key === currentPage ? ' class="active-link"' : "";
        html += `<li><a href="${link.href}"${activeClass}>${link.label}</a></li>`;
    });

    // Add Logout button if logged in
    if (isLoggedIn) {
        html += `<li><a href="#" id="logoutBtn" style="color:#ef4444;">Logout</a></li>`;
    }

    // Inject into .nav-menu
    const menu = document.querySelector(".nav-menu");
    if (menu) {
        menu.innerHTML = html;
    }

    // Welcome text (optional — show user name in navbar)
    if (isLoggedIn && user.name) {
        const logo = document.querySelector(".nav-logo");
        if (logo) {
            logo.insertAdjacentHTML("afterend",
                `<span style="color:#cbd5e1; font-size:13px; margin-left:12px;">Hi, ${user.name.split(" ")[0]}</span>`
            );
        }
    }

    // Logout handler
    if (isLoggedIn) {
        document.addEventListener("click", function (e) {
            if (e.target && e.target.id === "logoutBtn") {
                e.preventDefault();
                localStorage.removeItem("civicUser");
                window.location.href = "../home/home.html";
            }
        });
    }

})();
