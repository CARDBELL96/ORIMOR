document.addEventListener('DOMContentLoaded', () => {
    // --- CONFIGURACIÓN INICIAL ---
    const screens = document.querySelectorAll('.screen');
    const buttons = {
        continue: document.getElementById('continue-btn'),
        yes: document.getElementById('yes-btn'),
        no: document.getElementById('no-btn'),
    };
    const audio = {
        ambient: document.getElementById('ambient-music'),
        chayanne: document.getElementById('chayanne-music'),
        final: document.getElementById('final-music'),
    };
    const noPath = {
        img: document.getElementById('no-path-img'),
        message: document.getElementById('no-path-message'),
    };
    const noFeedback = {
        container: document.getElementById('no-feedback'),
        img: document.getElementById('no-feedback-img'),
        message: document.getElementById('no-feedback-message'),
    };
    const yesPath = {
        screen: document.getElementById('yes-path-screen'),
        initialPrompt: document.getElementById('yes-initial-prompt'),
        letterContainer: document.getElementById('final-letter-container'),
        closeBtn: document.getElementById('close-letter-btn'),
        openBtn: document.getElementById('open-letter-btn'),
    };
    const stickers = document.querySelectorAll('.sticker');

    let currentScreen = 0;
    let noPathCounter = 0;

    const noPathMessages = [
        { img: "figura1.jpg", text: "¿Segura? 🥺" },
        { img: "figura2.jpg", text: "Piénsalo bien..." },
        { img: "figura3.jpg", text: "El botón No también siente 😭" },
        { img: "figura4.jpg", text: "Ya está doliendo" },
        { img: "figura5.jpg", text: "¿¿Hablamos??" },
        { img: "figura6.jpg", text: "Ya pues..." },
        { img: "figura7.jpg", text: "Prometo escuchar" },
        { img: "figura8.jpg", text: "¿¿Llamadita??" },
        { img: "figura9.jpg", text: "Mi última esperanza" },
        { img: "figura10.jpg", text: "Sitehefalladotepidoperdon" },
    ];

    const finalLetter = [
        "Te prometo que voy a seguir esforzándome por ser una mejor persona para ti, no porque me lo pidas, sino porque estar contigo me inspira a querer mejorar.",
        "Quiero aprender a amarte de la manera en que mereces: con paciencia, honestidad, lealtad y pequeños detalles que demuestren lo mucho que significas para mí.",
        "Eres alguien muy importante en mi vida, y quiero ser una persona que te dé tranquilidad, que te haga sentir querida y que nunca te haga olvidar lo valiosa que eres.",
        "Sé que no soy perfecto y que todavía tengo cosas por mejorar, pero quiero que sepas que voy a aprender de mis errores, seguir creciendo y seguir cuidando lo nuestro cada día.",
        "Gracias por escucharme y por permitirme seguir construyendo algo bonito contigo. ❤️",
        "Te quiero muchoooooo Ori❤️"
    ];

    let letterIndex = 0;

    // --- LÓGICA DE NAVEGACIÓN ---

    const showScreen = (index) => {
        screens.forEach((screen, i) => {
            if (i === index) {
                screen.classList.remove('hidden');
                screen.classList.add('active');
            } else {
                screen.classList.add('hidden');
                screen.classList.remove('active');
            }
        });
        // Ocultar o mostrar los stickers dependiendo de la pantalla
        if (index === 5) { // El índice de la pantalla "Sí"
            stickers.forEach(sticker => {
                sticker.classList.remove('hidden');
            });
        } else {
            stickers.forEach(sticker => {
                sticker.classList.add('hidden');
            });
        }
        currentScreen = index;
    };

    const nextScreen = () => {
        if (currentScreen < screens.length - 1) {
            showScreen(currentScreen + 1);
        }
    };

    // --- MANEJO DE EVENTOS ---

    buttons.continue.addEventListener('click', () => {
        // Iniciar música ambiental con interacción del usuario
        audio.ambient.play().catch(e => console.error("Audio ambient error:", e));
        
        // Transición a la pantalla del ramo
        showScreen(1);
        
        // Después de un tiempo, pasar a la carta
        setTimeout(() => {
            showScreen(2);
            const letterElement = document.getElementById('letter-text');
            const letterContinuePrompt = document.getElementById('letter-continue-prompt');
            
            // Usamos textContent para que el scroll automático funcione bien
            letterElement.textContent = "Sé que lo que dije te hizo sentir mal, y entiendo que mis palabras terminaron sonando diferente a lo que realmente quería expresar. Me expresé mal, y lamento haberte hecho sentir así. Lo que dije no representa lo que siento por ti ni la forma en la que veo lo nuestro. Valoro mucho quién eres, los momentos que compartimos y todo lo que construimos juntos. Para mí lo importante es seguir aprendiendo, entendernos mejor y cuidar lo que tenemos. Voy a esforzarme más en la forma en que digo las cosas, porque no quiero lastimarte con algo que no refleja lo que realmente siento por ti. ❤️";

            // Al terminar de escribir, mostramos el prompt para continuar
            typewriterEffect(letterElement.textContent, letterElement, () => {
                letterContinuePrompt.classList.remove('hidden');
            });

        }, 4000); // Duración de la vista del ramo
    });

    buttons.yes.addEventListener('click', (event) => {
        event.stopPropagation(); // ¡La clave! Evita que el clic se propague.
        // Detenemos y reiniciamos la música ambiental para que no vuelva a sonar.
        audio.ambient.pause();
        audio.ambient.currentTime = 0;
        audio.chayanne.pause(); // Nos aseguramos de detener a Chayanne también
        
        // Activar pantalla final
        showScreen(5); // El índice de la pantalla "Sí"
        
        // Cambiar fondo y añadir partículas de corazón
        document.body.style.backgroundColor = '#fff';
        // Primero la posición, luego el play.
        audio.final.currentTime = 71; 
        audio.final.play().catch(e => console.error("Audio final error:", e));
        createPetalFall(); // Activamos la lluvia de pétalos de rosa

        // --- SOLUCIÓN DEFINITIVA ANTI-CLIC AUTOMÁTICO ---
        // Deshabilitamos el botón de abrir por un instante para evitar que el clic se propague.
        yesPath.openBtn.disabled = true;
        setTimeout(() => {
            yesPath.openBtn.disabled = false;
        }, 500); // Medio segundo de "seguro".
    });

    // Evento para continuar después de la primera carta
    document.getElementById('letter-screen').addEventListener('click', () => {
        if (!document.getElementById('letter-continue-prompt').classList.contains('hidden')) {
            showScreen(3);
        }
    });

    // Lógica para ABRIR la carta final - ¡LA FORMA CORRECTA!
    yesPath.openBtn.addEventListener('click', (event) => {
        event.stopPropagation(); // Buena práctica, aunque el problema principal era otro.

        // Si es la primera vez que se abre (letterIndex es 0), se escribe la carta.
        if (letterIndex === 0) {
            letterIndex = 1; // Marcamos que ya se ha activado

            // Ocultamos el prompt y mostramos la ventana de la carta.
            yesPath.initialPrompt.classList.add('hidden');
            yesPath.letterContainer.classList.remove('hidden');

            // Creamos un único párrafo y aplicamos el efecto de escritura.
            const p = document.createElement('p');
            yesPath.letterContainer.appendChild(p);

            const fullLetterText = finalLetter.join('\n\n');

            typewriterEffect(fullLetterText, p, () => {
                // Cuando termina de escribir, muestra el botón de cerrar.
                if (yesPath.closeBtn) {
                    yesPath.closeBtn.classList.remove('hidden');
                }
            });
        } else { // Si ya se escribió, simplemente la mostramos.
            yesPath.initialPrompt.classList.add('hidden');
            yesPath.letterContainer.classList.remove('hidden');
        }
    });

    // Lógica para CERRAR la carta final
    if (yesPath.closeBtn) {
        yesPath.closeBtn.addEventListener('click', (event) => {
            event.stopPropagation(); // Evita que el clic se propague
            yesPath.letterContainer.classList.add('hidden');
            // Al cerrar, simplemente mostramos el prompt de nuevo.
            yesPath.initialPrompt.classList.remove('hidden');
        });
    }

    buttons.no.addEventListener('click', () => {
        noPathCounter++;

        // Mostrar el contenedor de feedback si es el primer "No"
        if (noPathCounter === 1) {
            noFeedback.container.classList.remove('hidden');
        }
        
        // Lógica de bucle para los mensajes y gatitos
        const messageIndex = (noPathCounter - 1) % noPathMessages.length;
        const current = noPathMessages[messageIndex];
        noFeedback.img.src = `assets/img/${current.img}`;
        noFeedback.message.textContent = current.text;

        // Hacer crecer el botón "Sí"
        // El contador para la escala se detiene en 10 para que los botones no sigan cambiando.
        const scaleCounter = Math.min(noPathCounter, 10);
        const yesButtonScale = 1 + (scaleCounter * 0.15);
        buttons.yes.style.transform = `scale(${yesButtonScale})`;

        // Hacer más pequeño el botón "No"
        const noButtonScale = Math.max(0.4, 1 - (scaleCounter * 0.1));
        buttons.no.style.transform = `scale(${noButtonScale})`;

        // Lógica para el décimo intento (y posteriores)
        if (noPathCounter === 10) {
            buttons.no.textContent = '💔 No (ya entendí)';

            // Activar Plan Chayanne™
            audio.ambient.pause();
            audio.chayanne.currentTime = 65; // Iniciar en 1:05
            audio.chayanne.play().catch(e => console.error("Audio Chayanne error:", e));
            
            // Detener la música después de 35 segundos (en 1:40)
            setTimeout(() => {
                audio.chayanne.pause();
                audio.ambient.play().catch(e => console.error("Audio ambient resume error:", e));
            }, 35000);
        }
    });

    // --- EFECTOS ESPECIALES ---

    // Efecto de máquina de escribir
    function typewriterEffect(text, element, callback) {
        element.textContent = ""; // Usamos textContent para evitar problemas con HTML
        let i = 0;
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;

                // --- Scroll automático ---
                // Obtenemos el contenedor que tiene el scroll (la ventana de la carta)
                const scrollContainer = element.closest("#final-letter-container, .letter-content");
                // Solo intentamos hacer scroll si encontramos el contenedor
                if (scrollContainer) {
                    scrollContainer.scrollTop = scrollContainer.scrollHeight;
                }

                setTimeout(type, 40); // Velocidad de escritura
            } else if (callback) {
                // Llamada al callback cuando termina de escribir.
                // Hacemos un último scroll para asegurar que el final es visible.
                const scrollContainer = element.closest("#final-letter-container, .letter-content");
                if (scrollContainer) scrollContainer.scrollTop = scrollContainer.scrollHeight;
                callback();
            }
        }
        type();
    }

    // Función para crear la lluvia de pétalos
    function createPetalFall() {
        const petalContainer = document.createElement('div');
        petalContainer.className = 'petal-container';
        document.body.appendChild(petalContainer);

        for (let i = 0; i < 15; i++) { // Reducimos a 15 pétalos para una lluvia más sutil
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.innerText = '🌸'; // Puedes usar '🌸' o '🌹'
            petal.style.left = `${Math.random() * 100}vw`;
            petal.style.animationDuration = `${Math.random() * 5 + 8}s`; // Duración entre 8 y 13s
            petal.style.animationDelay = `${Math.random() * 5}s`;
            petal.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
            petalContainer.appendChild(petal);
        }
    }

    // Configuración de Particles.js
    function initParticles(type = 'default') {
        const config = {
            default: {
                "particles": { "number": { "value": 80 }, "color": { "value": "#ffb6c1" }, "shape": { "type": "circle" }, "opacity": { "value": 0.5, "random": true }, "size": { "value": 3, "random": true }, "line_linked": { "enable": false }, "move": { "enable": true, "speed": 1, "direction": "bottom", "straight": false } },
                "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": false }, "onclick": { "enable": false } } }
            },
            hearts: {
                "particles": { "number": { "value": 30 }, "color": { "value": "#ff8fab" }, "shape": { "type": "edge" }, "opacity": { "value": 0.8, "random": true }, "size": { "value": 15, "random": true }, "line_linked": { "enable": false }, "move": { "enable": true, "speed": 2, "direction": "bottom", "straight": false } },
                "interactivity": { "events": { "onhover": { "enable": false } } }
            }
        };
        particlesJS('particles-js', config[type]);
    }

    // Iniciar partículas por defecto
    initParticles('default');

    // Iniciar en la primera pantalla
    showScreen(0);
});