(function() {
    // Estilos refinados para el footer, manteniendo la paleta original
    const style = document.createElement('style');
    style.textContent = `
        .footer {
            width: 100%;
            font-family: 'Arial', 'Helvetica', sans-serif;
            color: white;
            margin-top: auto;
            box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
        }
        .footer-top {
            background-color: #601633; /* vino original */
            padding: 30px 40px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 30px;
            align-items: start;
            border-bottom: 3px solid #a57f2c; /* dorado como acento */
        }
        .footer-section {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        .footer-section h4 {
            margin: 0 0 10px 0;
            font-size: 1.25rem;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            border-left: 4px solid #a57f2c;
            padding-left: 10px;
        }
        .footer-section p {
            margin: 0;
            line-height: 1.6;
            font-size: 0.95rem;
            opacity: 0.9;
        }
        .footer-section iframe {
            border: 2px solid rgba(255,255,255,0.2);
            border-radius: 12px;
            width: 100%;
            height: 160px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            transition: transform 0.2s;
        }
        .footer-section iframe:hover {
            transform: scale(1.02);
            border-color: #a57f2c;
        }
        .redes {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        .social-icons {
            display: flex;
            gap: 20px;
            align-items: center;
            margin-top: 5px;
        }
        .social-icons a {
            color: white;
            font-size: 26px;
            transition: all 0.2s;
            background: rgba(255,255,255,0.1);
            width: 44px;
            height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            text-decoration: none;
            border: 1px solid rgba(255,255,255,0.2);
        }
        .social-icons a:hover {
            background: #a57f2c;
            color: #601633;
            border-color: #a57f2c;
            transform: translateY(-3px);
        }
        .buzon-btn {
            background-color: #a57f2c;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 30px;
            cursor: pointer;
            font-size: 1rem;
            font-weight: 600;
            transition: all 0.2s;
            align-self: flex-start;
            box-shadow: 0 4px 6px rgba(0,0,0,0.2);
            border: 1px solid rgba(255,255,255,0.3);
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .buzon-btn i {
            font-size: 1.1rem;
        }
        .buzon-btn:hover {
            background-color: #8f6b25;
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0,0,0,0.3);
        }
        .footer-bottom {
            background-color: black;
            text-align: center;
            padding: 15px;
            font-size: 0.9rem;
            border-top: 1px solid #a57f2c;
        }

        /* --- MEJORAS DE DISEÑO PARA LA INFORMACIÓN --- */
        .footer-section:not(.redes) p {
            background: rgba(0, 0, 0, 0.15);
            padding: 10px 15px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 12px;
            border: 1px solid rgba(255,255,255,0.05);
            transition: all 0.2s ease;
            margin: 0; /* el gap de la sección ya separa los elementos */
        }

        .footer-section:not(.redes) p i {
            width: 24px;
            color: #a57f2c;
            font-size: 1.2rem;
            text-align: center;
        }

        .footer-section:not(.redes) p:hover {
            background: rgba(165, 127, 44, 0.2);
            border-color: #a57f2c;
            transform: translateX(5px);
        }

        /* Responsive */
        @media (max-width: 768px) {
            .footer-top {
                grid-template-columns: 1fr 1fr;
                padding: 25px 20px;
                gap: 25px;
            }
            .footer-section {
                text-align: center;
            }
            .footer-section h4 {
                border-left: none;
                border-bottom: 2px solid #a57f2c;
                padding-left: 0;
                padding-bottom: 5px;
                display: inline-block;
            }
            .redes {
                align-items: center;
            }
            .buzon-btn {
                align-self: center;
            }
            .social-icons {
                justify-content: center;
            }
        }

        @media (max-width: 500px) {
            .footer-top {
                grid-template-columns: 1fr;
            }
        }
    `;
    document.head.appendChild(style);

    // HTML del footer con estructura mejorada y texto más ordenado
    const footerHTML = `
        <footer class="footer">
            <div class="footer-top">
                <div class="footer-section">
                    <h4>Contacto</h4>
                    <p><i class="fa-solid fa-phone"></i> 55 5793 0441</p>
                    <p><i class="fa-solid fa-location-dot"></i> Alameda Central s/n, entre Calle Bellas Artes y Calle Palacio Nacional, Metropolitana 2da Secc, 57740 Cdad. Nezahualcóyotl, Méx.</p>
                </div>
                <div class="footer-section">
                    <h4>Ubicación</h4>
                    <iframe
                        src="https://www.google.com/maps?q=Alameda+Central+s%2Fn%2C+entre+Calle+Bellas+Artes+y+Calle+Palacio+Nacional%2C+Metropolitana+2da+Secc%2C+57740+Cdad.+Nezahualc%C3%B3yotl%2C+M%C3%A9x.&output=embed"
                        allowfullscreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
                <div class="footer-section">
                    <h4>Horario</h4>
                    <p><i class="fa-regular fa-clock"></i> Lunes a viernes: 9:00 - 18:00</p>
                    <p><i class="fa-regular fa-clock"></i> Sábados: 10:00 - 14:00</p>
                    <p><i class="fa-regular fa-calendar"></i> Domingos: cerrado</p>
                </div>
                <div class="footer-section redes">
                    <h4>Síguenos</h4>
                    <div class="social-icons">
                        <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                        <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
                    </div>
                    <button class="buzon-btn"><i class="fa-regular fa-message"></i> Buzón de Quejas y Sugerencias</button>
                </div>
            </div>
            <div class="footer-bottom">
                <p>© 2025 Gobierno de México. Todos los derechos reservados.</p>
            </div>
        </footer>
    `;

    const placeholder = document.getElementById('footer-placeholder');
    if (placeholder) {
        placeholder.innerHTML = footerHTML;
    } else {
        document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
})();