
function iniciarSite() {

    // MENU MOBILE
    var menuButton = document.querySelector(".menu-toggle");
    var menu = document.querySelector(".nav");

    if (menuButton && menu) {
        menuButton.addEventListener("click", function () {
            var aberto = menu.classList.toggle("active");
            menuButton.setAttribute("aria-expanded", aberto ? "true" : "false");
        });

        var links = menu.querySelectorAll("a");

        links.forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    // ANIMAÇÕES DE ENTRADA
    var elementos = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.1 });

        elementos.forEach(function (elemento) {
            observador.observe(elemento);
        });
    } else {
        elementos.forEach(function (elemento) {
            elemento.classList.add("visible");
        });
    }

    // BILHETES INTERATIVOS
    var envelopes = document.querySelectorAll(".envelope");
    var dialogo = document.querySelector(".note-dialog");
    var mensagem = document.querySelector(".dialog-message");
    var fechar = document.querySelector(".dialog-close");

    envelopes.forEach(function (envelope) {
        envelope.addEventListener("click", function () {
            var texto = envelope.getAttribute("data-note");

            if (!texto || !dialogo || !mensagem) return;

            mensagem.textContent = texto;

            if (typeof dialogo.showModal === "function") {
                if (!dialogo.open) {
                    dialogo.showModal();
                }
            } else {
                dialogo.setAttribute("open", "");
                dialogo.style.display = "block";
                dialogo.style.position = "fixed";
                dialogo.style.zIndex = "9999";
                dialogo.style.inset = "0";
                dialogo.style.margin = "auto";
                dialogo.style.boxShadow =
                    "0 0 0 100vmax rgba(0,0,0,0.65)";
            }
        });
    });

    function fecharBilhete() {
        if (!dialogo) return;

        if (typeof dialogo.close === "function" && dialogo.open) {
            dialogo.close();
        } else {
            dialogo.removeAttribute("open");
            dialogo.style.display = "none";
        }
    }

    if (fechar) {
        fechar.addEventListener("click", fecharBilhete);
    }

    if (dialogo) {
        dialogo.addEventListener("click", function (evento) {
            if (evento.target === dialogo) {
                fecharBilhete();
            }
        });
    }

    // VOLTAR AO INÍCIO
    var voltarTopo = document.getElementById("backTop");

    if (voltarTopo) {
        voltarTopo.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

}

// INICIALIZAÇÃO COMPATÍVEL COM O CODE STUDIO
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarSite);
} else {
    iniciarSite();
}
