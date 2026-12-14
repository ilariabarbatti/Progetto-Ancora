const footerTemplate = `
  <footer class="footer footer-vertical w-full bg-base-content text-base-200">
    <div class="mx-auto block! w-full max-w-[1920px] px-4 py-8 sm:px-[25px] lg:px-[63px] lg:py-[45px]">
      <address class="flex w-full flex-col items-center text-center not-italic lg:items-start lg:text-left">
        <p class="text-base font-semibold leading-[1.3] lg:text-lg lg:font-normal">Vuoi parlare con noi?</p>
        <a class="mt-1 text-[25px] font-medium leading-normal transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary lg:text-[30px]" href="mailto:info@ancora.it">
          info@ancora.it
        </a>
      </address>

      <div class="mt-[44px] w-full lg:mt-[47px]" aria-hidden="true">
        <img class="block h-auto w-full lg:hidden" src="./src/assets/img/footer-mobile-divider.svg" width="527" height="1" alt="" />
        <img class="hidden h-auto w-full lg:block" src="./src/assets/img/footer-desktop-divider.svg" width="1795" height="2" alt="" />
      </div>

      <div class="mt-[44px] flex w-full flex-col items-center gap-[45px] lg:mt-[75px] lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-8 lg:gap-y-0">
        <a class="flex items-center justify-center gap-1 lg:hidden" href="./index.html" aria-label="Ancora, pagina iniziale">
          <img class="block h-[56.488px] w-[59.269px] shrink-0" src="./src/assets/img/footer-mobile-mark.svg" width="59.2688" height="56.4879" alt="" />
          <img class="block h-[35.282px] w-[210.774px] shrink-0" src="./src/assets/img/footer-mobile-wordmark.svg" width="210.774" height="35.2816" alt="" />
        </a>

        <a class="hidden items-center gap-[10px] lg:row-span-2 lg:row-start-1 lg:flex" href="./index.html" aria-label="Ancora, pagina iniziale">
          <img class="block h-[141.776px] w-[148.756px] shrink-0" src="./src/assets/img/footer-desktop-mark.svg" width="148.754" height="141.777" alt="" />
          <span class="font-titolo text-[152.772px] font-bold leading-none">ancora</span>
        </a>

        <nav class="grid w-fit max-w-full grid-cols-[auto_auto] justify-items-center gap-x-6 text-center text-lg font-medium leading-[38.859px] tracking-[-0.18px] lg:hidden" aria-label="Navigazione del footer">
          <ul class="flex flex-col items-center gap-3">
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./index.html">Home</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./chip.html">Chip</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./vision.html">Vision</a></li>
          </ul>
          <ul class="flex flex-col items-center gap-3">
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./terapia.html">Terapia</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./supporto.html">Supporto</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./login.html">Attivazione</a></li>
          </ul>
        </nav>

        <nav class="hidden gap-12 text-right text-lg leading-[1.3] lg:col-start-2 lg:row-start-1 lg:flex lg:justify-self-end" aria-label="Navigazione del footer">
          <ul class="flex flex-col items-end gap-2 text-right">
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./index.html">Home</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./chip.html">Chip</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./terapia.html">Terapia</a></li>
          </ul>
          <ul class="flex flex-col items-end gap-2 text-right">
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./vision.html">Vision</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./supporto.html">Supporto</a></li>
            <li><a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="./login.html">Attivazione</a></li>
          </ul>
        </nav>

        <div class="relative h-[30px] w-[238px] lg:col-start-2 lg:row-start-2 lg:mt-[90px] lg:hidden" role="group" aria-label="Social Ancora">
          <img class="block h-[30px] w-[238px]" src="./src/assets/img/footer-mobile-socials.svg" width="238" height="30" alt="" />
          <div class="absolute inset-0 grid grid-cols-4">
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su LinkedIn"><span class="sr-only">LinkedIn</span></a>
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su Instagram"><span class="sr-only">Instagram</span></a>
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su Facebook"><span class="sr-only">Facebook</span></a>
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su TikTok"><span class="sr-only">TikTok</span></a>
          </div>
        </div>

        <div class="relative hidden h-5 w-[140px] lg:col-start-2 lg:row-start-2 lg:mt-[90px] lg:block lg:justify-self-end" role="group" aria-label="Social Ancora">
          <img class="block h-5 w-[140px]" src="./src/assets/img/footer-desktop-socials.svg" width="140" height="20" alt="" />
          <div class="absolute inset-0 grid grid-cols-4">
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su LinkedIn"><span class="sr-only">LinkedIn</span></a>
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su Instagram"><span class="sr-only">Instagram</span></a>
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su Facebook"><span class="sr-only">Facebook</span></a>
            <a class="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="#" aria-label="Ancora su TikTok"><span class="sr-only">TikTok</span></a>
          </div>
        </div>

        <div class="mt-[15px] flex w-full max-w-[387px] flex-col items-center gap-4 lg:hidden">
          <nav class="flex w-full flex-wrap justify-center gap-x-6 gap-y-2 text-center text-base leading-normal" aria-label="Informazioni legali">
            <a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="#">Privacy Policy</a>
            <a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="#">Termini di Servizio</a>
            <a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="#">Cookie Policy</a>
          </nav>
          <p class="text-center text-sm leading-normal">© 2026 Ancora. All rights reserved</p>
        </div>

        <div class="hidden w-full items-center justify-between whitespace-nowrap text-lg leading-[1.3] lg:col-span-2 lg:col-start-1 lg:row-start-3 lg:mt-[26px] lg:flex">
          <nav class="flex items-center gap-6" aria-label="Informazioni legali">
            <a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="#">Privacy Policy</a>
            <a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="#">Termini di Servizio</a>
            <a class="transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary" href="#">Cookie Policy</a>
          </nav>
          <p class="ml-auto text-right">© 2026 Ancora. All rights reserved</p>
        </div>
      </div>
    </div>
  </footer>
`;

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.classList.add("block");
    this.innerHTML = footerTemplate;
  }
}

if (!customElements.get("site-footer")) {
  customElements.define("site-footer", SiteFooter);
}
