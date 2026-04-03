let currentImageIndex = 0;    // Hält den Index des aktuell angezeigten Bildes (beginnt bei 0 für das erste Bild).
let totalImages;              // Wird später mit der Gesamtanzahl der Bilder initialisiert.
let slideshowInterval = null; // Deklariert eine Variable namens slideshowInterval und setzt sie initial auf null. null bedeutet, dass noch kein Intervall aktiv ist.
let slideshowButton = document.getElementById('slideshowButton'); // document.getElementById('slideshowButton') sucht im HTML-Dokument nach einem Element mit der ID slideshowButton. Die Variable slideshowButton wird später verwendet, um auf dieses Element zuzugreifen.

document.addEventListener('DOMContentLoaded', () => {       // Sobald die HTML-Seite vollständig geladen ist (DOMContentLoaded), wird dieser Code ausgeführt.
  totalImages = document.querySelectorAll('.image').length; // document.querySelectorAll('.image') findet alle Elemente mit der Klasse image. .length gibt die Anzahl dieser Elemente zurück, die in totalImages gespeichert wird.                                                      
  
  // Event-Listener für Bilder
  document.querySelectorAll('.image').forEach((img, index) => { // Wählt alle HTML-Elemente mit der Klasse image aus. Gibt eine NodeList (Liste der Elemente) zurück. Iteriert über jedes gefundene Bild. img: Das aktuelle Bild-Element in der Schleife. index: Die Position des Bildes in der Liste (beginnend bei 0).
    img.addEventListener('click', () => openModal(index));      // Fügt jedem Bild einen Event-Listener für Klicks hinzu. Bei einem Klick wird die Funktion openModal(index) aufgerufen, wobei der index des geklickten Bildes übergeben wird.
  });
  
  // Event-Listener für Modal-Controls
  document.querySelector('.close-button').addEventListener('click', closeModal);        // Es wird das erste Element mit der Klasse close-button im HTML ausgewählt. Bei einem Klick auf diesen Button wird die Funktion closeModal() aufgerufen.
  document.querySelector('.prev-button').addEventListener('click', () => navigate(-1)); // Der Button mit der Klasse prev-button wird ausgewählt. Bei einem Klick wird die Funktion navigate() mit dem Argument -1 aufgerufen. Wechselt zum vorherigen Bild in der Galerie.
  document.querySelector('.next-button').addEventListener('click', () => navigate(1));  // Der Button mit der Klasse next-button wird ausgewählt. Bei einem Klick wird navigate(1) aufgerufen. Wechselt zum nächsten Bild in der Galerie.
});

// Event-Listener für Slideshow-Button
slideshowButton.addEventListener('click', toggleSlideshow); //Dies ist das HTML-Element, das zuvor über document.getElementById('slideshowButton') ausgewählt wurde. .addEventListener() ist eine Methode, um einem Element eine Event-Überwachung hinzuzufügen.  Syntax: element.addEventListener(Ereignis, Funktion).  'click'  Das überwachte Ereignis – hier ein Mausklick auf den Button. toggleSlideshow  Die Funktion, die beim Klicken ausgelöst wird.  Die Funktion schaltet die Slideshow ein und aus (Toggle = Umschalten).

// Aktualisiert die Anzeige des Zählers 
function updateCounter() {
  let counterElement = document.getElementById('imageCounter');             // Holt das HTML-Element mit der ID imageCounter aus dem DOM (z. B. ein <span id="imageCounter">). Dieses Element zeigt den Zähler an.
  if (counterElement) {                                                     // Sicherheitscheck ob das Element existiert.
    counterElement.textContent = `${currentImageIndex + 1}/${totalImages}`; // currentImageIndex ist die aktuelle Bildposition (beginnt typischerweise bei 0) +1 wandelt den Index in eine für Menschen lesbare Zahl um (aus 0 wird 1). totalImages ist die Gesamtzahl der Bilder Template-String-Syntax `${}` erzeugt das Format "Aktuell/Gesamt" (z.B. "3/10").
  }
}

// Slideshow-Funktionen
function startSlideshow() {                                       // Definiert eine Funktion namens startSlideshow, die eine Slideshow startet.
  slideshowInterval = setInterval(() => navigate(1, true), 2000); // Erstellt ein wiederholendes Intervall (alle 2000ms = 2 Sekunden) Ruft jedes Mal die navigate-Funktion mit Parametern (1, true) auf. 1 deutet auf "nächstes Bild" hin true zeigt automatische Navigation an. Die Intervall-Referenz wird in slideshowInterval gespeichert, um es später stoppen zu können.
  slideshowButton.textContent = 'Stop Slideshow';                 // Eine zugehörige stopSlideshow()-Funktion mit clearInterval(slideshowInterval) Event-Listener für den Button, der zwischen Start/Stop wechselt. Die navigate()-Funktion handhabt die Bildanzeige logik und den Slideshow-Reset.
}

function stopSlideshow() {                       
  clearInterval(slideshowInterval);              // clearInterval stoppt ein wiederkehrendes Intervall, das zuvor mit setInterval gestartet wurde. Die Variable slideshowInterval enthält die Referenz zu diesem Intervall.
  slideshowInterval = null;                      // Setzt die Intervall-Referenz auf null, um anzuzeigen, dass die Slideshow nicht mehr aktiv ist. Warum?: Durch das Zurücksetzen kann später geprüft werden, ob die Slideshow läuft.
  slideshowButton.textContent = 'Slideshow';     // Zeigt an, dass die Slideshow beendet wurde und durch erneutes Klicken neu gestartet werden kann.
}

function toggleSlideshow() {
  if (slideshowInterval) {      // Die Variable slideshowInterval wird überprüft, um zu erkennen, ob die Slideshow aktuell läuft.
      stopSlideshow();          // Wenn slideshowInterval existiert (also die Slideshow läuft), wird stopSlideshow() aufgerufen.
  } else {
      startSlideshow();         // Wenn slideshowInterval null oder undefined ist, wird startSlideshow() aufgerufen.
  }
}

function openModal(index) {                                                 
  currentImageIndex = index;                                                // Der übergebene index wird in der globalen Variable currentImageIndex gespeichert, um später Navigation (vor/zurück) zu ermöglichen.
  let modalWrapper = document.querySelector('.modal-overlay-wrapper');      // modalWrapper: Das Overlay/Modal-Container-Element (div mit Klasse "modal-overlay-wrapper") 
  let fullImage = document.getElementById('expandedImage');                 // fullImage: Das <img>-Tag mit der ID "expandedImage", das das vergrößerte Bild zeigt
  fullImage.src = document.querySelectorAll('.image')[index].src;           // querySelectorAll('.image') holt alle Bilder mit Klasse "image" (die Vorschaubilder). [index].src wählt die Bild-URL des angeklickten Bildes aus. Setzt die Quelle des vergrößerten Modal-Bildes
  modalWrapper.style.display = 'flex';                                      // Ändert den CSS-display-Stil von none (standard) auf flex, um das Modal sichtbar zu machen.
  document.body.style.overflow = 'hidden';                                  // overflow: hidden am Body-Element verhindert das Scrollen der Hauptseite während das Modal offen ist.
  updateCounter();                                                          // Ruft die bereits erklärte Funktion updateCounter() auf, um die Anzeige zu aktualisieren.
}

function closeModal() {
  if (slideshowInterval) stopSlideshow();
  document.querySelector('.modal-overlay-wrapper').style.display = 'none';  // document.querySelector('.modal-overlay-wrapper'): Sucht das HTML-Element mit der CSS-Klasse modal-overlay-wrapper (das Overlay, das das modale Fenster umgibt) .style.display = 'none':Setzt den CSS-display-Wert des gefundenen Elements auf none, wodurch das Overlay unsichtbar wird und keinen Platz im Layout mehr beansprucht.
  document.body.style.overflow = 'auto';                                    // document.body: Greift auf das <body>-Element der Webseite zu. .style.overflow = 'auto': Setzt die CSS-overflow-Eigenschaft des Body-Elements zurück auf auto. Das ermöglicht wieder das Scrollen der Hauptseite, was typischerweise deaktiviert wird, wenn das Modal geöffnet ist (um den Fokus auf das Modal zu lenken).
}

function navigate(direction, isAuto = false) {                    
  if (!isAuto && slideshowInterval) stopSlideshow();
  let images = document.querySelectorAll('.image');                                     // document.querySelectorAll('.image') holt alle HTML-Elemente mit der CSS-Klasse image (z. B. <img class="image">).
  currentImageIndex = (currentImageIndex + direction + images.length) % images.length;  // direction: Erwartet 1 (nächstes Bild) oder -1 (vorheriges Bild). images.length: Gesamtanzahl der Bilder.
  document.getElementById('expandedImage').src = images[currentImageIndex].src;         // Das Element mit der ID expandedImage (z. B. ein großes Vorschaubild) erhält den Pfad (src) des neuen Bildes aus der images-Liste.
  updateCounter();                                                                      // Ruft eine Hilfsfunktion updateCounter() auf, die die Anzeige des aktuellen Bildindex aktualisiert.
}

// Overlay-Klickhandler
document.querySelector('.modal-overlay-wrapper').addEventListener('click', (e) => {     // document.querySelector('.modal-overlay-wrapper'): Wählt das Overlay-Hintergrundelement (den "grauen" Bereich um das Modal) aus. addEventListener('click', ...): Hört auf Klick-Ereignisse auf diesem Overlay-Hintergrund.
  let isClickOnModal = !!e.target.closest('.modal-overlay');                            // isClickOnModal: e.target.closest('.modal-overlay') sucht im DOM nach dem nächstgelegenen Element mit der Klasse modal-overlay (dem eigentlichen Modal-Inhalt). !! wandelt das Ergebnis in einen Boolean um: true, wenn der Klick auf dem Modal oder seinen Inhalten war. false, wenn der Klick außerhalb des Modals war.
  let isClickOnBackground = e.target.classList.contains('modal-overlay-wrapper');       // isClickOnBackground: Prüft, ob das geklickte Element (e.target) die Klasse modal-overlay-wrapper hat (also genau der Overlay-Hintergrund ist).
  if (isClickOnBackground && !isClickOnModal) {                                         // Schließt das Modal nur, wenn: Der Klick direkt auf dem Overlay-Hintergrund (isClickOnBackground) und nicht auf dem Modal-Inhalt (!isClickOnModal) war.
    closeModal();
  }
});