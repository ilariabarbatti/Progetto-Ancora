const navbarTemplate = `
  <header class="block w-full bg-base-100 px-4 py-8 sm:px-8 sm:py-12 xl:px-0">
    <nav
      class="navbar mx-auto w-full max-w-[114.375rem] rounded-full border border-base-content/25 bg-base-100 px-5 py-2.5 sm:px-[30px] sm:py-[14px] xl:w-[77%]"
      aria-label="Navigazione principale"
    >
      <div class="navbar-start flex-none gap-4 lg:gap-[60px]">
        <a class="flex shrink-0 items-center gap-[5px] text-base-content" href="./index.html" aria-label="Ancora, pagina iniziale">
          <img src="./src/assets/img/ancora-mark.svg" width="28" height="27" alt="" />
          <span class="font-titolo text-[27px] font-semibold leading-none">ancora</span>
        </a>

        <div class="hidden items-center gap-[45px] text-lg font-medium text-base-content xl:flex">
          <a class="transition-colors hover:text-primary" href="./chip.html">Chip</a>
          <a class="transition-colors hover:text-primary" href="./terapia.html">Terapia</a>
          <a class="transition-colors hover:text-primary" href="./vision.html">Vision</a>
          <a class="transition-colors hover:text-primary" href="./supporto.html">Supporto</a>
        </div>
      </div>

      <div class="navbar-end ml-auto flex-none gap-6">
        <div class="hidden items-center gap-6 xl:flex">
          <a class="text-lg font-bold text-base-content transition-colors hover:text-primary" href="./login.html">Login</a>
          <a class="btn btn-primary h-auto min-h-0 rounded-[20px] border-0 px-5 py-2 text-lg font-semibold leading-[1.3] shadow-none" href="./login.html">
            Attiva Ancora
          </a>
        </div>

        <details class="dropdown dropdown-end xl:hidden">
          <summary class="btn btn-ghost btn-circle min-h-0 h-11 w-11 list-none p-2 text-base-content" aria-label="Menu di navigazione">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </summary>
          <div class="dropdown-content fixed inset-0 z-50 flex h-dvh w-screen flex-col items-center justify-center bg-base-100 px-6 py-16 text-base-content">
            <button class="btn btn-ghost btn-circle absolute right-4 top-4 text-base-content sm:right-8 sm:top-8" type="button" data-close-menu aria-label="Chiudi menu">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <ul class="menu w-full max-w-sm items-center gap-4 p-0 text-center text-lg font-medium">
              <li class="w-full"><a class="w-full justify-center" href="./chip.html">Chip</a></li>
              <li class="w-full"><a class="w-full justify-center" href="./terapia.html">Terapia</a></li>
              <li class="w-full"><a class="w-full justify-center" href="./vision.html">Vision</a></li>
              <li class="w-full"><a class="w-full justify-center" href="./supporto.html">Supporto</a></li>
              <li class="w-full"><a class="w-full justify-center" href="./login.html">Login</a></li>
              <li class="w-auto">
                <a class="btn btn-primary mt-2 h-auto min-h-0 w-auto rounded-[20px] px-5 py-2 text-lg font-semibold" href="./login.html">Attiva Ancora</a>
              </li>
            </ul>
          </div>
        </details>
      </div>
    </nav>
  </header>
`;

class SiteNavbar extends HTMLElement {
  connectedCallback() {
    this.classList.add("block");
    this.innerHTML = navbarTemplate;

    const mobileMenu = this.querySelector("details");
    const closeMenu = () => {
      mobileMenu.open = false;
      this.querySelector("summary").focus();
    };

    this.querySelector("[data-close-menu]").addEventListener(
      "click",
      closeMenu,
    );
    mobileMenu.addEventListener("toggle", () => {
      document.body.classList.toggle("overflow-hidden", mobileMenu.open);
    });
    this.onkeydown = (event) => {
      if (event.key === "Escape" && mobileMenu.open) {
        closeMenu();
      }
    };
  }
}

if (!customElements.get("site-navbar")) {
  customElements.define("site-navbar", SiteNavbar);
}
