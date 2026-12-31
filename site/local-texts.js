// Help, report, review, releases, the voice typing guide and the messages of the form in every language besides English and Bangla,
// whose fuller texts are in page.js and help.js.
// Each block starts with the language's address, then has one line for each line of the first block, in the same order.
// *Words* are buttons as the computer shows them, {keys} are keys and ~this~ is code: keep them as they are. {D} and {N} are filled in.
const TEXTS = `en
Choose where you use Kotha, then the problem you see.
The app
The extension
Try these first
Open any website to check your internet. Kotha needs it to hear you.
Quit Kotha and open it again. In Chrome, refresh the page.
In the app, open *Settings…* and *Permissions*. Everything there should have a green tick.
Still not working?
Tell us what happens. We read every report and answer by email.
{D}: solve problems with Kotha
Installing and opening
Listening
Typing
Shortcut and updates
The Mac could not verify Kotha
The Mac says the app is not supported
You have the file for the other chip. Look at the chip under *About This Mac* in the Apple menu and download the file for it.
I cannot find Kotha after opening it
It waits in the menu bar at the top, not in the Dock. If the camera notch hides it, open Kotha again from *Applications*.
The Mac closes the Chrome that Kotha listens through. Open *System Settings*, *General*, *Login Items & Extensions*, and turn on *Google Chrome* under *App Background Activity*.
Install Google Chrome or Microsoft Edge. Safari, Chromium and Chrome from Flatpak do not work.
Open *System Settings*, *Privacy & Security*, *Microphone*, and turn on Kotha. Then quit Kotha and open it again.
Connect the microphone again. In the sound settings, the right microphone must be chosen as the input and must not be muted.
Close calls and recorders such as Zoom, Meet, Teams or OBS, then start Kotha again.
Check your internet. If it works, turn off your VPN or try another network: some offices and schools block the speech service.
This happens mostly on computers managed by an office or school. Ask the person who looks after it to allow speech recognition in Chrome.
Restart the computer. If it stays the same, open Chrome, let it finish updating and try again.
After a minute without words Kotha turns the microphone off. Start it again with the shortcut.
The green bars do not move
Animations are turned off on your computer. Everything else works as usual.
Click the Kotha icon and open *Settings…*, *Permissions*. Press *Allow* next to typing. If Kotha is already on in the Mac’s list, remove it there and allow it again.
Check the language first. Then speak whole sentences at a normal pace, close to the microphone. Names and numbers go wrong most often, so read them once.
Another app probably uses the same keys. Click the Kotha icon, open *Settings…*, press *Change* next to the shortcut and choose others.
Click the Kotha icon, choose *About* and press *Check for updates*. If that fails, download the newest version and install it over the old one. Your settings stay.
This Windows blocks every app without a paid certificate, and one app cannot be allowed alone. Leave that protection on and use Kotha for Chrome.
The antivirus removes the file
Check that you downloaded it from kotha.softnove.com. Do not turn the antivirus off. Report it to us and use Kotha for Chrome meanwhile.
It waits beside the clock. Click the *^* arrow there to see hidden icons, or open Kotha again from the Start menu.
Open *Settings*, *Privacy & security*, *Microphone*, and turn on *Microphone access* and *Let desktop apps access your microphone*.
Click in the text first, so the cursor blinks there. If only one program does this, it may be running as administrator. Open it the normal way.
Windows may use {Alt} {Shift} to switch keyboards.
The .deb file does not open
Open a terminal in the folder of the file and run ~sudo apt install ./Kotha-linux.deb~. It is for Ubuntu, Debian and Mint on a 64-bit Intel or AMD computer.
Some desktops hide it until you add the extension *AppIndicator and KStatusNotifierItem Support*. Opening Kotha again from the app menu shows its window.
If you refused it, quit Kotha and open it again to be asked once more.
Your desktop does not let Kotha type, so paste the words with {Ctrl} {V}. On older systems (X11), check that ~xdotool~ is installed.
Nothing appears in the terminal
Terminals do not paste with {Ctrl} {V}. Dictate in a text editor and copy it over.
On newer systems (Wayland), add a shortcut in the keyboard settings that runs ~kotha-desktop --toggle~. The *Stop* button on the bar works too.
It asks for my password to update
Your own system asks, because only an administrator may install apps. Kotha does not see the password.
Unzip *kotha.zip* first. Then choose *Load unpacked* and pick the folder that has the file *manifest.json*.
Kotha disappeared or is turned off
Open ~chrome://extensions~ and keep *Developer mode* on. If the folder was moved or deleted, unzip it again and choose *Load unpacked*.
The extension does not update itself. Download the new file, replace what is in the folder and press the reload button on Kotha’s card in ~chrome://extensions~.
No mic appears on the text box
Refresh the page. Password boxes and Chrome’s own pages never get a mic.
The mic covers something
Drag it to another place. Kotha remembers the place on each site.
Press *Allow microphone* in the bar and choose *Allow*. If Chrome does not ask, open ~chrome://settings/content/microphone~ and remove Kotha from the blocked list.
Use Google Chrome. Brave and some other browsers come without its speech service.
It stops when I change tabs
That is on purpose, so the microphone never stays on in a tab you cannot see. To speak while you move between windows, use the desktop app.
An extension cannot type in Google Docs. Press *Copy* and paste, or use the desktop app.
{Ctrl} twice works only inside a text box. Set the other shortcut in ~chrome://extensions/shortcuts~.
Tell us what goes wrong, so we can fix it. No account needed. We answer by email, usually within one working day.
Where do you use Kotha?
Choose
What is the problem?
It does not install or open
It does not hear me
It stops by itself
The words do not land in my program
Words or marks are wrong
The shortcut does not work
It does not update
Something else
Kotha details (if you have them)
In the app, open *Help*, press *Copy details* and paste here. It has the version of Kotha and of your computer, and nothing you dictated.
What did you do, and what happened?
Send report
Write a review
Tell us what works and what does not. You do not need an account, and we never show your email.
How is Kotha for you?
{N} out of 5
You may show my name and review on this site.
Your review
Send review
How to type by voice
Three free ways to type by speaking: in Google Docs, in any program with Kotha, and on an Android phone.
In Google Docs
Open a document at docs.google.com in Chrome.
Choose *Tools*, then *Voice typing*, or press {Ctrl} {Shift} {S}.
Choose your language above the microphone, click the microphone and speak.
This works only in Google Docs. To use the text in a chat or an email, copy it over.
In any text box or program
Kotha is free. Its Chrome extension puts a mic on the text box you are using, and its app types in every program on your computer.
On an Android phone
Install Gboard from Google Play if your phone does not have it, and make it your keyboard.
In the settings of Gboard, open *Languages* and add your language.
Open any app, choose that language on the keyboard, tap the microphone and speak.
If it does not work
Check that the browser or app may use the microphone and that no other program is using it.
Check that the chosen language is the one you speak.
Speak whole sentences close to the microphone, and check your internet.
Read the text once before you send it. Names and numbers go wrong most often.
Sending…
Message received. Thank you!
Could not send it. Check your email address and try again in a little while.
Could not tell whether it arrived. Check your internet, or write to us by email.
Every version of Kotha, newest first.
Upgraded Gemini AI to Gemini 3.5 Flash Lite with automatic fallback, eliminated GitHub 403 update rate limits via kotha.softnove.com/latest.json, and added a 1-click Error Log & Server Reporter.
Improved Google Speech voice command matching with phonetic tolerances for Send/Enter and Stop triggers, plus punctuation-boundary detection.
Added Hands-Free Wake Word Standby: say “Hey Kotha” or “Kotha on” to start typing without pressing Alt+Space, and “Kotha off” or “Kotha stop” to stop and return to Standby.
Added a dedicated Software Updates card in Settings with a Refresh button, menu bar update check, 6-hour automatic checks, and 1-click installer download and open.
Properly signed macOS builds for seamless auto-updates from older versions, a completely borderless floating mic pill on macOS, and a built-in update checker.
Rebuilt natively in Rust (5 MB, 24 MB RAM) with hands-free voice commands (Kotha stop, Kotha open, Send now, Undo last), an 11-language app interface, optional free Groq/Gemini AI for 100+ languages, and 4,208 English words synced across Desktop and Chrome.
No more silent freezes: Kotha automatically recovers if Chrome hears speech without returning words, and stops cleanly within 3 seconds.
The bar moves with your voice, Esc stops dictation, and you choose your own shortcut. The website has help for each device.
Kotha no longer stops halfway when the Mac closes Chrome or the internet breaks for a moment. The app has a window for settings, help and your version.
One window takes the permissions. Then Kotha waits in the menu bar or beside the clock, your words show at the top of the screen, and it can open when the computer starts.
The desktop app updates itself on Windows and Mac. Linux types by itself too, and the code is open under the MIT licence.
The first desktop app, for Mac, Windows and Linux. You can drag the mic anywhere.
English words inside a Bangla sentence are typed in English, and Banglish is spelled the way people write it.
Each language gets its own marks, Kotha starts in the main language of your country, and shortcuts work without a mouse.
The Chrome extension: click the mic, speak, and your words are typed.

es
Elige dónde usas Kotha y luego el problema que ves.
La aplicación
La extensión
Prueba esto primero
Abre cualquier web para comprobar tu internet. Kotha lo necesita para oírte.
Cierra Kotha y ábrelo de nuevo. En Chrome, recarga la página.
En la aplicación, abre *Settings…* y *Permissions*. Todo debe tener una marca verde.
¿Sigue sin funcionar?
Cuéntanos qué ocurre. Leemos todos los avisos y respondemos por correo.
{D}: soluciona problemas con Kotha
Instalar y abrir
Escuchar
Escribir
Atajo y actualizaciones
El Mac no pudo verificar Kotha
El Mac dice que la aplicación no es compatible
Tienes el archivo del otro chip. Mira el chip en *About This Mac*, en el menú Apple, y descarga el archivo que le corresponde.
No encuentro Kotha después de abrirlo
Espera en la barra de menús de arriba, no en el Dock. Si lo tapa la muesca de la cámara, abre Kotha otra vez desde *Applications*.
El Mac cierra el Chrome con el que Kotha escucha. Abre *System Settings*, *General*, *Login Items & Extensions* y activa *Google Chrome* en *App Background Activity*.
Instala Google Chrome o Microsoft Edge. Safari, Chromium y el Chrome de Flatpak no sirven.
Abre *System Settings*, *Privacy & Security*, *Microphone* y activa Kotha. Después cierra Kotha y ábrelo de nuevo.
Conecta el micrófono otra vez. En los ajustes de sonido debe estar elegido como entrada el micrófono correcto, sin silenciar.
Cierra llamadas y grabadoras como Zoom, Meet, Teams u OBS y vuelve a iniciar Kotha.
Comprueba tu internet. Si funciona, apaga la VPN o prueba otra red: algunas oficinas y escuelas bloquean el servicio de voz.
Suele pasar en ordenadores gestionados por una oficina o escuela. Pide a quien lo administra que permita el reconocimiento de voz en Chrome.
Reinicia el ordenador. Si sigue igual, abre Chrome, deja que termine de actualizarse y prueba otra vez.
Tras un minuto sin palabras, Kotha apaga el micrófono. Actívalo de nuevo con el atajo.
Las barras verdes no se mueven
Las animaciones están desactivadas en tu ordenador. Todo lo demás funciona como siempre.
Haz clic en el icono de Kotha y abre *Settings…*, *Permissions*. Pulsa *Allow* junto a la escritura. Si Kotha ya está activado en la lista del Mac, quítalo de ahí y permítelo otra vez.
Comprueba primero el idioma. Luego di frases completas a ritmo normal, cerca del micrófono. Los nombres y los números fallan más, así que revísalos.
Seguramente otra aplicación usa las mismas teclas. Haz clic en el icono de Kotha, abre *Settings…*, pulsa *Change* junto al atajo y elige otras.
Haz clic en el icono de Kotha, elige *About* y pulsa *Check for updates*. Si falla, descarga la versión más reciente e instálala encima. Tus ajustes se conservan.
Este Windows bloquea toda aplicación sin certificado de pago y no deja permitir solo una. Deja esa protección activada y usa Kotha para Chrome.
El antivirus borra el archivo
Comprueba que lo descargaste de kotha.softnove.com. No apagues el antivirus. Avísanos y usa mientras tanto Kotha para Chrome.
Espera junto al reloj. Haz clic en la flecha *^* para ver los iconos ocultos, o abre Kotha otra vez desde el menú Inicio.
Abre *Settings*, *Privacy & security*, *Microphone* y activa *Microphone access* y *Let desktop apps access your microphone*.
Haz clic primero en el texto para que el cursor parpadee ahí. Si solo pasa en un programa, quizá se ejecuta como administrador. Ábrelo de la forma normal.
Windows puede usar {Alt} {Shift} para cambiar de teclado.
El archivo .deb no se abre
Abre un terminal en la carpeta del archivo y ejecuta ~sudo apt install ./Kotha-linux.deb~. Es para Ubuntu, Debian y Mint en un equipo Intel o AMD de 64 bits.
Algunos escritorios lo ocultan hasta que añades la extensión *AppIndicator and KStatusNotifierItem Support*. Si abres Kotha otra vez desde el menú de aplicaciones, verás su ventana.
Si lo rechazaste, cierra Kotha y ábrelo de nuevo para que vuelva a preguntar.
Tu escritorio no deja escribir a Kotha, así que pega las palabras con {Ctrl} {V}. En sistemas antiguos (X11), comprueba que ~xdotool~ está instalado.
No aparece nada en el terminal
Los terminales no pegan con {Ctrl} {V}. Dicta en un editor de texto y cópialo.
En sistemas nuevos (Wayland), añade en los ajustes del teclado un atajo que ejecute ~kotha-desktop --toggle~. El botón *Stop* de la barra también sirve.
Pide mi contraseña para actualizar
La pide tu propio sistema, porque solo un administrador puede instalar aplicaciones. Kotha no ve la contraseña.
Descomprime primero *kotha.zip*. Luego elige *Load unpacked* y selecciona la carpeta que contiene *manifest.json*.
Kotha ha desaparecido o está desactivado
Abre ~chrome://extensions~ y deja activado *Developer mode*. Si moviste o borraste la carpeta, descomprímela otra vez y elige *Load unpacked*.
La extensión no se actualiza sola. Descarga el archivo nuevo, sustituye lo que hay en la carpeta y pulsa el botón de recargar en la tarjeta de Kotha en ~chrome://extensions~.
No aparece el micrófono en el cuadro de texto
Recarga la página. Los campos de contraseña y las páginas propias de Chrome nunca lo tienen.
El micrófono tapa algo
Arrástralo a otro lugar. Kotha recuerda el sitio en cada web.
Pulsa *Allow microphone* en la barra y elige *Allow*. Si Chrome no pregunta, abre ~chrome://settings/content/microphone~ y quita Kotha de la lista de bloqueados.
Usa Google Chrome. Brave y otros navegadores no incluyen su servicio de voz.
Se detiene cuando cambio de pestaña
Es a propósito, para que el micrófono nunca quede encendido en una pestaña que no ves. Para hablar mientras cambias de ventana, usa la aplicación de escritorio.
Una extensión no puede escribir en Google Docs. Pulsa *Copy* y pega, o usa la aplicación de escritorio.
{Ctrl} dos veces solo funciona dentro de un cuadro de texto. Configura el otro atajo en ~chrome://extensions/shortcuts~.
Cuéntanos qué falla para que podamos arreglarlo. No necesitas cuenta. Respondemos por correo, normalmente en un día laborable.
¿Dónde usas Kotha?
Elige
¿Cuál es el problema?
No se instala o no se abre
No me oye
Se detiene solo
Las palabras no llegan a mi programa
Palabras o signos incorrectos
El atajo no funciona
No se actualiza
Otra cosa
Datos de Kotha (si los tienes)
En la aplicación, abre *Help*, pulsa *Copy details* y pega aquí. Contiene la versión de Kotha y de tu ordenador, y nada de lo que dictaste.
¿Qué hiciste y qué pasó?
Enviar aviso
Escribe una reseña
Cuéntanos qué funciona y qué no. No necesitas cuenta y nunca mostramos tu correo.
¿Qué te parece Kotha?
{N} de 5
Podéis mostrar mi nombre y mi reseña en este sitio.
Tu reseña
Enviar reseña
Cómo escribir con la voz
Tres formas gratis de escribir hablando: en Google Docs, en cualquier programa con Kotha y en un teléfono Android.
En Google Docs
Abre un documento en docs.google.com con Chrome.
Elige *Tools* y luego *Voice typing*, o pulsa {Ctrl} {Shift} {S}.
Elige tu idioma encima del micrófono, haz clic en el micrófono y habla.
Solo funciona en Google Docs. Para usar el texto en un chat o un correo, cópialo.
En cualquier cuadro de texto o programa
Kotha es gratis. Su extensión de Chrome pone un micrófono en el cuadro de texto que usas, y su aplicación escribe en cualquier programa del ordenador.
En un teléfono Android
Instala Gboard desde Google Play si tu teléfono no lo tiene y elígelo como teclado.
En los ajustes de Gboard, abre *Languages* y añade tu idioma.
Abre cualquier aplicación, elige ese idioma en el teclado, toca el micrófono y habla.
Si no funciona
Comprueba que el navegador o la aplicación puede usar el micrófono y que ningún otro programa lo está usando.
Comprueba que el idioma elegido es el que hablas.
Di frases completas cerca del micrófono y comprueba tu conexión a internet.
Lee el texto una vez antes de enviarlo. Los nombres y los números son lo que más falla.
Enviando…
Mensaje recibido. ¡Gracias!
No se pudo enviar. Revisa tu correo electrónico e inténtalo de nuevo en un rato.
No sabemos si ha llegado. Revisa tu conexión a internet o escríbenos por correo.
Todas las versiones de Kotha, la más nueva primero.
Actualizado Gemini AI a Gemini 3.5 Flash Lite con respaldo automático, solucionado el error 403 al buscar actualizaciones y añadido reporte de errores en 1 clic.
Mejor reconocimiento de comandos de voz en Google Speech para Enviar/Enter y Detener, incluso después de signos de puntuación.
Se añadió el modo manos libres por palabra de activación: di “Hey Kotha” o “Kotha on” para empezar a dictar sin pulsar Alt+Space, y “Kotha off” o “Kotha stop” para detenerte.
Se añadió una tarjeta dedicada de Actualizaciones en Ajustes con botón de actualizar, comprobación desde la barra de menú, revisiones automáticas cada 6 horas y descarga e instalación en 1 clic.
Compilaciones firmadas para macOS para actualizaciones automáticas sin problemas desde versiones anteriores, una barra flotante completamente sin bordes en macOS y un comprobador de actualizaciones integrado.
Reconstruida de forma nativa en Rust (5 MB, 24 MB de RAM) con comandos de voz manos libres (Kotha stop, Kotha open, Send now, Undo last), interfaz en 11 idiomas, IA gratuita opcional con Groq/Gemini para más de 100 idiomas y 4.208 palabras en inglés sincronizadas en escritorio y Chrome.
Sin bloqueos silenciosos: Kotha se recupera automáticamente si Chrome escucha tu voz sin devolver texto y se detiene limpiamente en 3 segundos.
La barra se mueve con tu voz, Esc detiene el dictado y eliges tu propio atajo. La web tiene ayuda para cada dispositivo.
Kotha ya no se para a medias cuando el Mac cierra Chrome o internet falla un momento. La aplicación tiene una ventana con ajustes, ayuda y tu versión.
Una ventana recoge los permisos. Después Kotha espera en la barra de menús o junto al reloj, tus palabras se ven en la parte superior de la pantalla y puede abrirse al encender el ordenador.
La aplicación de escritorio se actualiza sola en Windows y Mac. En Linux también escribe sola, y el código es abierto con licencia MIT.
La primera aplicación de escritorio, para Mac, Windows y Linux. Puedes arrastrar el micrófono a cualquier lugar.
Las palabras inglesas dentro de una frase en bengalí se escriben en inglés, y el banglish se escribe como lo hace la gente.
Cada idioma tiene sus propios signos, Kotha empieza en el idioma principal de tu país y los atajos funcionan sin ratón.
La extensión de Chrome: haz clic en el micrófono, habla y tus palabras se escriben.

fr
Choisissez où vous utilisez Kotha, puis le problème que vous voyez.
L’application
L’extension
Essayez d’abord ceci
Ouvrez un site web pour vérifier votre internet. Kotha en a besoin pour vous entendre.
Quittez Kotha et rouvrez-le. Dans Chrome, actualisez la page.
Dans l’application, ouvrez *Settings…* puis *Permissions*. Tout doit avoir une coche verte.
Ça ne marche toujours pas ?
Dites-nous ce qui se passe. Nous lisons chaque message et répondons par e-mail.
{D} : résoudre un problème avec Kotha
Installation et ouverture
Écoute
Saisie
Raccourci et mises à jour
Le Mac n’a pas pu vérifier Kotha
Le Mac dit que l’application n’est pas prise en charge
Vous avez le fichier de l’autre puce. Regardez la puce dans *About This Mac*, dans le menu Apple, et téléchargez le fichier correspondant.
Je ne trouve pas Kotha après l’avoir ouvert
Il attend dans la barre des menus en haut, pas dans le Dock. Si l’encoche de la caméra le cache, rouvrez Kotha depuis *Applications*.
Le Mac ferme le Chrome avec lequel Kotha écoute. Ouvrez *System Settings*, *General*, *Login Items & Extensions* et activez *Google Chrome* sous *App Background Activity*.
Installez Google Chrome ou Microsoft Edge. Safari, Chromium et le Chrome de Flatpak ne fonctionnent pas.
Ouvrez *System Settings*, *Privacy & Security*, *Microphone* et activez Kotha. Puis quittez Kotha et rouvrez-le.
Rebranchez le micro. Dans les réglages du son, le bon micro doit être choisi comme entrée et ne pas être coupé.
Fermez les appels et enregistreurs comme Zoom, Meet, Teams ou OBS, puis relancez Kotha.
Vérifiez votre internet. S’il fonctionne, coupez votre VPN ou essayez un autre réseau : certains bureaux et écoles bloquent le service vocal.
Cela arrive surtout sur les ordinateurs gérés par un bureau ou une école. Demandez à la personne qui s’en occupe d’autoriser la reconnaissance vocale dans Chrome.
Redémarrez l’ordinateur. Si rien ne change, ouvrez Chrome, laissez-le finir sa mise à jour et réessayez.
Après une minute sans paroles, Kotha coupe le micro. Relancez-le avec le raccourci.
Les barres vertes ne bougent pas
Les animations sont désactivées sur votre ordinateur. Tout le reste fonctionne normalement.
Cliquez sur l’icône de Kotha et ouvrez *Settings…*, *Permissions*. Appuyez sur *Allow* à côté de la saisie. Si Kotha est déjà activé dans la liste du Mac, retirez-le et autorisez-le à nouveau.
Vérifiez d’abord la langue. Puis dites des phrases entières à un rythme normal, près du micro. Les noms et les chiffres sont les plus souvent faux, relisez-les.
Une autre application utilise sans doute les mêmes touches. Cliquez sur l’icône de Kotha, ouvrez *Settings…*, appuyez sur *Change* à côté du raccourci et choisissez-en d’autres.
Cliquez sur l’icône de Kotha, choisissez *About* et appuyez sur *Check for updates*. En cas d’échec, téléchargez la dernière version et installez-la par-dessus. Vos réglages restent.
Ce Windows bloque toute application sans certificat payant, et on ne peut pas en autoriser une seule. Laissez cette protection active et utilisez Kotha pour Chrome.
L’antivirus supprime le fichier
Vérifiez que vous l’avez téléchargé depuis kotha.softnove.com. Ne désactivez pas l’antivirus. Signalez-le-nous et utilisez Kotha pour Chrome en attendant.
Il attend près de l’horloge. Cliquez sur la flèche *^* pour voir les icônes cachées, ou rouvrez Kotha depuis le menu Démarrer.
Ouvrez *Settings*, *Privacy & security*, *Microphone* et activez *Microphone access* et *Let desktop apps access your microphone*.
Cliquez d’abord dans le texte pour que le curseur y clignote. Si un seul programme est concerné, il tourne peut-être en administrateur. Ouvrez-le normalement.
Windows peut utiliser {Alt} {Shift} pour changer de clavier.
Le fichier .deb ne s’ouvre pas
Ouvrez un terminal dans le dossier du fichier et lancez ~sudo apt install ./Kotha-linux.deb~. Il est prévu pour Ubuntu, Debian et Mint sur un ordinateur Intel ou AMD 64 bits.
Certains bureaux la cachent tant que vous n’avez pas ajouté l’extension *AppIndicator and KStatusNotifierItem Support*. Rouvrir Kotha depuis le menu des applications affiche sa fenêtre.
Si vous avez refusé, quittez Kotha et rouvrez-le pour que la question revienne.
Votre bureau ne laisse pas Kotha écrire : collez les mots avec {Ctrl} {V}. Sur les anciens systèmes (X11), vérifiez que ~xdotool~ est installé.
Rien n’apparaît dans le terminal
Les terminaux ne collent pas avec {Ctrl} {V}. Dictez dans un éditeur de texte puis copiez.
Sur les systèmes récents (Wayland), ajoutez dans les réglages du clavier un raccourci qui lance ~kotha-desktop --toggle~. Le bouton *Stop* de la barre marche aussi.
Mon mot de passe est demandé pour la mise à jour
C’est votre système qui le demande, car seul un administrateur peut installer des applications. Kotha ne voit pas le mot de passe.
Décompressez d’abord *kotha.zip*. Puis choisissez *Load unpacked* et le dossier qui contient *manifest.json*.
Kotha a disparu ou est désactivé
Ouvrez ~chrome://extensions~ et gardez *Developer mode* activé. Si le dossier a été déplacé ou supprimé, décompressez-le à nouveau et choisissez *Load unpacked*.
L’extension ne se met pas à jour seule. Téléchargez le nouveau fichier, remplacez le contenu du dossier et appuyez sur le bouton de rechargement de la carte Kotha dans ~chrome://extensions~.
Aucun micro n’apparaît sur la zone de texte
Actualisez la page. Les champs de mot de passe et les pages de Chrome n’ont jamais de micro.
Le micro cache quelque chose
Faites-le glisser ailleurs. Kotha retient l’endroit sur chaque site.
Appuyez sur *Allow microphone* dans la barre et choisissez *Allow*. Si Chrome ne demande rien, ouvrez ~chrome://settings/content/microphone~ et retirez Kotha de la liste bloquée.
Utilisez Google Chrome. Brave et quelques autres navigateurs n’ont pas son service vocal.
Il s’arrête quand je change d’onglet
C’est voulu, pour que le micro ne reste jamais actif dans un onglet que vous ne voyez pas. Pour parler en changeant de fenêtre, utilisez l’application de bureau.
Une extension ne peut pas écrire dans Google Docs. Appuyez sur *Copy* et collez, ou utilisez l’application de bureau.
{Ctrl} deux fois ne marche que dans une zone de texte. Réglez l’autre raccourci dans ~chrome://extensions/shortcuts~.
Dites-nous ce qui ne va pas pour que nous puissions le corriger. Aucun compte nécessaire. Nous répondons par e-mail, en général sous un jour ouvré.
Où utilisez-vous Kotha ?
Choisir
Quel est le problème ?
Il ne s’installe pas ou ne s’ouvre pas
Il ne m’entend pas
Il s’arrête tout seul
Les mots n’arrivent pas dans mon programme
Des mots ou des signes sont faux
Le raccourci ne marche pas
Il ne se met pas à jour
Autre chose
Détails de Kotha (si vous les avez)
Dans l’application, ouvrez *Help*, appuyez sur *Copy details* et collez ici. On y trouve la version de Kotha et de votre ordinateur, et rien de ce que vous avez dicté.
Qu’avez-vous fait, et que s’est-il passé ?
Envoyer
Écrire un avis
Dites-nous ce qui marche et ce qui ne marche pas. Aucun compte nécessaire, et nous ne montrons jamais votre e-mail.
Que pensez-vous de Kotha ?
{N} sur 5
Vous pouvez afficher mon nom et mon avis sur ce site.
Votre avis
Envoyer l’avis
Comment écrire à la voix
Trois façons gratuites d’écrire en parlant : dans Google Docs, dans tous les programmes avec Kotha et sur un téléphone Android.
Dans Google Docs
Ouvrez un document sur docs.google.com dans Chrome.
Choisissez *Tools*, puis *Voice typing*, ou appuyez sur {Ctrl} {Shift} {S}.
Choisissez votre langue au-dessus du micro, cliquez sur le micro et parlez.
Cela ne marche que dans Google Docs. Pour utiliser le texte dans une discussion ou un e-mail, copiez-le.
Dans tous les champs de texte et programmes
Kotha est gratuit. Son extension Chrome place un micro sur le champ de texte que vous utilisez, et son application écrit dans tous les programmes de l’ordinateur.
Sur un téléphone Android
Installez Gboard depuis Google Play si votre téléphone ne l’a pas, et choisissez-le comme clavier.
Dans les réglages de Gboard, ouvrez *Languages* et ajoutez votre langue.
Ouvrez une application, choisissez cette langue sur le clavier, touchez le micro et parlez.
Si cela ne marche pas
Vérifiez que le navigateur ou l’application peut utiliser le micro et qu’aucun autre programme ne l’utilise.
Vérifiez que la langue choisie est celle que vous parlez.
Dites des phrases entières près du micro et vérifiez votre connexion internet.
Relisez le texte avant de l’envoyer. Les noms et les nombres sont les erreurs les plus fréquentes.
Envoi…
Message reçu. Merci !
L’envoi a échoué. Vérifiez votre adresse e-mail et réessayez dans un moment.
Impossible de savoir si le message est arrivé. Vérifiez votre connexion internet ou écrivez-nous par e-mail.
Toutes les versions de Kotha, la plus récente en premier.
Passage de Gemini AI à Gemini 3.5 Flash Lite avec secours automatique, suppression des erreurs 403 de mise à jour et ajout du rapport d’erreurs en 1 clic.
Meilleure reconnaissance des commandes vocales Google Speech pour Envoyer/Entrée et Arrêter, y compris juste après la ponctuation.
Ajout du mode veille mains libres par mot d’activation : dites « Hey Kotha » ou « Kotha on » pour dicter sans appuyer sur Alt+Space, et « Kotha off » ou « Kotha stop » pour arrêter.
Ajout d’une carte dédiée aux mises à jour dans les Paramètres avec bouton Actualiser, vérification depuis la barre de menus, vérifications automatiques toutes les 6 heures et téléchargement/ouverture en 1 clic.
Versions macOS correctement signées pour des mises à jour automatiques fluides depuis les anciennes versions, une barre flottante totalement sans bordure sur macOS et un vérificateur de mises à jour intégré.
Reconstruite nativement en Rust (5 Mo, 24 Mo de RAM) avec commandes vocales mains libres (Kotha stop, Kotha open, Send now, Undo last), interface en 11 langues, IA gratuite optionnelle Groq/Gemini pour plus de 100 langues et 4 208 mots anglais synchronisés sur ordinateur et Chrome.
Fini les blocages silencieux : Kotha redémarre automatiquement si Chrome entend votre voix sans renvoyer de texte et s’arrête proprement en 3 secondes.
La barre bouge avec votre voix, Esc arrête la dictée et vous choisissez votre raccourci. Le site propose une aide pour chaque appareil.
Kotha ne s’arrête plus en route quand le Mac ferme Chrome ou qu’internet se coupe un instant. L’application a une fenêtre pour les réglages, l’aide et votre version.
Une seule fenêtre règle les autorisations. Ensuite Kotha attend dans la barre des menus ou près de l’horloge, vos mots s’affichent en haut de l’écran, et il peut s’ouvrir au démarrage.
L’application de bureau se met à jour seule sur Windows et Mac. Linux écrit aussi tout seul, et le code est ouvert sous licence MIT.
La première application de bureau, pour Mac, Windows et Linux. Le micro se déplace où vous voulez.
Les mots anglais dans une phrase en bengali s’écrivent en anglais, et le banglish s’écrit comme les gens l’écrivent.
Chaque langue a ses propres signes, Kotha commence dans la langue principale de votre pays et les raccourcis marchent sans souris.
L’extension Chrome : cliquez sur le micro, parlez, et vos mots s’écrivent.

de
Wählen Sie, wo Sie Kotha nutzen, dann das Problem, das Sie sehen.
Die App
Die Erweiterung
Zuerst versuchen
Öffnen Sie eine Website, um Ihr Internet zu prüfen. Kotha braucht es, um Sie zu hören.
Beenden Sie Kotha und öffnen Sie es neu. In Chrome laden Sie die Seite neu.
Öffnen Sie in der App *Settings…* und *Permissions*. Überall sollte ein grüner Haken stehen.
Geht es immer noch nicht?
Sagen Sie uns, was passiert. Wir lesen jede Meldung und antworten per E-Mail.
{D}: Probleme mit Kotha lösen
Installieren und öffnen
Zuhören
Schreiben
Tastenkürzel und Updates
Der Mac konnte Kotha nicht überprüfen
Der Mac sagt, die App wird nicht unterstützt
Sie haben die Datei für den anderen Chip. Sehen Sie im Apple-Menü unter *About This Mac* nach dem Chip und laden Sie die passende Datei.
Ich finde Kotha nach dem Öffnen nicht
Es wartet oben in der Menüleiste, nicht im Dock. Verdeckt es die Kamera-Aussparung, öffnen Sie Kotha erneut aus *Applications*.
Der Mac schließt das Chrome, mit dem Kotha zuhört. Öffnen Sie *System Settings*, *General*, *Login Items & Extensions* und schalten Sie *Google Chrome* unter *App Background Activity* ein.
Installieren Sie Google Chrome oder Microsoft Edge. Safari, Chromium und Chrome aus Flatpak funktionieren nicht.
Öffnen Sie *System Settings*, *Privacy & Security*, *Microphone* und schalten Sie Kotha ein. Beenden Sie dann Kotha und öffnen Sie es neu.
Schließen Sie das Mikrofon neu an. In den Toneinstellungen muss das richtige Mikrofon als Eingang gewählt und darf nicht stumm sein.
Schließen Sie Anrufe und Aufnahmen wie Zoom, Meet, Teams oder OBS und starten Sie Kotha neu.
Prüfen Sie Ihr Internet. Wenn es geht, schalten Sie das VPN aus oder nehmen Sie ein anderes Netz: Manche Büros und Schulen sperren den Sprachdienst.
Das passiert meist auf Computern, die ein Büro oder eine Schule verwaltet. Bitten Sie die zuständige Person, die Spracherkennung in Chrome zu erlauben.
Starten Sie den Computer neu. Bleibt es so, öffnen Sie Chrome, lassen Sie es fertig aktualisieren und versuchen Sie es erneut.
Nach einer Minute ohne Worte schaltet Kotha das Mikrofon aus. Starten Sie es mit dem Tastenkürzel neu.
Die grünen Balken bewegen sich nicht
Auf Ihrem Computer sind Animationen ausgeschaltet. Alles andere funktioniert wie gewohnt.
Klicken Sie auf das Kotha-Symbol und öffnen Sie *Settings…*, *Permissions*. Drücken Sie *Allow* neben dem Schreiben. Ist Kotha in der Liste des Mac schon an, entfernen Sie es dort und erlauben Sie es neu.
Prüfen Sie zuerst die Sprache. Sprechen Sie dann ganze Sätze in normalem Tempo, nah am Mikrofon. Namen und Zahlen gehen am häufigsten schief, lesen Sie sie nach.
Wahrscheinlich nutzt eine andere App dieselben Tasten. Klicken Sie auf das Kotha-Symbol, öffnen Sie *Settings…*, drücken Sie *Change* neben dem Tastenkürzel und wählen Sie andere.
Klicken Sie auf das Kotha-Symbol, wählen Sie *About* und drücken Sie *Check for updates*. Klappt das nicht, laden Sie die neueste Version und installieren Sie sie darüber. Ihre Einstellungen bleiben.
Dieses Windows sperrt jede App ohne bezahltes Zertifikat, und einzelne lassen sich nicht erlauben. Lassen Sie den Schutz an und nutzen Sie Kotha für Chrome.
Der Virenschutz entfernt die Datei
Prüfen Sie, ob Sie sie von kotha.softnove.com geladen haben. Schalten Sie den Virenschutz nicht aus. Melden Sie es uns und nutzen Sie solange Kotha für Chrome.
Es wartet neben der Uhr. Klicken Sie dort auf den Pfeil *^*, um versteckte Symbole zu sehen, oder öffnen Sie Kotha erneut über das Startmenü.
Öffnen Sie *Settings*, *Privacy & security*, *Microphone* und schalten Sie *Microphone access* und *Let desktop apps access your microphone* ein.
Klicken Sie zuerst in den Text, sodass der Cursor dort blinkt. Betrifft es nur ein Programm, läuft es vielleicht als Administrator. Öffnen Sie es normal.
Windows wechselt mit {Alt} {Shift} möglicherweise die Tastatur.
Die .deb-Datei lässt sich nicht öffnen
Öffnen Sie ein Terminal im Ordner der Datei und führen Sie ~sudo apt install ./Kotha-linux.deb~ aus. Sie ist für Ubuntu, Debian und Mint auf 64-Bit-Computern mit Intel oder AMD.
Manche Oberflächen verstecken es, bis Sie die Erweiterung *AppIndicator and KStatusNotifierItem Support* hinzufügen. Öffnen Sie Kotha erneut aus dem App-Menü, erscheint sein Fenster.
Haben Sie abgelehnt, beenden Sie Kotha und öffnen Sie es neu, dann wird noch einmal gefragt.
Ihre Oberfläche lässt Kotha nicht schreiben, fügen Sie die Worte also mit {Ctrl} {V} ein. Prüfen Sie auf älteren Systemen (X11), ob ~xdotool~ installiert ist.
Im Terminal erscheint nichts
Terminals fügen nicht mit {Ctrl} {V} ein. Diktieren Sie in einen Texteditor und kopieren Sie den Text.
Legen Sie auf neueren Systemen (Wayland) in den Tastatureinstellungen ein Kürzel an, das ~kotha-desktop --toggle~ ausführt. Der Knopf *Stop* auf der Leiste geht auch.
Beim Aktualisieren wird mein Passwort verlangt
Das fragt Ihr eigenes System, weil nur ein Administrator Apps installieren darf. Kotha sieht das Passwort nicht.
Entpacken Sie zuerst *kotha.zip*. Wählen Sie dann *Load unpacked* und den Ordner, in dem *manifest.json* liegt.
Kotha ist verschwunden oder ausgeschaltet
Öffnen Sie ~chrome://extensions~ und lassen Sie *Developer mode* an. Wurde der Ordner verschoben oder gelöscht, entpacken Sie ihn neu und wählen Sie *Load unpacked*.
Die Erweiterung aktualisiert sich nicht selbst. Laden Sie die neue Datei, ersetzen Sie den Inhalt des Ordners und drücken Sie den Neu-laden-Knopf auf der Kotha-Karte in ~chrome://extensions~.
Am Textfeld erscheint kein Mikrofon
Laden Sie die Seite neu. Passwortfelder und Chromes eigene Seiten bekommen nie ein Mikrofon.
Das Mikrofon verdeckt etwas
Ziehen Sie es an eine andere Stelle. Kotha merkt sich die Stelle auf jeder Website.
Drücken Sie *Allow microphone* in der Leiste und wählen Sie *Allow*. Fragt Chrome nicht, öffnen Sie ~chrome://settings/content/microphone~ und entfernen Sie Kotha aus der Sperrliste.
Nutzen Sie Google Chrome. Brave und einige andere Browser haben dessen Sprachdienst nicht.
Es hört auf, wenn ich den Tab wechsle
Das ist Absicht, damit das Mikrofon nie in einem Tab anbleibt, den Sie nicht sehen. Um beim Wechseln der Fenster zu sprechen, nutzen Sie die Desktop-App.
Eine Erweiterung kann in Google Docs nicht schreiben. Drücken Sie *Copy* und fügen Sie ein, oder nutzen Sie die Desktop-App.
Zweimal {Ctrl} geht nur in einem Textfeld. Das andere Kürzel stellen Sie in ~chrome://extensions/shortcuts~ ein.
Sagen Sie uns, was nicht geht, damit wir es beheben können. Kein Konto nötig. Wir antworten per E-Mail, meist innerhalb eines Werktags.
Wo nutzen Sie Kotha?
Auswählen
Was ist das Problem?
Es lässt sich nicht installieren oder öffnen
Es hört mich nicht
Es hört von selbst auf
Die Worte landen nicht in meinem Programm
Worte oder Zeichen sind falsch
Das Tastenkürzel geht nicht
Es aktualisiert sich nicht
Etwas anderes
Kotha-Details (falls vorhanden)
Öffnen Sie in der App *Help*, drücken Sie *Copy details* und fügen Sie es hier ein. Darin stehen die Versionen von Kotha und Ihrem Computer, nichts von Ihrem Diktat.
Was haben Sie getan, und was ist passiert?
Meldung senden
Bewertung schreiben
Sagen Sie uns, was gut ist und was nicht. Sie brauchen kein Konto, und wir zeigen Ihre E-Mail nie.
Wie finden Sie Kotha?
{N} von 5
Mein Name und meine Bewertung dürfen auf dieser Seite gezeigt werden.
Ihre Bewertung
Bewertung senden
So schreibt man mit der Stimme
Drei kostenlose Wege, durch Sprechen zu schreiben: in Google Docs, in jedem Programm mit Kotha und auf einem Android-Handy.
In Google Docs
Öffne in Chrome ein Dokument auf docs.google.com.
Wähle *Tools*, dann *Voice typing*, oder drücke {Ctrl} {Shift} {S}.
Wähle über dem Mikrofon deine Sprache, klicke auf das Mikrofon und sprich.
Das geht nur in Google Docs. Für einen Chat oder eine E-Mail musst du den Text kopieren.
In jedem Textfeld und Programm
Kotha ist kostenlos. Die Chrome-Erweiterung zeigt ein Mikrofon an deinem Textfeld, und die App schreibt in jedem Programm auf dem Computer.
Auf einem Android-Handy
Installiere Gboard aus Google Play, falls es fehlt, und wähle es als Tastatur.
Öffne in den Einstellungen von Gboard *Languages* und füge deine Sprache hinzu.
Öffne eine App, wähle diese Sprache auf der Tastatur, tippe auf das Mikrofon und sprich.
Wenn es nicht funktioniert
Prüfe, ob der Browser oder die App das Mikrofon benutzen darf und ob kein anderes Programm es benutzt.
Prüfe, ob die gewählte Sprache die ist, die du sprichst.
Sprich ganze Sätze nah am Mikrofon und prüfe dein Internet.
Lies den Text einmal, bevor du ihn abschickst. Namen und Zahlen sind am häufigsten falsch.
Wird gesendet…
Nachricht erhalten. Danke!
Senden nicht möglich. Prüfe deine E-Mail-Adresse und versuche es gleich noch einmal.
Unklar, ob die Nachricht angekommen ist. Prüfe dein Internet oder schreib uns eine E-Mail.
Alle Versionen von Kotha, die neueste zuerst.
Gemini AI auf Gemini 3.5 Flash Lite mit automatischem Fallback aktualisiert, 403-Fehler bei Updates behoben und 1-Klick-Fehlerbericht hinzugefügt.
Verbesserte Erkennung von Sprachbefehlen bei Google Speech für Senden/Enter und Stopp, auch direkt nach Satzzeichen.
Freihändiger Aktivierungswort-Standby hinzugefügt: Sage „Hey Kotha“ oder „Kotha on“, um ohne Alt+Space zu diktieren, und „Kotha off“ oder „Kotha stop“, um zu stoppen.
Neue Update-Karte in den Einstellungen mit Aktualisieren-Schaltfläche, Menüleisteneintrag, automatischer Prüfung alle 6 Stunden sowie 1-Klick-Download und Öffnen des Installers.
Korrekt signierte macOS-Builds für reibungslose automatische Updates von älteren Versionen, eine völlig randlose schwebende Mikrofonleiste unter macOS und eine integrierte Update-Prüfung.
Nativ in Rust neu gebaut (5 MB, 24 MB RAM) mit Freisprech-Sprachbefehlen (Kotha stop, Kotha open, Send now, Undo last), App-Oberfläche in 11 Sprachen, optionaler kostenloser Groq/Gemini-KI für über 100 Sprachen und 4.208 englischen Wörtern für Desktop und Chrome.
Keine stillen Hänger mehr: Kotha startet automatisch neu, wenn Chrome Sprache hört, aber keinen Text liefert, und stoppt sauber innerhalb von 3 Sekunden.
Die Leiste bewegt sich mit Ihrer Stimme, Esc beendet das Diktat, und Sie wählen Ihr eigenes Tastenkürzel. Die Website hat Hilfe für jedes Gerät.
Kotha bricht nicht mehr ab, wenn der Mac Chrome schließt oder das Internet kurz ausfällt. Die App hat ein Fenster für Einstellungen, Hilfe und Ihre Version.
Ein Fenster holt alle Berechtigungen. Danach wartet Kotha in der Menüleiste oder neben der Uhr, Ihre Worte erscheinen oben am Bildschirm, und es kann mit dem Computer starten.
Die Desktop-App aktualisiert sich unter Windows und Mac selbst. Auch Linux schreibt von allein, und der Code ist unter der MIT-Lizenz offen.
Die erste Desktop-App für Mac, Windows und Linux. Das Mikrofon lässt sich überallhin ziehen.
Englische Wörter in einem bengalischen Satz werden englisch geschrieben, und Banglish so, wie die Leute es schreiben.
Jede Sprache bekommt ihre eigenen Zeichen, Kotha startet in der Hauptsprache Ihres Landes, und Tastenkürzel gehen ohne Maus.
Die Chrome-Erweiterung: Mikrofon anklicken, sprechen, und Ihre Worte werden geschrieben.

pt
Escolha onde você usa o Kotha e depois o problema que aparece.
O aplicativo
A extensão
Tente isto primeiro
Abra qualquer site para testar sua internet. O Kotha precisa dela para ouvir você.
Feche o Kotha e abra de novo. No Chrome, recarregue a página.
No aplicativo, abra *Settings…* e *Permissions*. Tudo ali deve ter um sinal verde.
Ainda não funciona?
Conte o que acontece. Lemos todos os relatos e respondemos por e-mail.
{D}: resolver problemas com o Kotha
Instalar e abrir
Ouvir
Digitar
Atalho e atualizações
O Mac não conseguiu verificar o Kotha
O Mac diz que o aplicativo não é compatível
Você tem o arquivo do outro chip. Veja o chip em *About This Mac*, no menu Apple, e baixe o arquivo certo.
Não encontro o Kotha depois de abrir
Ele espera na barra de menus, no alto, não no Dock. Se o recorte da câmera o esconder, abra o Kotha de novo em *Applications*.
O Mac fecha o Chrome com que o Kotha ouve. Abra *System Settings*, *General*, *Login Items & Extensions* e ative *Google Chrome* em *App Background Activity*.
Instale o Google Chrome ou o Microsoft Edge. Safari, Chromium e o Chrome do Flatpak não funcionam.
Abra *System Settings*, *Privacy & Security*, *Microphone* e ative o Kotha. Depois feche o Kotha e abra de novo.
Conecte o microfone de novo. Nas configurações de som, o microfone certo deve estar escolhido como entrada e não pode estar mudo.
Feche chamadas e gravadores como Zoom, Meet, Teams ou OBS e inicie o Kotha de novo.
Teste sua internet. Se funcionar, desligue a VPN ou tente outra rede: alguns escritórios e escolas bloqueiam o serviço de voz.
Isso acontece mais em computadores administrados por um escritório ou escola. Peça ao responsável para permitir o reconhecimento de voz no Chrome.
Reinicie o computador. Se continuar, abra o Chrome, deixe terminar a atualização e tente de novo.
Depois de um minuto sem palavras, o Kotha desliga o microfone. Ligue de novo com o atalho.
As barras verdes não se mexem
As animações estão desligadas no seu computador. O resto funciona normalmente.
Clique no ícone do Kotha e abra *Settings…*, *Permissions*. Aperte *Allow* ao lado da digitação. Se o Kotha já estiver ativo na lista do Mac, remova-o de lá e permita de novo.
Confira primeiro o idioma. Depois fale frases inteiras em ritmo normal, perto do microfone. Nomes e números são os que mais saem errados, então releia.
Provavelmente outro aplicativo usa as mesmas teclas. Clique no ícone do Kotha, abra *Settings…*, aperte *Change* ao lado do atalho e escolha outras.
Clique no ícone do Kotha, escolha *About* e aperte *Check for updates*. Se falhar, baixe a versão mais nova e instale por cima. Suas configurações ficam.
Este Windows bloqueia todo aplicativo sem certificado pago, e não dá para liberar só um. Deixe a proteção ligada e use o Kotha para Chrome.
O antivírus apaga o arquivo
Confira se você baixou de kotha.softnove.com. Não desligue o antivírus. Avise a gente e use o Kotha para Chrome enquanto isso.
Ele espera ao lado do relógio. Clique na seta *^* para ver os ícones ocultos, ou abra o Kotha de novo pelo menu Iniciar.
Abra *Settings*, *Privacy & security*, *Microphone* e ative *Microphone access* e *Let desktop apps access your microphone*.
Clique primeiro no texto, para o cursor piscar ali. Se for só em um programa, ele pode estar rodando como administrador. Abra-o do jeito normal.
O Windows pode usar {Alt} {Shift} para trocar de teclado.
O arquivo .deb não abre
Abra um terminal na pasta do arquivo e execute ~sudo apt install ./Kotha-linux.deb~. É para Ubuntu, Debian e Mint em computador Intel ou AMD de 64 bits.
Alguns ambientes o escondem até você adicionar a extensão *AppIndicator and KStatusNotifierItem Support*. Abrir o Kotha de novo pelo menu de aplicativos mostra a janela dele.
Se você recusou, feche o Kotha e abra de novo para ele perguntar outra vez.
Seu ambiente não deixa o Kotha digitar, então cole as palavras com {Ctrl} {V}. Em sistemas antigos (X11), confira se o ~xdotool~ está instalado.
Nada aparece no terminal
Terminais não colam com {Ctrl} {V}. Dite em um editor de texto e copie.
Em sistemas novos (Wayland), crie nas configurações do teclado um atalho que execute ~kotha-desktop --toggle~. O botão *Stop* da barra também funciona.
Ele pede minha senha para atualizar
Quem pede é o seu próprio sistema, porque só um administrador pode instalar aplicativos. O Kotha não vê a senha.
Descompacte primeiro o *kotha.zip*. Depois escolha *Load unpacked* e a pasta que tem o arquivo *manifest.json*.
O Kotha sumiu ou está desligado
Abra ~chrome://extensions~ e deixe *Developer mode* ligado. Se a pasta foi movida ou apagada, descompacte de novo e escolha *Load unpacked*.
A extensão não se atualiza sozinha. Baixe o novo arquivo, troque o que está na pasta e aperte o botão de recarregar no cartão do Kotha em ~chrome://extensions~.
Nenhum microfone aparece na caixa de texto
Recarregue a página. Campos de senha e as páginas do próprio Chrome nunca têm microfone.
O microfone cobre alguma coisa
Arraste para outro lugar. O Kotha lembra o lugar em cada site.
Aperte *Allow microphone* na barra e escolha *Allow*. Se o Chrome não perguntar, abra ~chrome://settings/content/microphone~ e tire o Kotha da lista de bloqueados.
Use o Google Chrome. O Brave e alguns outros navegadores vêm sem o serviço de voz dele.
Ele para quando troco de aba
É de propósito, para o microfone nunca ficar ligado em uma aba que você não vê. Para falar enquanto muda de janela, use o aplicativo de computador.
Uma extensão não consegue digitar no Google Docs. Aperte *Copy* e cole, ou use o aplicativo de computador.
{Ctrl} duas vezes só funciona dentro de uma caixa de texto. Defina o outro atalho em ~chrome://extensions/shortcuts~.
Conte o que deu errado para podermos corrigir. Não precisa de conta. Respondemos por e-mail, em geral em um dia útil.
Onde você usa o Kotha?
Escolha
Qual é o problema?
Não instala ou não abre
Não me ouve
Para sozinho
As palavras não chegam ao meu programa
Palavras ou sinais errados
O atalho não funciona
Não atualiza
Outra coisa
Detalhes do Kotha (se tiver)
No aplicativo, abra *Help*, aperte *Copy details* e cole aqui. Contém a versão do Kotha e do seu computador, e nada do que você ditou.
O que você fez e o que aconteceu?
Enviar relato
Escreva uma avaliação
Conte o que funciona e o que não funciona. Não precisa de conta, e nunca mostramos seu e-mail.
O que você acha do Kotha?
{N} de 5
Vocês podem mostrar meu nome e minha avaliação neste site.
Sua avaliação
Enviar avaliação
Como escrever com a voz
Três formas gratuitas de escrever falando: no Google Docs, em qualquer programa com o Kotha e num telefone Android.
No Google Docs
Abra um documento em docs.google.com no Chrome.
Escolha *Tools* e depois *Voice typing*, ou pressione {Ctrl} {Shift} {S}.
Escolha o seu idioma acima do microfone, clique no microfone e fale.
Só funciona no Google Docs. Para usar o texto numa conversa ou num e-mail, copie-o.
Em qualquer caixa de texto ou programa
O Kotha é gratuito. A extensão do Chrome põe um microfone na caixa de texto que você usa, e o aplicativo escreve em qualquer programa do computador.
Num telefone Android
Instale o Gboard pelo Google Play se o telefone não o tiver e escolha-o como teclado.
Nas configurações do Gboard, abra *Languages* e adicione o seu idioma.
Abra qualquer aplicativo, escolha esse idioma no teclado, toque no microfone e fale.
Se não funcionar
Verifique se o navegador ou o aplicativo pode usar o microfone e se nenhum outro programa o está usando.
Verifique se o idioma escolhido é o que você fala.
Diga frases completas perto do microfone e verifique a sua internet.
Leia o texto uma vez antes de enviar. Nomes e números são os erros mais comuns.
Enviando…
Mensagem recebida. Obrigado!
Não foi possível enviar. Verifique o seu e-mail e tente de novo daqui a pouco.
Não sabemos se chegou. Verifique a sua internet ou escreva-nos por e-mail.
Todas as versões do Kotha, a mais nova primeiro.
Gemini AI atualizado para Gemini 3.5 Flash Lite com fallback automático, corrigido o erro 403 nas atualizações e adicionado envio de erros em 1 clique.
Melhor reconhecimento de comandos de voz no Google Speech para Enviar/Enter e Parar, inclusive logo após pontuação.
Adicionado o modo mãos-livres por palavra de ativação: diga “Hey Kotha” ou “Kotha on” para começar sem pressionar Alt+Space, e “Kotha off” ou “Kotha stop” para parar.
Adicionado um cartão dedicado de Atualizações nas Configurações com botão Atualizar, verificação na barra de menus, verificações automáticas a cada 6 horas e download/abertura do instalador em 1 clique.
Versões macOS devidamente assinadas para atualizações automáticas contínuas de versões anteriores, uma barra flutuante totalmente sem bordas no macOS e um verificador de atualizações integrado.
Reconstruído nativamente em Rust (5 MB, 24 MB de RAM) com comandos de voz sem usar as mãos (Kotha stop, Kotha open, Send now, Undo last), interface em 11 idiomas, IA gratuita opcional Groq/Gemini para mais de 100 idiomas e 4.208 palavras em inglês no app e no Chrome.
Sem travamentos silenciosos: o Kotha se recupera automaticamente se o Chrome ouvir sua voz sem retornar texto e para em até 3 segundos.
A barra se move com sua voz, Esc encerra o ditado e você escolhe seu atalho. O site tem ajuda para cada dispositivo.
O Kotha não para mais no meio quando o Mac fecha o Chrome ou a internet falha por um instante. O aplicativo tem uma janela com configurações, ajuda e sua versão.
Uma janela cuida das permissões. Depois o Kotha espera na barra de menus ou ao lado do relógio, suas palavras aparecem no alto da tela, e ele pode abrir junto com o computador.
O aplicativo se atualiza sozinho no Windows e no Mac. No Linux ele também digita sozinho, e o código é aberto sob a licença MIT.
O primeiro aplicativo de computador, para Mac, Windows e Linux. O microfone pode ser arrastado para qualquer lugar.
Palavras em inglês dentro de uma frase em bengali saem em inglês, e o banglish é escrito como as pessoas escrevem.
Cada idioma tem seus próprios sinais, o Kotha começa no idioma principal do seu país e os atalhos funcionam sem mouse.
A extensão do Chrome: clique no microfone, fale, e suas palavras são digitadas.

it
Scegli dove usi Kotha e poi il problema che vedi.
L’app
L’estensione
Prova prima questo
Apri un sito qualsiasi per controllare internet. A Kotha serve per sentirti.
Chiudi Kotha e riaprilo. In Chrome, ricarica la pagina.
Nell’app apri *Settings…* e *Permissions*. Tutto deve avere una spunta verde.
Ancora non funziona?
Dicci cosa succede. Leggiamo ogni segnalazione e rispondiamo per email.
{D}: risolvere i problemi con Kotha
Installazione e apertura
Ascolto
Scrittura
Scorciatoia e aggiornamenti
Il Mac non ha potuto verificare Kotha
Il Mac dice che l’app non è supportata
Hai il file per l’altro chip. Guarda il chip in *About This Mac* nel menu Apple e scarica il file giusto.
Non trovo Kotha dopo averlo aperto
Aspetta nella barra dei menu in alto, non nel Dock. Se la tacca della fotocamera lo copre, riapri Kotha da *Applications*.
Il Mac chiude il Chrome con cui Kotha ascolta. Apri *System Settings*, *General*, *Login Items & Extensions* e attiva *Google Chrome* sotto *App Background Activity*.
Installa Google Chrome o Microsoft Edge. Safari, Chromium e il Chrome di Flatpak non funzionano.
Apri *System Settings*, *Privacy & Security*, *Microphone* e attiva Kotha. Poi chiudi Kotha e riaprilo.
Ricollega il microfono. Nelle impostazioni audio deve essere scelto come ingresso il microfono giusto, non disattivato.
Chiudi chiamate e registratori come Zoom, Meet, Teams o OBS, poi riavvia Kotha.
Controlla internet. Se funziona, spegni la VPN o prova un’altra rete: alcuni uffici e scuole bloccano il servizio vocale.
Succede soprattutto sui computer gestiti da un ufficio o una scuola. Chiedi a chi se ne occupa di consentire il riconoscimento vocale in Chrome.
Riavvia il computer. Se non cambia, apri Chrome, lascia che finisca di aggiornarsi e riprova.
Dopo un minuto senza parole Kotha spegne il microfono. Riavvialo con la scorciatoia.
Le barre verdi non si muovono
Le animazioni sono disattivate sul tuo computer. Tutto il resto funziona come sempre.
Fai clic sull’icona di Kotha e apri *Settings…*, *Permissions*. Premi *Allow* accanto alla scrittura. Se Kotha è già attivo nell’elenco del Mac, rimuovilo da lì e consentilo di nuovo.
Controlla prima la lingua. Poi di’ frasi intere a ritmo normale, vicino al microfono. Nomi e numeri sono i più difficili, quindi rileggili.
Probabilmente un’altra app usa gli stessi tasti. Fai clic sull’icona di Kotha, apri *Settings…*, premi *Change* accanto alla scorciatoia e scegline altri.
Fai clic sull’icona di Kotha, scegli *About* e premi *Check for updates*. Se non riesce, scarica la versione più recente e installala sopra. Le impostazioni restano.
Questo Windows blocca ogni app senza certificato a pagamento, e non si può consentirne una sola. Lascia attiva la protezione e usa Kotha per Chrome.
L’antivirus elimina il file
Controlla di averlo scaricato da kotha.softnove.com. Non spegnere l’antivirus. Segnalacelo e intanto usa Kotha per Chrome.
Aspetta accanto all’orologio. Fai clic sulla freccia *^* per vedere le icone nascoste, o riapri Kotha dal menu Start.
Apri *Settings*, *Privacy & security*, *Microphone* e attiva *Microphone access* e *Let desktop apps access your microphone*.
Fai prima clic nel testo, così il cursore lampeggia lì. Se succede in un solo programma, forse è avviato come amministratore. Aprilo normalmente.
Windows può usare {Alt} {Shift} per cambiare tastiera.
Il file .deb non si apre
Apri un terminale nella cartella del file ed esegui ~sudo apt install ./Kotha-linux.deb~. È per Ubuntu, Debian e Mint su computer Intel o AMD a 64 bit.
Alcuni desktop la nascondono finché non aggiungi l’estensione *AppIndicator and KStatusNotifierItem Support*. Riaprendo Kotha dal menu delle app compare la sua finestra.
Se hai rifiutato, chiudi Kotha e riaprilo: te lo chiederà di nuovo.
Il tuo desktop non lascia scrivere Kotha, quindi incolla le parole con {Ctrl} {V}. Sui sistemi più vecchi (X11), controlla che ~xdotool~ sia installato.
Nel terminale non compare nulla
I terminali non incollano con {Ctrl} {V}. Detta in un editor di testo e copia.
Sui sistemi recenti (Wayland), aggiungi nelle impostazioni della tastiera una scorciatoia che esegue ~kotha-desktop --toggle~. Va bene anche il pulsante *Stop* sulla barra.
Chiede la mia password per aggiornare
La chiede il tuo sistema, perché solo un amministratore può installare app. Kotha non vede la password.
Decomprimi prima *kotha.zip*. Poi scegli *Load unpacked* e la cartella che contiene *manifest.json*.
Kotha è sparito o è disattivato
Apri ~chrome://extensions~ e tieni attivo *Developer mode*. Se la cartella è stata spostata o eliminata, decomprimila di nuovo e scegli *Load unpacked*.
L’estensione non si aggiorna da sola. Scarica il nuovo file, sostituisci il contenuto della cartella e premi il pulsante di ricarica sulla scheda di Kotha in ~chrome://extensions~.
Nessun microfono sulla casella di testo
Ricarica la pagina. I campi password e le pagine di Chrome non hanno mai il microfono.
Il microfono copre qualcosa
Trascinalo altrove. Kotha ricorda la posizione su ogni sito.
Premi *Allow microphone* nella barra e scegli *Allow*. Se Chrome non chiede, apri ~chrome://settings/content/microphone~ e togli Kotha dall’elenco dei bloccati.
Usa Google Chrome. Brave e altri browser non hanno il suo servizio vocale.
Si ferma quando cambio scheda
È voluto, così il microfono non resta mai acceso in una scheda che non vedi. Per parlare passando da una finestra all’altra, usa l’app desktop.
Un’estensione non può scrivere in Google Docs. Premi *Copy* e incolla, o usa l’app desktop.
{Ctrl} due volte funziona solo in una casella di testo. Imposta l’altra scorciatoia in ~chrome://extensions/shortcuts~.
Dicci cosa non va, così possiamo sistemarlo. Non serve un account. Rispondiamo per email, di solito entro un giorno lavorativo.
Dove usi Kotha?
Scegli
Qual è il problema?
Non si installa o non si apre
Non mi sente
Si ferma da solo
Le parole non arrivano nel mio programma
Parole o segni sbagliati
La scorciatoia non funziona
Non si aggiorna
Altro
Dettagli di Kotha (se li hai)
Nell’app apri *Help*, premi *Copy details* e incolla qui. Contiene la versione di Kotha e del computer, e nulla di ciò che hai dettato.
Cosa hai fatto, e cosa è successo?
Invia segnalazione
Scrivi una recensione
Dicci cosa funziona e cosa no. Non serve un account e non mostriamo mai la tua email.
Come ti trovi con Kotha?
{N} su 5
Potete mostrare il mio nome e la mia recensione su questo sito.
La tua recensione
Invia recensione
Come scrivere con la voce
Tre modi gratuiti per scrivere parlando: in Google Docs, in ogni programma con Kotha e su un telefono Android.
In Google Docs
Apri un documento su docs.google.com in Chrome.
Scegli *Tools*, poi *Voice typing*, oppure premi {Ctrl} {Shift} {S}.
Scegli la tua lingua sopra il microfono, clicca sul microfono e parla.
Funziona solo in Google Docs. Per usare il testo in una chat o in un’email, copialo.
In ogni casella di testo o programma
Kotha è gratuito. L’estensione per Chrome mette un microfono sulla casella di testo che usi, e l’app scrive in ogni programma del computer.
Su un telefono Android
Installa Gboard da Google Play se il telefono non ce l’ha e sceglilo come tastiera.
Nelle impostazioni di Gboard apri *Languages* e aggiungi la tua lingua.
Apri un’app, scegli quella lingua sulla tastiera, tocca il microfono e parla.
Se non funziona
Controlla che il browser o l’app possa usare il microfono e che nessun altro programma lo stia usando.
Controlla che la lingua scelta sia quella che parli.
Pronuncia frasi intere vicino al microfono e controlla la connessione a internet.
Rileggi il testo prima di inviarlo. Nomi e numeri sono gli errori più frequenti.
Invio in corso…
Messaggio ricevuto. Grazie!
Invio non riuscito. Controlla il tuo indirizzo email e riprova tra poco.
Non sappiamo se è arrivato. Controlla la connessione a internet o scrivici un’email.
Tutte le versioni di Kotha, dalla più recente.
Aggiornato Gemini AI a Gemini 3.5 Flash Lite con fallback automatico, risolto l’errore 403 negli aggiornamenti e aggiunto il report errori in 1 clic.
Riconoscimento migliorato dei comandi vocali Google Speech per Invia/Invio e Stop, anche subito dopo la punteggiatura.
Aggiunta la modalità standby a mani libere con parola di attivazione: pronuncia “Hey Kotha” o “Kotha on” per iniziare senza premere Alt+Space, e “Kotha off” o “Kotha stop” per fermarti.
Aggiunta una scheda dedicata agli aggiornamenti nelle Impostazioni con pulsante Aggiorna, controllo dalla barra dei menu, controlli automatici ogni 6 ore e download e apertura in 1 clic.
Build macOS firmate correttamente per aggiornamenti automatici fluidi dalle versioni precedenti, una barra mobile completamente senza bordi su macOS e un controllo aggiornamenti integrato.
Riscritta nativamente in Rust (5 MB, 24 MB di RAM) con comandi vocali a mani libere (Kotha stop, Kotha open, Send now, Undo last), interfaccia in 11 lingue, IA gratuita opzionale Groq/Gemini per oltre 100 lingue e 4.208 parole inglesi sincronizzate su desktop e Chrome.
Niente più blocchi silenziosi: Kotha si riavvia automaticamente se Chrome sente la voce senza restituire parole e si ferma in 3 secondi.
La barra si muove con la tua voce, Esc ferma la dettatura e scegli tu la scorciatoia. Il sito ha un aiuto per ogni dispositivo.
Kotha non si ferma più a metà quando il Mac chiude Chrome o internet cade per un attimo. L’app ha una finestra con impostazioni, aiuto e versione.
Una sola finestra raccoglie i permessi. Poi Kotha aspetta nella barra dei menu o accanto all’orologio, le parole appaiono in alto sullo schermo, e può aprirsi all’avvio del computer.
L’app desktop si aggiorna da sola su Windows e Mac. Anche su Linux scrive da sola, e il codice è aperto con licenza MIT.
La prima app desktop, per Mac, Windows e Linux. Il microfono si può trascinare ovunque.
Le parole inglesi in una frase bengalese vengono scritte in inglese, e il banglish come lo scrive la gente.
Ogni lingua ha i suoi segni, Kotha parte nella lingua principale del tuo Paese e le scorciatoie funzionano senza mouse.
L’estensione per Chrome: fai clic sul microfono, parla, e le tue parole vengono scritte.

nl
Kies waar je Kotha gebruikt en daarna het probleem dat je ziet.
De app
De extensie
Probeer dit eerst
Open een website om je internet te controleren. Kotha heeft het nodig om je te horen.
Sluit Kotha en open het opnieuw. Vernieuw in Chrome de pagina.
Open in de app *Settings…* en *Permissions*. Overal hoort een groen vinkje te staan.
Werkt het nog niet?
Vertel ons wat er gebeurt. We lezen elke melding en antwoorden per e-mail.
{D}: problemen met Kotha oplossen
Installeren en openen
Luisteren
Typen
Sneltoets en updates
De Mac kon Kotha niet controleren
De Mac zegt dat de app niet wordt ondersteund
Je hebt het bestand voor de andere chip. Kijk bij *About This Mac* in het Apple-menu welke chip je hebt en download het juiste bestand.
Ik vind Kotha niet na het openen
Het wacht bovenin de menubalk, niet in het Dock. Verbergt de camera-inkeping het, open Kotha dan opnieuw vanuit *Applications*.
De Mac sluit de Chrome waarmee Kotha luistert. Open *System Settings*, *General*, *Login Items & Extensions* en zet *Google Chrome* aan bij *App Background Activity*.
Installeer Google Chrome of Microsoft Edge. Safari, Chromium en Chrome uit Flatpak werken niet.
Open *System Settings*, *Privacy & Security*, *Microphone* en zet Kotha aan. Sluit Kotha daarna en open het opnieuw.
Sluit de microfoon opnieuw aan. In de geluidsinstellingen moet de juiste microfoon als invoer gekozen zijn en niet gedempt staan.
Sluit gesprekken en opnameprogramma’s zoals Zoom, Meet, Teams of OBS en start Kotha opnieuw.
Controleer je internet. Werkt het, zet dan je VPN uit of probeer een ander netwerk: sommige kantoren en scholen blokkeren de spraakdienst.
Dit gebeurt vooral op computers die een kantoor of school beheert. Vraag de beheerder om spraakherkenning in Chrome toe te staan.
Start de computer opnieuw. Blijft het zo, open dan Chrome, laat het bijwerken en probeer het nog eens.
Na een minuut zonder woorden zet Kotha de microfoon uit. Start hem weer met de sneltoets.
De groene balkjes bewegen niet
Animaties staan uit op je computer. Al het andere werkt gewoon.
Klik op het Kotha-pictogram en open *Settings…*, *Permissions*. Druk op *Allow* naast typen. Staat Kotha al aan in de lijst van de Mac, verwijder het daar en sta het opnieuw toe.
Controleer eerst de taal. Spreek dan hele zinnen in een normaal tempo, dicht bij de microfoon. Namen en getallen gaan het vaakst mis, dus lees die na.
Waarschijnlijk gebruikt een andere app dezelfde toetsen. Klik op het Kotha-pictogram, open *Settings…*, druk op *Change* naast de sneltoets en kies andere.
Klik op het Kotha-pictogram, kies *About* en druk op *Check for updates*. Lukt dat niet, download dan de nieuwste versie en installeer die eroverheen. Je instellingen blijven.
Deze Windows blokkeert elke app zonder betaald certificaat, en één app apart toestaan kan niet. Laat die beveiliging aan en gebruik Kotha voor Chrome.
De virusscanner verwijdert het bestand
Controleer of je het van kotha.softnove.com hebt gedownload. Zet de virusscanner niet uit. Meld het ons en gebruik zolang Kotha voor Chrome.
Het wacht naast de klok. Klik daar op het pijltje *^* om verborgen pictogrammen te zien, of open Kotha opnieuw vanuit het Startmenu.
Open *Settings*, *Privacy & security*, *Microphone* en zet *Microphone access* en *Let desktop apps access your microphone* aan.
Klik eerst in de tekst, zodat de cursor daar knippert. Gebeurt het maar in één programma, dan draait dat misschien als administrator. Open het gewoon.
Windows kan {Alt} {Shift} gebruiken om van toetsenbord te wisselen.
Het .deb-bestand gaat niet open
Open een terminal in de map van het bestand en voer ~sudo apt install ./Kotha-linux.deb~ uit. Het is voor Ubuntu, Debian en Mint op een 64-bits Intel- of AMD-computer.
Sommige bureaubladen verbergen het tot je de extensie *AppIndicator and KStatusNotifierItem Support* toevoegt. Open je Kotha opnieuw via het app-menu, dan zie je het venster.
Heb je geweigerd, sluit Kotha dan en open het opnieuw, dan wordt het nog eens gevraagd.
Je bureaublad laat Kotha niet typen, dus plak de woorden met {Ctrl} {V}. Controleer op oudere systemen (X11) of ~xdotool~ is geïnstalleerd.
In de terminal verschijnt niets
Terminals plakken niet met {Ctrl} {V}. Dicteer in een teksteditor en kopieer het.
Voeg op nieuwere systemen (Wayland) bij de toetsenbordinstellingen een sneltoets toe die ~kotha-desktop --toggle~ uitvoert. De knop *Stop* op de balk werkt ook.
Bij het bijwerken wordt om mijn wachtwoord gevraagd
Dat vraagt je eigen systeem, omdat alleen een beheerder apps mag installeren. Kotha ziet het wachtwoord niet.
Pak eerst *kotha.zip* uit. Kies dan *Load unpacked* en de map waarin *manifest.json* staat.
Kotha is verdwenen of staat uit
Open ~chrome://extensions~ en houd *Developer mode* aan. Is de map verplaatst of verwijderd, pak die dan opnieuw uit en kies *Load unpacked*.
De extensie werkt zichzelf niet bij. Download het nieuwe bestand, vervang wat in de map staat en druk op de herlaadknop op de kaart van Kotha in ~chrome://extensions~.
Er verschijnt geen microfoon bij het tekstvak
Vernieuw de pagina. Wachtwoordvelden en de eigen pagina’s van Chrome krijgen nooit een microfoon.
De microfoon bedekt iets
Sleep hem naar een andere plek. Kotha onthoudt de plek op elke site.
Druk op *Allow microphone* in de balk en kies *Allow*. Vraagt Chrome niets, open dan ~chrome://settings/content/microphone~ en haal Kotha uit de geblokkeerde lijst.
Gebruik Google Chrome. Brave en sommige andere browsers hebben die spraakdienst niet.
Het stopt als ik van tabblad wissel
Dat is expres, zodat de microfoon nooit aanblijft in een tabblad dat je niet ziet. Wil je praten terwijl je van venster wisselt, gebruik dan de desktop-app.
Een extensie kan niet typen in Google Docs. Druk op *Copy* en plak, of gebruik de desktop-app.
Twee keer {Ctrl} werkt alleen in een tekstvak. Stel de andere sneltoets in bij ~chrome://extensions/shortcuts~.
Vertel ons wat er misgaat, dan kunnen we het oplossen. Je hebt geen account nodig. We antwoorden per e-mail, meestal binnen een werkdag.
Waar gebruik je Kotha?
Kies
Wat is het probleem?
Het installeert of opent niet
Het hoort me niet
Het stopt vanzelf
De woorden komen niet in mijn programma
Woorden of tekens zijn fout
De sneltoets werkt niet
Het werkt zichzelf niet bij
Iets anders
Kotha-gegevens (als je ze hebt)
Open in de app *Help*, druk op *Copy details* en plak het hier. Er staat de versie van Kotha en je computer in, en niets van wat je dicteerde.
Wat deed je, en wat gebeurde er?
Melding versturen
Schrijf een review
Vertel ons wat werkt en wat niet. Je hebt geen account nodig en we tonen je e-mail nooit.
Hoe vind je Kotha?
{N} van 5
Jullie mogen mijn naam en review op deze site tonen.
Je review
Review versturen
Typen met je stem
Drie gratis manieren om te typen door te praten: in Google Docs, in elk programma met Kotha en op een Android-telefoon.
In Google Docs
Open in Chrome een document op docs.google.com.
Kies *Tools* en dan *Voice typing*, of druk op {Ctrl} {Shift} {S}.
Kies boven de microfoon je taal, klik op de microfoon en praat.
Dit werkt alleen in Google Docs. Voor een chat of e-mail moet je de tekst kopiëren.
In elk tekstvak en programma
Kotha is gratis. De Chrome-extensie zet een microfoon bij het tekstvak dat je gebruikt, en de app typt in elk programma op je computer.
Op een Android-telefoon
Installeer Gboard uit Google Play als je telefoon het niet heeft en kies het als toetsenbord.
Open in de instellingen van Gboard *Languages* en voeg je taal toe.
Open een app, kies die taal op het toetsenbord, tik op de microfoon en praat.
Als het niet werkt
Controleer of de browser of app de microfoon mag gebruiken en of geen ander programma hem gebruikt.
Controleer of de gekozen taal de taal is die je spreekt.
Spreek hele zinnen dicht bij de microfoon en controleer je internet.
Lees de tekst een keer voordat je hem verstuurt. Namen en getallen gaan het vaakst fout.
Verzenden…
Bericht ontvangen. Bedankt!
Verzenden lukt niet. Controleer je e-mailadres en probeer het zo nog eens.
Niet duidelijk of het is aangekomen. Controleer je internet of stuur ons een e-mail.
Alle versies van Kotha, de nieuwste eerst.
Gemini AI bijgewerkt naar Gemini 3.5 Flash Lite met automatische fallback, 403-fout bij updates verholpen en foutmeldingen met 1 klik toegevoegd.
Verbeterde herkenning van spraakopdrachten in Google Speech voor Verzenden/Enter en Stop, ook direct na leestekens.
Handsfree wekwoord-standby toegevoegd: zeg “Hey Kotha” of “Kotha on” om te starten zonder Alt+Space, en “Kotha off” of “Kotha stop” om te stoppen.
Een speciale kaart voor software-updates toegevoegd in Instellingen met vernieuwknop, menubalkcontrole, automatische controles elke 6 uur en 1-klik downloaden en openen.
Correct ondertekende macOS-builds voor soepele automatische updates vanaf oudere versies, een volledig randloze zwevende microfoonbalk op macOS en een ingebouwde updatecontrole.
Volledig nieuw gebouwd in Rust (5 MB, 24 MB RAM) met handsfree spraakopdrachten (Kotha stop, Kotha open, Send now, Undo last), interface in 11 talen, optionele gratis Groq/Gemini-AI voor 100+ talen en 4.208 Engelse woorden voor desktop en Chrome.
Geen stille vastlopers meer: Kotha herstelt automatisch als Chrome spraak hoort maar geen tekst teruggeeft, en stopt binnen 3 seconden.
De balk beweegt met je stem, Esc stopt het dicteren en je kiest je eigen sneltoets. De website heeft hulp voor elk apparaat.
Kotha stopt niet meer halverwege als de Mac Chrome sluit of het internet even wegvalt. De app heeft een venster voor instellingen, hulp en je versie.
Eén venster regelt de toestemmingen. Daarna wacht Kotha in de menubalk of naast de klok, staan je woorden bovenaan het scherm, en kan het met de computer opstarten.
De desktop-app werkt zichzelf bij op Windows en Mac. Ook Linux typt vanzelf, en de code is open onder de MIT-licentie.
De eerste desktop-app, voor Mac, Windows en Linux. Je kunt de microfoon overal naartoe slepen.
Engelse woorden in een Bengaalse zin worden in het Engels getypt, en Banglish zoals mensen het schrijven.
Elke taal krijgt haar eigen tekens, Kotha begint in de hoofdtaal van je land en sneltoetsen werken zonder muis.
De Chrome-extensie: klik op de microfoon, spreek, en je woorden worden getypt.

sv
Välj var du använder Kotha och sedan problemet du ser.
Appen
Tillägget
Prova detta först
Öppna en webbplats för att kontrollera ditt internet. Kotha behöver det för att höra dig.
Avsluta Kotha och öppna det igen. Ladda om sidan i Chrome.
Öppna *Settings…* och *Permissions* i appen. Allt där ska ha en grön bock.
Fungerar det fortfarande inte?
Berätta vad som händer. Vi läser varje rapport och svarar via mejl.
{D}: lös problem med Kotha
Installera och öppna
Lyssna
Skriva
Kortkommando och uppdateringar
Mac kunde inte verifiera Kotha
Mac säger att appen inte stöds
Du har filen för det andra chippet. Se efter vilket chip du har under *About This Mac* i Apple-menyn och ladda ner rätt fil.
Jag hittar inte Kotha efter att ha öppnat det
Det väntar i menyraden högst upp, inte i Dock. Om kamerans utskärning döljer det öppnar du Kotha igen från *Applications*.
Mac stänger den Chrome som Kotha lyssnar genom. Öppna *System Settings*, *General*, *Login Items & Extensions* och slå på *Google Chrome* under *App Background Activity*.
Installera Google Chrome eller Microsoft Edge. Safari, Chromium och Chrome från Flatpak fungerar inte.
Öppna *System Settings*, *Privacy & Security*, *Microphone* och slå på Kotha. Avsluta sedan Kotha och öppna det igen.
Anslut mikrofonen igen. I ljudinställningarna ska rätt mikrofon vara vald som ingång och inte vara avstängd.
Stäng samtal och inspelare som Zoom, Meet, Teams eller OBS och starta Kotha igen.
Kontrollera ditt internet. Om det fungerar, stäng av VPN eller prova ett annat nät: vissa kontor och skolor blockerar taltjänsten.
Det händer mest på datorer som sköts av ett kontor eller en skola. Be den ansvariga att tillåta taligenkänning i Chrome.
Starta om datorn. Om det är likadant öppnar du Chrome, låter det uppdatera klart och försöker igen.
Efter en minut utan ord stänger Kotha av mikrofonen. Starta den igen med kortkommandot.
De gröna staplarna rör sig inte
Animationer är avstängda på din dator. Allt annat fungerar som vanligt.
Klicka på Kothas ikon och öppna *Settings…*, *Permissions*. Tryck på *Allow* bredvid skrivning. Om Kotha redan är på i Macs lista tar du bort det där och tillåter det igen.
Kontrollera språket först. Tala sedan hela meningar i normal takt, nära mikrofonen. Namn och siffror blir oftast fel, så läs igenom dem.
Troligen använder en annan app samma tangenter. Klicka på Kothas ikon, öppna *Settings…*, tryck på *Change* bredvid kortkommandot och välj andra.
Klicka på Kothas ikon, välj *About* och tryck på *Check for updates*. Om det misslyckas laddar du ner den senaste versionen och installerar den över den gamla. Dina inställningar blir kvar.
Den här Windows blockerar alla appar utan betalt certifikat, och man kan inte tillåta bara en. Låt skyddet vara på och använd Kotha för Chrome.
Antivirusprogrammet tar bort filen
Kontrollera att du laddade ner den från kotha.softnove.com. Stäng inte av antivirusprogrammet. Rapportera det till oss och använd Kotha för Chrome så länge.
Det väntar bredvid klockan. Klicka på pilen *^* där för att se dolda ikoner, eller öppna Kotha igen från Startmenyn.
Öppna *Settings*, *Privacy & security*, *Microphone* och slå på *Microphone access* och *Let desktop apps access your microphone*.
Klicka först i texten så att markören blinkar där. Om det bara gäller ett program körs det kanske som administratör. Öppna det på vanligt sätt.
Windows kan använda {Alt} {Shift} för att byta tangentbord.
Filen .deb går inte att öppna
Öppna en terminal i filens mapp och kör ~sudo apt install ./Kotha-linux.deb~. Den är för Ubuntu, Debian och Mint på en 64-bitars Intel- eller AMD-dator.
Vissa skrivbord döljer den tills du lägger till tillägget *AppIndicator and KStatusNotifierItem Support*. Öppnar du Kotha igen från appmenyn visas dess fönster.
Om du nekade avslutar du Kotha och öppnar det igen, så frågas du en gång till.
Ditt skrivbord låter inte Kotha skriva, så klistra in orden med {Ctrl} {V}. På äldre system (X11) kontrollerar du att ~xdotool~ är installerat.
Inget syns i terminalen
Terminaler klistrar inte in med {Ctrl} {V}. Diktera i en textredigerare och kopiera.
På nyare system (Wayland) lägger du till ett kortkommando i tangentbordsinställningarna som kör ~kotha-desktop --toggle~. Knappen *Stop* på raden fungerar också.
Den ber om mitt lösenord vid uppdatering
Det är ditt eget system som frågar, eftersom bara en administratör får installera appar. Kotha ser inte lösenordet.
Packa först upp *kotha.zip*. Välj sedan *Load unpacked* och mappen där filen *manifest.json* finns.
Kotha har försvunnit eller är avstängt
Öppna ~chrome://extensions~ och låt *Developer mode* vara på. Om mappen har flyttats eller tagits bort packar du upp den igen och väljer *Load unpacked*.
Tillägget uppdaterar sig inte självt. Ladda ner den nya filen, ersätt det som finns i mappen och tryck på omladdningsknappen på Kothas kort i ~chrome://extensions~.
Ingen mikrofon visas på textrutan
Ladda om sidan. Lösenordsfält och Chromes egna sidor får aldrig någon mikrofon.
Mikrofonen täcker något
Dra den till en annan plats. Kotha minns platsen på varje webbplats.
Tryck på *Allow microphone* i raden och välj *Allow*. Om Chrome inte frågar öppnar du ~chrome://settings/content/microphone~ och tar bort Kotha från listan över blockerade.
Använd Google Chrome. Brave och vissa andra webbläsare saknar dess taltjänst.
Det slutar när jag byter flik
Det är med avsikt, så att mikrofonen aldrig är på i en flik du inte ser. Vill du tala medan du byter fönster använder du skrivbordsappen.
Ett tillägg kan inte skriva i Google Docs. Tryck på *Copy* och klistra in, eller använd skrivbordsappen.
{Ctrl} två gånger fungerar bara i en textruta. Ställ in det andra kortkommandot i ~chrome://extensions/shortcuts~.
Berätta vad som är fel så att vi kan rätta det. Inget konto behövs. Vi svarar via mejl, oftast inom en arbetsdag.
Var använder du Kotha?
Välj
Vad är problemet?
Det går inte att installera eller öppna
Det hör mig inte
Det slutar av sig självt
Orden hamnar inte i mitt program
Ord eller tecken är fel
Kortkommandot fungerar inte
Det uppdateras inte
Något annat
Kothas uppgifter (om du har dem)
Öppna *Help* i appen, tryck på *Copy details* och klistra in här. Där står versionen av Kotha och din dator, och inget du har dikterat.
Vad gjorde du, och vad hände?
Skicka rapport
Skriv ett omdöme
Berätta vad som fungerar och inte. Du behöver inget konto, och vi visar aldrig din e-post.
Vad tycker du om Kotha?
{N} av 5
Ni får visa mitt namn och omdöme på den här webbplatsen.
Ditt omdöme
Skicka omdöme
Så skriver du med rösten
Tre gratis sätt att skriva genom att tala: i Google Docs, i alla program med Kotha och på en Android-telefon.
I Google Docs
Öppna ett dokument på docs.google.com i Chrome.
Välj *Tools* och sedan *Voice typing*, eller tryck på {Ctrl} {Shift} {S}.
Välj ditt språk ovanför mikrofonen, klicka på mikrofonen och tala.
Det fungerar bara i Google Docs. Till en chatt eller ett mejl får du kopiera texten.
I alla textrutor och program
Kotha är gratis. Chrome-tillägget sätter en mikrofon på textrutan du använder, och appen skriver i alla program på datorn.
På en Android-telefon
Installera Gboard från Google Play om telefonen saknar det och välj det som tangentbord.
Öppna *Languages* i inställningarna för Gboard och lägg till ditt språk.
Öppna en app, välj språket på tangentbordet, tryck på mikrofonen och tala.
Om det inte fungerar
Kontrollera att webbläsaren eller appen får använda mikrofonen och att inget annat program använder den.
Kontrollera att det valda språket är det du talar.
Tala i hela meningar nära mikrofonen och kontrollera ditt internet.
Läs texten en gång innan du skickar den. Namn och siffror blir oftast fel.
Skickar…
Meddelandet har kommit fram. Tack!
Det gick inte att skicka. Kontrollera din e-postadress och försök igen om en stund.
Det är oklart om det kom fram. Kontrollera ditt internet eller mejla oss.
Alla versioner av Kotha, den nyaste först.
Uppgraderade Gemini AI till Gemini 3.5 Flash Lite med automatisk reserv, tog bort 403-fel vid uppdateringar och lade till felrapportering med 1 klick.
Förbättrad igenkänning av röstkommandon i Google Speech för Skicka/Enter och Stopp, även direkt efter skiljetecken.
Lade till handsfree väckningsord i vänteläge: säg ”Hey Kotha” eller ”Kotha on” för att börja utan Alt+Space, och ”Kotha off” eller ”Kotha stop” för att stoppa.
Lade till ett särskilt uppdateringskort i Inställningar med uppdateringsknapp, menyradskontroll, automatiska kontroller var 6:e timme och 1-klicksnedladdning och öppning.
Korrekt signerade macOS-byggen för smidiga automatiska uppdateringar från äldre versioner, en helt kantlös flytande mikrofonrad på macOS och en inbyggd uppdateringskontroll.
Ombyggd i Rust (5 MB, 24 MB RAM) med röstkommandon (Kotha stop, Kotha open, Send now, Undo last), gränssnitt på 11 språk, valfri gratis Groq/Gemini-AI för över 100 språk och 4 208 engelska ord i både appen och Chrome.
Inga fler tysta frysningar: Kotha startar automatiskt om ifall Chrome hör tal utan att skicka tillbaka text och stannar rent inom 3 sekunder.
Raden rör sig med din röst, Esc stoppar dikteringen och du väljer ditt eget kortkommando. Webbplatsen har hjälp för varje enhet.
Kotha stannar inte längre halvvägs när Mac stänger Chrome eller internet bryts en stund. Appen har ett fönster för inställningar, hjälp och din version.
Ett fönster ordnar behörigheterna. Sedan väntar Kotha i menyraden eller bredvid klockan, dina ord syns högst upp på skärmen, och det kan starta med datorn.
Skrivbordsappen uppdaterar sig själv på Windows och Mac. Även Linux skriver på egen hand, och koden är öppen under MIT-licensen.
Den första skrivbordsappen, för Mac, Windows och Linux. Mikrofonen kan dras vart som helst.
Engelska ord i en bengalisk mening skrivs på engelska, och banglish så som folk skriver det.
Varje språk får sina egna tecken, Kotha börjar på huvudspråket i ditt land och kortkommandon fungerar utan mus.
Chrome-tillägget: klicka på mikrofonen, tala, och dina ord skrivs.

pl
Wybierz, gdzie używasz Kotha, a potem problem, który widzisz.
Aplikacja
Rozszerzenie
Najpierw spróbuj tego
Otwórz dowolną stronę, aby sprawdzić internet. Kotha potrzebuje go, by cię słyszeć.
Zamknij Kotha i otwórz ponownie. W Chrome odśwież stronę.
W aplikacji otwórz *Settings…* i *Permissions*. Wszystko powinno mieć zielony znaczek.
Nadal nie działa?
Napisz, co się dzieje. Czytamy każde zgłoszenie i odpowiadamy mailem.
{D}: rozwiąż problemy z Kotha
Instalacja i otwieranie
Słuchanie
Pisanie
Skrót i aktualizacje
Mac nie mógł zweryfikować Kotha
Mac twierdzi, że aplikacja nie jest obsługiwana
Masz plik dla innego układu. Sprawdź układ w *About This Mac* w menu Apple i pobierz właściwy plik.
Nie mogę znaleźć Kotha po otwarciu
Czeka na pasku menu u góry, nie w Docku. Jeśli zasłania ją wycięcie kamery, otwórz Kotha ponownie z *Applications*.
Mac zamyka Chrome, przez który słucha Kotha. Otwórz *System Settings*, *General*, *Login Items & Extensions* i włącz *Google Chrome* w *App Background Activity*.
Zainstaluj Google Chrome lub Microsoft Edge. Safari, Chromium i Chrome z Flatpaka nie działają.
Otwórz *System Settings*, *Privacy & Security*, *Microphone* i włącz Kotha. Potem zamknij Kotha i otwórz ponownie.
Podłącz mikrofon jeszcze raz. W ustawieniach dźwięku właściwy mikrofon musi być wybrany jako wejście i nie może być wyciszony.
Zamknij rozmowy i nagrywanie, np. Zoom, Meet, Teams lub OBS, i uruchom Kotha ponownie.
Sprawdź internet. Jeśli działa, wyłącz VPN lub spróbuj innej sieci: niektóre biura i szkoły blokują usługę mowy.
Zdarza się to głównie na komputerach zarządzanych przez biuro lub szkołę. Poproś opiekuna komputera o zezwolenie na rozpoznawanie mowy w Chrome.
Uruchom komputer ponownie. Jeśli to nie pomoże, otwórz Chrome, poczekaj na koniec aktualizacji i spróbuj znowu.
Po minucie bez słów Kotha wyłącza mikrofon. Włącz go ponownie skrótem.
Zielone słupki się nie ruszają
Animacje są wyłączone na twoim komputerze. Cała reszta działa normalnie.
Kliknij ikonę Kotha i otwórz *Settings…*, *Permissions*. Naciśnij *Allow* obok pisania. Jeśli Kotha jest już włączona na liście Maca, usuń ją tam i zezwól ponownie.
Najpierw sprawdź język. Potem mów pełnymi zdaniami w normalnym tempie, blisko mikrofonu. Najczęściej mylą się imiona i liczby, więc je przeczytaj.
Pewnie inna aplikacja używa tych samych klawiszy. Kliknij ikonę Kotha, otwórz *Settings…*, naciśnij *Change* obok skrótu i wybierz inne.
Kliknij ikonę Kotha, wybierz *About* i naciśnij *Check for updates*. Jeśli się nie uda, pobierz najnowszą wersję i zainstaluj ją na starej. Ustawienia zostaną.
Ten Windows blokuje każdą aplikację bez płatnego certyfikatu i nie da się zezwolić tylko na jedną. Zostaw tę ochronę włączoną i używaj Kotha dla Chrome.
Antywirus usuwa plik
Sprawdź, czy plik pochodzi z kotha.softnove.com. Nie wyłączaj antywirusa. Zgłoś nam to i na razie używaj Kotha dla Chrome.
Czeka obok zegara. Kliknij tam strzałkę *^*, aby zobaczyć ukryte ikony, lub otwórz Kotha ponownie z menu Start.
Otwórz *Settings*, *Privacy & security*, *Microphone* i włącz *Microphone access* oraz *Let desktop apps access your microphone*.
Najpierw kliknij w tekst, by kursor tam migał. Jeśli dotyczy to jednego programu, może działać jako administrator. Otwórz go zwyczajnie.
Windows może używać {Alt} {Shift} do zmiany klawiatury.
Plik .deb się nie otwiera
Otwórz terminal w folderze pliku i uruchom ~sudo apt install ./Kotha-linux.deb~. Jest dla Ubuntu, Debiana i Minta na 64-bitowym komputerze Intel lub AMD.
Niektóre pulpity ukrywają ikonę, dopóki nie dodasz rozszerzenia *AppIndicator and KStatusNotifierItem Support*. Ponowne otwarcie Kotha z menu aplikacji pokaże jej okno.
Jeśli odmówiono zgody, zamknij Kotha i otwórz ponownie, a pytanie wróci.
Twój pulpit nie pozwala Kotha pisać, więc wklej słowa przez {Ctrl} {V}. W starszych systemach (X11) sprawdź, czy zainstalowano ~xdotool~.
W terminalu nic się nie pojawia
Terminale nie wklejają przez {Ctrl} {V}. Podyktuj w edytorze tekstu i skopiuj.
W nowszych systemach (Wayland) dodaj w ustawieniach klawiatury skrót uruchamiający ~kotha-desktop --toggle~. Działa też przycisk *Stop* na pasku.
Przy aktualizacji prosi o hasło
Pyta twój własny system, bo tylko administrator może instalować aplikacje. Kotha nie widzi hasła.
Najpierw rozpakuj *kotha.zip*. Potem wybierz *Load unpacked* i folder, w którym jest plik *manifest.json*.
Kotha zniknęła lub jest wyłączona
Otwórz ~chrome://extensions~ i zostaw włączony *Developer mode*. Jeśli folder przeniesiono lub usunięto, rozpakuj go ponownie i wybierz *Load unpacked*.
Rozszerzenie nie aktualizuje się samo. Pobierz nowy plik, podmień zawartość folderu i naciśnij przycisk odświeżania na karcie Kotha w ~chrome://extensions~.
Przy polu tekstowym nie ma mikrofonu
Odśwież stronę. Pola haseł i własne strony Chrome nigdy nie mają mikrofonu.
Mikrofon coś zasłania
Przeciągnij go w inne miejsce. Kotha pamięta miejsce na każdej stronie.
Naciśnij *Allow microphone* na pasku i wybierz *Allow*. Jeśli Chrome nie pyta, otwórz ~chrome://settings/content/microphone~ i usuń Kotha z listy zablokowanych.
Używaj Google Chrome. Brave i niektóre inne przeglądarki nie mają jego usługi mowy.
Zatrzymuje się, gdy zmieniam kartę
To celowe, by mikrofon nigdy nie był włączony w karcie, której nie widzisz. Aby mówić, przechodząc między oknami, użyj aplikacji na komputer.
Rozszerzenie nie może pisać w Google Docs. Naciśnij *Copy* i wklej lub użyj aplikacji na komputer.
Dwukrotny {Ctrl} działa tylko w polu tekstowym. Drugi skrót ustawisz w ~chrome://extensions/shortcuts~.
Napisz, co nie działa, żebyśmy mogli to naprawić. Konto nie jest potrzebne. Odpowiadamy mailem, zwykle w ciągu dnia roboczego.
Gdzie używasz Kotha?
Wybierz
Jaki jest problem?
Nie instaluje się lub nie otwiera
Nie słyszy mnie
Samo się zatrzymuje
Słowa nie trafiają do mojego programu
Błędne słowa lub znaki
Skrót nie działa
Nie aktualizuje się
Coś innego
Dane Kotha (jeśli je masz)
W aplikacji otwórz *Help*, naciśnij *Copy details* i wklej tutaj. Jest tam wersja Kotha i komputera, nic z tego, co dyktujesz.
Co robisz i co się dzieje?
Wyślij zgłoszenie
Napisz opinię
Napisz, co działa, a co nie. Konto nie jest potrzebne i nigdy nie pokazujemy twojego adresu e-mail.
Jak oceniasz Kotha?
{N} z 5
Możecie pokazać moje imię i opinię na tej stronie.
Twoja opinia
Wyślij opinię
Jak pisać głosem
Trzy darmowe sposoby pisania mową: w Google Docs, w każdym programie z Kotha i na telefonie z Androidem.
W Google Docs
Otwórz w Chrome dokument na docs.google.com.
Wybierz *Tools*, potem *Voice typing*, albo naciśnij {Ctrl} {Shift} {S}.
Wybierz język nad mikrofonem, kliknij mikrofon i mów.
To działa tylko w Google Docs. Aby użyć tekstu w czacie lub e-mailu, skopiuj go.
W każdym polu tekstowym i programie
Kotha jest darmowa. Rozszerzenie Chrome pokazuje mikrofon przy polu tekstowym, a aplikacja pisze w każdym programie na komputerze.
Na telefonie z Androidem
Zainstaluj Gboard z Google Play, jeśli telefon go nie ma, i ustaw jako klawiaturę.
W ustawieniach Gboard otwórz *Languages* i dodaj swój język.
Otwórz dowolną aplikację, wybierz ten język na klawiaturze, dotknij mikrofonu i mów.
Jeśli nie działa
Sprawdź, czy przeglądarka lub aplikacja może używać mikrofonu i czy nie używa go inny program.
Sprawdź, czy wybrany język to ten, którym mówisz.
Mów pełnymi zdaniami blisko mikrofonu i sprawdź internet.
Przeczytaj tekst, zanim go wyślesz. Najczęściej błędne są nazwiska i liczby.
Wysyłanie…
Wiadomość dotarła. Dziękujemy!
Nie udało się wysłać. Sprawdź adres e-mail i spróbuj ponownie za chwilę.
Nie wiadomo, czy dotarła. Sprawdź internet albo napisz do nas e-mail.
Wszystkie wersje Kotha, od najnowszej.
Zaktualizowano Gemini AI do Gemini 3.5 Flash Lite z automatycznym zapasem, usunięto błąd 403 przy aktualizacjach i dodano zgłaszanie błędów 1 kliknięciem.
Lepsze rozpoznawanie poleceń głosowych Google Speech dla Wyślij/Enter i Stop, również bezpośrednio po znakach interpunkcyjnych.
Dodano tryb czuwania ze słowem wybudzającym: powiedz „Hey Kotha” lub „Kotha on”, aby zacząć pisać bez Alt+Space, i „Kotha off” lub „Kotha stop”, aby zatrzymać.
Dodano dedykowaną kartę aktualizacji w Ustawieniach z przyciskiem odświeżania, sprawdzaniem z paska menu, automatycznym sprawdzaniem co 6 godzin i pobieraniem instalatora jednym kliknięciem.
Prawidłowo podpisane kompilacje macOS zapewniające płynne automatyczne aktualizacje ze starszych wersji, całkowicie bezramkowy pływający pasek mikrofonu na macOS oraz wbudowane sprawdzanie aktualizacji.
Przepisana natywnie w Rust (5 MB, 24 MB RAM) z poleceniami głosowymi (Kotha stop, Kotha open, Send now, Undo last), interfejsem w 11 językach, opcjonalną darmową AI Groq/Gemini dla ponad 100 języków i 4 208 angielskimi słowami na komputerze i w Chrome.
Koniec z cichym zawieszaniem: Kotha automatycznie wznawia nasłuch, gdy Chrome słyszy mowę bez zwracania tekstu, i zatrzymuje się w ciągu 3 sekund.
Pasek porusza się z twoim głosem, Esc kończy dyktowanie, a skrót wybierasz sam. Strona ma pomoc dla każdego urządzenia.
Kotha nie przerywa już w połowie, gdy Mac zamyka Chrome lub internet na chwilę zniknie. Aplikacja ma okno z ustawieniami, pomocą i numerem wersji.
Jedno okno zbiera zgody. Potem Kotha czeka na pasku menu lub obok zegara, słowa widać u góry ekranu, a aplikacja może startować z komputerem.
Aplikacja sama się aktualizuje w Windows i na Macu. W Linuksie też sama pisze, a kod jest otwarty na licencji MIT.
Pierwsza aplikacja na komputer: Mac, Windows i Linux. Mikrofon można przeciągnąć w dowolne miejsce.
Angielskie słowa w bengalskim zdaniu są zapisywane po angielsku, a banglish tak, jak piszą go ludzie.
Każdy język ma własne znaki, Kotha zaczyna w głównym języku twojego kraju, a skróty działają bez myszy.
Rozszerzenie Chrome: kliknij mikrofon, mów, a słowa się zapiszą.

cs
Vyberte, kde Kotha používáte, a pak problém, který vidíte.
Aplikace
Rozšíření
Nejdřív zkuste toto
Otevřete libovolný web a ověřte internet. Kotha ho potřebuje, aby vás slyšela.
Ukončete Kotha a znovu ji otevřete. V Chromu obnovte stránku.
V aplikaci otevřete *Settings…* a *Permissions*. Všude má být zelená fajfka.
Stále to nefunguje?
Napište nám, co se děje. Čteme každé hlášení a odpovídáme e-mailem.
{D}: řešení problémů s Kotha
Instalace a otevření
Poslouchání
Psaní
Zkratka a aktualizace
Mac nemohl ověřit Kotha
Mac říká, že aplikace není podporována
Máte soubor pro jiný čip. Podívejte se na čip v *About This Mac* v nabídce Apple a stáhněte správný soubor.
Po otevření nemohu Kotha najít
Čeká nahoře v řádku nabídek, ne v Docku. Pokud ji zakrývá výřez kamery, otevřete Kotha znovu z *Applications*.
Mac zavírá Chrome, přes který Kotha poslouchá. Otevřete *System Settings*, *General*, *Login Items & Extensions* a zapněte *Google Chrome* v části *App Background Activity*.
Nainstalujte Google Chrome nebo Microsoft Edge. Safari, Chromium a Chrome z Flatpaku nefungují.
Otevřete *System Settings*, *Privacy & Security*, *Microphone* a zapněte Kotha. Pak Kotha ukončete a znovu otevřete.
Připojte mikrofon znovu. V nastavení zvuku musí být jako vstup vybraný správný mikrofon a nesmí být ztlumený.
Zavřete hovory a nahrávání, například Zoom, Meet, Teams nebo OBS, a spusťte Kotha znovu.
Zkontrolujte internet. Pokud funguje, vypněte VPN nebo zkuste jinou síť: některé kanceláře a školy hlasovou službu blokují.
Stává se to hlavně na počítačích spravovaných firmou nebo školou. Požádejte správce, aby v Chromu povolil rozpoznávání řeči.
Restartujte počítač. Pokud to nepomůže, otevřete Chrome, nechte ho dokončit aktualizaci a zkuste to znovu.
Po minutě bez slov Kotha mikrofon vypne. Znovu ho spustíte zkratkou.
Zelené proužky se nehýbou
Na vašem počítači jsou vypnuté animace. Všechno ostatní funguje jako obvykle.
Klikněte na ikonu Kotha a otevřete *Settings…*, *Permissions*. U psaní stiskněte *Allow*. Pokud je Kotha v seznamu Macu už zapnutá, odeberte ji tam a znovu povolte.
Nejdřív zkontrolujte jazyk. Pak mluvte celými větami, normálním tempem a blízko mikrofonu. Nejčastěji se pletou jména a čísla, proto si je přečtěte.
Stejné klávesy asi používá jiná aplikace. Klikněte na ikonu Kotha, otevřete *Settings…*, u zkratky stiskněte *Change* a zvolte jiné.
Klikněte na ikonu Kotha, zvolte *About* a stiskněte *Check for updates*. Když to selže, stáhněte nejnovější verzi a nainstalujte ji přes starou. Nastavení zůstane.
Tento Windows blokuje každou aplikaci bez placeného certifikátu a jednotlivě ji povolit nelze. Ochranu nechte zapnutou a použijte Kotha pro Chrome.
Antivirus soubor maže
Ověřte, že jste ho stáhli z kotha.softnove.com. Antivirus nevypínejte. Nahlaste nám to a zatím používejte Kotha pro Chrome.
Čeká vedle hodin. Klikněte tam na šipku *^* a uvidíte skryté ikony, nebo otevřete Kotha znovu z nabídky Start.
Otevřete *Settings*, *Privacy & security*, *Microphone* a zapněte *Microphone access* a *Let desktop apps access your microphone*.
Nejdřív klikněte do textu, aby tam blikal kurzor. Pokud to dělá jen jeden program, možná běží jako správce. Otevřete ho běžným způsobem.
Windows může {Alt} {Shift} používat k přepínání klávesnice.
Soubor .deb se neotevře
Otevřete terminál ve složce souboru a spusťte ~sudo apt install ./Kotha-linux.deb~. Je pro Ubuntu, Debian a Mint na 64bitovém počítači Intel nebo AMD.
Některá prostředí ikonu skrývají, dokud nepřidáte rozšíření *AppIndicator and KStatusNotifierItem Support*. Když Kotha znovu otevřete z nabídky aplikací, ukáže se její okno.
Pokud jste odmítli, Kotha ukončete a znovu otevřete, zeptá se ještě jednou.
Vaše prostředí nedovolí Kotha psát, proto slova vložte přes {Ctrl} {V}. Na starších systémech (X11) ověřte, že je nainstalován ~xdotool~.
V terminálu se nic neobjeví
Terminály přes {Ctrl} {V} nevkládají. Diktujte do textového editoru a text zkopírujte.
Na novějších systémech (Wayland) přidejte v nastavení klávesnice zkratku, která spustí ~kotha-desktop --toggle~. Funguje i tlačítko *Stop* na liště.
Při aktualizaci chce moje heslo
Ptá se váš vlastní systém, protože aplikace smí instalovat jen správce. Kotha heslo nevidí.
Nejdřív rozbalte *kotha.zip*. Pak zvolte *Load unpacked* a složku, ve které je soubor *manifest.json*.
Kotha zmizela nebo je vypnutá
Otevřete ~chrome://extensions~ a nechte zapnutý *Developer mode*. Pokud byla složka přesunuta nebo smazána, znovu ji rozbalte a zvolte *Load unpacked*.
Rozšíření se samo neaktualizuje. Stáhněte nový soubor, nahraďte obsah složky a na kartě Kotha v ~chrome://extensions~ stiskněte tlačítko obnovení.
U textového pole není mikrofon
Obnovte stránku. Pole pro heslo a vlastní stránky Chromu mikrofon nikdy nemají.
Mikrofon něco zakrývá
Přetáhněte ho jinam. Kotha si místo pamatuje na každém webu.
Na liště stiskněte *Allow microphone* a zvolte *Allow*. Pokud se Chrome nezeptá, otevřete ~chrome://settings/content/microphone~ a odeberte Kotha ze seznamu blokovaných.
Použijte Google Chrome. Brave a některé další prohlížeče jeho hlasovou službu nemají.
Při přepnutí karty se zastaví
Je to záměr, aby mikrofon nikdy nezůstal zapnutý na kartě, kterou nevidíte. Chcete-li mluvit při přecházení mezi okny, použijte aplikaci pro počítač.
Rozšíření neumí psát do Google Docs. Stiskněte *Copy* a vložte, nebo použijte aplikaci pro počítač.
Dvakrát {Ctrl} funguje jen v textovém poli. Druhou zkratku nastavíte v ~chrome://extensions/shortcuts~.
Napište, co nefunguje, ať to můžeme opravit. Účet není potřeba. Odpovídáme e-mailem, obvykle do jednoho pracovního dne.
Kde Kotha používáte?
Vyberte
Jaký je problém?
Nejde nainstalovat nebo otevřít
Neslyší mě
Sama se zastaví
Slova se neobjeví v mém programu
Slova nebo znaménka jsou špatně
Zkratka nefunguje
Neaktualizuje se
Něco jiného
Údaje o Kotha (pokud je máte)
V aplikaci otevřete *Help*, stiskněte *Copy details* a vložte sem. Je tam verze Kotha a počítače, nic z toho, co jste diktovali.
Co jste dělali a co se stalo?
Odeslat hlášení
Napsat recenzi
Napište, co funguje a co ne. Účet nepotřebujete a váš e-mail nikdy nezobrazíme.
Jak jste s Kotha spokojeni?
{N} z 5
Moje jméno a recenzi můžete na tomto webu zobrazit.
Vaše recenze
Odeslat recenzi
Jak psát hlasem
Tři bezplatné způsoby, jak psát mluvením: v Google Docs, v každém programu s Kotha a na telefonu s Androidem.
V Google Docs
Otevřete v Chrome dokument na docs.google.com.
Zvolte *Tools*, pak *Voice typing*, nebo stiskněte {Ctrl} {Shift} {S}.
Nad mikrofonem zvolte svůj jazyk, klikněte na mikrofon a mluvte.
Funguje to jen v Google Docs. Do chatu nebo e-mailu musíte text zkopírovat.
V každém textovém poli a programu
Kotha je zdarma. Rozšíření pro Chrome přidá mikrofon k textovému poli a aplikace píše v každém programu v počítači.
Na telefonu s Androidem
Nainstalujte Gboard z Google Play, pokud ho telefon nemá, a nastavte ho jako klávesnici.
V nastavení Gboard otevřete *Languages* a přidejte svůj jazyk.
Otevřete libovolnou aplikaci, zvolte na klávesnici tento jazyk, klepněte na mikrofon a mluvte.
Když to nefunguje
Zkontrolujte, že prohlížeč nebo aplikace smí používat mikrofon a že ho nepoužívá jiný program.
Zkontrolujte, že zvolený jazyk je ten, kterým mluvíte.
Mluvte v celých větách blízko mikrofonu a zkontrolujte internet.
Než text odešlete, jednou si ho přečtěte. Nejčastěji bývají špatně jména a čísla.
Odesílání…
Zpráva dorazila. Děkujeme!
Nepodařilo se odeslat. Zkontrolujte e-mailovou adresu a zkuste to za chvíli znovu.
Není jisté, zda zpráva dorazila. Zkontrolujte internet nebo nám napište e-mail.
Všechny verze Kotha, nejnovější první.
Aktualizace Gemini AI na Gemini 3.5 Flash Lite s automatickou zálohou, oprava chyby 403 u aktualizací a hlášení chyb na 1 kliknutí.
Vylepšené rozpoznávání hlasových příkazů v Google Speech pro Odeslat/Enter a Stop, včetně příkazů hned po interpunkci.
Přidán pohotovostní režim bez použití rukou: řekněte „Hey Kotha“ nebo „Kotha on“ pro zahájení bez Alt+Space a „Kotha off“ nebo „Kotha stop“ pro zastavení.
Přidána samostatná karta aktualizací v Nastavení s tlačítkem Obnovit, kontrolou z lišty nabídek, automatickou kontrolou každých 6 hodin a stažením a otevřením jedním kliknutím.
Správně podepsané sestavení pro macOS pro plynulé automatické aktualizace ze starších verzí, zcela bezrámečková plovoucí lišta mikrofonu na macOS a vestavěná kontrola aktualizací.
Nově napsáno nativně v Rustu (5 MB, 24 MB RAM) s hlasovými příkazy (Kotha stop, Kotha open, Send now, Undo last), rozhraním v 11 jazycích, volitelnou bezplatnou AI Groq/Gemini pro více než 100 jazyků a 4 208 anglickými slovy v aplikaci i v Chrome.
Žádné tiché zamrzání: Kotha se automaticky obnoví, když Chrome slyší řeč bez vrácení textu, a čistě se zastaví do 3 sekund.
Lišta se hýbe s vaším hlasem, Esc ukončí diktování a zkratku si zvolíte sami. Web má nápovědu pro každé zařízení.
Kotha se už nezastaví v půlce, když Mac zavře Chrome nebo na chvíli vypadne internet. Aplikace má okno s nastavením, nápovědou a verzí.
Jedno okno vyřídí oprávnění. Pak Kotha čeká v řádku nabídek nebo vedle hodin, slova se ukazují nahoře na obrazovce a může se spouštět s počítačem.
Aplikace se na Windows a Macu aktualizuje sama. Na Linuxu také sama píše a kód je otevřený pod licencí MIT.
První aplikace pro počítač: Mac, Windows a Linux. Mikrofon můžete přetáhnout kamkoli.
Anglická slova v bengálské větě se píšou anglicky a banglish tak, jak ho lidé píší.
Každý jazyk má svá znaménka, Kotha začíná v hlavním jazyce vaší země a zkratky fungují bez myši.
Rozšíření pro Chrome: klikněte na mikrofon, mluvte a slova se zapíšou.

ro
Alege unde folosești Kotha, apoi problema pe care o vezi.
Aplicația
Extensia
Încearcă întâi asta
Deschide orice site ca să verifici internetul. Kotha are nevoie de el ca să te audă.
Închide Kotha și deschide-l din nou. În Chrome, reîncarcă pagina.
În aplicație, deschide *Settings…* și *Permissions*. Totul trebuie să aibă o bifă verde.
Tot nu merge?
Spune-ne ce se întâmplă. Citim fiecare raport și răspundem prin e-mail.
{D}: rezolvă problemele cu Kotha
Instalare și deschidere
Ascultare
Scriere
Scurtătură și actualizări
Mac-ul nu a putut verifica Kotha
Mac-ul spune că aplicația nu este compatibilă
Ai fișierul pentru celălalt cip. Vezi cipul la *About This Mac* în meniul Apple și descarcă fișierul potrivit.
Nu găsesc Kotha după ce îl deschid
Așteaptă în bara de meniu de sus, nu în Dock. Dacă îl ascunde decupajul camerei, deschide Kotha din nou din *Applications*.
Mac-ul închide Chrome-ul prin care ascultă Kotha. Deschide *System Settings*, *General*, *Login Items & Extensions* și activează *Google Chrome* la *App Background Activity*.
Instalează Google Chrome sau Microsoft Edge. Safari, Chromium și Chrome din Flatpak nu merg.
Deschide *System Settings*, *Privacy & Security*, *Microphone* și activează Kotha. Apoi închide Kotha și deschide-l din nou.
Conectează din nou microfonul. În setările de sunet, microfonul corect trebuie ales ca intrare și nu trebuie să fie oprit.
Închide apelurile și înregistrările precum Zoom, Meet, Teams sau OBS, apoi pornește din nou Kotha.
Verifică internetul. Dacă merge, oprește VPN-ul sau încearcă altă rețea: unele birouri și școli blochează serviciul de voce.
Se întâmplă mai ales pe calculatoarele administrate de un birou sau o școală. Roagă persoana care se ocupă să permită recunoașterea vocală în Chrome.
Repornește calculatorul. Dacă rămâne la fel, deschide Chrome, lasă-l să se actualizeze și încearcă din nou.
După un minut fără cuvinte, Kotha oprește microfonul. Pornește-l din nou cu scurtătura.
Barele verzi nu se mișcă
Animațiile sunt oprite pe calculatorul tău. Restul merge ca de obicei.
Dă clic pe pictograma Kotha și deschide *Settings…*, *Permissions*. Apasă *Allow* lângă scriere. Dacă Kotha e deja activ în lista Mac-ului, scoate-l de acolo și permite-l din nou.
Verifică întâi limba. Apoi spune propoziții întregi, în ritm normal, aproape de microfon. Numele și cifrele ies cel mai des greșit, așa că recitește-le.
Probabil altă aplicație folosește aceleași taste. Dă clic pe pictograma Kotha, deschide *Settings…*, apasă *Change* lângă scurtătură și alege altele.
Dă clic pe pictograma Kotha, alege *About* și apasă *Check for updates*. Dacă nu reușește, descarcă cea mai nouă versiune și instaleaz-o peste cea veche. Setările rămân.
Acest Windows blochează orice aplicație fără certificat plătit și nu poți permite doar una. Lasă protecția pornită și folosește Kotha pentru Chrome.
Antivirusul șterge fișierul
Verifică dacă l-ai descărcat de pe kotha.softnove.com. Nu opri antivirusul. Anunță-ne și folosește între timp Kotha pentru Chrome.
Așteaptă lângă ceas. Dă clic pe săgeata *^* ca să vezi pictogramele ascunse sau deschide Kotha din nou din meniul Start.
Deschide *Settings*, *Privacy & security*, *Microphone* și activează *Microphone access* și *Let desktop apps access your microphone*.
Dă întâi clic în text, ca să clipească acolo cursorul. Dacă se întâmplă într-un singur program, poate rulează ca administrator. Deschide-l normal.
Windows poate folosi {Alt} {Shift} ca să schimbe tastatura.
Fișierul .deb nu se deschide
Deschide un terminal în dosarul fișierului și rulează ~sudo apt install ./Kotha-linux.deb~. E pentru Ubuntu, Debian și Mint pe calculatoare Intel sau AMD pe 64 de biți.
Unele desktopuri o ascund până adaugi extensia *AppIndicator and KStatusNotifierItem Support*. Dacă deschizi din nou Kotha din meniul de aplicații, îi apare fereastra.
Dacă ai refuzat, închide Kotha și deschide-l din nou ca să te mai întrebe o dată.
Desktopul nu lasă Kotha să scrie, așa că lipește cuvintele cu {Ctrl} {V}. Pe sisteme mai vechi (X11), verifică dacă ~xdotool~ este instalat.
Nu apare nimic în terminal
Terminalele nu lipesc cu {Ctrl} {V}. Dictează într-un editor de text și copiază.
Pe sisteme mai noi (Wayland), adaugă în setările tastaturii o scurtătură care rulează ~kotha-desktop --toggle~. Merge și butonul *Stop* de pe bară.
Îmi cere parola la actualizare
O cere chiar sistemul tău, pentru că doar un administrator poate instala aplicații. Kotha nu vede parola.
Dezarhivează întâi *kotha.zip*. Apoi alege *Load unpacked* și dosarul în care se află *manifest.json*.
Kotha a dispărut sau este oprit
Deschide ~chrome://extensions~ și lasă *Developer mode* activat. Dacă dosarul a fost mutat sau șters, dezarhivează-l din nou și alege *Load unpacked*.
Extensia nu se actualizează singură. Descarcă fișierul nou, înlocuiește ce e în dosar și apasă butonul de reîncărcare de pe cardul Kotha din ~chrome://extensions~.
Nu apare microfonul pe caseta de text
Reîncarcă pagina. Câmpurile de parolă și paginile proprii ale Chrome nu au niciodată microfon.
Microfonul acoperă ceva
Trage-l în alt loc. Kotha ține minte locul pe fiecare site.
Apasă *Allow microphone* pe bară și alege *Allow*. Dacă Chrome nu întreabă, deschide ~chrome://settings/content/microphone~ și scoate Kotha din lista blocată.
Folosește Google Chrome. Brave și alte câteva browsere nu au serviciul lui de voce.
Se oprește când schimb fila
E intenționat, ca microfonul să nu rămână pornit într-o filă pe care n-o vezi. Ca să vorbești în timp ce schimbi ferestrele, folosește aplicația pentru calculator.
O extensie nu poate scrie în Google Docs. Apasă *Copy* și lipește sau folosește aplicația pentru calculator.
{Ctrl} de două ori merge doar într-o casetă de text. Setează cealaltă scurtătură în ~chrome://extensions/shortcuts~.
Spune-ne ce nu merge, ca să reparăm. Nu ai nevoie de cont. Răspundem prin e-mail, de obicei într-o zi lucrătoare.
Unde folosești Kotha?
Alege
Care este problema?
Nu se instalează sau nu se deschide
Nu mă aude
Se oprește singur
Cuvintele nu ajung în programul meu
Cuvinte sau semne greșite
Scurtătura nu merge
Nu se actualizează
Altceva
Detalii Kotha (dacă le ai)
În aplicație, deschide *Help*, apasă *Copy details* și lipește aici. Conține versiunea Kotha și a calculatorului și nimic din ce ai dictat.
Ce ai făcut și ce s-a întâmplat?
Trimite raportul
Scrie o recenzie
Spune-ne ce merge și ce nu. Nu ai nevoie de cont și nu-ți arătăm niciodată e-mailul.
Cum ți se pare Kotha?
{N} din 5
Puteți afișa numele și recenzia mea pe acest site.
Recenzia ta
Trimite recenzia
Cum scrii cu vocea
Trei moduri gratuite de a scrie vorbind: în Google Docs, în orice program cu Kotha și pe un telefon Android.
În Google Docs
Deschide în Chrome un document pe docs.google.com.
Alege *Tools*, apoi *Voice typing*, sau apasă {Ctrl} {Shift} {S}.
Alege limba deasupra microfonului, dă clic pe microfon și vorbește.
Merge doar în Google Docs. Pentru un chat sau un e-mail, copiază textul.
În orice casetă de text sau program
Kotha este gratuit. Extensia Chrome pune un microfon pe caseta de text folosită, iar aplicația scrie în orice program de pe computer.
Pe un telefon Android
Instalează Gboard din Google Play dacă telefonul nu îl are și alege-l ca tastatură.
În setările Gboard, deschide *Languages* și adaugă limba ta.
Deschide orice aplicație, alege limba pe tastatură, atinge microfonul și vorbește.
Dacă nu funcționează
Verifică dacă browserul sau aplicația poate folosi microfonul și dacă niciun alt program nu îl folosește.
Verifică dacă limba aleasă este cea pe care o vorbești.
Spune propoziții întregi aproape de microfon și verifică internetul.
Citește textul o dată înainte să îl trimiți. Numele și numerele ies cel mai des greșit.
Se trimite…
Mesaj primit. Mulțumim!
Nu s-a putut trimite. Verifică adresa de e-mail și încearcă din nou puțin mai târziu.
Nu știm dacă a ajuns. Verifică internetul sau scrie-ne pe e-mail.
Toate versiunile Kotha, cea mai nouă prima.
Actualizat Gemini AI la Gemini 3.5 Flash Lite cu rezervă automată, eliminat eroarea 403 la actualizări și adăugat raportarea erorilor cu 1 clic.
Recunoaștere îmbunătățită a comenzilor vocale Google Speech pentru Trimite/Enter și Stop, inclusiv imediat după semne de punctuație.
S-a adăugat modul hands-free cu cuvânt de activare: spune „Hey Kotha” sau „Kotha on” pentru a începe fără Alt+Space și „Kotha off” sau „Kotha stop” pentru a opri.
S-a adăugat un card dedicat de actualizări în Setări cu buton de reîmprospătare, verificare din bara de meniu, verificări automate la 6 ore și descărcare și deschidere cu 1 clic.
Versiuni macOS semnate corect pentru actualizări automate fără probleme din versiuni mai vechi, o bară flotantă complet fără margini pe macOS și un verificator integrat de actualizări.
Reconstruită nativ în Rust (5 MB, 24 MB RAM) cu comenzi vocale (Kotha stop, Kotha open, Send now, Undo last), interfață în 11 limbi, AI gratuit opțional Groq/Gemini pentru peste 100 de limbi și 4.208 cuvinte englezești pe desktop și Chrome.
Fără blocări silențioase: Kotha se recuperează automat dacă Chrome aude voce fără să returneze text și se oprește curat în 3 secunde.
Bara se mișcă odată cu vocea ta, Esc oprește dictarea și îți alegi propria scurtătură. Site-ul are ajutor pentru fiecare dispozitiv.
Kotha nu se mai oprește la jumătate când Mac-ul închide Chrome sau internetul cade o clipă. Aplicația are o fereastră cu setări, ajutor și versiune.
O singură fereastră cere permisiunile. Apoi Kotha așteaptă în bara de meniu sau lângă ceas, cuvintele apar sus pe ecran și poate porni odată cu calculatorul.
Aplicația se actualizează singură pe Windows și Mac. Și pe Linux scrie singură, iar codul e deschis sub licența MIT.
Prima aplicație pentru calculator, pe Mac, Windows și Linux. Microfonul poate fi tras oriunde.
Cuvintele englezești dintr-o propoziție în bengaleză se scriu în engleză, iar banglish așa cum îl scriu oamenii.
Fiecare limbă are semnele ei, Kotha pornește în limba principală a țării tale, iar scurtăturile merg fără mouse.
Extensia Chrome: apasă pe microfon, vorbește, iar cuvintele tale sunt scrise.

hu
Válassza ki, hol használja a Kothát, majd a látott hibát.
Az alkalmazás
A bővítmény
Először ezt próbálja
Nyisson meg egy weboldalt az internet ellenőrzéséhez. A Kothának ez kell, hogy hallja Önt.
Lépjen ki a Kothából, és nyissa meg újra. Chrome-ban frissítse az oldalt.
Az alkalmazásban nyissa meg: *Settings…*, majd *Permissions*. Mindenhol zöld pipának kell lennie.
Még mindig nem működik?
Írja meg, mi történik. Minden jelentést elolvasunk, és e-mailben válaszolunk.
{D}: a Kotha hibáinak megoldása
Telepítés és megnyitás
Hallgatás
Írás
Gyorsbillentyű és frissítések
A Mac nem tudta ellenőrizni a Kothát
A Mac szerint az alkalmazás nem támogatott
A másik chiphez való fájl van meg Önnek. Nézze meg a chipet az Apple menüben: *About This Mac*, és töltse le a megfelelő fájlt.
Megnyitás után nem találom a Kothát
Felül, a menüsorban vár, nem a Dockban. Ha a kamera kivágása takarja, nyissa meg újra a Kothát innen: *Applications*.
A Mac bezárja azt a Chrome-ot, amellyel a Kotha hallgat. Nyissa meg: *System Settings*, *General*, *Login Items & Extensions*, és kapcsolja be a *Google Chrome* elemet itt: *App Background Activity*.
Telepítsen Google Chrome-ot vagy Microsoft Edge-et. A Safari, a Chromium és a Flatpakos Chrome nem működik.
Nyissa meg: *System Settings*, *Privacy & Security*, *Microphone*, és kapcsolja be a Kothát. Ezután lépjen ki a Kothából, és nyissa meg újra.
Csatlakoztassa újra a mikrofont. A hangbeállításokban a megfelelő mikrofon legyen a bemenet, és ne legyen némítva.
Zárja be a hívásokat és felvevőket (Zoom, Meet, Teams, OBS), majd indítsa újra a Kothát.
Ellenőrizze az internetet. Ha működik, kapcsolja ki a VPN-t, vagy próbáljon más hálózatot: egyes irodák és iskolák letiltják a beszédszolgáltatást.
Ez főleg irodai vagy iskolai felügyeletű gépeken fordul elő. Kérje meg a gép kezelőjét, hogy engedélyezze a beszédfelismerést a Chrome-ban.
Indítsa újra a gépet. Ha nem változik, nyissa meg a Chrome-ot, várja meg a frissítést, és próbálja újra.
Egy perc szó nélkül, és a Kotha kikapcsolja a mikrofont. Indítsa újra a gyorsbillentyűvel.
A zöld sávok nem mozognak
Az animációk ki vannak kapcsolva a gépén. Minden más a szokásos módon működik.
Kattintson a Kotha ikonjára, és nyissa meg: *Settings…*, *Permissions*. Az írás mellett nyomja meg: *Allow*. Ha a Kotha már be van kapcsolva a Mac listájában, távolítsa el onnan, és engedélyezze újra.
Először a nyelvet ellenőrizze. Utána beszéljen egész mondatokban, normál tempóban, a mikrofonhoz közel. A nevek és számok hibáznak a leggyakrabban, ezért olvassa át őket.
Valószínűleg más alkalmazás használja ugyanezeket a billentyűket. Kattintson a Kotha ikonjára, nyissa meg: *Settings…*, a gyorsbillentyű mellett nyomja meg: *Change*, és válasszon másikat.
Kattintson a Kotha ikonjára, válassza az *About* elemet, és nyomja meg: *Check for updates*. Ha nem sikerül, töltse le a legújabb verziót, és telepítse a régire. A beállítások megmaradnak.
Ez a Windows minden fizetős tanúsítvány nélküli alkalmazást letilt, és nem lehet csak egyet engedélyezni. Hagyja bekapcsolva a védelmet, és használja a Kothát Chrome-ban.
A vírusirtó törli a fájlt
Ellenőrizze, hogy innen töltötte-e le: kotha.softnove.com. Ne kapcsolja ki a vírusirtót. Jelezze nekünk, és addig használja a Kothát Chrome-ban.
Az óra mellett vár. Kattintson ott a *^* nyílra a rejtett ikonokért, vagy nyissa meg újra a Kothát a Start menüből.
Nyissa meg: *Settings*, *Privacy & security*, *Microphone*, és kapcsolja be ezeket: *Microphone access*, *Let desktop apps access your microphone*.
Először kattintson a szövegbe, hogy ott villogjon a kurzor. Ha csak egy programban fordul elő, lehet, hogy rendszergazdaként fut. Nyissa meg a szokásos módon.
A Windows billentyűzetváltásra használhatja ezt: {Alt} {Shift}.
A .deb fájl nem nyílik meg
Nyisson terminált a fájl mappájában, és futtassa: ~sudo apt install ./Kotha-linux.deb~. Ubuntu, Debian és Mint rendszerre való, 64 bites Intel vagy AMD gépre.
Egyes asztali környezetek elrejtik, amíg hozzá nem adja ezt a bővítményt: *AppIndicator and KStatusNotifierItem Support*. Ha újra megnyitja a Kothát az alkalmazásmenüből, megjelenik az ablaka.
Ha elutasította, lépjen ki a Kothából, és nyissa meg újra, akkor ismét megkérdezi.
Az asztali környezet nem engedi írni a Kothát, ezért illessze be a szavakat: {Ctrl} {V}. Régebbi rendszeren (X11) ellenőrizze, hogy telepítve van-e: ~xdotool~.
A terminálban nem jelenik meg semmi
A terminálok nem illesztenek be így: {Ctrl} {V}. Diktáljon szövegszerkesztőbe, és másolja át.
Újabb rendszereken (Wayland) adjon hozzá a billentyűzet beállításaiban egy gyorsbillentyűt, amely ezt futtatja: ~kotha-desktop --toggle~. A sávon lévő *Stop* gomb is működik.
Frissítéskor a jelszavamat kéri
A saját rendszere kéri, mert alkalmazást csak rendszergazda telepíthet. A Kotha nem látja a jelszót.
Először csomagolja ki: *kotha.zip*. Ezután válassza a *Load unpacked* gombot, és azt a mappát, amelyben a *manifest.json* van.
A Kotha eltűnt vagy ki van kapcsolva
Nyissa meg: ~chrome://extensions~, és hagyja bekapcsolva: *Developer mode*. Ha a mappát áthelyezték vagy törölték, csomagolja ki újra, és válassza a *Load unpacked* gombot.
A bővítmény nem frissül magától. Töltse le az új fájlt, cserélje ki a mappa tartalmát, és nyomja meg az újratöltés gombot a Kotha kártyáján itt: ~chrome://extensions~.
Nem jelenik meg mikrofon a szövegmezőn
Frissítse az oldalt. A jelszómezők és a Chrome saját oldalai soha nem kapnak mikrofont.
A mikrofon eltakar valamit
Húzza máshová. A Kotha minden oldalon megjegyzi a helyét.
Nyomja meg a sávon: *Allow microphone*, és válassza: *Allow*. Ha a Chrome nem kérdez, nyissa meg: ~chrome://settings/content/microphone~, és vegye ki a Kothát a letiltottak közül.
Használjon Google Chrome-ot. A Brave és néhány más böngésző nem tartalmazza a beszédszolgáltatását.
Leáll, amikor lapot váltok
Ez szándékos, hogy a mikrofon soha ne maradjon bekapcsolva olyan lapon, amelyet nem lát. Ha ablakváltás közben is beszélne, használja az asztali alkalmazást.
Bővítmény nem tud a Google Docsba írni. Nyomja meg: *Copy*, és illessze be, vagy használja az asztali alkalmazást.
A kétszeri {Ctrl} csak szövegmezőben működik. A másik gyorsbillentyűt itt állíthatja be: ~chrome://extensions/shortcuts~.
Írja meg, mi a baj, hogy kijavíthassuk. Nem kell fiók. E-mailben válaszolunk, általában egy munkanapon belül.
Hol használja a Kothát?
Válasszon
Mi a probléma?
Nem települ vagy nem nyílik meg
Nem hall engem
Magától leáll
A szavak nem kerülnek a programomba
Hibás szavak vagy írásjelek
A gyorsbillentyű nem működik
Nem frissül
Valami más
Kotha-adatok (ha megvannak)
Az alkalmazásban nyissa meg: *Help*, nyomja meg: *Copy details*, és illessze be ide. A Kotha és a gép verziója van benne, semmi abból, amit diktált.
Mit csinált, és mi történt?
Jelentés küldése
Írjon véleményt
Írja meg, mi működik és mi nem. Nem kell fiók, és az e-mail-címét soha nem mutatjuk meg.
Hogy tetszik a Kotha?
{N} / 5
Megjelenhet a nevem és a véleményem ezen az oldalon.
Az Ön véleménye
Vélemény küldése
Írás hanggal
Három ingyenes mód, hogy beszéddel írj: a Google Docsban, a Kothával bármely programban, és Android telefonon.
A Google Docsban
Nyiss meg a Chrome-ban egy dokumentumot a docs.google.com oldalon.
Válaszd a *Tools*, majd a *Voice typing* menüt, vagy nyomd meg: {Ctrl} {Shift} {S}.
Válaszd ki a nyelvet a mikrofon fölött, kattints a mikrofonra, és beszélj.
Ez csak a Google Docsban működik. Csevegéshez vagy e-mailhez át kell másolnod a szöveget.
Bármely szövegmezőben és programban
A Kotha ingyenes. A Chrome-bővítmény mikrofont tesz a használt szövegmezőre, az alkalmazás pedig a számítógép minden programjában ír.
Android telefonon
Telepítsd a Gboardot a Google Playről, ha nincs a telefonodon, és állítsd be billentyűzetnek.
A Gboard beállításaiban nyisd meg a *Languages* részt, és add hozzá a nyelvedet.
Nyiss meg egy alkalmazást, válaszd ki a nyelvet a billentyűzeten, koppints a mikrofonra, és beszélj.
Ha nem működik
Ellenőrizd, hogy a böngésző vagy az alkalmazás használhatja-e a mikrofont, és más program nem használja-e.
Ellenőrizd, hogy a kiválasztott nyelven beszélsz-e.
Mondj egész mondatokat a mikrofonhoz közel, és ellenőrizd az internetet.
Küldés előtt olvasd át a szöveget. A nevek és a számok a leggyakoribb hibák.
Küldés…
Az üzenet megérkezett. Köszönjük!
Nem sikerült elküldeni. Ellenőrizd az e-mail-címedet, és próbáld újra kicsit később.
Nem tudni, megérkezett-e. Ellenőrizd az internetet, vagy írj nekünk e-mailt.
A Kotha összes verziója, a legújabb elöl.
Gemini AI frissítve Gemini 3.5 Flash Lite modellre automatikus tartalékkal, 403-as frissítési hiba javítva, és 1 kattintásos hibajelentés hozzáadva.
Továbbfejlesztett Google Speech hangparancs-felismerés a Küldés/Enter és Stop parancsokhoz, közvetlenül írásjelek után is.
Kihangosított ébresztőszó-készenlét hozzáadva: mondd, hogy „Hey Kotha” vagy „Kotha on” az Alt+Space nélküli indításhoz, és „Kotha off” vagy „Kotha stop” a leállításhoz.
Külön frissítési kártya került a Beállításokba frissítés gombbal, menüsori ellenőrzéssel, 6 óránkénti automatikus ellenőrzéssel és 1 kattintásos letöltéssel és megnyitással.
Megfelelően aláírt macOS buildek a régebbi verziókból való zökkenőmentes automatikus frissítéshez, teljesen keret nélküli lebegő mikrofonsáv macOS-en és beépített frissítés-ellenőrző.
Natív Rust alapokra újraírva (5 MB, 24 MB RAM) hangparancsokkal (Kotha stop, Kotha open, Send now, Undo last), 11 nyelvű felülettel, opcionális ingyenes Groq/Gemini AI-val 100+ nyelvre és 4 208 angol szóval asztalon és Chrome-ban.
Nincs több néma lefagyás: a Kotha automatikusan újraindul, ha a Chrome hallja a beszédet, de nem ad vissza szöveget, és 3 másodpercen belül leáll.
A sáv együtt mozog a hangjával, az Esc leállítja a diktálást, és saját gyorsbillentyűt választhat. A weboldalon minden eszközhöz van segítség.
A Kotha már nem áll le félúton, ha a Mac bezárja a Chrome-ot, vagy egy pillanatra megszakad az internet. Az alkalmazásnak van ablaka a beállításokhoz, a súgóhoz és a verzióhoz.
Egyetlen ablak kéri az engedélyeket. Utána a Kotha a menüsorban vagy az óra mellett vár, a szavak a képernyő tetején látszanak, és a géppel együtt is indulhat.
Az asztali alkalmazás Windowson és Macen magától frissül. Linuxon is magától ír, a kódja pedig nyílt, MIT-licenccel.
Az első asztali alkalmazás Macre, Windowsra és Linuxra. A mikrofon bárhová húzható.
A bengáli mondatban lévő angol szavak angolul íródnak le, a banglish pedig úgy, ahogy az emberek írják.
Minden nyelv a saját írásjeleit kapja, a Kotha az ország fő nyelvén indul, és a gyorsbillentyűk egér nélkül is működnek.
A Chrome-bővítmény: kattintson a mikrofonra, beszéljen, és a szavai leíródnak.

tr
Kotha’yı nerede kullandığınızı, sonra gördüğünüz sorunu seçin.
Uygulama
Uzantı
Önce bunları deneyin
İnternetinizi denemek için bir site açın. Kotha sizi duymak için internete ihtiyaç duyar.
Kotha’yı kapatıp yeniden açın. Chrome’da sayfayı yenileyin.
Uygulamada *Settings…* ve *Permissions* bölümünü açın. Hepsinde yeşil onay işareti olmalı.
Hâlâ çalışmıyor mu?
Ne olduğunu bize yazın. Her bildirimi okur, e-postayla yanıtlarız.
{D}: Kotha sorunlarını çözün
Kurma ve açma
Dinleme
Yazma
Kısayol ve güncellemeler
Mac, Kotha’yı doğrulayamadı
Mac, uygulamanın desteklenmediğini söylüyor
Elinizdeki dosya diğer çip için. Apple menüsünde *About This Mac* altında çipe bakın ve doğru dosyayı indirin.
Açtıktan sonra Kotha’yı bulamıyorum
Dock’ta değil, üstteki menü çubuğunda bekler. Kamera çentiği gizliyorsa Kotha’yı *Applications* içinden yeniden açın.
Mac, Kotha’nın dinlediği Chrome’u kapatıyor. *System Settings*, *General*, *Login Items & Extensions* bölümünü açın ve *App Background Activity* altında *Google Chrome* seçeneğini açın.
Google Chrome veya Microsoft Edge kurun. Safari, Chromium ve Flatpak’taki Chrome çalışmaz.
*System Settings*, *Privacy & Security*, *Microphone* bölümünü açıp Kotha’yı etkinleştirin. Sonra Kotha’yı kapatıp yeniden açın.
Mikrofonu yeniden bağlayın. Ses ayarlarında giriş olarak doğru mikrofon seçili olmalı ve sessizde olmamalı.
Zoom, Meet, Teams veya OBS gibi görüşme ve kayıtları kapatın, sonra Kotha’yı yeniden başlatın.
İnternetinizi denetleyin. Çalışıyorsa VPN’i kapatın veya başka bir ağ deneyin: bazı ofis ve okullar konuşma hizmetini engeller.
Bu en çok ofis veya okulun yönettiği bilgisayarlarda olur. Bilgisayardan sorumlu kişiden Chrome’da konuşma tanımaya izin vermesini isteyin.
Bilgisayarı yeniden başlatın. Değişmezse Chrome’u açın, güncellemesi bitsin ve tekrar deneyin.
Bir dakika söz duymayınca Kotha mikrofonu kapatır. Kısayolla yeniden başlatın.
Yeşil çubuklar hareket etmiyor
Bilgisayarınızda animasyonlar kapalı. Geri kalan her şey olağan çalışır.
Kotha simgesine tıklayıp *Settings…*, *Permissions* bölümünü açın. Yazmanın yanındaki *Allow* düğmesine basın. Kotha, Mac’in listesinde zaten açıksa oradan kaldırıp yeniden izin verin.
Önce dili denetleyin. Sonra mikrofona yakın, normal hızda ve tam cümlelerle konuşun. En çok adlar ve sayılar yanlış çıkar, onları bir kez okuyun.
Büyük olasılıkla başka bir uygulama aynı tuşları kullanıyor. Kotha simgesine tıklayın, *Settings…* bölümünü açın, kısayolun yanındaki *Change* düğmesine basıp başka tuşlar seçin.
Kotha simgesine tıklayın, *About* seçin ve *Check for updates* düğmesine basın. Olmazsa en yeni sürümü indirip eskisinin üzerine kurun. Ayarlarınız kalır.
Bu Windows, ücretli sertifikası olmayan her uygulamayı engeller ve tek bir uygulamaya izin verilemez. Korumayı açık bırakın ve Chrome için Kotha’yı kullanın.
Antivirüs dosyayı siliyor
Dosyayı kotha.softnove.com adresinden indirdiğinizden emin olun. Antivirüsü kapatmayın. Bize bildirin ve bu arada Chrome için Kotha’yı kullanın.
Saatin yanında bekler. Gizli simgeler için oradaki *^* okuna tıklayın veya Kotha’yı Başlat menüsünden yeniden açın.
*Settings*, *Privacy & security*, *Microphone* bölümünü açın; *Microphone access* ve *Let desktop apps access your microphone* seçeneklerini açın.
Önce metnin içine tıklayın, imleç orada yanıp sönsün. Yalnızca bir programda oluyorsa yönetici olarak çalışıyor olabilir. Onu normal biçimde açın.
Windows, klavye değiştirmek için {Alt} {Shift} kullanabilir.
.deb dosyası açılmıyor
Dosyanın klasöründe bir terminal açıp ~sudo apt install ./Kotha-linux.deb~ komutunu çalıştırın. 64 bit Intel veya AMD bilgisayarda Ubuntu, Debian ve Mint içindir.
Bazı masaüstleri, *AppIndicator and KStatusNotifierItem Support* uzantısını ekleyene kadar simgeyi gizler. Kotha’yı uygulama menüsünden yeniden açınca penceresi görünür.
Reddettiyseniz Kotha’yı kapatıp yeniden açın, bir kez daha sorulur.
Masaüstünüz Kotha’nın yazmasına izin vermiyor, sözleri {Ctrl} {V} ile yapıştırın. Eski sistemlerde (X11) ~xdotool~ kurulu mu bakın.
Terminalde hiçbir şey görünmüyor
Terminaller {Ctrl} {V} ile yapıştırmaz. Bir metin düzenleyicide dikte edip kopyalayın.
Yeni sistemlerde (Wayland) klavye ayarlarına ~kotha-desktop --toggle~ çalıştıran bir kısayol ekleyin. Çubuktaki *Stop* düğmesi de çalışır.
Güncellerken parolamı istiyor
Bunu kendi sisteminiz sorar, çünkü yalnızca yönetici uygulama kurabilir. Kotha parolayı görmez.
Önce *kotha.zip* dosyasını açın. Sonra *Load unpacked* seçip içinde *manifest.json* bulunan klasörü gösterin.
Kotha kayboldu veya kapalı
~chrome://extensions~ adresini açın ve *Developer mode* açık kalsın. Klasör taşındı veya silindiyse yeniden açıp *Load unpacked* seçin.
Uzantı kendini güncellemez. Yeni dosyayı indirin, klasördekileri değiştirin ve ~chrome://extensions~ sayfasında Kotha kartındaki yenile düğmesine basın.
Metin kutusunda mikrofon çıkmıyor
Sayfayı yenileyin. Parola kutularında ve Chrome’un kendi sayfalarında mikrofon hiç çıkmaz.
Mikrofon bir şeyi kapatıyor
Başka bir yere sürükleyin. Kotha her sitede yerini hatırlar.
Çubukta *Allow microphone* düğmesine basıp *Allow* seçin. Chrome sormazsa ~chrome://settings/content/microphone~ adresini açıp Kotha’yı engellenenler listesinden çıkarın.
Google Chrome kullanın. Brave ve bazı başka tarayıcılarda onun konuşma hizmeti yoktur.
Sekme değiştirince duruyor
Bu bilerek böyle; mikrofon, görmediğiniz bir sekmede asla açık kalmaz. Pencereler arasında gezerken konuşmak için masaüstü uygulamasını kullanın.
Bir uzantı Google Docs’a yazamaz. *Copy* düğmesine basıp yapıştırın veya masaüstü uygulamasını kullanın.
İki kez {Ctrl} yalnızca metin kutusunda çalışır. Diğer kısayolu ~chrome://extensions/shortcuts~ adresinde ayarlayın.
Neyin çalışmadığını yazın, düzeltelim. Hesap gerekmez. E-postayla, genelde bir iş günü içinde yanıtlarız.
Kotha’yı nerede kullanıyorsunuz?
Seçin
Sorun nedir?
Kurulmuyor veya açılmıyor
Beni duymuyor
Kendi kendine duruyor
Sözler programıma yazılmıyor
Sözler veya işaretler yanlış
Kısayol çalışmıyor
Güncellenmiyor
Başka bir şey
Kotha ayrıntıları (varsa)
Uygulamada *Help* bölümünü açın, *Copy details* düğmesine basıp buraya yapıştırın. İçinde Kotha’nın ve bilgisayarınızın sürümü vardır, dikte ettiğiniz hiçbir şey yoktur.
Ne yaptınız ve ne oldu?
Bildirimi gönder
Yorum yazın
Neyin çalışıp neyin çalışmadığını yazın. Hesap gerekmez ve e-postanızı asla göstermeyiz.
Kotha’yı nasıl buluyorsunuz?
5 üzerinden {N}
Adımı ve yorumumu bu sitede gösterebilirsiniz.
Yorumunuz
Yorumu gönder
Sesle nasıl yazılır
Konuşarak yazmanın üç ücretsiz yolu: Google Docs’ta, Kotha ile her programda ve Android telefonda.
Google Docs’ta
Chrome’da docs.google.com adresinde bir belge açın.
*Tools*, ardından *Voice typing* seçin ya da {Ctrl} {Shift} {S} tuşlarına basın.
Mikrofonun üstünden dilinizi seçin, mikrofona tıklayın ve konuşun.
Bu yalnızca Google Docs’ta çalışır. Metni sohbette ya da e-postada kullanmak için kopyalayın.
Her metin kutusunda ve programda
Kotha ücretsizdir. Chrome uzantısı kullandığınız metin kutusuna mikrofon koyar, uygulaması ise bilgisayardaki her programda yazar.
Android telefonda
Telefonunuzda yoksa Google Play’den Gboard’u yükleyin ve klavyeniz yapın.
Gboard ayarlarında *Languages* bölümünü açıp dilinizi ekleyin.
Bir uygulama açın, klavyede o dili seçin, mikrofona dokunun ve konuşun.
Çalışmazsa
Tarayıcının ya da uygulamanın mikrofonu kullanabildiğini ve başka bir programın kullanmadığını kontrol edin.
Seçili dilin konuştuğunuz dil olduğunu kontrol edin.
Mikrofona yakın, tam cümlelerle konuşun ve internetinizi kontrol edin.
Göndermeden önce metni bir kez okuyun. En çok adlar ve sayılar yanlış çıkar.
Gönderiliyor…
Mesajınız ulaştı. Teşekkürler!
Gönderilemedi. E-posta adresinizi kontrol edip biraz sonra yeniden deneyin.
Ulaşıp ulaşmadığı anlaşılamadı. İnternetinizi kontrol edin ya da bize e-posta yazın.
Kotha’nın bütün sürümleri, en yenisi önce.
Gemini AI, otomatik yedekli Gemini 3.5 Flash Lite sürümüne yükseltildi, 403 güncelleme hatası giderildi ve 1 tıkla hata bildirimi eklendi.
Gönder/Enter ve Durdur sesli komutları için Google Speech fonetik uyumluluğu ve noktalama sonrası algılama iyileştirildi.
Eller serbest uyandırma kelimesi bekleme modu eklendi: Alt+Space tuşuna basmadan başlamak için “Hey Kotha” veya “Kotha on”, durdurmak için “Kotha off” veya “Kotha stop” deyin.
Ayarlar’a Yenile düğmeli özel Güncellemeler kartı, menü çubuğu güncelleme kontrolü, 6 saatte bir otomatik kontrol ve tek tıkla yükleyici indirme ve açma eklendi.
Eski sürümlerden sorunsuz otomatik güncellemeler için doğru imzalanmış macOS sürümleri, macOS üzerinde tamamen çerçevesiz yüzen mikrofon çubuğu ve yerleşik güncelleme denetleyici.
Rust ile sıfırdan yeniden yazıldı (5 MB, 24 MB RAM): eller serbest sesli komutlar (Kotha stop, Kotha open, Send now, Undo last), 11 dilde uygulama arayüzü, 100+ dil için isteğe bağlı ücretsiz Groq/Gemini yapay zekası ve masaüstü ile Chrome için 4.208 İngilizce kelime.
Sessiz donmalar bitti: Chrome konuşmayı duyup metin döndürmediğinde Kotha otomatik olarak toparlanır ve 3 saniye içinde temizce durur.
Çubuk sesinizle hareket eder, Esc dikteyi durdurur ve kısayolunuzu siz seçersiniz. Sitede her cihaz için yardım var.
Mac Chrome’u kapatınca veya internet bir an kesilince Kotha artık yarıda durmaz. Uygulamada ayarlar, yardım ve sürüm için bir pencere var.
İzinleri tek pencere alır. Sonra Kotha menü çubuğunda veya saatin yanında bekler, sözleriniz ekranın üstünde görünür ve bilgisayarla birlikte açılabilir.
Masaüstü uygulaması Windows ve Mac’te kendini günceller. Linux’ta da kendi yazar ve kodu MIT lisansıyla açıktır.
Mac, Windows ve Linux için ilk masaüstü uygulaması. Mikrofonu istediğiniz yere sürükleyebilirsiniz.
Bengalce cümledeki İngilizce sözcükler İngilizce yazılır, Banglish de insanların yazdığı gibi yazılır.
Her dil kendi işaretlerini alır, Kotha ülkenizin ana dilinde başlar ve kısayollar faresiz çalışır.
Chrome uzantısı: mikrofona tıklayın, konuşun, sözleriniz yazılsın.

el
Επιλέξτε πού χρησιμοποιείτε το Kotha και μετά το πρόβλημα που βλέπετε.
Η εφαρμογή
Η επέκταση
Δοκιμάστε πρώτα αυτά
Ανοίξτε έναν ιστότοπο για να ελέγξετε το internet. Το Kotha το χρειάζεται για να σας ακούσει.
Κλείστε το Kotha και ανοίξτε το ξανά. Στο Chrome, ανανεώστε τη σελίδα.
Στην εφαρμογή ανοίξτε *Settings…* και *Permissions*. Όλα πρέπει να έχουν πράσινο σημάδι.
Ακόμη δεν λειτουργεί;
Πείτε μας τι συμβαίνει. Διαβάζουμε κάθε αναφορά και απαντάμε με email.
{D}: λύστε προβλήματα με το Kotha
Εγκατάσταση και άνοιγμα
Ακρόαση
Πληκτρολόγηση
Συντόμευση και ενημερώσεις
Το Mac δεν μπόρεσε να επαληθεύσει το Kotha
Το Mac λέει ότι η εφαρμογή δεν υποστηρίζεται
Έχετε το αρχείο για το άλλο τσιπ. Δείτε το τσιπ στο *About This Mac* στο μενού Apple και κατεβάστε το σωστό αρχείο.
Δεν βρίσκω το Kotha αφού το ανοίξω
Περιμένει στη γραμμή μενού επάνω, όχι στο Dock. Αν το κρύβει η εγκοπή της κάμερας, ανοίξτε ξανά το Kotha από το *Applications*.
Το Mac κλείνει το Chrome με το οποίο ακούει το Kotha. Ανοίξτε *System Settings*, *General*, *Login Items & Extensions* και ενεργοποιήστε το *Google Chrome* στο *App Background Activity*.
Εγκαταστήστε Google Chrome ή Microsoft Edge. Το Safari, το Chromium και το Chrome από Flatpak δεν λειτουργούν.
Ανοίξτε *System Settings*, *Privacy & Security*, *Microphone* και ενεργοποιήστε το Kotha. Μετά κλείστε το Kotha και ανοίξτε το ξανά.
Συνδέστε ξανά το μικρόφωνο. Στις ρυθμίσεις ήχου πρέπει να έχει επιλεγεί ως είσοδος το σωστό μικρόφωνο και να μην είναι σε σίγαση.
Κλείστε κλήσεις και εγγραφές όπως Zoom, Meet, Teams ή OBS και ξεκινήστε ξανά το Kotha.
Ελέγξτε το internet. Αν λειτουργεί, κλείστε το VPN ή δοκιμάστε άλλο δίκτυο: ορισμένα γραφεία και σχολεία αποκλείουν την υπηρεσία ομιλίας.
Συμβαίνει κυρίως σε υπολογιστές που διαχειρίζεται γραφείο ή σχολείο. Ζητήστε από τον υπεύθυνο να επιτρέψει την αναγνώριση ομιλίας στο Chrome.
Επανεκκινήστε τον υπολογιστή. Αν δεν αλλάξει, ανοίξτε το Chrome, αφήστε το να ενημερωθεί και δοκιμάστε ξανά.
Μετά από ένα λεπτό χωρίς λόγια το Kotha κλείνει το μικρόφωνο. Ξεκινήστε το πάλι με τη συντόμευση.
Οι πράσινες μπάρες δεν κινούνται
Οι κινήσεις είναι απενεργοποιημένες στον υπολογιστή σας. Όλα τα άλλα λειτουργούν κανονικά.
Κάντε κλικ στο εικονίδιο του Kotha και ανοίξτε *Settings…*, *Permissions*. Πατήστε *Allow* δίπλα στην πληκτρολόγηση. Αν το Kotha είναι ήδη ενεργό στη λίστα του Mac, αφαιρέστε το από εκεί και επιτρέψτε το ξανά.
Ελέγξτε πρώτα τη γλώσσα. Μετά μιλήστε με ολόκληρες προτάσεις, σε κανονικό ρυθμό, κοντά στο μικρόφωνο. Ονόματα και αριθμοί βγαίνουν συχνότερα λάθος, οπότε διαβάστε τα.
Μάλλον άλλη εφαρμογή χρησιμοποιεί τα ίδια πλήκτρα. Κάντε κλικ στο εικονίδιο του Kotha, ανοίξτε *Settings…*, πατήστε *Change* δίπλα στη συντόμευση και επιλέξτε άλλα.
Κάντε κλικ στο εικονίδιο του Kotha, επιλέξτε *About* και πατήστε *Check for updates*. Αν αποτύχει, κατεβάστε τη νεότερη έκδοση και εγκαταστήστε την πάνω στην παλιά. Οι ρυθμίσεις μένουν.
Αυτά τα Windows αποκλείουν κάθε εφαρμογή χωρίς πιστοποιητικό επί πληρωμή και δεν μπορείτε να επιτρέψετε μόνο μία. Αφήστε την προστασία ενεργή και χρησιμοποιήστε το Kotha για Chrome.
Το antivirus διαγράφει το αρχείο
Βεβαιωθείτε ότι το κατεβάσατε από το kotha.softnove.com. Μην κλείσετε το antivirus. Αναφέρετέ το σε εμάς και στο μεταξύ χρησιμοποιήστε το Kotha για Chrome.
Περιμένει δίπλα στο ρολόι. Κάντε κλικ στο βέλος *^* για τα κρυφά εικονίδια ή ανοίξτε ξανά το Kotha από το μενού Έναρξη.
Ανοίξτε *Settings*, *Privacy & security*, *Microphone* και ενεργοποιήστε τα *Microphone access* και *Let desktop apps access your microphone*.
Κάντε πρώτα κλικ στο κείμενο, ώστε να αναβοσβήνει εκεί ο δρομέας. Αν συμβαίνει μόνο σε ένα πρόγραμμα, ίσως εκτελείται ως διαχειριστής. Ανοίξτε το κανονικά.
Τα Windows μπορεί να αλλάζουν πληκτρολόγιο με {Alt} {Shift}.
Το αρχείο .deb δεν ανοίγει
Ανοίξτε τερματικό στον φάκελο του αρχείου και εκτελέστε ~sudo apt install ./Kotha-linux.deb~. Είναι για Ubuntu, Debian και Mint σε υπολογιστή Intel ή AMD 64 bit.
Ορισμένα περιβάλλοντα το κρύβουν μέχρι να προσθέσετε την επέκταση *AppIndicator and KStatusNotifierItem Support*. Αν ανοίξετε ξανά το Kotha από το μενού εφαρμογών, εμφανίζεται το παράθυρό του.
Αν το αρνηθήκατε, κλείστε το Kotha και ανοίξτε το ξανά για να ερωτηθείτε πάλι.
Το περιβάλλον σας δεν αφήνει το Kotha να γράψει, οπότε επικολλήστε τις λέξεις με {Ctrl} {V}. Σε παλαιότερα συστήματα (X11) ελέγξτε ότι είναι εγκατεστημένο το ~xdotool~.
Δεν εμφανίζεται τίποτα στο τερματικό
Τα τερματικά δεν επικολλούν με {Ctrl} {V}. Υπαγορεύστε σε έναν επεξεργαστή κειμένου και αντιγράψτε.
Σε νεότερα συστήματα (Wayland) προσθέστε στις ρυθμίσεις πληκτρολογίου μια συντόμευση που εκτελεί ~kotha-desktop --toggle~. Λειτουργεί και το κουμπί *Stop* στη γραμμή.
Ζητά τον κωδικό μου για ενημέρωση
Τον ζητά το δικό σας σύστημα, γιατί μόνο διαχειριστής μπορεί να εγκαταστήσει εφαρμογές. Το Kotha δεν βλέπει τον κωδικό.
Αποσυμπιέστε πρώτα το *kotha.zip*. Μετά επιλέξτε *Load unpacked* και τον φάκελο που περιέχει το *manifest.json*.
Το Kotha εξαφανίστηκε ή είναι απενεργοποιημένο
Ανοίξτε ~chrome://extensions~ και κρατήστε ενεργό το *Developer mode*. Αν ο φάκελος μετακινήθηκε ή διαγράφηκε, αποσυμπιέστε τον ξανά και επιλέξτε *Load unpacked*.
Η επέκταση δεν ενημερώνεται μόνη της. Κατεβάστε το νέο αρχείο, αντικαταστήστε ό,τι υπάρχει στον φάκελο και πατήστε το κουμπί επαναφόρτωσης στην κάρτα του Kotha στο ~chrome://extensions~.
Δεν εμφανίζεται μικρόφωνο στο πλαίσιο κειμένου
Ανανεώστε τη σελίδα. Τα πεδία κωδικού και οι σελίδες του ίδιου του Chrome δεν έχουν ποτέ μικρόφωνο.
Το μικρόφωνο καλύπτει κάτι
Σύρετέ το αλλού. Το Kotha θυμάται τη θέση σε κάθε ιστότοπο.
Πατήστε *Allow microphone* στη γραμμή και επιλέξτε *Allow*. Αν το Chrome δεν ρωτήσει, ανοίξτε ~chrome://settings/content/microphone~ και αφαιρέστε το Kotha από τη λίστα αποκλεισμένων.
Χρησιμοποιήστε Google Chrome. Το Brave και ορισμένα άλλα προγράμματα δεν έχουν την υπηρεσία ομιλίας του.
Σταματά όταν αλλάζω καρτέλα
Είναι σκόπιμο, ώστε το μικρόφωνο να μη μένει ανοιχτό σε καρτέλα που δεν βλέπετε. Για να μιλάτε αλλάζοντας παράθυρα, χρησιμοποιήστε την εφαρμογή υπολογιστή.
Μια επέκταση δεν μπορεί να γράψει στο Google Docs. Πατήστε *Copy* και επικολλήστε ή χρησιμοποιήστε την εφαρμογή υπολογιστή.
Το διπλό {Ctrl} λειτουργεί μόνο μέσα σε πλαίσιο κειμένου. Ορίστε την άλλη συντόμευση στο ~chrome://extensions/shortcuts~.
Πείτε μας τι δεν πάει καλά για να το διορθώσουμε. Δεν χρειάζεται λογαριασμός. Απαντάμε με email, συνήθως μέσα σε μία εργάσιμη.
Πού χρησιμοποιείτε το Kotha;
Επιλέξτε
Ποιο είναι το πρόβλημα;
Δεν εγκαθίσταται ή δεν ανοίγει
Δεν με ακούει
Σταματά μόνο του
Οι λέξεις δεν φτάνουν στο πρόγραμμά μου
Λάθος λέξεις ή σημεία
Η συντόμευση δεν λειτουργεί
Δεν ενημερώνεται
Κάτι άλλο
Στοιχεία του Kotha (αν τα έχετε)
Στην εφαρμογή ανοίξτε *Help*, πατήστε *Copy details* και επικολλήστε εδώ. Περιέχει την έκδοση του Kotha και του υπολογιστή σας, και τίποτα από όσα υπαγορεύσατε.
Τι κάνατε και τι συνέβη;
Αποστολή αναφοράς
Γράψτε μια κριτική
Πείτε μας τι λειτουργεί και τι όχι. Δεν χρειάζεστε λογαριασμό και δεν δείχνουμε ποτέ το email σας.
Πώς σας φαίνεται το Kotha;
{N} στα 5
Μπορείτε να δείξετε το όνομα και την κριτική μου σε αυτόν τον ιστότοπο.
Η κριτική σας
Αποστολή κριτικής
Πώς να γράφετε με τη φωνή
Τρεις δωρεάν τρόποι να γράφετε μιλώντας: στο Google Docs, σε κάθε πρόγραμμα με το Kotha και σε τηλέφωνο Android.
Στο Google Docs
Ανοίξτε ένα έγγραφο στο docs.google.com με το Chrome.
Επιλέξτε *Tools* και μετά *Voice typing*, ή πατήστε {Ctrl} {Shift} {S}.
Επιλέξτε τη γλώσσα σας πάνω από το μικρόφωνο, κάντε κλικ στο μικρόφωνο και μιλήστε.
Λειτουργεί μόνο στο Google Docs. Για συνομιλία ή email, αντιγράψτε το κείμενο.
Σε κάθε πλαίσιο κειμένου και πρόγραμμα
Το Kotha είναι δωρεάν. Η επέκταση Chrome βάζει μικρόφωνο στο πλαίσιο κειμένου που χρησιμοποιείτε και η εφαρμογή γράφει σε κάθε πρόγραμμα του υπολογιστή.
Σε τηλέφωνο Android
Εγκαταστήστε το Gboard από το Google Play αν δεν υπάρχει στο τηλέφωνο και ορίστε το ως πληκτρολόγιο.
Στις ρυθμίσεις του Gboard ανοίξτε *Languages* και προσθέστε τη γλώσσα σας.
Ανοίξτε μια εφαρμογή, επιλέξτε αυτή τη γλώσσα στο πληκτρολόγιο, πατήστε το μικρόφωνο και μιλήστε.
Αν δεν λειτουργεί
Ελέγξτε ότι το πρόγραμμα περιήγησης ή η εφαρμογή μπορεί να χρησιμοποιεί το μικρόφωνο και ότι δεν το χρησιμοποιεί άλλο πρόγραμμα.
Ελέγξτε ότι η επιλεγμένη γλώσσα είναι αυτή που μιλάτε.
Πείτε ολόκληρες προτάσεις κοντά στο μικρόφωνο και ελέγξτε το διαδίκτυο.
Διαβάστε το κείμενο μία φορά πριν το στείλετε. Τα ονόματα και οι αριθμοί βγαίνουν πιο συχνά λάθος.
Αποστολή…
Λάβαμε το μήνυμα. Ευχαριστούμε!
Δεν στάλθηκε. Ελέγξτε τη διεύθυνση email σας και δοκιμάστε ξανά σε λίγο.
Δεν ξέρουμε αν έφτασε. Ελέγξτε το διαδίκτυο ή γράψτε μας με email.
Όλες οι εκδόσεις του Kotha, η νεότερη πρώτη.
Αναβάθμιση του Gemini AI σε Gemini 3.5 Flash Lite με αυτόματη εφεδρεία, επίλυση σφάλματος 403 στις ενημερώσεις και αναφορά σφαλμάτων με 1 κλικ.
Βελτιωμένη αναγνώριση φωνητικών εντολών στο Google Speech για Αποστολή/Enter και Διακοπή, ακόμη και αμέσως μετά από σημεία στίξης.
Προστέθηκε λειτουργία αναμονής hands-free με λέξη αφύπνισης: πείτε “Hey Kotha” ή “Kotha on” για έναρξη χωρίς Alt+Space και “Kotha off” ή “Kotha stop” για διακοπή.
Προστέθηκε ειδική κάρτα ενημερώσεων στις Ρυθμίσεις με κουμπί ανανέωσης, έλεγχο από τη γραμμή μενού, αυτόματο έλεγχο κάθε 6 ώρες και λήψη και άνοιγμα με 1 κλικ.
Σωστά υπογεγραμμένες εκδόσεις macOS για ομαλές αυτόματες ενημερώσεις από παλαιότερες εκδόσεις, μια εντελώς χωρίς περίγραμμα αιωρούμενη μπάρα μικροφώνου στο macOS και ενσωματωμένος έλεγχος ενημερώσεων.
Ξαναχτίστηκε σε Rust (5 MB, 24 MB RAM) με φωνητικές εντολές (Kotha stop, Kotha open, Send now, Undo last), διεπαφή σε 11 γλώσσες, προαιρετική δωρεάν AI Groq/Gemini για 100+ γλώσσες και 4.208 αγγλικές λέξεις σε υπολογιστή και Chrome.
Τέλος τα σιωπηλά παγώματα: το Kotha επανέρχεται αυτόματα αν το Chrome ακούει ομιλία χωρίς να επιστρέφει κείμενο και σταματά μέσα σε 3 δευτερόλεπτα.
Η γραμμή κινείται με τη φωνή σας, το Esc σταματά την υπαγόρευση και επιλέγετε δική σας συντόμευση. Ο ιστότοπος έχει βοήθεια για κάθε συσκευή.
Το Kotha δεν σταματά πια στη μέση όταν το Mac κλείνει το Chrome ή κόβεται για λίγο το internet. Η εφαρμογή έχει παράθυρο για ρυθμίσεις, βοήθεια και έκδοση.
Ένα παράθυρο παίρνει τις άδειες. Μετά το Kotha περιμένει στη γραμμή μενού ή δίπλα στο ρολόι, τα λόγια σας φαίνονται στο πάνω μέρος της οθόνης και μπορεί να ανοίγει μαζί με τον υπολογιστή.
Η εφαρμογή ενημερώνεται μόνη της σε Windows και Mac. Και στο Linux γράφει μόνη της, και ο κώδικας είναι ανοιχτός με άδεια MIT.
Η πρώτη εφαρμογή υπολογιστή, για Mac, Windows και Linux. Το μικρόφωνο σύρεται οπουδήποτε.
Οι αγγλικές λέξεις μέσα σε πρόταση στα βεγγαλικά γράφονται στα αγγλικά, και τα banglish όπως τα γράφει ο κόσμος.
Κάθε γλώσσα έχει τα δικά της σημεία, το Kotha ξεκινά στην κύρια γλώσσα της χώρας σας και οι συντομεύσεις λειτουργούν χωρίς ποντίκι.
Η επέκταση Chrome: κάντε κλικ στο μικρόφωνο, μιλήστε, και τα λόγια σας γράφονται.

ru
Выберите, где вы пользуетесь Kotha, а затем свою проблему.
Приложение
Расширение
Сначала попробуйте это
Откройте любой сайт и проверьте интернет. Без него Kotha вас не услышит.
Закройте Kotha и откройте снова. В Chrome обновите страницу.
В приложении откройте *Settings…* и *Permissions*. Везде должна быть зелёная галочка.
Всё ещё не работает?
Расскажите, что происходит. Мы читаем каждое сообщение и отвечаем по почте.
{D}: решение проблем с Kotha
Установка и запуск
Распознавание
Ввод текста
Сочетание клавиш и обновления
Mac не смог проверить Kotha
Mac пишет, что приложение не поддерживается
У вас файл для другого чипа. Посмотрите чип в *About This Mac* в меню Apple и скачайте подходящий файл.
Не могу найти Kotha после запуска
Он ждёт в строке меню вверху, а не в Dock. Если его закрывает вырез камеры, откройте Kotha ещё раз из *Applications*.
Mac закрывает Chrome, через который слушает Kotha. Откройте *System Settings*, *General*, *Login Items & Extensions* и включите *Google Chrome* в разделе *App Background Activity*.
Установите Google Chrome или Microsoft Edge. Safari, Chromium и Chrome из Flatpak не подходят.
Откройте *System Settings*, *Privacy & Security*, *Microphone* и включите Kotha. Затем закройте Kotha и откройте снова.
Подключите микрофон заново. В настройках звука должен быть выбран нужный микрофон, и он не должен быть отключён.
Закройте звонки и запись, например Zoom, Meet, Teams или OBS, и запустите Kotha снова.
Проверьте интернет. Если он работает, выключите VPN или попробуйте другую сеть: некоторые офисы и школы блокируют службу речи.
Чаще всего так бывает на компьютерах, которыми управляет офис или школа. Попросите ответственного разрешить распознавание речи в Chrome.
Перезагрузите компьютер. Если не помогло, откройте Chrome, дайте ему обновиться и попробуйте снова.
После минуты без слов Kotha выключает микрофон. Включите его снова сочетанием клавиш.
Зелёные полоски не двигаются
На вашем компьютере отключена анимация. Всё остальное работает как обычно.
Щёлкните значок Kotha и откройте *Settings…*, *Permissions*. Нажмите *Allow* рядом с вводом текста. Если Kotha уже включён в списке Mac, удалите его оттуда и разрешите заново.
Сначала проверьте язык. Затем говорите целыми фразами, в обычном темпе, близко к микрофону. Чаще всего ошибки бывают в именах и числах, перечитывайте их.
Скорее всего, те же клавиши занимает другое приложение. Щёлкните значок Kotha, откройте *Settings…*, нажмите *Change* рядом с сочетанием и выберите другие.
Щёлкните значок Kotha, выберите *About* и нажмите *Check for updates*. Если не получилось, скачайте новейшую версию и установите поверх старой. Настройки сохранятся.
Эта Windows блокирует все приложения без платного сертификата, и разрешить только одно нельзя. Оставьте защиту включённой и пользуйтесь Kotha для Chrome.
Антивирус удаляет файл
Убедитесь, что скачали его с kotha.softnove.com. Не выключайте антивирус. Сообщите нам, а пока пользуйтесь Kotha для Chrome.
Он ждёт рядом с часами. Нажмите там стрелку *^*, чтобы увидеть скрытые значки, или откройте Kotha снова из меню «Пуск».
Откройте *Settings*, *Privacy & security*, *Microphone* и включите *Microphone access* и *Let desktop apps access your microphone*.
Сначала щёлкните в тексте, чтобы там мигал курсор. Если так только в одной программе, возможно, она запущена от имени администратора. Откройте её обычным способом.
Windows может переключать раскладку клавишами {Alt} {Shift}.
Файл .deb не открывается
Откройте терминал в папке с файлом и выполните ~sudo apt install ./Kotha-linux.deb~. Он для Ubuntu, Debian и Mint на 64-битном компьютере Intel или AMD.
Некоторые рабочие столы скрывают его, пока вы не добавите расширение *AppIndicator and KStatusNotifierItem Support*. Если снова открыть Kotha из меню приложений, появится его окно.
Если вы отказали, закройте Kotha и откройте снова, и вопрос появится ещё раз.
Рабочий стол не даёт Kotha печатать, поэтому вставьте слова через {Ctrl} {V}. В старых системах (X11) проверьте, что установлен ~xdotool~.
В терминале ничего не появляется
Терминалы не вставляют текст через {Ctrl} {V}. Продиктуйте в текстовый редактор и скопируйте.
В новых системах (Wayland) добавьте в настройках клавиатуры сочетание, которое запускает ~kotha-desktop --toggle~. Кнопка *Stop* на панели тоже работает.
При обновлении просит мой пароль
Его спрашивает сама система, ведь устанавливать приложения может только администратор. Kotha пароль не видит.
Сначала распакуйте *kotha.zip*. Затем выберите *Load unpacked* и папку, в которой лежит *manifest.json*.
Kotha исчез или выключен
Откройте ~chrome://extensions~ и не выключайте *Developer mode*. Если папку переместили или удалили, распакуйте её снова и выберите *Load unpacked*.
Расширение не обновляется само. Скачайте новый файл, замените содержимое папки и нажмите кнопку обновления на карточке Kotha в ~chrome://extensions~.
У текстового поля нет микрофона
Обновите страницу. В полях пароля и на собственных страницах Chrome микрофона не бывает.
Микрофон что-то закрывает
Перетащите его в другое место. Kotha запоминает место на каждом сайте.
Нажмите *Allow microphone* на панели и выберите *Allow*. Если Chrome не спрашивает, откройте ~chrome://settings/content/microphone~ и уберите Kotha из списка заблокированных.
Используйте Google Chrome. В Brave и некоторых других браузерах нет его службы речи.
Останавливается, когда я меняю вкладку
Так задумано, чтобы микрофон не оставался включённым на вкладке, которую вы не видите. Чтобы говорить, переходя между окнами, используйте приложение для компьютера.
Расширение не может печатать в Google Docs. Нажмите *Copy* и вставьте или используйте приложение для компьютера.
Двойное нажатие {Ctrl} работает только в текстовом поле. Другое сочетание задаётся в ~chrome://extensions/shortcuts~.
Расскажите, что не так, чтобы мы могли исправить. Аккаунт не нужен. Отвечаем по почте, обычно за один рабочий день.
Где вы пользуетесь Kotha?
Выберите
В чём проблема?
Не устанавливается или не открывается
Не слышит меня
Останавливается сам
Слова не попадают в мою программу
Неверные слова или знаки
Сочетание клавиш не работает
Не обновляется
Другое
Данные Kotha (если есть)
В приложении откройте *Help*, нажмите *Copy details* и вставьте сюда. Там версия Kotha и вашего компьютера и ничего из того, что вы диктовали.
Что вы делали и что произошло?
Отправить
Написать отзыв
Расскажите, что работает, а что нет. Аккаунт не нужен, и мы никогда не показываем вашу почту.
Как вам Kotha?
{N} из 5
Можно показать моё имя и отзыв на этом сайте.
Ваш отзыв
Отправить отзыв
Как печатать голосом
Три бесплатных способа писать голосом: в Google Docs, в любой программе с Kotha и на телефоне Android.
В Google Docs
Откройте в Chrome документ на docs.google.com.
Выберите *Tools*, затем *Voice typing* или нажмите {Ctrl} {Shift} {S}.
Выберите язык над микрофоном, нажмите на микрофон и говорите.
Это работает только в Google Docs. Для чата или письма текст нужно скопировать.
В любом текстовом поле и программе
Kotha бесплатна. Расширение для Chrome показывает микрофон у текстового поля, а приложение печатает в любой программе на компьютере.
На телефоне Android
Если на телефоне нет Gboard, установите его из Google Play и выберите как клавиатуру.
В настройках Gboard откройте *Languages* и добавьте свой язык.
Откройте любое приложение, выберите этот язык на клавиатуре, нажмите на микрофон и говорите.
Если не работает
Проверьте, что браузеру или приложению разрешён микрофон и что его не занимает другая программа.
Проверьте, что выбран язык, на котором вы говорите.
Говорите целыми предложениями рядом с микрофоном и проверьте интернет.
Прочитайте текст перед отправкой. Чаще всего ошибки бывают в именах и числах.
Отправляем…
Сообщение получено. Спасибо!
Не удалось отправить. Проверьте адрес почты и попробуйте чуть позже.
Неизвестно, дошло ли сообщение. Проверьте интернет или напишите нам на почту.
Все версии Kotha, сначала новые.
Обновлён Gemini AI до Gemini 3.5 Flash Lite с автопереключением, устранена ошибка 403 при проверке обновлений и добавлена отправка ошибок в 1 клик.
Улучшено распознавание голосовых команд Google Speech для «Отправить/Enter» и «Стоп», включая команды сразу после знаков препинания.
Добавлен режим ожидания с голосовой активацией: скажите «Hey Kotha» или «Kotha on», чтобы начать диктовку без Alt+Space, и «Kotha off» или «Kotha stop», чтобы остановить.
Добавлена отдельная карточка обновлений в Настройках с кнопкой обновления, проверка из строки меню, автопроверка каждые 6 часов и загрузка и запуск установщика в 1 клик.
Корректно подписанные сборки macOS для плавного автообновления со старых версий, полностью безрамочная плавающая панель микрофона на macOS и встроенная проверка обновлений.
Переписано нативно на Rust (5 МБ, 24 МБ ОЗУ) с голосовыми командами (Kotha stop, Kotha open, Send now, Undo last), интерфейсом на 11 языках, опциональным бесплатным ИИ Groq/Gemini для 100+ языков и 4 208 английскими словами в приложении и Chrome.
Больше никаких тихих зависаний: Kotha автоматически восстанавливается, если Chrome слышит речь без возврата текста, и корректно останавливается за 3 секунды.
Панель движется вместе с голосом, Esc останавливает диктовку, а сочетание клавиш вы выбираете сами. На сайте есть помощь для каждого устройства.
Kotha больше не останавливается на полпути, когда Mac закрывает Chrome или ненадолго пропадает интернет. В приложении есть окно с настройками, помощью и версией.
Одно окно собирает разрешения. Затем Kotha ждёт в строке меню или рядом с часами, слова видны вверху экрана, и он может запускаться вместе с компьютером.
Приложение само обновляется в Windows и на Mac. В Linux оно тоже печатает само, а код открыт по лицензии MIT.
Первое приложение для компьютера: Mac, Windows и Linux. Микрофон можно перетащить куда угодно.
Английские слова в бенгальской фразе пишутся по-английски, а бенглиш так, как его пишут люди.
У каждого языка свои знаки, Kotha начинает на основном языке вашей страны, а сочетания клавиш работают без мыши.
Расширение Chrome: нажмите на микрофон, говорите, и слова печатаются.

uk
Виберіть, де ви користуєтеся Kotha, а потім свою проблему.
Застосунок
Розширення
Спершу спробуйте це
Відкрийте будь-який сайт і перевірте інтернет. Без нього Kotha вас не почує.
Закрийте Kotha і відкрийте знову. У Chrome оновіть сторінку.
У застосунку відкрийте *Settings…* і *Permissions*. Усюди має бути зелена позначка.
Досі не працює?
Розкажіть, що відбувається. Ми читаємо кожне повідомлення й відповідаємо поштою.
{D}: розв’язання проблем із Kotha
Встановлення та запуск
Розпізнавання
Введення тексту
Сполучення клавіш і оновлення
Mac не зміг перевірити Kotha
Mac пише, що застосунок не підтримується
У вас файл для іншого чипа. Подивіться чип у *About This Mac* в меню Apple і завантажте потрібний файл.
Не можу знайти Kotha після запуску
Він чекає в рядку меню вгорі, а не в Dock. Якщо його закриває виріз камери, відкрийте Kotha ще раз з *Applications*.
Mac закриває Chrome, через який слухає Kotha. Відкрийте *System Settings*, *General*, *Login Items & Extensions* і ввімкніть *Google Chrome* у розділі *App Background Activity*.
Установіть Google Chrome або Microsoft Edge. Safari, Chromium і Chrome з Flatpak не підходять.
Відкрийте *System Settings*, *Privacy & Security*, *Microphone* і ввімкніть Kotha. Потім закрийте Kotha і відкрийте знову.
Під’єднайте мікрофон ще раз. У налаштуваннях звуку має бути вибраний потрібний мікрофон, і він не має бути вимкнений.
Закрийте дзвінки й запис, як-от Zoom, Meet, Teams чи OBS, і запустіть Kotha знову.
Перевірте інтернет. Якщо він працює, вимкніть VPN або спробуйте іншу мережу: деякі офіси й школи блокують службу мовлення.
Найчастіше так буває на комп’ютерах, якими керує офіс або школа. Попросіть відповідальну особу дозволити розпізнавання мовлення в Chrome.
Перезавантажте комп’ютер. Якщо не допомогло, відкрийте Chrome, дайте йому оновитися й спробуйте знову.
Після хвилини без слів Kotha вимикає мікрофон. Увімкніть його знову сполученням клавіш.
Зелені смужки не рухаються
На вашому комп’ютері вимкнено анімацію. Усе інше працює як завжди.
Клацніть значок Kotha і відкрийте *Settings…*, *Permissions*. Натисніть *Allow* біля введення тексту. Якщо Kotha вже ввімкнено у списку Mac, видаліть його звідти й дозвольте знову.
Спершу перевірте мову. Потім говоріть цілими реченнями, у звичайному темпі, близько до мікрофона. Найчастіше помилки в іменах і числах, тож перечитуйте їх.
Мабуть, ті самі клавіші займає інший застосунок. Клацніть значок Kotha, відкрийте *Settings…*, натисніть *Change* біля сполучення й виберіть інші.
Клацніть значок Kotha, виберіть *About* і натисніть *Check for updates*. Якщо не вийшло, завантажте найновішу версію й установіть поверх старої. Налаштування залишаться.
Ця Windows блокує всі застосунки без платного сертифіката, і дозволити лише один не можна. Залиште захист увімкненим і користуйтеся Kotha для Chrome.
Антивірус видаляє файл
Переконайтеся, що завантажили його з kotha.softnove.com. Не вимикайте антивірус. Повідомте нас, а поки користуйтеся Kotha для Chrome.
Він чекає біля годинника. Натисніть там стрілку *^*, щоб побачити приховані значки, або відкрийте Kotha знову з меню «Пуск».
Відкрийте *Settings*, *Privacy & security*, *Microphone* і ввімкніть *Microphone access* та *Let desktop apps access your microphone*.
Спершу клацніть у тексті, щоб там блимав курсор. Якщо так лише в одній програмі, можливо, вона запущена від імені адміністратора. Відкрийте її звичайним способом.
Windows може перемикати розкладку клавішами {Alt} {Shift}.
Файл .deb не відкривається
Відкрийте термінал у папці з файлом і виконайте ~sudo apt install ./Kotha-linux.deb~. Він для Ubuntu, Debian і Mint на 64-бітному комп’ютері Intel або AMD.
Деякі робочі столи ховають його, доки ви не додасте розширення *AppIndicator and KStatusNotifierItem Support*. Якщо знову відкрити Kotha з меню застосунків, з’явиться його вікно.
Якщо ви відмовили, закрийте Kotha і відкрийте знову, і запит з’явиться ще раз.
Робочий стіл не дає Kotha друкувати, тож вставте слова через {Ctrl} {V}. У старіших системах (X11) перевірте, чи встановлено ~xdotool~.
У терміналі нічого не з’являється
Термінали не вставляють текст через {Ctrl} {V}. Продиктуйте в текстовий редактор і скопіюйте.
У новіших системах (Wayland) додайте в налаштуваннях клавіатури сполучення, яке запускає ~kotha-desktop --toggle~. Кнопка *Stop* на панелі теж працює.
Під час оновлення просить мій пароль
Його питає ваша система, адже встановлювати застосунки може лише адміністратор. Kotha пароля не бачить.
Спершу розпакуйте *kotha.zip*. Потім виберіть *Load unpacked* і папку, у якій є *manifest.json*.
Kotha зник або вимкнений
Відкрийте ~chrome://extensions~ і не вимикайте *Developer mode*. Якщо папку перемістили чи видалили, розпакуйте її знову й виберіть *Load unpacked*.
Розширення не оновлюється саме. Завантажте новий файл, замініть вміст папки й натисніть кнопку оновлення на картці Kotha в ~chrome://extensions~.
Біля текстового поля немає мікрофона
Оновіть сторінку. У полях пароля й на власних сторінках Chrome мікрофона не буває.
Мікрофон щось закриває
Перетягніть його в інше місце. Kotha запам’ятовує місце на кожному сайті.
Натисніть *Allow microphone* на панелі й виберіть *Allow*. Якщо Chrome не питає, відкрийте ~chrome://settings/content/microphone~ і приберіть Kotha зі списку заблокованих.
Користуйтеся Google Chrome. У Brave та деяких інших браузерах немає його служби мовлення.
Зупиняється, коли я змінюю вкладку
Так задумано, щоб мікрофон не лишався ввімкненим на вкладці, якої ви не бачите. Щоб говорити, переходячи між вікнами, користуйтеся застосунком для комп’ютера.
Розширення не може друкувати в Google Docs. Натисніть *Copy* і вставте або користуйтеся застосунком для комп’ютера.
Подвійне {Ctrl} працює лише в текстовому полі. Інше сполучення задається в ~chrome://extensions/shortcuts~.
Розкажіть, що не так, щоб ми могли виправити. Обліковий запис не потрібен. Відповідаємо поштою, зазвичай за один робочий день.
Де ви користуєтеся Kotha?
Виберіть
У чому проблема?
Не встановлюється або не відкривається
Не чує мене
Зупиняється сам
Слова не потрапляють у мою програму
Неправильні слова або знаки
Сполучення клавіш не працює
Не оновлюється
Інше
Дані Kotha (якщо є)
У застосунку відкрийте *Help*, натисніть *Copy details* і вставте сюди. Там версія Kotha й вашого комп’ютера і нічого з того, що ви диктували.
Що ви робили і що сталося?
Надіслати
Написати відгук
Розкажіть, що працює, а що ні. Обліковий запис не потрібен, і ми ніколи не показуємо вашу пошту.
Як вам Kotha?
{N} з 5
Можна показати моє ім’я та відгук на цьому сайті.
Ваш відгук
Надіслати відгук
Як друкувати голосом
Три безкоштовні способи писати голосом: у Google Docs, у будь-якій програмі з Kotha і на телефоні Android.
У Google Docs
Відкрийте в Chrome документ на docs.google.com.
Виберіть *Tools*, потім *Voice typing* або натисніть {Ctrl} {Shift} {S}.
Виберіть мову над мікрофоном, натисніть на мікрофон і говоріть.
Це працює лише в Google Docs. Для чату чи листа текст треба скопіювати.
У будь-якому текстовому полі та програмі
Kotha безкоштовна. Розширення для Chrome показує мікрофон біля текстового поля, а застосунок друкує в будь-якій програмі на комп’ютері.
На телефоні Android
Якщо на телефоні немає Gboard, установіть його з Google Play і виберіть як клавіатуру.
У налаштуваннях Gboard відкрийте *Languages* і додайте свою мову.
Відкрийте будь-який застосунок, виберіть цю мову на клавіатурі, торкніться мікрофона й говоріть.
Якщо не працює
Перевірте, чи браузеру або застосунку дозволено мікрофон і чи не використовує його інша програма.
Перевірте, чи вибрано мову, якою ви говорите.
Говоріть цілими реченнями біля мікрофона й перевірте інтернет.
Прочитайте текст перед надсиланням. Найчастіше помилки бувають в іменах і числах.
Надсилаємо…
Повідомлення отримано. Дякуємо!
Не вдалося надіслати. Перевірте адресу пошти й спробуйте трохи пізніше.
Невідомо, чи дійшло повідомлення. Перевірте інтернет або напишіть нам на пошту.
Усі версії Kotha, спершу найновіші.
Оновлено Gemini AI до Gemini 3.5 Flash Lite з автоперемиканням, усунуто помилку 403 при перевірці оновлень і додано звіт про помилки в 1 клік.
Покращено розпізнавання голосових команд Google Speech для «Надіслати/Enter» та «Стоп», зокрема одразу після розділових знаків.
Додано режим очікування з голосовою активацією: скажіть «Hey Kotha» або «Kotha on», щоб почати диктування без Alt+Space, і «Kotha off» або «Kotha stop», щоб зупинити.
Додано окрему картку оновлень у Налаштуваннях із кнопкою оновлення, перевірку з панелі меню, автоперевірку кожні 6 годин та завантаження й відкриття інсталятора в 1 клік.
Коректно підписані збірки macOS для плавного автооновлення зі старих версій, повністю безрамкова плаваюча панель мікрофона на macOS і вбудована перевірка оновлень.
Переписано нативно на Rust (5 МБ, 24 МБ ОЗП) із голосовими командами (Kotha stop, Kotha open, Send now, Undo last), інтерфейсом 11 мовами, опціональним безкоштовним ШІ Groq/Gemini для 100+ мов і 4 208 англійськими словами на комп’ютері та в Chrome.
Більше жодних тихих зависань: Kotha автоматично відновлюється, якщо Chrome чує мовлення без повернення тексту, і коректно зупиняється за 3 секунди.
Панель рухається разом із голосом, Esc зупиняє диктування, а сполучення клавіш ви вибираєте самі. На сайті є допомога для кожного пристрою.
Kotha більше не зупиняється на півдорозі, коли Mac закриває Chrome або ненадовго зникає інтернет. У застосунку є вікно з налаштуваннями, допомогою та версією.
Одне вікно збирає дозволи. Потім Kotha чекає в рядку меню або біля годинника, слова видно вгорі екрана, і він може запускатися разом із комп’ютером.
Застосунок сам оновлюється у Windows і на Mac. У Linux він теж друкує сам, а код відкритий за ліцензією MIT.
Перший застосунок для комп’ютера: Mac, Windows і Linux. Мікрофон можна перетягнути куди завгодно.
Англійські слова в бенгальському реченні пишуться англійською, а бенгліш так, як його пишуть люди.
Кожна мова має свої знаки, Kotha починає основною мовою вашої країни, а сполучення клавіш працюють без миші.
Розширення Chrome: натисніть на мікрофон, говоріть, і слова друкуються.

id
Pilih tempat Anda memakai Kotha, lalu masalah yang Anda lihat.
Aplikasi
Ekstensi
Coba ini dulu
Buka situs apa saja untuk memeriksa internet. Kotha membutuhkannya untuk mendengar Anda.
Tutup Kotha lalu buka lagi. Di Chrome, muat ulang halaman.
Di aplikasi, buka *Settings…* dan *Permissions*. Semuanya harus bertanda centang hijau.
Masih belum berfungsi?
Ceritakan apa yang terjadi. Kami membaca setiap laporan dan membalas lewat email.
{D}: atasi masalah Kotha
Memasang dan membuka
Mendengarkan
Mengetik
Pintasan dan pembaruan
Mac tidak dapat memverifikasi Kotha
Mac berkata aplikasi tidak didukung
File Anda untuk chip yang lain. Lihat chip di *About This Mac* pada menu Apple dan unduh file yang sesuai.
Saya tidak menemukan Kotha setelah dibuka
Kotha menunggu di bilah menu atas, bukan di Dock. Jika tertutup takik kamera, buka lagi Kotha dari *Applications*.
Mac menutup Chrome yang dipakai Kotha untuk mendengar. Buka *System Settings*, *General*, *Login Items & Extensions*, lalu aktifkan *Google Chrome* di *App Background Activity*.
Pasang Google Chrome atau Microsoft Edge. Safari, Chromium, dan Chrome dari Flatpak tidak bisa dipakai.
Buka *System Settings*, *Privacy & Security*, *Microphone*, lalu aktifkan Kotha. Setelah itu tutup Kotha dan buka lagi.
Sambungkan mikrofon lagi. Di pengaturan suara, mikrofon yang benar harus dipilih sebagai masukan dan tidak dibisukan.
Tutup panggilan dan perekam seperti Zoom, Meet, Teams, atau OBS, lalu mulai Kotha lagi.
Periksa internet Anda. Jika berfungsi, matikan VPN atau coba jaringan lain: beberapa kantor dan sekolah memblokir layanan suara.
Ini paling sering terjadi di komputer yang dikelola kantor atau sekolah. Minta pengelolanya mengizinkan pengenalan suara di Chrome.
Mulai ulang komputer. Jika tetap sama, buka Chrome, tunggu pembaruannya selesai, lalu coba lagi.
Setelah satu menit tanpa kata, Kotha mematikan mikrofon. Mulai lagi dengan pintasan.
Batang hijau tidak bergerak
Animasi dimatikan di komputer Anda. Yang lain berfungsi seperti biasa.
Klik ikon Kotha dan buka *Settings…*, *Permissions*. Tekan *Allow* di samping mengetik. Jika Kotha sudah aktif di daftar Mac, hapus dari sana dan izinkan lagi.
Periksa bahasanya dulu. Lalu ucapkan kalimat utuh dengan kecepatan biasa, dekat mikrofon. Nama dan angka paling sering salah, jadi baca ulang.
Mungkin aplikasi lain memakai tombol yang sama. Klik ikon Kotha, buka *Settings…*, tekan *Change* di samping pintasan dan pilih yang lain.
Klik ikon Kotha, pilih *About* dan tekan *Check for updates*. Jika gagal, unduh versi terbaru dan pasang di atas yang lama. Pengaturan Anda tetap ada.
Windows ini memblokir semua aplikasi tanpa sertifikat berbayar, dan tidak bisa mengizinkan satu saja. Biarkan perlindungan itu aktif dan pakai Kotha untuk Chrome.
Antivirus menghapus file
Pastikan Anda mengunduhnya dari kotha.softnove.com. Jangan matikan antivirus. Laporkan kepada kami dan sementara itu pakai Kotha untuk Chrome.
Kotha menunggu di samping jam. Klik panah *^* di sana untuk melihat ikon tersembunyi, atau buka lagi Kotha dari menu Start.
Buka *Settings*, *Privacy & security*, *Microphone*, lalu aktifkan *Microphone access* dan *Let desktop apps access your microphone*.
Klik dulu di dalam teks agar kursor berkedip di sana. Jika hanya terjadi di satu program, mungkin program itu berjalan sebagai administrator. Buka dengan cara biasa.
Windows bisa memakai {Alt} {Shift} untuk mengganti papan ketik.
File .deb tidak bisa dibuka
Buka terminal di folder file itu dan jalankan ~sudo apt install ./Kotha-linux.deb~. File ini untuk Ubuntu, Debian, dan Mint di komputer Intel atau AMD 64-bit.
Beberapa desktop menyembunyikannya sampai Anda menambahkan ekstensi *AppIndicator and KStatusNotifierItem Support*. Membuka lagi Kotha dari menu aplikasi akan menampilkan jendelanya.
Jika Anda menolaknya, tutup Kotha dan buka lagi agar ditanya sekali lagi.
Desktop Anda tidak mengizinkan Kotha mengetik, jadi tempel kata-katanya dengan {Ctrl} {V}. Di sistem lama (X11), pastikan ~xdotool~ terpasang.
Tidak ada yang muncul di terminal
Terminal tidak menempel dengan {Ctrl} {V}. Diktekan di editor teks lalu salin.
Di sistem baru (Wayland), tambahkan pintasan di pengaturan papan ketik yang menjalankan ~kotha-desktop --toggle~. Tombol *Stop* di bilah juga berfungsi.
Kata sandi saya diminta saat memperbarui
Itu permintaan sistem Anda sendiri, karena hanya administrator yang boleh memasang aplikasi. Kotha tidak melihat kata sandinya.
Ekstrak *kotha.zip* dulu. Lalu pilih *Load unpacked* dan folder yang berisi file *manifest.json*.
Kotha hilang atau mati
Buka ~chrome://extensions~ dan biarkan *Developer mode* aktif. Jika foldernya dipindah atau dihapus, ekstrak lagi dan pilih *Load unpacked*.
Ekstensi tidak memperbarui sendiri. Unduh file baru, ganti isi folder, lalu tekan tombol muat ulang di kartu Kotha di ~chrome://extensions~.
Mikrofon tidak muncul di kotak teks
Muat ulang halaman. Kotak kata sandi dan halaman milik Chrome tidak pernah diberi mikrofon.
Mikrofon menutupi sesuatu
Seret ke tempat lain. Kotha mengingat tempatnya di setiap situs.
Tekan *Allow microphone* di bilah dan pilih *Allow*. Jika Chrome tidak bertanya, buka ~chrome://settings/content/microphone~ dan hapus Kotha dari daftar yang diblokir.
Pakai Google Chrome. Brave dan beberapa browser lain tidak punya layanan suaranya.
Berhenti saat saya pindah tab
Itu disengaja, agar mikrofon tidak pernah menyala di tab yang tidak Anda lihat. Untuk bicara sambil berpindah jendela, pakai aplikasi desktop.
Ekstensi tidak bisa mengetik di Google Docs. Tekan *Copy* lalu tempel, atau pakai aplikasi desktop.
{Ctrl} dua kali hanya berfungsi di dalam kotak teks. Atur pintasan lainnya di ~chrome://extensions/shortcuts~.
Ceritakan apa yang salah agar bisa kami perbaiki. Tidak perlu akun. Kami membalas lewat email, biasanya dalam satu hari kerja.
Di mana Anda memakai Kotha?
Pilih
Apa masalahnya?
Tidak bisa dipasang atau dibuka
Tidak mendengar saya
Berhenti sendiri
Kata-kata tidak masuk ke program saya
Kata atau tanda baca salah
Pintasan tidak berfungsi
Tidak memperbarui
Hal lain
Detail Kotha (jika ada)
Di aplikasi, buka *Help*, tekan *Copy details* dan tempel di sini. Isinya versi Kotha dan komputer Anda, bukan apa yang Anda diktekan.
Apa yang Anda lakukan, dan apa yang terjadi?
Kirim laporan
Tulis ulasan
Ceritakan apa yang baik dan yang tidak. Anda tidak perlu akun, dan email Anda tidak pernah kami tampilkan.
Bagaimana Kotha menurut Anda?
{N} dari 5
Nama dan ulasan saya boleh ditampilkan di situs ini.
Ulasan Anda
Kirim ulasan
Cara mengetik dengan suara
Tiga cara gratis mengetik dengan berbicara: di Google Docs, di semua program dengan Kotha, dan di ponsel Android.
Di Google Docs
Buka dokumen di docs.google.com dengan Chrome.
Pilih *Tools*, lalu *Voice typing*, atau tekan {Ctrl} {Shift} {S}.
Pilih bahasa Anda di atas mikrofon, klik mikrofon, lalu bicara.
Ini hanya berfungsi di Google Docs. Untuk obrolan atau email, salin teksnya.
Di semua kotak teks dan program
Kotha gratis. Ekstensi Chrome-nya menaruh mikrofon di kotak teks yang Anda pakai, dan aplikasinya mengetik di semua program di komputer.
Di ponsel Android
Pasang Gboard dari Google Play jika belum ada di ponsel, lalu jadikan papan ketik Anda.
Di setelan Gboard, buka *Languages* dan tambahkan bahasa Anda.
Buka aplikasi apa pun, pilih bahasa itu di papan ketik, ketuk mikrofon, lalu bicara.
Jika tidak berfungsi
Pastikan browser atau aplikasi boleh memakai mikrofon dan tidak ada program lain yang memakainya.
Pastikan bahasa yang dipilih adalah bahasa yang Anda ucapkan.
Ucapkan kalimat utuh dekat mikrofon dan periksa internet Anda.
Baca teksnya sekali sebelum dikirim. Nama dan angka paling sering salah.
Mengirim…
Pesan diterima. Terima kasih!
Gagal mengirim. Periksa alamat email Anda dan coba lagi sebentar lagi.
Belum pasti pesan sudah sampai. Periksa internet Anda atau kirim email kepada kami.
Semua versi Kotha, yang terbaru di atas.
Memperbarui Gemini AI ke Gemini 3.5 Flash Lite dengan fallback otomatis, memperbaiki batas 403 pembaruan, dan menambahkan lapor error 1-klik.
Meningkatkan akurasi perintah suara Google Speech untuk Kirim/Enter dan Berhenti, termasuk tepat setelah tanda baca.
Menambahkan Siaga Kata Bangun Bebas Genggam: ucapkan “Hey Kotha” atau “Kotha on” untuk mulai mengetik tanpa menekan Alt+Space, dan “Kotha off” atau “Kotha stop” untuk berhenti.
Menambahkan kartu Pembaruan khusus di Pengaturan dengan tombol Refresh, pemeriksaan dari bilah menu, pemeriksaan otomatis setiap 6 jam, dan unduh serta buka pemasang dalam 1 klik.
Build macOS yang ditandatangani dengan benar untuk pembaruan otomatis mulus dari versi lama, bilah mikrofon mengambang tanpa bingkai di macOS, dan pemeriksa pembaruan bawaan.
Dibangun ulang secara natif dengan Rust (5 MB, 24 MB RAM) lengkap dengan perintah suara (Kotha stop, Kotha open, Send now, Undo last), antarmuka 11 bahasa, AI gratis opsional Groq/Gemini untuk 100+ bahasa, dan 4.208 kata Inggris di desktop serta Chrome.
Tidak ada lagi macet diam-diam: Kotha pulih otomatis jika Chrome mendengar suara tanpa mengembalikan teks, dan berhenti rapi dalam 3 detik.
Bilah bergerak mengikuti suara Anda, Esc menghentikan dikte, dan Anda memilih pintasan sendiri. Situs punya bantuan untuk setiap perangkat.
Kotha tidak lagi berhenti di tengah jalan saat Mac menutup Chrome atau internet putus sebentar. Aplikasi punya jendela untuk pengaturan, bantuan, dan versi.
Satu jendela mengurus semua izin. Lalu Kotha menunggu di bilah menu atau di samping jam, kata-kata tampil di atas layar, dan bisa terbuka saat komputer menyala.
Aplikasi desktop memperbarui sendiri di Windows dan Mac. Di Linux juga mengetik sendiri, dan kodenya terbuka dengan lisensi MIT.
Aplikasi desktop pertama, untuk Mac, Windows, dan Linux. Mikrofon bisa diseret ke mana saja.
Kata Inggris dalam kalimat Bengali diketik dalam bahasa Inggris, dan Banglish dieja seperti orang menulisnya.
Setiap bahasa punya tanda bacanya sendiri, Kotha mulai dalam bahasa utama negara Anda, dan pintasan berfungsi tanpa mouse.
Ekstensi Chrome: klik mikrofon, bicara, dan kata-kata Anda diketik.

ms
Pilih tempat anda menggunakan Kotha, kemudian masalah yang anda lihat.
Aplikasi
Sambungan
Cuba ini dahulu
Buka mana-mana laman web untuk memeriksa internet. Kotha memerlukannya untuk mendengar anda.
Tutup Kotha dan buka semula. Dalam Chrome, muat semula halaman.
Dalam aplikasi, buka *Settings…* dan *Permissions*. Semuanya perlu bertanda hijau.
Masih tidak berfungsi?
Beritahu kami apa yang berlaku. Kami membaca setiap laporan dan menjawab melalui e-mel.
{D}: selesaikan masalah Kotha
Memasang dan membuka
Mendengar
Menaip
Pintasan dan kemas kini
Mac tidak dapat mengesahkan Kotha
Mac mengatakan aplikasi tidak disokong
Fail anda untuk cip yang lain. Lihat cip di *About This Mac* dalam menu Apple dan muat turun fail yang betul.
Saya tidak jumpa Kotha selepas membukanya
Ia menunggu di bar menu di atas, bukan di Dock. Jika takuk kamera menutupnya, buka semula Kotha dari *Applications*.
Mac menutup Chrome yang digunakan Kotha untuk mendengar. Buka *System Settings*, *General*, *Login Items & Extensions*, dan hidupkan *Google Chrome* di bawah *App Background Activity*.
Pasang Google Chrome atau Microsoft Edge. Safari, Chromium dan Chrome daripada Flatpak tidak berfungsi.
Buka *System Settings*, *Privacy & Security*, *Microphone*, dan hidupkan Kotha. Kemudian tutup Kotha dan buka semula.
Sambungkan semula mikrofon. Dalam tetapan bunyi, mikrofon yang betul mesti dipilih sebagai input dan tidak disenyapkan.
Tutup panggilan dan perakam seperti Zoom, Meet, Teams atau OBS, kemudian mulakan Kotha semula.
Periksa internet anda. Jika berfungsi, matikan VPN atau cuba rangkaian lain: sesetengah pejabat dan sekolah menyekat perkhidmatan pertuturan.
Ini kerap berlaku pada komputer yang diurus oleh pejabat atau sekolah. Minta pengurusnya membenarkan pengecaman pertuturan dalam Chrome.
Mulakan semula komputer. Jika masih sama, buka Chrome, biarkan ia selesai mengemas kini dan cuba lagi.
Selepas seminit tanpa kata, Kotha mematikan mikrofon. Mulakan semula dengan pintasan.
Bar hijau tidak bergerak
Animasi dimatikan pada komputer anda. Yang lain berfungsi seperti biasa.
Klik ikon Kotha dan buka *Settings…*, *Permissions*. Tekan *Allow* di sebelah menaip. Jika Kotha sudah hidup dalam senarai Mac, buang dari situ dan benarkan semula.
Periksa bahasa dahulu. Kemudian sebut ayat penuh pada kelajuan biasa, dekat dengan mikrofon. Nama dan nombor paling kerap salah, jadi baca semula.
Mungkin aplikasi lain menggunakan kekunci yang sama. Klik ikon Kotha, buka *Settings…*, tekan *Change* di sebelah pintasan dan pilih yang lain.
Klik ikon Kotha, pilih *About* dan tekan *Check for updates*. Jika gagal, muat turun versi terbaharu dan pasang di atas yang lama. Tetapan anda kekal.
Windows ini menyekat semua aplikasi tanpa sijil berbayar, dan satu aplikasi sahaja tidak boleh dibenarkan. Biarkan perlindungan itu hidup dan gunakan Kotha untuk Chrome.
Antivirus membuang fail
Pastikan anda memuat turunnya dari kotha.softnove.com. Jangan matikan antivirus. Laporkan kepada kami dan gunakan Kotha untuk Chrome buat sementara.
Ia menunggu di sebelah jam. Klik anak panah *^* di situ untuk melihat ikon tersembunyi, atau buka semula Kotha dari menu Start.
Buka *Settings*, *Privacy & security*, *Microphone*, dan hidupkan *Microphone access* serta *Let desktop apps access your microphone*.
Klik dalam teks dahulu supaya kursor berkelip di situ. Jika hanya satu program begini, mungkin ia berjalan sebagai pentadbir. Buka dengan cara biasa.
Windows mungkin menggunakan {Alt} {Shift} untuk menukar papan kekunci.
Fail .deb tidak boleh dibuka
Buka terminal dalam folder fail itu dan jalankan ~sudo apt install ./Kotha-linux.deb~. Ia untuk Ubuntu, Debian dan Mint pada komputer Intel atau AMD 64-bit.
Sesetengah desktop menyembunyikannya sehingga anda menambah sambungan *AppIndicator and KStatusNotifierItem Support*. Membuka semula Kotha dari menu aplikasi akan memaparkan tetingkapnya.
Jika anda menolaknya, tutup Kotha dan buka semula supaya ditanya sekali lagi.
Desktop anda tidak membenarkan Kotha menaip, jadi tampal kata-kata dengan {Ctrl} {V}. Pada sistem lama (X11), pastikan ~xdotool~ dipasang.
Tiada apa muncul dalam terminal
Terminal tidak menampal dengan {Ctrl} {V}. Imlak dalam editor teks dan salin.
Pada sistem baharu (Wayland), tambah pintasan dalam tetapan papan kekunci yang menjalankan ~kotha-desktop --toggle~. Butang *Stop* pada bar juga berfungsi.
Ia meminta kata laluan saya untuk mengemas kini
Itu permintaan sistem anda sendiri, kerana hanya pentadbir boleh memasang aplikasi. Kotha tidak melihat kata laluan itu.
Nyahzip *kotha.zip* dahulu. Kemudian pilih *Load unpacked* dan folder yang mengandungi fail *manifest.json*.
Kotha hilang atau dimatikan
Buka ~chrome://extensions~ dan biarkan *Developer mode* hidup. Jika folder dipindah atau dipadam, nyahzip semula dan pilih *Load unpacked*.
Sambungan tidak mengemas kini sendiri. Muat turun fail baharu, gantikan isi folder dan tekan butang muat semula pada kad Kotha di ~chrome://extensions~.
Tiada mikrofon pada kotak teks
Muat semula halaman. Kotak kata laluan dan halaman Chrome sendiri tidak pernah mendapat mikrofon.
Mikrofon menutup sesuatu
Seret ke tempat lain. Kotha mengingati tempatnya pada setiap laman.
Tekan *Allow microphone* pada bar dan pilih *Allow*. Jika Chrome tidak bertanya, buka ~chrome://settings/content/microphone~ dan buang Kotha daripada senarai yang disekat.
Gunakan Google Chrome. Brave dan beberapa pelayar lain tidak mempunyai perkhidmatan pertuturannya.
Ia berhenti apabila saya menukar tab
Itu disengajakan, supaya mikrofon tidak pernah hidup dalam tab yang anda tidak lihat. Untuk bercakap sambil bertukar tetingkap, gunakan aplikasi desktop.
Sambungan tidak boleh menaip dalam Google Docs. Tekan *Copy* dan tampal, atau gunakan aplikasi desktop.
{Ctrl} dua kali hanya berfungsi dalam kotak teks. Tetapkan pintasan lain di ~chrome://extensions/shortcuts~.
Beritahu kami apa yang tidak kena supaya kami boleh membaikinya. Tidak perlu akaun. Kami menjawab melalui e-mel, biasanya dalam satu hari bekerja.
Di manakah anda menggunakan Kotha?
Pilih
Apakah masalahnya?
Tidak boleh dipasang atau dibuka
Tidak mendengar saya
Berhenti sendiri
Kata-kata tidak masuk ke program saya
Perkataan atau tanda baca salah
Pintasan tidak berfungsi
Tidak mengemas kini
Perkara lain
Butiran Kotha (jika ada)
Dalam aplikasi, buka *Help*, tekan *Copy details* dan tampal di sini. Ia mengandungi versi Kotha dan komputer anda, bukan apa yang anda imlakkan.
Apa yang anda buat, dan apa yang berlaku?
Hantar laporan
Tulis ulasan
Beritahu kami apa yang baik dan apa yang tidak. Anda tidak perlu akaun, dan e-mel anda tidak pernah dipaparkan.
Bagaimanakah Kotha bagi anda?
{N} daripada 5
Nama dan ulasan saya boleh dipaparkan di laman ini.
Ulasan anda
Hantar ulasan
Cara menaip dengan suara
Tiga cara percuma menaip dengan bercakap: di Google Docs, di semua program dengan Kotha, dan pada telefon Android.
Di Google Docs
Buka dokumen di docs.google.com dengan Chrome.
Pilih *Tools*, kemudian *Voice typing*, atau tekan {Ctrl} {Shift} {S}.
Pilih bahasa anda di atas mikrofon, klik mikrofon dan bercakap.
Ini hanya berfungsi di Google Docs. Untuk sembang atau e-mel, salin teksnya.
Di semua kotak teks dan program
Kotha percuma. Sambungan Chrome meletakkan mikrofon pada kotak teks yang anda guna, dan aplikasinya menaip di semua program pada komputer.
Pada telefon Android
Pasang Gboard dari Google Play jika telefon anda tiada, dan jadikannya papan kekunci anda.
Dalam tetapan Gboard, buka *Languages* dan tambah bahasa anda.
Buka mana-mana aplikasi, pilih bahasa itu pada papan kekunci, ketik mikrofon dan bercakap.
Jika tidak berfungsi
Pastikan pelayar atau aplikasi boleh menggunakan mikrofon dan tiada program lain menggunakannya.
Pastikan bahasa yang dipilih ialah bahasa yang anda tuturkan.
Sebut ayat penuh dekat dengan mikrofon dan periksa internet anda.
Baca teks sekali sebelum dihantar. Nama dan nombor paling kerap salah.
Menghantar…
Mesej diterima. Terima kasih!
Tidak dapat dihantar. Periksa alamat e-mel anda dan cuba lagi sebentar nanti.
Tidak pasti sama ada mesej sampai. Periksa internet anda atau e-mel kepada kami.
Semua versi Kotha, yang terbaharu dahulu.
Menaik taraf Gemini AI kepada Gemini 3.5 Flash Lite dengan sandaran automatik, membaiki ralat 403 kemas kini dan menambah laporan ralat 1-klik.
Meningkatkan ketepatan arahan suara Google Speech untuk Hantar/Enter dan Henti, termasuk tepat selepas tanda baca.
Menambah Siaga Kata Bangun Bebas Tangan: sebut “Hey Kotha” atau “Kotha on” untuk mula menaip tanpa menekan Alt+Space, dan “Kotha off” atau “Kotha stop” untuk berhenti.
Menambah kad Kemas Kini khusus dalam Tetapan dengan butang Muat Semula, semakan bar menu, semakan automatik setiap 6 jam, dan muat turun serta buka pemasang dengan 1 klik.
Binaan macOS yang ditandatangani dengan betul untuk kemas kini automatik lancar daripada versi lama, bar mikrofon terapung tanpa bingkai sepenuhnya pada macOS, dan penyemak kemas kini terbina dalam.
Dibina semula secara natif dengan Rust (5 MB, 24 MB RAM) bersama arahan suara (Kotha stop, Kotha open, Send now, Undo last), antara muka 11 bahasa, AI percuma pilihan Groq/Gemini untuk 100+ bahasa, dan 4,208 perkataan Inggeris pada desktop serta Chrome.
Tiada lagi tersekat secara senyap: Kotha pulih secara automatik jika Chrome mendengar suara tanpa memulangkan teks, dan berhenti dalam 3 saat.
Bar bergerak mengikut suara anda, Esc menghentikan imlak, dan anda memilih pintasan sendiri. Laman web mempunyai bantuan bagi setiap peranti.
Kotha tidak lagi berhenti separuh jalan apabila Mac menutup Chrome atau internet terputus sebentar. Aplikasi mempunyai tetingkap untuk tetapan, bantuan dan versi.
Satu tetingkap menguruskan kebenaran. Kemudian Kotha menunggu di bar menu atau di sebelah jam, kata-kata dipaparkan di atas skrin, dan ia boleh dibuka bersama komputer.
Aplikasi desktop mengemas kini sendiri pada Windows dan Mac. Pada Linux ia juga menaip sendiri, dan kodnya terbuka di bawah lesen MIT.
Aplikasi desktop pertama, untuk Mac, Windows dan Linux. Mikrofon boleh diseret ke mana-mana.
Perkataan Inggeris dalam ayat Bengali ditaip dalam bahasa Inggeris, dan Banglish dieja seperti orang menulisnya.
Setiap bahasa mendapat tanda bacanya sendiri, Kotha bermula dalam bahasa utama negara anda, dan pintasan berfungsi tanpa tetikus.
Sambungan Chrome: klik mikrofon, bercakap, dan kata-kata anda ditaip.

fil
Piliin kung saan mo ginagamit ang Kotha, tapos ang problemang nakikita mo.
Ang app
Ang extension
Subukan muna ang mga ito
Magbukas ng kahit anong website para tingnan ang internet mo. Kailangan ito ng Kotha para marinig ka.
Isara ang Kotha at buksan ulit. Sa Chrome, i-refresh ang page.
Sa app, buksan ang *Settings…* at *Permissions*. Dapat may berdeng tsek ang lahat doon.
Hindi pa rin gumagana?
Sabihin sa amin ang nangyayari. Binabasa namin ang bawat report at sumasagot kami sa email.
{D}: ayusin ang mga problema sa Kotha
Pag-install at pagbukas
Pakikinig
Pag-type
Shortcut at mga update
Hindi ma-verify ng Mac ang Kotha
Sabi ng Mac, hindi suportado ang app
Pang-ibang chip ang file mo. Tingnan ang chip sa *About This Mac* sa Apple menu at i-download ang tamang file.
Hindi ko makita ang Kotha pagkabukas
Naghihintay ito sa menu bar sa itaas, hindi sa Dock. Kung natatakpan ng notch ng camera, buksan ulit ang Kotha mula sa *Applications*.
Isinasara ng Mac ang Chrome na ginagamit ng Kotha sa pakikinig. Buksan ang *System Settings*, *General*, *Login Items & Extensions*, at i-on ang *Google Chrome* sa *App Background Activity*.
I-install ang Google Chrome o Microsoft Edge. Hindi gumagana ang Safari, Chromium at Chrome mula sa Flatpak.
Buksan ang *System Settings*, *Privacy & Security*, *Microphone*, at i-on ang Kotha. Tapos isara ang Kotha at buksan ulit.
Ikabit ulit ang mikropono. Sa sound settings, dapat ang tamang mikropono ang napiling input at hindi ito naka-mute.
Isara ang mga tawag at recorder gaya ng Zoom, Meet, Teams o OBS, tapos simulan ulit ang Kotha.
Tingnan ang internet mo. Kung gumagana, patayin ang VPN o sumubok ng ibang network: hinaharang ng ilang opisina at paaralan ang speech service.
Kadalasan itong nangyayari sa mga computer na hawak ng opisina o paaralan. Hilingin sa namamahala na payagan ang speech recognition sa Chrome.
I-restart ang computer. Kung ganoon pa rin, buksan ang Chrome, hayaang matapos ang update at subukan ulit.
Pagkatapos ng isang minutong walang salita, pinapatay ng Kotha ang mikropono. Simulan ulit gamit ang shortcut.
Hindi gumagalaw ang mga berdeng bar
Naka-off ang mga animation sa computer mo. Gumagana pa rin ang lahat ng iba.
I-click ang icon ng Kotha at buksan ang *Settings…*, *Permissions*. Pindutin ang *Allow* sa tabi ng pag-type. Kung naka-on na ang Kotha sa listahan ng Mac, alisin ito roon at payagan ulit.
Tingnan muna ang wika. Tapos magsalita ng buong pangungusap sa normal na bilis, malapit sa mikropono. Mga pangalan at numero ang madalas magkamali, kaya basahin ulit.
Malamang may ibang app na gumagamit ng parehong keys. I-click ang icon ng Kotha, buksan ang *Settings…*, pindutin ang *Change* sa tabi ng shortcut at pumili ng iba.
I-click ang icon ng Kotha, piliin ang *About* at pindutin ang *Check for updates*. Kung hindi gumana, i-download ang pinakabagong bersyon at i-install sa ibabaw ng luma. Mananatili ang settings mo.
Hinaharang ng Windows na ito ang bawat app na walang bayad na certificate, at hindi puwedeng isa lang ang payagan. Iwanang naka-on ang proteksyon at gamitin ang Kotha para sa Chrome.
Binubura ng antivirus ang file
Tiyaking sa kotha.softnove.com mo ito na-download. Huwag patayin ang antivirus. I-report sa amin at gamitin muna ang Kotha para sa Chrome.
Naghihintay ito sa tabi ng orasan. I-click ang arrow na *^* doon para makita ang mga nakatagong icon, o buksan ulit ang Kotha mula sa Start menu.
Buksan ang *Settings*, *Privacy & security*, *Microphone*, at i-on ang *Microphone access* at *Let desktop apps access your microphone*.
I-click muna ang text para kumurap doon ang cursor. Kung isang program lang ang ganito, baka tumatakbo ito bilang administrator. Buksan ito sa karaniwang paraan.
Puwedeng gamitin ng Windows ang {Alt} {Shift} para magpalit ng keyboard.
Hindi bumubukas ang .deb file
Magbukas ng terminal sa folder ng file at patakbuhin ang ~sudo apt install ./Kotha-linux.deb~. Para ito sa Ubuntu, Debian at Mint sa 64-bit na Intel o AMD computer.
Itinatago ito ng ilang desktop hangga’t hindi mo idinadagdag ang extension na *AppIndicator and KStatusNotifierItem Support*. Kapag binuksan ulit ang Kotha mula sa app menu, lalabas ang window nito.
Kung tinanggihan mo, isara ang Kotha at buksan ulit para tanungin kang muli.
Hindi pinapayagan ng desktop mo na mag-type ang Kotha, kaya i-paste ang mga salita gamit ang {Ctrl} {V}. Sa mas lumang system (X11), tiyaking naka-install ang ~xdotool~.
Walang lumalabas sa terminal
Hindi nagpe-paste ang mga terminal gamit ang {Ctrl} {V}. Mag-dictate sa text editor at kopyahin.
Sa mas bagong system (Wayland), magdagdag sa keyboard settings ng shortcut na nagpapatakbo ng ~kotha-desktop --toggle~. Gumagana rin ang *Stop* na button sa bar.
Hinihingi ang password ko para mag-update
Sarili mong system ang nagtatanong, dahil administrator lang ang puwedeng mag-install ng app. Hindi nakikita ng Kotha ang password.
I-unzip muna ang *kotha.zip*. Tapos piliin ang *Load unpacked* at ang folder na may file na *manifest.json*.
Nawala o naka-off ang Kotha
Buksan ang ~chrome://extensions~ at panatilihing naka-on ang *Developer mode*. Kung nailipat o nabura ang folder, i-unzip ulit at piliin ang *Load unpacked*.
Hindi kusang nag-a-update ang extension. I-download ang bagong file, palitan ang laman ng folder at pindutin ang reload button sa card ng Kotha sa ~chrome://extensions~.
Walang mikropono sa text box
I-refresh ang page. Hindi kailanman nagkakaroon ng mikropono ang mga password box at sariling page ng Chrome.
May natatakpan ang mikropono
I-drag ito sa ibang lugar. Natatandaan ng Kotha ang puwesto sa bawat site.
Pindutin ang *Allow microphone* sa bar at piliin ang *Allow*. Kung hindi magtanong ang Chrome, buksan ang ~chrome://settings/content/microphone~ at alisin ang Kotha sa listahan ng naka-block.
Gumamit ng Google Chrome. Walang speech service nito ang Brave at ilang ibang browser.
Humihinto ito kapag lumipat ako ng tab
Sinadya iyon, para hindi kailanman manatiling bukas ang mikropono sa tab na hindi mo nakikita. Para magsalita habang nagpapalipat-lipat ng window, gamitin ang desktop app.
Hindi makakapag-type ang extension sa Google Docs. Pindutin ang *Copy* at i-paste, o gamitin ang desktop app.
Sa loob lang ng text box gumagana ang dalawang {Ctrl}. Itakda ang isa pang shortcut sa ~chrome://extensions/shortcuts~.
Sabihin sa amin ang mali para maayos namin. Hindi kailangan ng account. Sumasagot kami sa email, karaniwan sa loob ng isang araw ng trabaho.
Saan mo ginagamit ang Kotha?
Pumili
Ano ang problema?
Hindi ma-install o mabuksan
Hindi ako naririnig
Kusa itong humihinto
Hindi napupunta ang mga salita sa program ko
Mali ang mga salita o bantas
Hindi gumagana ang shortcut
Hindi nag-a-update
Iba pa
Mga detalye ng Kotha (kung mayroon)
Sa app, buksan ang *Help*, pindutin ang *Copy details* at i-paste dito. Laman nito ang bersyon ng Kotha at ng computer mo, at wala sa mga idinikta mo.
Ano ang ginawa mo, at ano ang nangyari?
Ipadala ang report
Magsulat ng review
Sabihin kung ano ang gumagana at hindi. Hindi mo kailangan ng account, at hindi namin ipinapakita ang email mo.
Kumusta ang Kotha para sa iyo?
{N} sa 5
Puwede ninyong ipakita ang pangalan at review ko sa site na ito.
Ang review mo
Ipadala ang review
Paano mag-type gamit ang boses
Tatlong libreng paraan para mag-type sa pagsasalita: sa Google Docs, sa anumang program gamit ang Kotha, at sa Android phone.
Sa Google Docs
Magbukas ng dokumento sa docs.google.com gamit ang Chrome.
Piliin ang *Tools*, pagkatapos ang *Voice typing*, o pindutin ang {Ctrl} {Shift} {S}.
Piliin ang wika mo sa itaas ng mikropono, i-click ang mikropono at magsalita.
Sa Google Docs lang ito gumagana. Para sa chat o email, kopyahin ang teksto.
Sa anumang text box o program
Libre ang Kotha. Naglalagay ang Chrome extension nito ng mikropono sa text box na ginagamit mo, at nagta-type ang app nito sa bawat program sa computer.
Sa Android phone
I-install ang Gboard mula sa Google Play kung wala nito ang phone mo, at gawin itong keyboard mo.
Sa settings ng Gboard, buksan ang *Languages* at idagdag ang wika mo.
Magbukas ng anumang app, piliin ang wikang iyon sa keyboard, i-tap ang mikropono at magsalita.
Kung hindi gumagana
Tiyaking puwedeng gamitin ng browser o app ang mikropono at walang ibang program na gumagamit nito.
Tiyaking ang napiling wika ang sinasalita mo.
Magsalita nang buong pangungusap malapit sa mikropono, at tingnan ang internet mo.
Basahin muna ang teksto bago ipadala. Mga pangalan at numero ang madalas magkamali.
Ipinapadala…
Natanggap ang mensahe. Salamat!
Hindi naipadala. Tingnan ang email address mo at subukan ulit maya-maya.
Hindi matiyak kung nakarating. Tingnan ang internet mo o mag-email sa amin.
Lahat ng bersyon ng Kotha, pinakabago ang una.
Na-upgrade ang Gemini AI sa Gemini 3.5 Flash Lite na may auto-fallback, inayos ang 403 update error, at nagdagdag ng 1-click error reporting.
Pinahusay ang pagkilala ng Google Speech sa mga voice command para sa Send/Enter at Stop, kahit kasunod ng bantas.
Nagdagdag ng Hands-Free Wake Word Standby: sabihin ang “Hey Kotha” o “Kotha on” para magsimula nang hindi pumipindot ng Alt+Space, at “Kotha off” o “Kotha stop” para huminto.
Nagdagdag ng nakalaang Updates card sa Settings na may Refresh button, menu bar check, awtomatikong pag-check kada 6 na oras, at 1-click download at pagbukas ng installer.
Maayos na pirmadong macOS build para sa maayos na awtomatikong pag-update mula sa mga lumang bersyon, ganap na walang border na lumulutang na mic bar sa macOS, at built-in na update checker.
Muling binuo nang natibo sa Rust (5 MB, 24 MB RAM) na may voice commands (Kotha stop, Kotha open, Send now, Undo last), 11-wikang interface, opsyonal na libreng Groq/Gemini AI para sa 100+ wika, at 4,208 salitang Ingles sa desktop at Chrome.
Wala nang tahimik na pag-freeze: kusang bumabalik ang Kotha kung nakakarinig ang Chrome nang walang tekstong bumabalik, at malinis na humihinto sa loob ng 3 segundo.
Gumagalaw ang bar kasabay ng boses mo, pinapahinto ng Esc ang pagdidikta, at ikaw ang pumipili ng shortcut. May tulong ang website para sa bawat device.
Hindi na humihinto ang Kotha sa kalagitnaan kapag isinara ng Mac ang Chrome o saglit na nawala ang internet. May window ang app para sa settings, tulong at bersyon.
Isang window ang kumukuha ng mga pahintulot. Tapos naghihintay ang Kotha sa menu bar o sa tabi ng orasan, lumalabas ang mga salita sa itaas ng screen, at puwede itong bumukas kasabay ng computer.
Kusang nag-a-update ang desktop app sa Windows at Mac. Kusa ring nagta-type sa Linux, at bukas ang code sa ilalim ng MIT licence.
Ang unang desktop app, para sa Mac, Windows at Linux. Puwedeng i-drag ang mikropono kahit saan.
Sa Ingles tina-type ang mga salitang Ingles sa loob ng pangungusap na Bangla, at isinusulat ang Banglish gaya ng pagsulat ng mga tao.
May sariling bantas ang bawat wika, nagsisimula ang Kotha sa pangunahing wika ng bansa mo, at gumagana ang mga shortcut nang walang mouse.
Ang Chrome extension: i-click ang mikropono, magsalita, at mata-type ang mga salita mo.

vi
Chọn nơi bạn dùng Kotha, rồi chọn sự cố bạn gặp.
Ứng dụng
Tiện ích
Hãy thử những cách này trước
Mở một trang web bất kỳ để kiểm tra internet. Kotha cần internet để nghe bạn.
Thoát Kotha rồi mở lại. Trong Chrome, hãy tải lại trang.
Trong ứng dụng, mở *Settings…* và *Permissions*. Mọi mục ở đó phải có dấu tích xanh.
Vẫn chưa được?
Hãy kể cho chúng tôi chuyện gì xảy ra. Chúng tôi đọc mọi báo cáo và trả lời qua email.
{D}: khắc phục sự cố với Kotha
Cài đặt và mở
Nghe
Gõ chữ
Phím tắt và cập nhật
Mac không xác minh được Kotha
Mac báo ứng dụng không được hỗ trợ
Bạn có tệp dành cho chip kia. Xem chip ở *About This Mac* trong menu Apple rồi tải đúng tệp.
Tôi không tìm thấy Kotha sau khi mở
Kotha chờ ở thanh menu phía trên, không ở Dock. Nếu bị phần khuyết camera che, hãy mở lại Kotha từ *Applications*.
Mac đóng Chrome mà Kotha dùng để nghe. Mở *System Settings*, *General*, *Login Items & Extensions*, rồi bật *Google Chrome* trong *App Background Activity*.
Cài Google Chrome hoặc Microsoft Edge. Safari, Chromium và Chrome từ Flatpak không dùng được.
Mở *System Settings*, *Privacy & Security*, *Microphone*, rồi bật Kotha. Sau đó thoát Kotha và mở lại.
Kết nối lại micro. Trong cài đặt âm thanh, phải chọn đúng micro làm đầu vào và không tắt tiếng.
Đóng cuộc gọi và trình ghi âm như Zoom, Meet, Teams hoặc OBS, rồi khởi động lại Kotha.
Kiểm tra internet. Nếu vẫn chạy, hãy tắt VPN hoặc thử mạng khác: một số văn phòng và trường học chặn dịch vụ giọng nói.
Việc này thường xảy ra trên máy do văn phòng hoặc trường học quản lý. Hãy nhờ người phụ trách cho phép nhận dạng giọng nói trong Chrome.
Khởi động lại máy. Nếu vẫn vậy, mở Chrome, đợi cập nhật xong rồi thử lại.
Sau một phút không có lời nói, Kotha tắt micro. Bật lại bằng phím tắt.
Các vạch xanh không chuyển động
Hiệu ứng chuyển động đang tắt trên máy của bạn. Mọi thứ khác vẫn hoạt động bình thường.
Nhấp biểu tượng Kotha và mở *Settings…*, *Permissions*. Nhấn *Allow* cạnh mục gõ chữ. Nếu Kotha đã bật trong danh sách của Mac, hãy xóa ở đó rồi cho phép lại.
Kiểm tra ngôn ngữ trước. Sau đó nói trọn câu với tốc độ bình thường, gần micro. Tên và số hay sai nhất, nên hãy đọc lại.
Có lẽ ứng dụng khác dùng cùng phím. Nhấp biểu tượng Kotha, mở *Settings…*, nhấn *Change* cạnh phím tắt rồi chọn phím khác.
Nhấp biểu tượng Kotha, chọn *About* và nhấn *Check for updates*. Nếu không được, tải bản mới nhất và cài đè lên bản cũ. Cài đặt của bạn vẫn còn.
Windows này chặn mọi ứng dụng không có chứng chỉ trả phí và không thể cho phép riêng một ứng dụng. Hãy để bảo vệ đó bật và dùng Kotha cho Chrome.
Phần mềm diệt virus xóa tệp
Hãy chắc rằng bạn tải từ kotha.softnove.com. Đừng tắt phần mềm diệt virus. Báo cho chúng tôi và tạm dùng Kotha cho Chrome.
Kotha chờ cạnh đồng hồ. Nhấp mũi tên *^* ở đó để xem biểu tượng ẩn, hoặc mở lại Kotha từ menu Start.
Mở *Settings*, *Privacy & security*, *Microphone*, rồi bật *Microphone access* và *Let desktop apps access your microphone*.
Nhấp vào văn bản trước để con trỏ nhấp nháy ở đó. Nếu chỉ một chương trình bị vậy, có thể nó đang chạy với quyền quản trị. Hãy mở theo cách thường.
Windows có thể dùng {Alt} {Shift} để đổi bàn phím.
Tệp .deb không mở được
Mở terminal trong thư mục chứa tệp và chạy ~sudo apt install ./Kotha-linux.deb~. Tệp dành cho Ubuntu, Debian và Mint trên máy Intel hoặc AMD 64-bit.
Một số màn hình nền ẩn biểu tượng cho đến khi bạn thêm tiện ích *AppIndicator and KStatusNotifierItem Support*. Mở lại Kotha từ menu ứng dụng sẽ hiện cửa sổ của nó.
Nếu đã từ chối, hãy thoát Kotha và mở lại để được hỏi lần nữa.
Màn hình nền không cho Kotha gõ, nên hãy dán chữ bằng {Ctrl} {V}. Trên hệ thống cũ (X11), kiểm tra xem đã cài ~xdotool~ chưa.
Không có gì hiện trong terminal
Terminal không dán bằng {Ctrl} {V}. Hãy đọc vào trình soạn thảo văn bản rồi sao chép.
Trên hệ thống mới (Wayland), thêm trong cài đặt bàn phím một phím tắt chạy ~kotha-desktop --toggle~. Nút *Stop* trên thanh cũng dùng được.
Máy hỏi mật khẩu khi cập nhật
Đó là hệ thống của bạn hỏi, vì chỉ quản trị viên mới được cài ứng dụng. Kotha không thấy mật khẩu.
Giải nén *kotha.zip* trước. Sau đó chọn *Load unpacked* và thư mục có tệp *manifest.json*.
Kotha biến mất hoặc bị tắt
Mở ~chrome://extensions~ và giữ *Developer mode* bật. Nếu thư mục bị chuyển hoặc xóa, hãy giải nén lại và chọn *Load unpacked*.
Tiện ích không tự cập nhật. Tải tệp mới, thay nội dung trong thư mục và nhấn nút tải lại trên thẻ Kotha ở ~chrome://extensions~.
Ô nhập chữ không có micro
Tải lại trang. Ô mật khẩu và các trang riêng của Chrome không bao giờ có micro.
Micro che mất thứ gì đó
Kéo nó sang chỗ khác. Kotha nhớ vị trí trên từng trang.
Nhấn *Allow microphone* trên thanh và chọn *Allow*. Nếu Chrome không hỏi, mở ~chrome://settings/content/microphone~ và bỏ Kotha khỏi danh sách bị chặn.
Hãy dùng Google Chrome. Brave và một số trình duyệt khác không có dịch vụ giọng nói của nó.
Kotha dừng khi tôi đổi thẻ
Đó là chủ ý, để micro không bao giờ bật ở thẻ bạn không nhìn thấy. Để nói khi chuyển giữa các cửa sổ, hãy dùng ứng dụng máy tính.
Tiện ích không thể gõ trong Google Docs. Nhấn *Copy* rồi dán, hoặc dùng ứng dụng máy tính.
{Ctrl} hai lần chỉ dùng được trong ô nhập chữ. Đặt phím tắt còn lại ở ~chrome://extensions/shortcuts~.
Hãy cho biết điều gì trục trặc để chúng tôi sửa. Không cần tài khoản. Chúng tôi trả lời qua email, thường trong một ngày làm việc.
Bạn dùng Kotha ở đâu?
Chọn
Sự cố là gì?
Không cài được hoặc không mở được
Không nghe tôi nói
Tự dừng
Chữ không vào chương trình của tôi
Sai từ hoặc sai dấu câu
Phím tắt không hoạt động
Không cập nhật
Chuyện khác
Thông tin Kotha (nếu có)
Trong ứng dụng, mở *Help*, nhấn *Copy details* rồi dán vào đây. Nội dung gồm phiên bản Kotha và máy của bạn, không có gì bạn đã đọc.
Bạn đã làm gì, và chuyện gì xảy ra?
Gửi báo cáo
Viết đánh giá
Hãy cho biết điều gì tốt và chưa tốt. Bạn không cần tài khoản, và chúng tôi không bao giờ hiện email của bạn.
Bạn thấy Kotha thế nào?
{N} trên 5
Có thể hiện tên và đánh giá của tôi trên trang này.
Đánh giá của bạn
Gửi đánh giá
Cách gõ bằng giọng nói
Ba cách miễn phí để gõ bằng lời nói: trong Google Docs, trong mọi chương trình với Kotha và trên điện thoại Android.
Trong Google Docs
Mở một tài liệu tại docs.google.com bằng Chrome.
Chọn *Tools*, rồi *Voice typing*, hoặc nhấn {Ctrl} {Shift} {S}.
Chọn ngôn ngữ phía trên micrô, bấm vào micrô và nói.
Cách này chỉ dùng được trong Google Docs. Muốn dùng trong tin nhắn hay email, hãy sao chép văn bản.
Trong mọi ô nhập và chương trình
Kotha miễn phí. Tiện ích Chrome đặt micrô ở ô nhập bạn đang dùng, còn ứng dụng gõ trong mọi chương trình trên máy tính.
Trên điện thoại Android
Cài Gboard từ Google Play nếu điện thoại chưa có và chọn làm bàn phím.
Trong cài đặt Gboard, mở *Languages* và thêm ngôn ngữ của bạn.
Mở ứng dụng bất kỳ, chọn ngôn ngữ đó trên bàn phím, chạm vào micrô và nói.
Nếu không dùng được
Kiểm tra trình duyệt hoặc ứng dụng có được dùng micrô không và không có chương trình khác đang dùng.
Kiểm tra ngôn ngữ đã chọn có đúng là ngôn ngữ bạn nói không.
Nói trọn câu gần micrô và kiểm tra mạng.
Đọc lại văn bản một lần trước khi gửi. Tên và số hay sai nhất.
Đang gửi…
Đã nhận tin nhắn. Cảm ơn bạn!
Không gửi được. Hãy kiểm tra địa chỉ email và thử lại sau ít phút.
Chưa rõ tin nhắn đã đến chưa. Hãy kiểm tra mạng hoặc gửi email cho chúng tôi.
Mọi phiên bản của Kotha, mới nhất trước.
Nâng cấp Gemini AI lên Gemini 3.5 Flash Lite có tự động dự phòng, sửa lỗi 403 khi kiểm tra cập nhật và thêm báo lỗi 1 nhấp chuột.
Cải thiện độ chính xác nhận diện lệnh giọng nói Google Speech cho Gửi/Enter và Dừng, kể cả ngay sau dấu câu.
Thêm chế độ chờ kích hoạt bằng giọng nói rảnh tay: nói “Hey Kotha” hoặc “Kotha on” để bắt đầu mà không cần Alt+Space, và “Kotha off” hoặc “Kotha stop” để dừng.
Thêm thẻ Cập nhật riêng trong Cài đặt với nút Làm mới, kiểm tra từ thanh menu, tự động kiểm tra mỗi 6 giờ và tải xuống kèm mở trình cài đặt chỉ với 1 lần nhấp.
Bản dựng macOS được ký đúng chuẩn để tự động cập nhật mượt mà từ các phiên bản cũ, thanh mic nổi hoàn toàn không viền trên macOS và trình kiểm tra cập nhật tích hợp.
Được viết lại hoàn toàn bằng Rust (5 MB, 24 MB RAM) với lệnh giọng nói rảnh tay (Kotha stop, Kotha open, Send now, Undo last), giao diện 11 ngôn ngữ, tùy chọn AI miễn phí Groq/Gemini cho hơn 100 ngôn ngữ và 4.208 từ tiếng Anh trên máy tính và Chrome.
Không còn treo im lặng: Kotha tự động khôi phục nếu Chrome nghe thấy giọng nói nhưng không trả về chữ, và dừng gọn trong vòng 3 giây.
Thanh chuyển động theo giọng nói, Esc dừng đọc, và bạn tự chọn phím tắt. Trang web có trợ giúp cho từng thiết bị.
Kotha không còn dừng giữa chừng khi Mac đóng Chrome hay internet đứt một lúc. Ứng dụng có cửa sổ cho cài đặt, trợ giúp và phiên bản.
Một cửa sổ lo hết quyền truy cập. Sau đó Kotha chờ ở thanh menu hoặc cạnh đồng hồ, chữ hiện ở đầu màn hình, và có thể mở cùng máy tính.
Ứng dụng máy tính tự cập nhật trên Windows và Mac. Trên Linux nó cũng tự gõ, và mã nguồn mở theo giấy phép MIT.
Ứng dụng máy tính đầu tiên, cho Mac, Windows và Linux. Có thể kéo micro đi bất cứ đâu.
Từ tiếng Anh trong câu tiếng Bengal được gõ bằng tiếng Anh, và Banglish được viết như mọi người thường viết.
Mỗi ngôn ngữ có dấu câu riêng, Kotha bắt đầu bằng ngôn ngữ chính của nước bạn, và phím tắt dùng được không cần chuột.
Tiện ích Chrome: nhấp micro, nói, và lời của bạn được gõ ra.

sw
Chagua unapotumia Kotha, kisha tatizo unaloona.
Programu
Kiendelezi
Jaribu haya kwanza
Fungua tovuti yoyote kuangalia intaneti yako. Kotha inaihitaji ili ikusikie.
Funga Kotha na uifungue tena. Katika Chrome, pakia ukurasa upya.
Katika programu, fungua *Settings…* na *Permissions*. Kila kitu hapo kinapaswa kuwa na tiki ya kijani.
Bado haifanyi kazi?
Tuambie kinachotokea. Tunasoma kila ripoti na kujibu kwa barua pepe.
{D}: tatua matatizo ya Kotha
Kusakinisha na kufungua
Kusikiliza
Kuandika
Njia ya mkato na masasisho
Mac haikuweza kuthibitisha Kotha
Mac inasema programu haitumiki
Una faili ya chipu nyingine. Angalia chipu katika *About This Mac* kwenye menyu ya Apple na upakue faili sahihi.
Sioni Kotha baada ya kuifungua
Inasubiri kwenye upau wa menyu juu, si kwenye Dock. Ikiwa pengo la kamera linaificha, fungua Kotha tena kutoka *Applications*.
Mac hufunga Chrome ambayo Kotha husikiliza kupitia. Fungua *System Settings*, *General*, *Login Items & Extensions*, na uwashe *Google Chrome* chini ya *App Background Activity*.
Sakinisha Google Chrome au Microsoft Edge. Safari, Chromium na Chrome ya Flatpak hazifanyi kazi.
Fungua *System Settings*, *Privacy & Security*, *Microphone*, na uwashe Kotha. Kisha funga Kotha na uifungue tena.
Unganisha maikrofoni tena. Katika mipangilio ya sauti, maikrofoni sahihi lazima iwe imechaguliwa na isiwe imezimwa.
Funga simu na virekodi kama Zoom, Meet, Teams au OBS, kisha uanze Kotha tena.
Angalia intaneti yako. Ikiwa inafanya kazi, zima VPN au jaribu mtandao mwingine: baadhi ya ofisi na shule huzuia huduma ya usemi.
Hii hutokea zaidi kwenye kompyuta zinazosimamiwa na ofisi au shule. Mwombe msimamizi aruhusu utambuzi wa usemi katika Chrome.
Washa kompyuta upya. Ikibaki hivyo, fungua Chrome, iache imalize kusasisha na ujaribu tena.
Baada ya dakika moja bila maneno Kotha huzima maikrofoni. Ianze tena kwa njia ya mkato.
Pau za kijani hazisogei
Uhuishaji umezimwa kwenye kompyuta yako. Mengine yote yanafanya kazi kama kawaida.
Bofya aikoni ya Kotha na ufungue *Settings…*, *Permissions*. Bonyeza *Allow* kando ya kuandika. Ikiwa Kotha tayari imewashwa kwenye orodha ya Mac, iondoe hapo na uiruhusu tena.
Angalia lugha kwanza. Kisha sema sentensi kamili kwa mwendo wa kawaida, karibu na maikrofoni. Majina na nambari hukosewa zaidi, hivyo yasome tena.
Huenda programu nyingine inatumia vitufe hivyo hivyo. Bofya aikoni ya Kotha, fungua *Settings…*, bonyeza *Change* kando ya njia ya mkato na uchague vingine.
Bofya aikoni ya Kotha, chagua *About* na ubonyeze *Check for updates*. Ikishindikana, pakua toleo jipya zaidi na ulisakinishe juu ya la zamani. Mipangilio yako itabaki.
Windows hii huzuia kila programu isiyo na cheti cha kulipia, na huwezi kuruhusu moja pekee. Acha ulinzi huo ukiwa umewashwa na utumie Kotha ya Chrome.
Antivirus huondoa faili
Hakikisha uliipakua kutoka kotha.softnove.com. Usizime antivirus. Turipotie na utumie Kotha ya Chrome kwa sasa.
Inasubiri kando ya saa. Bofya mshale *^* hapo kuona aikoni zilizofichwa, au ufungue Kotha tena kutoka menyu ya Start.
Fungua *Settings*, *Privacy & security*, *Microphone*, na uwashe *Microphone access* na *Let desktop apps access your microphone*.
Bofya kwanza ndani ya maandishi ili kishale kimeteme hapo. Ikiwa ni programu moja tu, huenda inaendeshwa kama msimamizi. Ifungue kwa njia ya kawaida.
Windows inaweza kutumia {Alt} {Shift} kubadilisha kibodi.
Faili ya .deb haifunguki
Fungua terminal kwenye folda ya faili na uendeshe ~sudo apt install ./Kotha-linux.deb~. Ni ya Ubuntu, Debian na Mint kwenye kompyuta ya Intel au AMD ya biti 64.
Baadhi ya mifumo huificha hadi uongeze kiendelezi *AppIndicator and KStatusNotifierItem Support*. Ukifungua Kotha tena kutoka menyu ya programu, dirisha lake huonekana.
Ikiwa ulikataa, funga Kotha na uifungue tena ili uulizwe mara nyingine.
Mfumo wako hauruhusu Kotha kuandika, hivyo bandika maneno kwa {Ctrl} {V}. Kwenye mifumo ya zamani (X11), hakikisha ~xdotool~ imesakinishwa.
Hakuna kinachoonekana kwenye terminal
Terminal hazibandiki kwa {Ctrl} {V}. Sema ndani ya kihariri maandishi kisha unakili.
Kwenye mifumo mipya (Wayland), ongeza katika mipangilio ya kibodi njia ya mkato inayoendesha ~kotha-desktop --toggle~. Kitufe cha *Stop* kwenye upau pia hufanya kazi.
Inaomba nenosiri langu ili kusasisha
Ni mfumo wako mwenyewe unaouliza, kwa sababu msimamizi pekee ndiye anaweza kusakinisha programu. Kotha haioni nenosiri.
Fungua zipu ya *kotha.zip* kwanza. Kisha chagua *Load unpacked* na folda yenye faili *manifest.json*.
Kotha imetoweka au imezimwa
Fungua ~chrome://extensions~ na uache *Developer mode* ikiwa imewashwa. Ikiwa folda ilihamishwa au kufutwa, fungua zipu tena na uchague *Load unpacked*.
Kiendelezi hakijisasishi. Pakua faili mpya, badilisha vilivyo kwenye folda na ubonyeze kitufe cha kupakia upya kwenye kadi ya Kotha katika ~chrome://extensions~.
Maikrofoni haionekani kwenye kisanduku cha maandishi
Pakia ukurasa upya. Sehemu za nenosiri na kurasa za Chrome yenyewe hazipati maikrofoni kamwe.
Maikrofoni inafunika kitu
Iburute hadi mahali pengine. Kotha hukumbuka mahali kwenye kila tovuti.
Bonyeza *Allow microphone* kwenye upau na uchague *Allow*. Chrome isipouliza, fungua ~chrome://settings/content/microphone~ na uondoe Kotha kwenye orodha ya waliozuiwa.
Tumia Google Chrome. Brave na vivinjari vingine kadhaa havina huduma yake ya usemi.
Husimama ninapobadilisha kichupo
Ni kwa makusudi, ili maikrofoni isibaki wazi kwenye kichupo usichokiona. Ili kuongea ukihama kati ya madirisha, tumia programu ya kompyuta.
Kiendelezi hakiwezi kuandika ndani ya Google Docs. Bonyeza *Copy* na ubandike, au tumia programu ya kompyuta.
{Ctrl} mara mbili hufanya kazi ndani ya kisanduku cha maandishi tu. Weka njia nyingine ya mkato katika ~chrome://extensions/shortcuts~.
Tuambie kisichofanya kazi ili tukirekebishe. Huhitaji akaunti. Tunajibu kwa barua pepe, kwa kawaida ndani ya siku moja ya kazi.
Unatumia Kotha wapi?
Chagua
Tatizo ni nini?
Haisakiniki au haifunguki
Hainisikii
Husimama yenyewe
Maneno hayafiki kwenye programu yangu
Maneno au alama si sahihi
Njia ya mkato haifanyi kazi
Haijisasishi
Kitu kingine
Maelezo ya Kotha (ukiwa nayo)
Katika programu, fungua *Help*, bonyeza *Copy details* na ubandike hapa. Yana toleo la Kotha na la kompyuta yako, na hakuna chochote ulichosema.
Ulifanya nini, na nini kilitokea?
Tuma ripoti
Andika maoni
Tuambie kinachofanya kazi na kisichofanya. Huhitaji akaunti, na hatuonyeshi barua pepe yako kamwe.
Unaionaje Kotha?
{N} kati ya 5
Mnaweza kuonyesha jina langu na maoni yangu kwenye tovuti hii.
Maoni yako
Tuma maoni
Jinsi ya kuandika kwa sauti
Njia tatu za bure za kuandika kwa kuongea: kwenye Google Docs, kwenye programu yoyote kwa Kotha, na kwenye simu ya Android.
Kwenye Google Docs
Fungua hati kwenye docs.google.com ukitumia Chrome.
Chagua *Tools*, kisha *Voice typing*, au bonyeza {Ctrl} {Shift} {S}.
Chagua lugha yako juu ya maikrofoni, bofya maikrofoni na uongee.
Hii inafanya kazi kwenye Google Docs pekee. Ili kutumia maandishi kwenye gumzo au barua pepe, yanakili.
Kwenye kisanduku chochote cha maandishi au programu
Kotha ni ya bure. Kiendelezi chake cha Chrome huweka maikrofoni kwenye kisanduku unachotumia, na programu yake huandika kwenye kila programu ya kompyuta.
Kwenye simu ya Android
Sakinisha Gboard kutoka Google Play kama simu yako haina, na uifanye kibodi yako.
Kwenye mipangilio ya Gboard, fungua *Languages* na uongeze lugha yako.
Fungua programu yoyote, chagua lugha hiyo kwenye kibodi, gusa maikrofoni na uongee.
Ikiwa haifanyi kazi
Hakikisha kivinjari au programu inaruhusiwa kutumia maikrofoni na hakuna programu nyingine inayoitumia.
Hakikisha lugha iliyochaguliwa ndiyo unayoongea.
Ongea sentensi kamili karibu na maikrofoni, na uangalie intaneti yako.
Soma maandishi mara moja kabla ya kutuma. Majina na nambari hukosewa zaidi.
Inatuma…
Ujumbe umepokelewa. Asante!
Haikutumwa. Angalia anwani yako ya barua pepe na ujaribu tena baada ya muda mfupi.
Haijulikani kama umefika. Angalia intaneti yako, au tuandikie kwa barua pepe.
Matoleo yote ya Kotha, jipya kwanza.
Imeboresha Gemini AI hadi Gemini 3.5 Flash Lite, kuondoa kosa la 403 la sasisho na kuongeza kuripoti makosa kwa mbofyo 1.
Imeboresha utambuzi wa amri za sauti za Google Speech za Tuma/Enter na Acha, hata mara baada ya alama za uakifishaji.
Imeongeza Hali ya Kusubiri ya Neno la Kuamsha bila mikono: sema “Hey Kotha” au “Kotha on” kuanza bila kubonyeza Alt+Space, na “Kotha off” au “Kotha stop” kusimamisha.
Imeongeza kadi maalum ya Masasisho katika Mipangilio yenye kitufe cha Onyesha upya, ukaguzi kwenye upau wa menyu, ukaguzi wa kiotomatiki kila saa 6, na upakuaji na ufunguzi kwa kubofya mara 1.
Matoleo ya macOS yaliyosainiwa ipasavyo kwa masasisho ya kiotomatiki bila shida kutoka matoleo ya zamani, upau wa maikrofoni unaoelea bila fremu kwenye macOS, na kikagua masasisho kilichojengewa ndani.
Imejengwa upya kwa Rust (5 MB, 24 MB RAM) ikiwa na amri za sauti (Kotha stop, Kotha open, Send now, Undo last), kiolesura cha lugha 11, AI ya bure ya hiari ya Groq/Gemini kwa lugha 100+, na maneno 4,208 ya Kiingereza kwenye kompyuta na Chrome.
Hakuna tena kuganda kimya: Kotha hurejea moja kwa moja Chrome inaposikia sauti bila kurudisha maneno, na husimama vizuri ndani ya sekunde 3.
Upau husogea pamoja na sauti yako, Esc husimamisha imla, na unachagua njia yako ya mkato. Tovuti ina msaada kwa kila kifaa.
Kotha haisimami tena katikati Mac inapofunga Chrome au intaneti inapokatika kidogo. Programu ina dirisha la mipangilio, msaada na toleo.
Dirisha moja huchukua ruhusa zote. Kisha Kotha husubiri kwenye upau wa menyu au kando ya saa, maneno huonekana juu ya skrini, na inaweza kufunguka pamoja na kompyuta.
Programu ya kompyuta hujisasisha kwenye Windows na Mac. Kwenye Linux pia huandika yenyewe, na msimbo uko wazi chini ya leseni ya MIT.
Programu ya kwanza ya kompyuta, kwa Mac, Windows na Linux. Unaweza kuburuta maikrofoni popote.
Maneno ya Kiingereza ndani ya sentensi ya Kibengali huandikwa kwa Kiingereza, na Banglish huandikwa jinsi watu wanavyoiandika.
Kila lugha hupata alama zake, Kotha huanza kwa lugha kuu ya nchi yako, na njia za mkato hufanya kazi bila kipanya.
Kiendelezi cha Chrome: bofya maikrofoni, ongea, na maneno yako huandikwa.

ar
اختر أين تستخدم Kotha، ثم المشكلة التي تراها.
التطبيق
الإضافة
جرّب هذه أولًا
افتح أي موقع لتتأكد من الإنترنت. يحتاج إليه Kotha ليسمعك.
أغلق Kotha وافتحه من جديد. في Chrome، أعد تحميل الصفحة.
في التطبيق، افتح *Settings…* ثم *Permissions*. يجب أن تظهر علامة خضراء أمام كل شيء.
ما زال لا يعمل؟
أخبرنا بما يحدث. نقرأ كل بلاغ ونرد بالبريد الإلكتروني.
{D}: حل مشكلات Kotha
التثبيت والفتح
الاستماع
الكتابة
الاختصار والتحديثات
لم يتمكن Mac من التحقق من Kotha
يقول Mac إن التطبيق غير مدعوم
لديك ملف الشريحة الأخرى. اعرف الشريحة من *About This Mac* في قائمة Apple ونزّل الملف المناسب.
لا أجد Kotha بعد فتحه
ينتظر في شريط القوائم بالأعلى، لا في Dock. إذا أخفته فتحة الكاميرا، فافتح Kotha من جديد من *Applications*.
يغلق Mac متصفح Chrome الذي يستمع Kotha من خلاله. افتح *System Settings* ثم *General* ثم *Login Items & Extensions*، وشغّل *Google Chrome* تحت *App Background Activity*.
ثبّت Google Chrome أو Microsoft Edge. لا يعمل Safari ولا Chromium ولا Chrome من Flatpak.
افتح *System Settings* ثم *Privacy & Security* ثم *Microphone*، وشغّل Kotha. ثم أغلق Kotha وافتحه من جديد.
أعد توصيل الميكروفون. في إعدادات الصوت يجب اختيار الميكروفون الصحيح للإدخال وألا يكون مكتومًا.
أغلق المكالمات وبرامج التسجيل مثل Zoom وMeet وTeams وOBS، ثم شغّل Kotha من جديد.
تأكد من الإنترنت. إذا كان يعمل، فأوقف VPN أو جرّب شبكة أخرى: بعض المكاتب والمدارس تحجب خدمة الكلام.
يحدث هذا غالبًا على أجهزة يديرها مكتب أو مدرسة. اطلب من المسؤول السماح بالتعرف على الكلام في Chrome.
أعد تشغيل الجهاز. إذا بقي الأمر كما هو، فافتح Chrome ودعه يكمل التحديث ثم حاول مجددًا.
بعد دقيقة بلا كلام يوقف Kotha الميكروفون. شغّله من جديد بالاختصار.
الأعمدة الخضراء لا تتحرك
الحركات متوقفة على جهازك. كل شيء آخر يعمل كالمعتاد.
انقر أيقونة Kotha وافتح *Settings…* ثم *Permissions*. اضغط *Allow* بجانب الكتابة. إذا كان Kotha مفعّلًا أصلًا في قائمة Mac، فأزله من هناك واسمح له مجددًا.
تأكد من اللغة أولًا. ثم تكلم بجمل كاملة وبسرعة عادية قرب الميكروفون. الأسماء والأرقام هي الأكثر خطأً، فراجعها.
غالبًا يستخدم تطبيق آخر المفاتيح نفسها. انقر أيقونة Kotha وافتح *Settings…* واضغط *Change* بجانب الاختصار واختر غيرها.
انقر أيقونة Kotha واختر *About* واضغط *Check for updates*. إذا لم ينجح، فنزّل أحدث إصدار وثبّته فوق القديم. تبقى إعداداتك.
يحجب نظام Windows هذا كل تطبيق بلا شهادة مدفوعة، ولا يمكن السماح لتطبيق واحد فقط. اترك الحماية مفعّلة واستخدم Kotha لمتصفح Chrome.
برنامج الحماية يحذف الملف
تأكد أنك نزّلته من kotha.softnove.com. لا توقف برنامج الحماية. أبلغنا، واستخدم Kotha لمتصفح Chrome في هذه الأثناء.
ينتظر بجانب الساعة. انقر السهم *^* هناك لرؤية الأيقونات المخفية، أو افتح Kotha من جديد من قائمة ابدأ.
افتح *Settings* ثم *Privacy & security* ثم *Microphone*، وشغّل *Microphone access* و*Let desktop apps access your microphone*.
انقر داخل النص أولًا ليومض المؤشر هناك. إذا حدث هذا في برنامج واحد فقط، فربما يعمل بصلاحيات المسؤول. افتحه بالطريقة العادية.
قد يستخدم Windows المفتاحين {Alt} {Shift} لتبديل لوحة المفاتيح.
ملف .deb لا يفتح
افتح الطرفية في مجلد الملف ونفّذ ~sudo apt install ./Kotha-linux.deb~. الملف لأنظمة Ubuntu وDebian وMint على جهاز Intel أو AMD بنظام 64 بت.
بعض أسطح المكتب تخفيه حتى تضيف الإضافة *AppIndicator and KStatusNotifierItem Support*. فتح Kotha من جديد من قائمة التطبيقات يُظهر نافذته.
إذا رفضت الطلب، فأغلق Kotha وافتحه من جديد ليسألك مرة أخرى.
سطح مكتبك لا يسمح لـ Kotha بالكتابة، فالصق الكلمات بالمفتاحين {Ctrl} {V}. في الأنظمة الأقدم (X11) تأكد من تثبيت ~xdotool~.
لا يظهر شيء في الطرفية
لا تلصق الطرفيات بالمفتاحين {Ctrl} {V}. أملِ في محرر نصوص ثم انسخ.
في الأنظمة الأحدث (Wayland) أضف في إعدادات لوحة المفاتيح اختصارًا ينفّذ ~kotha-desktop --toggle~. زر *Stop* على الشريط يعمل أيضًا.
يطلب كلمة مروري عند التحديث
نظامك هو الذي يطلبها، لأن المسؤول وحده يستطيع تثبيت التطبيقات. لا يرى Kotha كلمة المرور.
فك ضغط *kotha.zip* أولًا. ثم اختر *Load unpacked* والمجلد الذي فيه الملف *manifest.json*.
اختفى Kotha أو توقف
افتح ~chrome://extensions~ وأبقِ *Developer mode* مفعّلًا. إذا نُقل المجلد أو حُذف، ففك ضغطه من جديد واختر *Load unpacked*.
لا تحدّث الإضافة نفسها. نزّل الملف الجديد، واستبدل محتوى المجلد، واضغط زر إعادة التحميل على بطاقة Kotha في ~chrome://extensions~.
لا يظهر ميكروفون عند مربع النص
أعد تحميل الصفحة. لا يظهر الميكروفون أبدًا في حقول كلمة المرور ولا في صفحات Chrome نفسها.
الميكروفون يغطي شيئًا
اسحبه إلى مكان آخر. يتذكر Kotha مكانه في كل موقع.
اضغط *Allow microphone* على الشريط واختر *Allow*. إذا لم يسأل Chrome، فافتح ~chrome://settings/content/microphone~ وأزل Kotha من قائمة المحظورين.
استخدم Google Chrome. لا يضم Brave وبعض المتصفحات الأخرى خدمة الكلام الخاصة به.
يتوقف عندما أبدّل علامة التبويب
هذا مقصود، حتى لا يبقى الميكروفون مفتوحًا في علامة تبويب لا تراها. للكلام أثناء التنقل بين النوافذ، استخدم تطبيق الكمبيوتر.
لا تستطيع الإضافة الكتابة في Google Docs. اضغط *Copy* والصق، أو استخدم تطبيق الكمبيوتر.
يعمل {Ctrl} مرتين داخل مربع نص فقط. اضبط الاختصار الآخر في ~chrome://extensions/shortcuts~.
أخبرنا بما لا يعمل لنصلحه. لا تحتاج إلى حساب. نرد بالبريد الإلكتروني، عادةً خلال يوم عمل.
أين تستخدم Kotha؟
اختر
ما المشكلة؟
لا يُثبَّت أو لا يفتح
لا يسمعني
يتوقف من تلقاء نفسه
لا تصل الكلمات إلى برنامجي
كلمات أو علامات خاطئة
الاختصار لا يعمل
لا يتحدّث
شيء آخر
تفاصيل Kotha (إن وُجدت)
في التطبيق، افتح *Help* واضغط *Copy details* والصقها هنا. فيها إصدار Kotha وإصدار جهازك، ولا شيء مما أمليته.
ماذا فعلت، وماذا حدث؟
إرسال البلاغ
اكتب تقييمًا
أخبرنا بما يعمل وما لا يعمل. لا تحتاج إلى حساب، ولا نعرض بريدك الإلكتروني أبدًا.
ما رأيك في Kotha؟
{N} من 5
يمكنكم عرض اسمي وتقييمي على هذا الموقع.
تقييمك
إرسال التقييم
كيف تكتب بصوتك
ثلاث طرق مجانية للكتابة بالكلام: في Google Docs، وفي أي برنامج مع Kotha، وعلى هاتف Android.
في Google Docs
افتح مستندًا على docs.google.com في Chrome.
اختر *Tools* ثم *Voice typing*، أو اضغط {Ctrl} {Shift} {S}.
اختر لغتك فوق الميكروفون، ثم انقر الميكروفون وتكلم.
يعمل هذا في Google Docs فقط. لاستخدام النص في محادثة أو بريد إلكتروني، انسخه.
في أي مربع نص أو برنامج
Kotha مجاني. تضع إضافة Chrome ميكروفونًا على مربع النص الذي تستخدمه، ويكتب التطبيق في كل برامج جهازك.
على هاتف Android
ثبّت Gboard من Google Play إن لم يكن على هاتفك، واجعله لوحة مفاتيحك.
في إعدادات Gboard افتح *Languages* وأضف لغتك.
افتح أي تطبيق، واختر تلك اللغة في لوحة المفاتيح، ثم المس الميكروفون وتكلم.
إذا لم يعمل
تأكد من السماح للمتصفح أو التطبيق باستخدام الميكروفون ومن أن برنامجًا آخر لا يستخدمه.
تأكد من أن اللغة المختارة هي التي تتكلمها.
تكلم بجمل كاملة قرب الميكروفون، وتأكد من الإنترنت.
اقرأ النص مرة قبل إرساله. الأسماء والأرقام هي الأكثر خطأً.
جارٍ الإرسال…
وصلت رسالتك. شكرًا لك!
تعذر الإرسال. تأكد من عنوان بريدك الإلكتروني وحاول بعد قليل.
لم نتأكد من وصول الرسالة. تحقق من الإنترنت أو راسلنا بالبريد الإلكتروني.
كل إصدارات Kotha، الأحدث أولًا.
تمت ترقية Gemini AI إلى Gemini 3.5 Flash Lite مع بديل تلقائي، وحل خطأ 403 في التحديثات، وإضافة الإبلاغ عن الأخطاء بنقرة واحدة.
تحسين مطابقة الأوامر الصوتية في Google Speech لأوامر الإرسال والإيقاف حتى عند نطقها بعد علامات الترقيم.
تمت إضافة وضع الاستعداد الصوتي دون لمس: قل “Hey Kotha” أو “Kotha on” للبدء دون الضغط على Alt+Space، و“Kotha off” أو “Kotha stop” للإيقاف والعودة للاستعداد.
تمت إضافة بطاقة تحديثات مخصصة في الإعدادات مع زر تحديث، وفحص من شريط القوائم، وفحص تلقائي كل 6 ساعات، وتنزيل وفتح المثبّت بنقرة واحدة.
إصدارات macOS موقّعة بشكل صحيح لتحديثات تلقائية سلسة من الإصدارات الأقدم، وشريط ميكروفون عائم بلا حدود تمامًا على macOS، ومدقق تحديثات مدمج.
أُعيد بناؤه أصليًا بلغة Rust (حجم 5 ميجابايت وذاكرة 24 ميجابايت) مع أوامر صوتية (Kotha stop وKotha open وSend now وUndo last) وواجهة بـ 11 لغة وذكاء اصطناعي مجاني اختياري من Groq/Gemini لأكثر من 100 لغة و4,208 كلمات إنجليزية لسطح المكتب وChrome.
لا مزيد من التجمّد الصامت: يستعيد Kotha الاستماع تلقائيًا إذا سمع Chrome صوتك دون إرجاع كلمات، ويتوقف بسلاسة خلال 3 ثوانٍ.
يتحرك الشريط مع صوتك، ويوقف Esc الإملاء، وتختار اختصارك بنفسك. وفي الموقع مساعدة لكل جهاز.
لم يعد Kotha يتوقف في المنتصف عندما يغلق Mac متصفح Chrome أو ينقطع الإنترنت لحظة. وللتطبيق نافذة للإعدادات والمساعدة والإصدار.
نافذة واحدة تأخذ الأذونات. ثم ينتظر Kotha في شريط القوائم أو بجانب الساعة، وتظهر كلماتك أعلى الشاشة، ويمكنه أن يفتح مع الجهاز.
يحدّث التطبيق نفسه على Windows وMac. ويكتب من تلقاء نفسه على Linux أيضًا، وشيفرته مفتوحة برخصة MIT.
أول تطبيق للكمبيوتر، على Mac وWindows وLinux. ويمكن سحب الميكروفون إلى أي مكان.
تُكتب الكلمات الإنجليزية داخل الجملة البنغالية بالإنجليزية، وتُكتب Banglish كما يكتبها الناس.
لكل لغة علاماتها، ويبدأ Kotha باللغة الرئيسية لبلدك، وتعمل الاختصارات بلا فأرة.
إضافة Chrome: انقر الميكروفون وتكلم، فتُكتب كلماتك.

fa
انتخاب کنید Kotha را کجا استفاده می‌کنید، سپس مشکلی را که می‌بینید.
برنامه
افزونه
اول این‌ها را امتحان کنید
یک سایت باز کنید تا اینترنت را بررسی کنید. Kotha برای شنیدن شما به آن نیاز دارد.
Kotha را ببندید و دوباره باز کنید. در Chrome صفحه را تازه کنید.
در برنامه، *Settings…* و *Permissions* را باز کنید. همه باید تیک سبز داشته باشند.
هنوز کار نمی‌کند؟
بگویید چه می‌شود. همهٔ گزارش‌ها را می‌خوانیم و با ایمیل پاسخ می‌دهیم.
{D}: حل مشکلات Kotha
نصب و باز کردن
شنیدن
نوشتن
میانبر و به‌روزرسانی
مک نتوانست Kotha را تأیید کند
مک می‌گوید برنامه پشتیبانی نمی‌شود
فایل شما برای تراشهٔ دیگر است. تراشه را در *About This Mac* در منوی Apple ببینید و فایل درست را بارگیری کنید.
بعد از باز کردن، Kotha را پیدا نمی‌کنم
در نوار منوی بالا منتظر است، نه در Dock. اگر بریدگی دوربین آن را پوشانده، Kotha را دوباره از *Applications* باز کنید.
مک آن Chrome را که Kotha با آن می‌شنود می‌بندد. *System Settings*، *General*، *Login Items & Extensions* را باز کنید و *Google Chrome* را زیر *App Background Activity* روشن کنید.
Google Chrome یا Microsoft Edge را نصب کنید. Safari و Chromium و Chrome از Flatpak کار نمی‌کنند.
*System Settings*، *Privacy & Security*، *Microphone* را باز کنید و Kotha را روشن کنید. سپس Kotha را ببندید و دوباره باز کنید.
میکروفون را دوباره وصل کنید. در تنظیمات صدا باید میکروفون درست به‌عنوان ورودی انتخاب شده و بی‌صدا نباشد.
تماس‌ها و ضبط‌کننده‌هایی مثل Zoom، Meet، Teams یا OBS را ببندید و Kotha را دوباره شروع کنید.
اینترنت را بررسی کنید. اگر کار می‌کند، VPN را خاموش کنید یا شبکهٔ دیگری را امتحان کنید: برخی اداره‌ها و مدرسه‌ها سرویس گفتار را می‌بندند.
این بیشتر در رایانه‌هایی رخ می‌دهد که اداره یا مدرسه مدیریت می‌کند. از مسئول آن بخواهید تشخیص گفتار را در Chrome مجاز کند.
رایانه را دوباره راه‌اندازی کنید. اگر فرقی نکرد، Chrome را باز کنید، بگذارید به‌روزرسانی‌اش تمام شود و دوباره امتحان کنید.
پس از یک دقیقه بی‌کلامی، Kotha میکروفون را خاموش می‌کند. با میانبر دوباره شروع کنید.
میله‌های سبز حرکت نمی‌کنند
پویانمایی در رایانهٔ شما خاموش است. بقیهٔ چیزها مثل همیشه کار می‌کند.
روی نماد Kotha کلیک کنید و *Settings…*، *Permissions* را باز کنید. کنار نوشتن، *Allow* را بزنید. اگر Kotha در فهرست مک روشن است، از آنجا حذفش کنید و دوباره اجازه دهید.
اول زبان را بررسی کنید. سپس جمله‌های کامل را با سرعت معمولی و نزدیک میکروفون بگویید. نام‌ها و عددها بیشتر اشتباه می‌شوند، پس بازخوانی کنید.
احتمالاً برنامهٔ دیگری همین کلیدها را دارد. روی نماد Kotha کلیک کنید، *Settings…* را باز کنید، کنار میانبر *Change* را بزنید و کلیدهای دیگری انتخاب کنید.
روی نماد Kotha کلیک کنید، *About* را انتخاب کنید و *Check for updates* را بزنید. اگر نشد، تازه‌ترین نسخه را بارگیری و روی قبلی نصب کنید. تنظیمات شما می‌ماند.
این ویندوز هر برنامه‌ای را که گواهی پولی ندارد می‌بندد و نمی‌توان فقط یکی را مجاز کرد. آن محافظت را روشن بگذارید و از Kotha برای Chrome استفاده کنید.
آنتی‌ویروس فایل را پاک می‌کند
مطمئن شوید آن را از kotha.softnove.com گرفته‌اید. آنتی‌ویروس را خاموش نکنید. به ما گزارش دهید و فعلاً از Kotha برای Chrome استفاده کنید.
کنار ساعت منتظر است. روی پیکان *^* کلیک کنید تا نمادهای پنهان را ببینید، یا Kotha را دوباره از منوی Start باز کنید.
*Settings*، *Privacy & security*، *Microphone* را باز کنید و *Microphone access* و *Let desktop apps access your microphone* را روشن کنید.
اول داخل متن کلیک کنید تا مکان‌نما آنجا چشمک بزند. اگر فقط در یک برنامه چنین است، شاید با دسترسی مدیر اجرا شده باشد. آن را عادی باز کنید.
ویندوز ممکن است {Alt} {Shift} را برای تغییر صفحه‌کلید به کار ببرد.
فایل .deb باز نمی‌شود
در پوشهٔ فایل یک پایانه باز کنید و ~sudo apt install ./Kotha-linux.deb~ را اجرا کنید. برای Ubuntu و Debian و Mint روی رایانهٔ ۶۴ بیتی Intel یا AMD است.
برخی میزکارها آن را پنهان می‌کنند تا افزونهٔ *AppIndicator and KStatusNotifierItem Support* را اضافه کنید. باز کردن دوبارهٔ Kotha از منوی برنامه‌ها پنجره‌اش را نشان می‌دهد.
اگر رد کرده‌اید، Kotha را ببندید و دوباره باز کنید تا یک بار دیگر بپرسد.
میزکار شما نمی‌گذارد Kotha بنویسد، پس کلمه‌ها را با {Ctrl} {V} بچسبانید. در سیستم‌های قدیمی‌تر (X11) بررسی کنید که ~xdotool~ نصب باشد.
در پایانه چیزی ظاهر نمی‌شود
پایانه‌ها با {Ctrl} {V} نمی‌چسبانند. در یک ویرایشگر متن دیکته و سپس کپی کنید.
در سیستم‌های تازه‌تر (Wayland)، در تنظیمات صفحه‌کلید میانبری بسازید که ~kotha-desktop --toggle~ را اجرا کند. دکمهٔ *Stop* روی نوار هم کار می‌کند.
برای به‌روزرسانی رمز مرا می‌خواهد
سیستم خودتان آن را می‌پرسد، چون فقط مدیر می‌تواند برنامه نصب کند. Kotha رمز را نمی‌بیند.
اول *kotha.zip* را از حالت فشرده خارج کنید. سپس *Load unpacked* و پوشه‌ای را که فایل *manifest.json* در آن است انتخاب کنید.
Kotha ناپدید شده یا خاموش است
~chrome://extensions~ را باز کنید و *Developer mode* را روشن نگه دارید. اگر پوشه جابه‌جا یا پاک شده، دوباره آن را باز کنید و *Load unpacked* را انتخاب کنید.
افزونه خودش به‌روز نمی‌شود. فایل تازه را بارگیری کنید، محتوای پوشه را جایگزین کنید و دکمهٔ بارگذاری دوباره را روی کارت Kotha در ~chrome://extensions~ بزنید.
روی کادر متن میکروفونی نیست
صفحه را تازه کنید. کادرهای رمز و صفحه‌های خود Chrome هرگز میکروفون ندارند.
میکروفون چیزی را می‌پوشاند
آن را به جای دیگری بکشید. Kotha جایش را در هر سایت به یاد می‌سپارد.
روی نوار *Allow microphone* را بزنید و *Allow* را انتخاب کنید. اگر Chrome نمی‌پرسد، ~chrome://settings/content/microphone~ را باز کنید و Kotha را از فهرست مسدودها بردارید.
از Google Chrome استفاده کنید. Brave و چند مرورگر دیگر سرویس گفتار آن را ندارند.
وقتی زبانه را عوض می‌کنم می‌ایستد
این عمدی است، تا میکروفون هرگز در زبانه‌ای که نمی‌بینید روشن نماند. برای حرف زدن هنگام جابه‌جایی میان پنجره‌ها از برنامهٔ رایانه استفاده کنید.
افزونه نمی‌تواند در Google Docs بنویسد. *Copy* را بزنید و بچسبانید، یا از برنامهٔ رایانه استفاده کنید.
دو بار {Ctrl} فقط داخل کادر متن کار می‌کند. میانبر دیگر را در ~chrome://extensions/shortcuts~ تنظیم کنید.
بگویید چه چیزی درست نیست تا آن را رفع کنیم. حساب لازم نیست. با ایمیل پاسخ می‌دهیم، معمولاً در یک روز کاری.
Kotha را کجا استفاده می‌کنید؟
انتخاب کنید
مشکل چیست؟
نصب یا باز نمی‌شود
صدایم را نمی‌شنود
خودش می‌ایستد
کلمه‌ها به برنامهٔ من نمی‌رسند
کلمه‌ها یا نشانه‌ها اشتباه‌اند
میانبر کار نمی‌کند
به‌روز نمی‌شود
چیز دیگر
جزئیات Kotha (اگر دارید)
در برنامه، *Help* را باز کنید، *Copy details* را بزنید و اینجا بچسبانید. نسخهٔ Kotha و رایانهٔ شما در آن است و هیچ‌چیز از آنچه گفته‌اید در آن نیست.
چه کردید و چه شد؟
فرستادن گزارش
نظر بنویسید
بگویید چه خوب است و چه نیست. حساب لازم ندارید و ایمیل شما را هرگز نشان نمی‌دهیم.
Kotha برای شما چطور است؟
{N} از ۵
می‌توانید نام و نظر مرا در این سایت نشان دهید.
نظر شما
فرستادن نظر
چطور با صدا تایپ کنیم
سه راه رایگان برای نوشتن با حرف زدن: در Google Docs، در هر برنامه‌ای با Kotha و روی گوشی Android.
در Google Docs
در Chrome یک سند در docs.google.com باز کنید.
*Tools* و سپس *Voice typing* را انتخاب کنید، یا {Ctrl} {Shift} {S} را فشار دهید.
بالای میکروفون زبان خود را انتخاب کنید، روی میکروفون کلیک کنید و حرف بزنید.
این فقط در Google Docs کار می‌کند. برای گفتگو یا ایمیل، متن را کپی کنید.
در هر کادر متن یا برنامه
Kotha رایگان است. افزونهٔ Chrome روی کادر متن شما میکروفون می‌گذارد و برنامه‌اش در همهٔ برنامه‌های رایانه تایپ می‌کند.
روی گوشی Android
اگر گوشی شما Gboard ندارد، آن را از Google Play نصب کنید و صفحه‌کلید خود قرار دهید.
در تنظیمات Gboard بخش *Languages* را باز کنید و زبان خود را اضافه کنید.
هر برنامه‌ای را باز کنید، آن زبان را در صفحه‌کلید انتخاب کنید، میکروفون را لمس کنید و حرف بزنید.
اگر کار نکرد
مطمئن شوید مرورگر یا برنامه اجازهٔ استفاده از میکروفون را دارد و برنامهٔ دیگری از آن استفاده نمی‌کند.
مطمئن شوید زبان انتخاب‌شده همان زبانی است که حرف می‌زنید.
نزدیک میکروفون و با جمله‌های کامل حرف بزنید و اینترنت خود را بررسی کنید.
پیش از فرستادن، متن را یک بار بخوانید. نام‌ها و عددها بیشتر از همه اشتباه می‌شوند.
در حال ارسال…
پیام رسید. سپاسگزاریم!
ارسال نشد. نشانی ایمیل خود را بررسی کنید و کمی بعد دوباره امتحان کنید.
معلوم نیست پیام رسیده باشد. اینترنت خود را بررسی کنید یا به ما ایمیل بزنید.
همهٔ نسخه‌های Kotha، تازه‌ترین در ابتدا.
ارتقای Gemini AI به Gemini 3.5 Flash Lite با جایگزین خودکار، رفع خطای 403 به‌روزرسانی و افزودن گزارش خطا با ۱ کلیک.
بهبود تشخیص فرمان‌های صوتی در Google Speech برای ارسال و توقف، حتی بلافاصله پس از علائم نگارشی.
حالت آماده‌باش صوتی بدون دست اضافه شد: برای شروع بدون زدن Alt+Space بگویید «Hey Kotha» یا «Kotha on» و برای توقف بگویید «Kotha off» یا «Kotha stop».
کارت اختصاصی به‌روزرسانی با دکمه تازه‌سازی به تنظیمات اضافه شد، همراه با بررسی از نوار منو، بررسی خودکار هر ۶ ساعت و دانلود و باز کردن نصاب با یک کلیک.
نسخه‌های امضاشده صحیح macOS برای به‌روزرسانی خودکار بی‌دردسر از نسخه‌های قدیمی‌تر، نوار میکروفون شناور کاملاً بدون حاشیه در macOS و بررسی‌کننده داخلی به‌روزرسانی.
بازنویسی‌شده به‌صورت بومی با Rust (حجم ۵ مگابایت، ۲۴ مگابایت رم) همراه با فرمان‌های صوتی (Kotha stop، Kotha open، Send now، Undo last)، رابط کاربری ۱۱ زبانه، هوش مصنوعی رایگان اختیاری Groq/Gemini برای بیش از ۱۰۰ زبان و ۴٬۲۰۸ واژهٔ انگلیسی در دسکتاپ و Chrome.
دیگر خبری از توقف بی‌صدا نیست: اگر Chrome صدا را بشنود ولی متنی برنگرداند، Kotha به‌طور خودکار دوباره گوش می‌دهد و ظرف ۳ ثانیه تمیز متوقف می‌شود.
نوار با صدای شما حرکت می‌کند، Esc دیکته را متوقف می‌کند و میانبر را خودتان انتخاب می‌کنید. سایت برای هر دستگاه راهنما دارد.
وقتی مک Chrome را می‌بندد یا اینترنت لحظه‌ای قطع می‌شود، Kotha دیگر نیمه‌کاره نمی‌ایستد. برنامه پنجره‌ای برای تنظیمات، راهنما و نسخه دارد.
یک پنجره همهٔ اجازه‌ها را می‌گیرد. سپس Kotha در نوار منو یا کنار ساعت منتظر می‌ماند، کلمه‌ها بالای صفحه دیده می‌شوند و می‌تواند همراه رایانه باز شود.
برنامه در ویندوز و مک خودش به‌روز می‌شود. در لینوکس هم خودش می‌نویسد و کد آن با مجوز MIT باز است.
نخستین برنامهٔ رایانه، برای مک، ویندوز و لینوکس. میکروفون را می‌توان به هر جا کشید.
کلمه‌های انگلیسی در جملهٔ بنگالی به انگلیسی نوشته می‌شوند و بنگلیش همان‌طور که مردم می‌نویسند.
هر زبان نشانه‌های خودش را دارد، Kotha با زبان اصلی کشور شما شروع می‌کند و میانبرها بدون ماوس کار می‌کنند.
افزونهٔ Chrome: روی میکروفون کلیک کنید، حرف بزنید و کلمه‌هایتان نوشته می‌شود.

ur
چنیں کہ آپ Kotha کہاں استعمال کرتے ہیں، پھر وہ مسئلہ جو آپ کو نظر آتا ہے۔
ایپ
ایکسٹینشن
پہلے یہ آزمائیں
انٹرنیٹ دیکھنے کے لیے کوئی بھی ویب سائٹ کھولیں۔ Kotha کو آپ کو سننے کے لیے اس کی ضرورت ہے۔
Kotha بند کریں اور دوبارہ کھولیں۔ Chrome میں صفحہ ری فریش کریں۔
ایپ میں *Settings…* اور *Permissions* کھولیں۔ وہاں ہر چیز پر سبز نشان ہونا چاہیے۔
اب بھی کام نہیں کر رہا؟
ہمیں بتائیں کیا ہو رہا ہے۔ ہم ہر رپورٹ پڑھتے ہیں اور ای میل سے جواب دیتے ہیں۔
{D}: Kotha کے مسائل حل کریں
انسٹال کرنا اور کھولنا
سننا
لکھنا
شارٹ کٹ اور اپ ڈیٹ
Mac نے Kotha کی تصدیق نہیں کی
Mac کہتا ہے کہ ایپ سپورٹ نہیں ہے
آپ کے پاس دوسری چپ کی فائل ہے۔ Apple مینو میں *About This Mac* سے چپ دیکھیں اور درست فائل ڈاؤن لوڈ کریں۔
کھولنے کے بعد Kotha نہیں ملتا
یہ اوپر مینو بار میں ہوتا ہے، Dock میں نہیں۔ اگر کیمرے کی کٹائی اسے چھپا دے تو Kotha کو *Applications* سے دوبارہ کھولیں۔
Mac وہ Chrome بند کر دیتا ہے جس سے Kotha سنتا ہے۔ *System Settings*، *General*، *Login Items & Extensions* کھولیں اور *App Background Activity* میں *Google Chrome* آن کریں۔
Google Chrome یا Microsoft Edge انسٹال کریں۔ Safari، Chromium اور Flatpak والا Chrome کام نہیں کرتے۔
*System Settings*، *Privacy & Security*، *Microphone* کھولیں اور Kotha آن کریں۔ پھر Kotha بند کر کے دوبارہ کھولیں۔
مائیکروفون دوبارہ جوڑیں۔ ساؤنڈ سیٹنگز میں درست مائیکروفون چنا ہوا ہو اور خاموش نہ ہو۔
Zoom، Meet، Teams یا OBS جیسی کالیں اور ریکارڈر بند کریں، پھر Kotha دوبارہ شروع کریں۔
اپنا انٹرنیٹ دیکھیں۔ اگر چل رہا ہے تو VPN بند کریں یا دوسرا نیٹ ورک آزمائیں: کچھ دفاتر اور اسکول آواز کی سروس روک دیتے ہیں۔
ایسا زیادہ تر دفتر یا اسکول کے زیرِ انتظام کمپیوٹروں پر ہوتا ہے۔ ذمہ دار سے کہیں کہ Chrome میں آواز کی پہچان کی اجازت دے۔
کمپیوٹر دوبارہ چلائیں۔ پھر بھی یہی ہو تو Chrome کھولیں، اپ ڈیٹ مکمل ہونے دیں اور دوبارہ کوشش کریں۔
ایک منٹ تک الفاظ نہ ہوں تو Kotha مائیکروفون بند کر دیتا ہے۔ شارٹ کٹ سے دوبارہ شروع کریں۔
سبز پٹیاں نہیں ہلتیں
آپ کے کمپیوٹر پر اینیمیشن بند ہے۔ باقی سب معمول کے مطابق چلتا ہے۔
Kotha کے آئیکن پر کلک کریں اور *Settings…*، *Permissions* کھولیں۔ لکھنے کے ساتھ *Allow* دبائیں۔ اگر Kotha پہلے ہی Mac کی فہرست میں آن ہے تو اسے وہاں سے ہٹا کر دوبارہ اجازت دیں۔
پہلے زبان دیکھیں۔ پھر مائیکروفون کے قریب، عام رفتار سے پورے جملے بولیں۔ نام اور نمبر سب سے زیادہ غلط ہوتے ہیں، اس لیے انہیں دوبارہ پڑھیں۔
شاید کوئی اور ایپ یہی کلیدیں استعمال کرتی ہے۔ Kotha کے آئیکن پر کلک کریں، *Settings…* کھولیں، شارٹ کٹ کے ساتھ *Change* دبائیں اور دوسری چنیں۔
Kotha کے آئیکن پر کلک کریں، *About* چنیں اور *Check for updates* دبائیں۔ ناکام ہو تو تازہ ترین ورژن ڈاؤن لوڈ کر کے پرانے کے اوپر انسٹال کریں۔ آپ کی سیٹنگز رہتی ہیں۔
یہ Windows بغیر ادا شدہ سرٹیفکیٹ والی ہر ایپ روکتا ہے اور صرف ایک کو اجازت نہیں دی جا سکتی۔ حفاظت آن رہنے دیں اور Chrome کے لیے Kotha استعمال کریں۔
اینٹی وائرس فائل ہٹا دیتا ہے
یقینی بنائیں کہ فائل kotha.softnove.com سے لی ہے۔ اینٹی وائرس بند نہ کریں۔ ہمیں بتائیں اور تب تک Chrome کے لیے Kotha استعمال کریں۔
یہ گھڑی کے ساتھ ہوتا ہے۔ چھپے آئیکن دیکھنے کے لیے وہاں تیر *^* پر کلک کریں، یا Start مینو سے Kotha دوبارہ کھولیں۔
*Settings*، *Privacy & security*، *Microphone* کھولیں اور *Microphone access* اور *Let desktop apps access your microphone* آن کریں۔
پہلے متن میں کلک کریں تاکہ کرسر وہاں ٹمٹمائے۔ اگر صرف ایک پروگرام میں ایسا ہو تو شاید وہ ایڈمنسٹریٹر کے طور پر چل رہا ہے۔ اسے عام طریقے سے کھولیں۔
Windows کی بورڈ بدلنے کے لیے {Alt} {Shift} استعمال کر سکتا ہے۔
.deb فائل نہیں کھلتی
فائل کے فولڈر میں ٹرمینل کھولیں اور ~sudo apt install ./Kotha-linux.deb~ چلائیں۔ یہ 64 بٹ Intel یا AMD کمپیوٹر پر Ubuntu، Debian اور Mint کے لیے ہے۔
کچھ ڈیسک ٹاپ اسے چھپاتے ہیں جب تک آپ *AppIndicator and KStatusNotifierItem Support* ایکسٹینشن نہ ڈالیں۔ ایپ مینو سے Kotha دوبارہ کھولنے پر اس کی ونڈو آ جاتی ہے۔
اگر آپ نے انکار کیا تھا تو Kotha بند کر کے دوبارہ کھولیں، یہ پھر پوچھے گا۔
آپ کا ڈیسک ٹاپ Kotha کو لکھنے نہیں دیتا، اس لیے الفاظ {Ctrl} {V} سے پیسٹ کریں۔ پرانے سسٹم (X11) پر دیکھیں کہ ~xdotool~ انسٹال ہے۔
ٹرمینل میں کچھ نہیں آتا
ٹرمینل {Ctrl} {V} سے پیسٹ نہیں کرتے۔ ٹیکسٹ ایڈیٹر میں بولیں اور کاپی کریں۔
نئے سسٹم (Wayland) پر کی بورڈ سیٹنگز میں ایک شارٹ کٹ بنائیں جو ~kotha-desktop --toggle~ چلائے۔ بار کا *Stop* بٹن بھی کام کرتا ہے۔
اپ ڈیٹ کے لیے پاس ورڈ مانگتا ہے
یہ آپ کا اپنا سسٹم پوچھتا ہے، کیونکہ صرف ایڈمنسٹریٹر ایپ انسٹال کر سکتا ہے۔ Kotha پاس ورڈ نہیں دیکھتا۔
پہلے *kotha.zip* کو کھولیں۔ پھر *Load unpacked* اور وہ فولڈر چنیں جس میں *manifest.json* فائل ہے۔
Kotha غائب یا بند ہے
~chrome://extensions~ کھولیں اور *Developer mode* آن رکھیں۔ اگر فولڈر منتقل یا حذف ہوا ہے تو دوبارہ ان زپ کریں اور *Load unpacked* چنیں۔
ایکسٹینشن خود اپ ڈیٹ نہیں ہوتی۔ نئی فائل ڈاؤن لوڈ کریں، فولڈر کی چیزیں بدلیں اور ~chrome://extensions~ میں Kotha کے کارڈ پر ری لوڈ بٹن دبائیں۔
ٹیکسٹ باکس پر مائیکروفون نہیں آتا
صفحہ ری فریش کریں۔ پاس ورڈ کے خانوں اور Chrome کے اپنے صفحات پر مائیکروفون کبھی نہیں آتا۔
مائیکروفون کسی چیز کو ڈھانپتا ہے
اسے کھینچ کر دوسری جگہ لے جائیں۔ Kotha ہر سائٹ پر جگہ یاد رکھتا ہے۔
بار پر *Allow microphone* دبائیں اور *Allow* چنیں۔ اگر Chrome نہ پوچھے تو ~chrome://settings/content/microphone~ کھولیں اور Kotha کو بلاک فہرست سے ہٹائیں۔
Google Chrome استعمال کریں۔ Brave اور کچھ دوسرے براؤزروں میں اس کی آواز کی سروس نہیں ہوتی۔
ٹیب بدلنے پر رک جاتا ہے
یہ جان بوجھ کر ہے، تاکہ مائیکروفون ایسے ٹیب میں کبھی کھلا نہ رہے جو آپ نہیں دیکھ رہے۔ ونڈوز بدلتے ہوئے بولنے کے لیے ڈیسک ٹاپ ایپ استعمال کریں۔
ایکسٹینشن Google Docs میں نہیں لکھ سکتی۔ *Copy* دبائیں اور پیسٹ کریں، یا ڈیسک ٹاپ ایپ استعمال کریں۔
دو بار {Ctrl} صرف ٹیکسٹ باکس میں کام کرتا ہے۔ دوسرا شارٹ کٹ ~chrome://extensions/shortcuts~ میں رکھیں۔
ہمیں بتائیں کیا خرابی ہے تاکہ ہم ٹھیک کریں۔ اکاؤنٹ کی ضرورت نہیں۔ ہم ای میل سے جواب دیتے ہیں، عموماً ایک کام کے دن میں۔
آپ Kotha کہاں استعمال کرتے ہیں؟
چنیں
مسئلہ کیا ہے؟
انسٹال نہیں ہوتا یا نہیں کھلتا
مجھے نہیں سنتا
خود رک جاتا ہے
الفاظ میرے پروگرام میں نہیں آتے
الفاظ یا نشان غلط ہیں
شارٹ کٹ کام نہیں کرتا
اپ ڈیٹ نہیں ہوتا
کچھ اور
Kotha کی تفصیل (اگر ہو)
ایپ میں *Help* کھولیں، *Copy details* دبائیں اور یہاں پیسٹ کریں۔ اس میں Kotha اور آپ کے کمپیوٹر کا ورژن ہے، آپ کی بولی ہوئی کوئی بات نہیں۔
آپ نے کیا کیا، اور کیا ہوا؟
رپورٹ بھیجیں
رائے لکھیں
بتائیں کیا اچھا ہے اور کیا نہیں۔ اکاؤنٹ کی ضرورت نہیں، اور ہم آپ کی ای میل کبھی نہیں دکھاتے۔
آپ کو Kotha کیسا لگا؟
5 میں سے {N}
آپ میرا نام اور رائے اس سائٹ پر دکھا سکتے ہیں۔
آپ کی رائے
رائے بھیجیں
آواز سے کیسے لکھیں
بول کر لکھنے کے تین مفت طریقے: Google Docs میں، Kotha کے ساتھ ہر پروگرام میں، اور Android فون پر۔
Google Docs میں
Chrome میں docs.google.com پر کوئی دستاویز کھولیں۔
*Tools*، پھر *Voice typing* چنیں، یا {Ctrl} {Shift} {S} دبائیں۔
مائیک کے اوپر اپنی زبان چنیں، مائیک پر کلک کریں اور بولیں۔
یہ صرف Google Docs میں چلتا ہے۔ چیٹ یا ای میل میں استعمال کے لیے تحریر کاپی کریں۔
ہر ٹیکسٹ باکس اور پروگرام میں
Kotha مفت ہے۔ اس کی Chrome ایکسٹینشن آپ کے ٹیکسٹ باکس پر مائیک لگاتی ہے، اور اس کی ایپ کمپیوٹر کے ہر پروگرام میں لکھتی ہے۔
Android فون پر
اگر فون میں Gboard نہیں تو Google Play سے انسٹال کریں اور اسے اپنا کی بورڈ بنائیں۔
Gboard کی سیٹنگز میں *Languages* کھولیں اور اپنی زبان شامل کریں۔
کوئی بھی ایپ کھولیں، کی بورڈ پر وہ زبان چنیں، مائیک دبائیں اور بولیں۔
اگر کام نہ کرے
دیکھیں کہ براؤزر یا ایپ کو مائیک کی اجازت ہے اور کوئی دوسرا پروگرام اسے استعمال نہیں کر رہا۔
دیکھیں کہ چنی ہوئی زبان وہی ہے جو آپ بول رہے ہیں۔
مائیک کے قریب پورے جملے بولیں، اور اپنا انٹرنیٹ دیکھیں۔
بھیجنے سے پہلے تحریر ایک بار پڑھ لیں۔ نام اور اعداد سب سے زیادہ غلط ہوتے ہیں۔
بھیجا جا رہا ہے…
پیغام مل گیا۔ شکریہ!
نہیں بھیجا جا سکا۔ اپنا ای میل پتہ دیکھیں اور تھوڑی دیر بعد دوبارہ کوشش کریں۔
معلوم نہیں ہو سکا کہ پیغام پہنچا یا نہیں۔ انٹرنیٹ دیکھیں یا ہمیں ای میل کریں۔
Kotha کے تمام ورژن، تازہ ترین پہلے۔
Gemini AI کو خودکار متبادل کے ساتھ Gemini 3.5 Flash Lite پر اپ گریڈ کیا، اپ ڈیٹ 403 خرابی دور کی اور 1-کلک ایرر رپورٹنگ شامل کی۔
Google Speech میں سینڈ/انٹر اور اسٹاپ وائس کمانڈز کی شناخت بہتر بنائی گئی، بشمول رموزِ اوقاف کے فوراً بعد۔
ہینڈز فری ویک ورڈ اسٹینڈ بائی شامل کیا گیا: Alt+Space دبائے بغیر شروع کرنے کے لیے “Hey Kotha” یا “Kotha on” کہیں، اور روکنے کے لیے “Kotha off” یا “Kotha stop” کہیں۔
سیٹنگز میں ریفریش بٹن کے ساتھ مخصوص اپ ڈیٹس کارڈ، مینو بار چیک، ہر 6 گھنٹے بعد خودکار چیک، اور 1 کلک میں انسٹالر ڈاؤن لوڈ اور کھولنے کی سہولت شامل کی گئی۔
پرانے ورژنز سے ہموار خودکار اپ ڈیٹس کے لیے درست سائن کردہ macOS بلڈز، macOS پر مکمل طور پر بارڈر کے بغیر فلوٹنگ مائیک بار، اور بلٹ ان اپ ڈیٹ چیکر۔
اب Rust میں نئے سرے سے تیار (5 MB، 24 MB RAM)، وائس کمانڈز (Kotha stop، Kotha open، Send now، Undo last)، 11 زبانوں کے انٹرفیس، 100 سے زائد زبانوں کے لیے اختیاری مفت Groq/Gemini AI اور ڈیسک ٹاپ و Chrome میں 4,208 انگریزی الفاظ کے ساتھ۔
اب خاموش فریز نہیں ہوتا: اگر Chrome آواز سنے مگر الفاظ نہ بھیجے تو Kotha خودکار طور پر دوبارہ شروع ہو جاتا ہے اور 3 سیکنڈ میں صاف بند ہوتا ہے۔
بار آپ کی آواز کے ساتھ ہلتا ہے، Esc املا روک دیتا ہے، اور شارٹ کٹ آپ خود چنتے ہیں۔ ویب سائٹ پر ہر ڈیوائس کے لیے مدد ہے۔
Mac کے Chrome بند کرنے یا انٹرنیٹ ذرا دیر کٹنے پر Kotha اب بیچ میں نہیں رکتا۔ ایپ میں سیٹنگز، مدد اور ورژن کی ونڈو ہے۔
ایک ہی ونڈو اجازتیں لیتی ہے۔ پھر Kotha مینو بار میں یا گھڑی کے ساتھ رہتا ہے، الفاظ اسکرین کے اوپر دکھتے ہیں، اور یہ کمپیوٹر کے ساتھ کھل سکتا ہے۔
ڈیسک ٹاپ ایپ Windows اور Mac پر خود اپ ڈیٹ ہوتی ہے۔ Linux پر بھی خود لکھتی ہے، اور کوڈ MIT لائسنس کے تحت کھلا ہے۔
پہلی ڈیسک ٹاپ ایپ، Mac، Windows اور Linux کے لیے۔ مائیکروفون کہیں بھی کھینچا جا سکتا ہے۔
بنگالی جملے میں انگریزی الفاظ انگریزی میں لکھے جاتے ہیں، اور بنگلش ویسے جیسے لوگ لکھتے ہیں۔
ہر زبان کے اپنے نشان ہیں، Kotha آپ کے ملک کی بڑی زبان میں شروع ہوتا ہے، اور شارٹ کٹ ماؤس کے بغیر چلتے ہیں۔
Chrome ایکسٹینشن: مائیکروفون پر کلک کریں، بولیں، اور آپ کے الفاظ لکھے جاتے ہیں۔

he
בחרו היכן אתם משתמשים ב-Kotha, ואז את הבעיה שאתם רואים.
האפליקציה
התוסף
נסו קודם את אלה
פתחו אתר כלשהו כדי לבדוק את האינטרנט. Kotha צריך אותו כדי לשמוע אתכם.
סגרו את Kotha ופתחו שוב. ב-Chrome רעננו את הדף.
באפליקציה פתחו את *Settings…* ואת *Permissions*. ליד הכול צריך להיות סימן ירוק.
עדיין לא עובד?
ספרו לנו מה קורה. אנחנו קוראים כל דיווח ועונים בדוא״ל.
{D}: פתרון בעיות ב-Kotha
התקנה ופתיחה
הקשבה
הקלדה
קיצור מקשים ועדכונים
ה-Mac לא הצליח לאמת את Kotha
ה-Mac אומר שהאפליקציה לא נתמכת
יש לכם קובץ לשבב האחר. בדקו את השבב ב-*About This Mac* בתפריט Apple והורידו את הקובץ הנכון.
אני לא מוצא את Kotha אחרי הפתיחה
הוא ממתין בשורת התפריטים למעלה, לא ב-Dock. אם מגרעת המצלמה מסתירה אותו, פתחו שוב את Kotha מתוך *Applications*.
ה-Mac סוגר את Chrome שדרכו Kotha מקשיב. פתחו *System Settings*, *General*, *Login Items & Extensions* והפעילו את *Google Chrome* תחת *App Background Activity*.
התקינו Google Chrome או Microsoft Edge. Safari, Chromium ו-Chrome מתוך Flatpak לא עובדים.
פתחו *System Settings*, *Privacy & Security*, *Microphone* והפעילו את Kotha. אחר כך סגרו את Kotha ופתחו שוב.
חברו שוב את המיקרופון. בהגדרות הקול צריך להיות נבחר המיקרופון הנכון, והוא לא יכול להיות מושתק.
סגרו שיחות והקלטות כמו Zoom, Meet, Teams או OBS, והפעילו שוב את Kotha.
בדקו את האינטרנט. אם הוא עובד, כבו את ה-VPN או נסו רשת אחרת: יש משרדים ובתי ספר שחוסמים את שירות הדיבור.
זה קורה בעיקר במחשבים שמנהל משרד או בית ספר. בקשו מהאחראי לאפשר זיהוי דיבור ב-Chrome.
הפעילו מחדש את המחשב. אם זה נשאר, פתחו את Chrome, תנו לו לסיים להתעדכן ונסו שוב.
אחרי דקה בלי מילים Kotha מכבה את המיקרופון. הפעילו שוב בעזרת קיצור המקשים.
הפסים הירוקים לא זזים
ההנפשות כבויות במחשב שלכם. כל השאר עובד כרגיל.
לחצו על הסמל של Kotha ופתחו *Settings…*, *Permissions*. לחצו *Allow* ליד ההקלדה. אם Kotha כבר פעיל ברשימה של ה-Mac, הסירו אותו משם ואשרו שוב.
בדקו קודם את השפה. אחר כך דברו במשפטים שלמים, בקצב רגיל וקרוב למיקרופון. שמות ומספרים משתבשים הכי הרבה, אז קראו אותם שוב.
כנראה אפליקציה אחרת משתמשת באותם מקשים. לחצו על הסמל של Kotha, פתחו *Settings…*, לחצו *Change* ליד הקיצור ובחרו אחרים.
לחצו על הסמל של Kotha, בחרו *About* ולחצו *Check for updates*. אם זה נכשל, הורידו את הגרסה החדשה והתקינו מעל הישנה. ההגדרות נשארות.
ה-Windows הזה חוסם כל אפליקציה בלי אישור בתשלום, ואי אפשר לאפשר רק אחת. השאירו את ההגנה פועלת והשתמשו ב-Kotha ל-Chrome.
האנטי-וירוס מוחק את הקובץ
ודאו שהורדתם אותו מ-kotha.softnove.com. אל תכבו את האנטי-וירוס. דווחו לנו, ובינתיים השתמשו ב-Kotha ל-Chrome.
הוא ממתין ליד השעון. לחצו שם על החץ *^* כדי לראות סמלים מוסתרים, או פתחו שוב את Kotha מתפריט התחל.
פתחו *Settings*, *Privacy & security*, *Microphone* והפעילו את *Microphone access* ואת *Let desktop apps access your microphone*.
לחצו קודם בתוך הטקסט כדי שהסמן יהבהב שם. אם זה קורה רק בתוכנה אחת, אולי היא רצה כמנהל. פתחו אותה בדרך הרגילה.
ייתכן ש-Windows משתמש ב-{Alt} {Shift} להחלפת מקלדת.
קובץ ה-.deb לא נפתח
פתחו מסוף בתיקיית הקובץ והריצו ~sudo apt install ./Kotha-linux.deb~. הוא מיועד ל-Ubuntu, Debian ו-Mint במחשב Intel או AMD של 64 סיביות.
יש שולחנות עבודה שמסתירים אותו עד שמוסיפים את התוסף *AppIndicator and KStatusNotifierItem Support*. פתיחה חוזרת של Kotha מתפריט האפליקציות מציגה את החלון שלו.
אם סירבתם, סגרו את Kotha ופתחו שוב כדי שתישאלו פעם נוספת.
שולחן העבודה לא נותן ל-Kotha להקליד, אז הדביקו את המילים עם {Ctrl} {V}. במערכות ישנות יותר (X11) בדקו ש-~xdotool~ מותקן.
שום דבר לא מופיע במסוף
מסופים לא מדביקים עם {Ctrl} {V}. הכתיבו בעורך טקסט והעתיקו.
במערכות חדשות יותר (Wayland) הוסיפו בהגדרות המקלדת קיצור שמריץ ~kotha-desktop --toggle~. גם הלחצן *Stop* בסרגל עובד.
הוא מבקש את הסיסמה שלי כדי להתעדכן
המערכת שלכם מבקשת אותה, כי רק מנהל יכול להתקין אפליקציות. Kotha לא רואה את הסיסמה.
חלצו קודם את *kotha.zip*. אחר כך בחרו *Load unpacked* ואת התיקייה שבה נמצא הקובץ *manifest.json*.
Kotha נעלם או כבוי
פתחו ~chrome://extensions~ והשאירו את *Developer mode* פועל. אם התיקייה הועברה או נמחקה, חלצו אותה שוב ובחרו *Load unpacked*.
התוסף לא מתעדכן לבד. הורידו את הקובץ החדש, החליפו את תוכן התיקייה ולחצו על לחצן הרענון בכרטיס של Kotha ב-~chrome://extensions~.
אין מיקרופון בתיבת הטקסט
רעננו את הדף. בשדות סיסמה ובדפים של Chrome עצמו אף פעם אין מיקרופון.
המיקרופון מכסה משהו
גררו אותו למקום אחר. Kotha זוכר את המקום בכל אתר.
לחצו *Allow microphone* בסרגל ובחרו *Allow*. אם Chrome לא שואל, פתחו ~chrome://settings/content/microphone~ והסירו את Kotha מרשימת החסומים.
השתמשו ב-Google Chrome. ב-Brave ובעוד כמה דפדפנים אין את שירות הדיבור שלו.
הוא נעצר כשאני מחליף כרטיסייה
זה בכוונה, כדי שהמיקרופון לא יישאר פתוח בכרטיסייה שאינכם רואים. כדי לדבר תוך מעבר בין חלונות, השתמשו באפליקציה למחשב.
תוסף לא יכול להקליד ב-Google Docs. לחצו *Copy* והדביקו, או השתמשו באפליקציה למחשב.
{Ctrl} פעמיים עובד רק בתוך תיבת טקסט. הגדירו את הקיצור השני ב-~chrome://extensions/shortcuts~.
ספרו לנו מה לא תקין כדי שנוכל לתקן. לא צריך חשבון. אנחנו עונים בדוא״ל, בדרך כלל תוך יום עבודה.
היכן אתם משתמשים ב-Kotha?
בחרו
מה הבעיה?
לא מותקן או לא נפתח
לא שומע אותי
נעצר מעצמו
המילים לא מגיעות לתוכנה שלי
מילים או סימנים שגויים
קיצור המקשים לא עובד
לא מתעדכן
משהו אחר
פרטי Kotha (אם יש)
באפליקציה פתחו *Help*, לחצו *Copy details* והדביקו כאן. יש שם את הגרסה של Kotha ושל המחשב, ושום דבר ממה שהכתבתם.
מה עשיתם, ומה קרה?
שליחת דיווח
כתיבת ביקורת
ספרו לנו מה עובד ומה לא. לא צריך חשבון, ואנחנו אף פעם לא מציגים את הדוא״ל שלכם.
איך Kotha בשבילכם?
{N} מתוך 5
אפשר להציג את השם והביקורת שלי באתר הזה.
הביקורת שלכם
שליחת ביקורת
איך מקלידים בקול
שלוש דרכים להקליד בדיבור בחינם: ב-Google Docs, בכל תוכנה עם Kotha ובטלפון Android.
ב-Google Docs
פתחו מסמך באתר docs.google.com ב-Chrome.
בחרו *Tools* ואז *Voice typing*, או לחצו {Ctrl} {Shift} {S}.
בחרו את השפה שלכם מעל המיקרופון, לחצו על המיקרופון ודברו.
זה עובד רק ב-Google Docs. כדי להשתמש בטקסט בצ’אט או באימייל, העתיקו אותו.
בכל תיבת טקסט ותוכנה
Kotha חינמית. התוסף ל-Chrome מוסיף מיקרופון לתיבת הטקסט שלכם, והאפליקציה מקלידה בכל תוכנה במחשב.
בטלפון Android
אם אין בטלפון Gboard, התקינו אותו מ-Google Play והגדירו אותו כמקלדת.
בהגדרות של Gboard פתחו את *Languages* והוסיפו את השפה שלכם.
פתחו אפליקציה כלשהי, בחרו את השפה במקלדת, הקישו על המיקרופון ודברו.
אם זה לא עובד
ודאו שהדפדפן או האפליקציה רשאים להשתמש במיקרופון ושתוכנה אחרת לא משתמשת בו.
ודאו שהשפה שנבחרה היא השפה שאתם מדברים.
דברו במשפטים שלמים קרוב למיקרופון, ובדקו את האינטרנט.
קראו את הטקסט פעם אחת לפני השליחה. הכי הרבה טעויות יש בשמות ובמספרים.
שולח…
ההודעה התקבלה. תודה!
השליחה נכשלה. בדקו את כתובת האימייל ונסו שוב עוד מעט.
לא ברור אם ההודעה הגיעה. בדקו את האינטרנט או כתבו לנו באימייל.
כל הגרסאות של Kotha, החדשה ראשונה.
שודרג Gemini AI ל-Gemini 3.5 Flash Lite עם גיבוי אוטומטי, תוקנה שגיאת 403 בעדכונים ונוסף דיווח שגיאות בלחיצה אחת.
שופר זיהוי פקודות הקול ב-Google Speech לשליחה/Enter ועצירה, כולל מיד לאחר סימני פיסוק.
נוסף מצב המתנה קולי ללא ידיים: אמרו “Hey Kotha” או “Kotha on” כדי להתחיל בלי ללחוץ על Alt+Space, ו-“Kotha off” או “Kotha stop” כדי לעצור.
נוסף כרטיס עדכונים ייעודי בהגדרות עם כפתור רענון, בדיקה משורת התפריטים, בדיקה אוטומטית כל 6 שעות והורדה ופתיחה בלחיצה אחת.
גרסאות macOS חתומות כראוי לעדכונים אוטומטיים חלקים מגרסאות ישנות יותר, סרגל מיקרופון צף ללא מסגרת כלל ב-macOS ובודק עדכונים מובנה.
נבנה מחדש ב-Rust (נפח 5 MB, זיכרון 24 MB) עם פקודות קוליות (Kotha stop, Kotha open, Send now, Undo last), ממשק ב-11 שפות, בינה מלאכותית חינמית אופציונלית של Groq/Gemini ליותר מ-100 שפות ו-4,208 מילים באנגלית למחשב ול-Chrome.
אין יותר קיפאון שקט: Kotha מתאושש אוטומטית אם Chrome שומע דיבור בלי להחזיר מילים, ונעצר בצורה נקייה תוך 3 שניות.
הסרגל זז עם הקול שלכם, Esc עוצר את ההכתבה, ואתם בוחרים קיצור מקשים משלכם. באתר יש עזרה לכל מכשיר.
Kotha כבר לא נעצר באמצע כשה-Mac סוגר את Chrome או כשהאינטרנט נופל לרגע. לאפליקציה יש חלון להגדרות, עזרה וגרסה.
חלון אחד מטפל בהרשאות. אחר כך Kotha ממתין בשורת התפריטים או ליד השעון, המילים מופיעות בראש המסך, והוא יכול להיפתח עם המחשב.
האפליקציה מתעדכנת לבד ב-Windows וב-Mac. גם ב-Linux היא מקלידה לבד, והקוד פתוח ברישיון MIT.
האפליקציה הראשונה למחשב, ל-Mac, Windows ו-Linux. אפשר לגרור את המיקרופון לכל מקום.
מילים באנגלית בתוך משפט בבנגלית נכתבות באנגלית, ו-Banglish נכתב כמו שאנשים כותבים.
לכל שפה הסימנים שלה, Kotha מתחיל בשפה העיקרית של המדינה שלכם, וקיצורי המקשים עובדים בלי עכבר.
התוסף ל-Chrome: לחצו על המיקרופון, דברו, והמילים שלכם נכתבות.

ja
Kotha を使っている場所を選び、次に起きている問題を選んでください。
アプリ
拡張機能
まずこれを試してください
何かのサイトを開いて、インターネットを確かめてください。Kotha が声を聞くには接続が必要です。
Kotha を終了して、もう一度開いてください。Chrome ではページを再読み込みしてください。
アプリで *Settings…* と *Permissions* を開いてください。すべてに緑のチェックが付いているはずです。
まだ動きませんか？
何が起きているか教えてください。すべての報告を読み、メールで返信します。
{D}：Kotha の問題を解決する
インストールと起動
聞き取り
入力
ショートカットと更新
Mac が Kotha を確認できない
Mac がアプリは対応していないと言う
別のチップ用のファイルです。Apple メニューの *About This Mac* でチップを確かめ、正しいファイルをダウンロードしてください。
開いたあと Kotha が見つからない
Dock ではなく、上のメニューバーにあります。カメラの切り欠きに隠れているときは、*Applications* から Kotha をもう一度開いてください。
Kotha が聞き取りに使う Chrome を Mac が閉じています。*System Settings*、*General*、*Login Items & Extensions* を開き、*App Background Activity* の *Google Chrome* をオンにしてください。
Google Chrome か Microsoft Edge をインストールしてください。Safari、Chromium、Flatpak 版の Chrome では動きません。
*System Settings*、*Privacy & Security*、*Microphone* を開き、Kotha をオンにしてください。そのあと Kotha を終了して、もう一度開いてください。
マイクを接続し直してください。サウンド設定で正しいマイクが入力に選ばれ、ミュートになっていないことを確かめてください。
Zoom、Meet、Teams、OBS などの通話や録音を閉じ、Kotha をもう一度始めてください。
インターネットを確かめてください。つながっているなら、VPN を切るか別のネットワークを試してください。音声サービスを止めている会社や学校があります。
会社や学校が管理するパソコンでよく起きます。管理者に、Chrome の音声認識を許可するよう頼んでください。
パソコンを再起動してください。変わらなければ Chrome を開き、更新が終わるのを待ってから、もう一度試してください。
言葉が 1 分間ないと、Kotha はマイクを切ります。ショートカットでもう一度始めてください。
緑のバーが動かない
パソコンでアニメーションがオフになっています。ほかはいつもどおり動きます。
Kotha のアイコンをクリックし、*Settings…*、*Permissions* を開いてください。入力の横の *Allow* を押します。Mac の一覧で Kotha がすでにオンなら、そこから削除して、もう一度許可してください。
まず言語を確かめてください。次に、マイクの近くで、普通の速さで、文を最後まで話してください。名前と数字は間違いやすいので、読み返してください。
別のアプリが同じキーを使っているようです。Kotha のアイコンをクリックし、*Settings…* を開き、ショートカットの横の *Change* を押して別のキーを選んでください。
Kotha のアイコンをクリックし、*About* を選んで *Check for updates* を押してください。うまくいかなければ、最新版をダウンロードして上書きインストールしてください。設定は残ります。
この Windows は、有料の証明書がないアプリをすべて止め、1 つだけ許可することはできません。保護はオンのままにして、Chrome 用の Kotha を使ってください。
ウイルス対策ソフトがファイルを消す
kotha.softnove.com からダウンロードしたことを確かめてください。ウイルス対策ソフトは切らないでください。私たちに報告し、その間は Chrome 用の Kotha を使ってください。
時計の横にあります。そこの矢印 *^* をクリックして隠れたアイコンを表示するか、スタートメニューから Kotha をもう一度開いてください。
*Settings*、*Privacy & security*、*Microphone* を開き、*Microphone access* と *Let desktop apps access your microphone* をオンにしてください。
先に文章の中をクリックし、カーソルが点滅するようにしてください。1 つのプログラムだけで起きるなら、管理者として動いているかもしれません。普通の方法で開いてください。
Windows が {Alt} {Shift} をキーボードの切り替えに使っていることがあります。
.deb ファイルが開かない
ファイルのあるフォルダで端末を開き、~sudo apt install ./Kotha-linux.deb~ を実行してください。64 ビットの Intel または AMD パソコンの Ubuntu、Debian、Mint 用です。
拡張機能 *AppIndicator and KStatusNotifierItem Support* を追加するまでアイコンを隠すデスクトップがあります。アプリメニューから Kotha をもう一度開くと、ウインドウが表示されます。
断った場合は、Kotha を終了してもう一度開くと、再び確認されます。
デスクトップが Kotha の入力を許可していないので、{Ctrl} {V} で貼り付けてください。古いシステム（X11）では、~xdotool~ が入っているか確かめてください。
端末に何も出ない
端末は {Ctrl} {V} で貼り付けません。テキストエディタで話してからコピーしてください。
新しいシステム（Wayland）では、キーボード設定で ~kotha-desktop --toggle~ を実行するショートカットを追加してください。バーの *Stop* ボタンも使えます。
更新のときパスワードを求められる
アプリを入れられるのは管理者だけなので、お使いのシステムが尋ねています。Kotha にパスワードは見えません。
先に *kotha.zip* を展開してください。次に *Load unpacked* を選び、*manifest.json* のあるフォルダを選んでください。
Kotha が消えた、またはオフになっている
~chrome://extensions~ を開き、*Developer mode* をオンのままにしてください。フォルダを移動または削除した場合は、もう一度展開して *Load unpacked* を選んでください。
拡張機能は自動では更新されません。新しいファイルをダウンロードし、フォルダの中身を置き換え、~chrome://extensions~ の Kotha のカードで再読み込みボタンを押してください。
入力欄にマイクが出ない
ページを再読み込みしてください。パスワード欄と Chrome 自体のページには、マイクは出ません。
マイクが何かを隠している
別の場所へドラッグしてください。Kotha はサイトごとに位置を覚えます。
バーの *Allow microphone* を押し、*Allow* を選んでください。Chrome が尋ねないときは、~chrome://settings/content/microphone~ を開き、ブロックの一覧から Kotha を外してください。
Google Chrome を使ってください。Brave など一部のブラウザには、その音声サービスがありません。
タブを切り替えると止まる
見えていないタブでマイクが入ったままにならないよう、わざと止めています。ウインドウを移りながら話すには、パソコン用アプリを使ってください。
拡張機能は Google Docs に入力できません。*Copy* を押して貼り付けるか、パソコン用アプリを使ってください。
{Ctrl} 2 回は入力欄の中だけで働きます。もう一つのショートカットは ~chrome://extensions/shortcuts~ で設定できます。
直せるように、何がうまくいかないか教えてください。アカウントは要りません。通常 1 営業日以内にメールで返信します。
Kotha をどこで使っていますか？
選んでください
問題は何ですか？
インストールできない、または開かない
声を聞き取らない
勝手に止まる
言葉がプログラムに入らない
言葉や記号が違う
ショートカットが効かない
更新されない
そのほか
Kotha の詳細（あれば）
アプリで *Help* を開き、*Copy details* を押して、ここに貼り付けてください。Kotha とパソコンのバージョンが入り、話した内容は入りません。
何をして、何が起きましたか？
報告を送る
レビューを書く
良い点と悪い点を教えてください。アカウントは要らず、メールアドレスは決して表示しません。
Kotha はいかがですか？
5 点中 {N} 点
このサイトに私の名前とレビューを載せてもかまいません。
レビュー
レビューを送る
声で文字を入力する方法
話して入力できる無料の方法は 3 つ：Google Docs、Kotha を使ったあらゆるソフト、Android スマートフォンです。
Google Docs で
Chrome で docs.google.com の文書を開きます。
*Tools*、*Voice typing* の順に選ぶか、{Ctrl} {Shift} {S} を押します。
マイクの上で言語を選び、マイクをクリックして話します。
使えるのは Google Docs の中だけです。チャットやメールで使うには、文章をコピーしてください。
あらゆる入力欄やソフトで
Kotha は無料です。Chrome 拡張機能は使っている入力欄にマイクを表示し、アプリはパソコンのあらゆるソフトに入力します。
Android スマートフォンで
Gboard がなければ Google Play からインストールし、キーボードに設定します。
Gboard の設定で *Languages* を開き、使う言語を追加します。
アプリを開き、キーボードでその言語を選び、マイクをタップして話します。
うまくいかないとき
ブラウザやアプリにマイクの使用が許可され、ほかのソフトが使っていないか確認してください。
選んだ言語が、話している言語と同じか確認してください。
マイクの近くで文を最後まで話し、インターネットも確認してください。
送る前に一度読み返してください。名前と数字は特に間違いやすいところです。
送信中…
メッセージを受け取りました。ありがとうございます！
送信できませんでした。メールアドレスを確認し、少し待ってからもう一度お試しください。
届いたか確認できませんでした。インターネットを確認するか、メールでご連絡ください。
Kotha のすべてのバージョン、新しい順です。
Gemini AIをGemini 3.5 Flash Lite（自動フォールバック付き）に更新し、更新確認時の403エラーを解消、1クリックのエラー報告を追加しました。
Google Speechの音声コマンド（送信/Enter・停止）の音韻認識精度と句読点直後の検出を改善しました。
ハンズフリーのウェイクワード待機機能を追加しました。Alt+Spaceを押さずに「Hey Kotha」や「Kotha on」で入力開始、「Kotha off」や「Kotha stop」で停止できます。
設定に更新ボタン付きの専用アップデートカードを追加し、メニューバーからの確認、6時間ごとの自動チェック、1クリックでのインストーラー取得・起動に対応しました。
旧バージョンからスムーズに自動更新できる正規署名済みmacOSビルド、macOSでの完全枠なしフローティングマイクバー、内蔵アップデートチェッカーを追加しました。
Rustでネイティブ再構築（約5 MB、メモリ約24 MB）。音声コマンド（Kotha stop、Kotha open、Send now、Undo last）、11言語UI、100言語以上に対応する無料のGroq/Gemini AI連携（任意）、デスクトップとChrome共通の4,208英単語を搭載しました。
無音フリーズを解消：Chromeが音声を認識しても文字が返らない場合に自動で再接続し、3秒以内に確実に停止します。
バーが声に合わせて動き、Esc で止まり、ショートカットを自分で選べます。サイトには機器ごとのヘルプがあります。
Mac が Chrome を閉じても、インターネットが一瞬切れても、Kotha は途中で止まらなくなりました。アプリに、設定、ヘルプ、バージョンのウインドウがあります。
許可は 1 つのウインドウで済みます。そのあと Kotha はメニューバーか時計の横で待ち、言葉は画面の上に出て、パソコンと一緒に起動できます。
アプリは Windows と Mac で自動更新されます。Linux でも自分で入力し、コードは MIT ライセンスで公開されています。
Mac、Windows、Linux 用の最初のパソコン用アプリです。マイクはどこへでもドラッグできます。
ベンガル語の文の中の英語は英語で書かれ、バングリッシュは人々が書くとおりに書かれます。
言語ごとに記号が付き、Kotha は国の主な言語で始まり、ショートカットはマウスなしで使えます。
Chrome 拡張機能：マイクをクリックして話すと、言葉が入力されます。

ko
Kotha를 사용하는 곳을 고르고, 겪고 있는 문제를 고르세요.
앱
확장 프로그램
먼저 이것을 해 보세요
아무 웹사이트나 열어 인터넷을 확인하세요. Kotha가 목소리를 들으려면 인터넷이 필요합니다.
Kotha를 종료하고 다시 여세요. Chrome에서는 페이지를 새로 고치세요.
앱에서 *Settings…*와 *Permissions*를 여세요. 모두 초록색 체크가 있어야 합니다.
아직 안 되나요?
무슨 일이 생기는지 알려 주세요. 모든 신고를 읽고 이메일로 답합니다.
{D}: Kotha 문제 해결
설치와 열기
듣기
입력
단축키와 업데이트
Mac이 Kotha를 확인하지 못합니다
Mac이 앱을 지원하지 않는다고 합니다
다른 칩용 파일입니다. Apple 메뉴의 *About This Mac*에서 칩을 확인하고 맞는 파일을 내려받으세요.
연 뒤에 Kotha를 찾을 수 없습니다
Dock이 아니라 위쪽 메뉴 막대에 있습니다. 카메라 노치에 가려졌다면 *Applications*에서 Kotha를 다시 여세요.
Kotha가 듣는 데 쓰는 Chrome을 Mac이 닫습니다. *System Settings*, *General*, *Login Items & Extensions*를 열고 *App Background Activity*에서 *Google Chrome*을 켜세요.
Google Chrome이나 Microsoft Edge를 설치하세요. Safari, Chromium, Flatpak의 Chrome은 되지 않습니다.
*System Settings*, *Privacy & Security*, *Microphone*을 열고 Kotha를 켜세요. 그런 다음 Kotha를 종료하고 다시 여세요.
마이크를 다시 연결하세요. 소리 설정에서 맞는 마이크가 입력으로 선택되어 있고 음소거가 아니어야 합니다.
Zoom, Meet, Teams, OBS 같은 통화나 녹음을 닫고 Kotha를 다시 시작하세요.
인터넷을 확인하세요. 인터넷이 된다면 VPN을 끄거나 다른 네트워크를 써 보세요. 음성 서비스를 막는 회사와 학교가 있습니다.
회사나 학교가 관리하는 컴퓨터에서 가장 자주 생깁니다. 관리자에게 Chrome의 음성 인식을 허용해 달라고 하세요.
컴퓨터를 다시 시작하세요. 그대로라면 Chrome을 열어 업데이트를 끝낸 뒤 다시 해 보세요.
1분 동안 말이 없으면 Kotha가 마이크를 끕니다. 단축키로 다시 시작하세요.
초록색 막대가 움직이지 않습니다
컴퓨터에서 애니메이션이 꺼져 있습니다. 나머지는 평소처럼 됩니다.
Kotha 아이콘을 클릭하고 *Settings…*, *Permissions*를 여세요. 입력 옆의 *Allow*를 누르세요. Mac 목록에 Kotha가 이미 켜져 있다면 거기서 지우고 다시 허용하세요.
먼저 언어를 확인하세요. 그런 다음 마이크 가까이에서 보통 속도로 문장을 끝까지 말하세요. 이름과 숫자가 가장 자주 틀리니 다시 읽어 보세요.
다른 앱이 같은 키를 쓰는 것 같습니다. Kotha 아이콘을 클릭하고 *Settings…*를 연 뒤 단축키 옆의 *Change*를 눌러 다른 키를 고르세요.
Kotha 아이콘을 클릭하고 *About*을 고른 뒤 *Check for updates*를 누르세요. 안 되면 최신 버전을 내려받아 그 위에 설치하세요. 설정은 그대로 남습니다.
이 Windows는 유료 인증서가 없는 앱을 모두 막으며, 하나만 허용할 수는 없습니다. 보호는 켜 두고 Chrome용 Kotha를 쓰세요.
백신이 파일을 지웁니다
kotha.softnove.com에서 받은 파일인지 확인하세요. 백신을 끄지 마세요. 저희에게 알려 주시고 그동안 Chrome용 Kotha를 쓰세요.
시계 옆에 있습니다. 그곳의 화살표 *^*를 클릭해 숨은 아이콘을 보거나, 시작 메뉴에서 Kotha를 다시 여세요.
*Settings*, *Privacy & security*, *Microphone*을 열고 *Microphone access*와 *Let desktop apps access your microphone*을 켜세요.
먼저 글 안을 클릭해 커서가 깜빡이게 하세요. 한 프로그램에서만 그렇다면 관리자 권한으로 실행 중일 수 있습니다. 보통 방법으로 여세요.
Windows가 {Alt} {Shift}를 키보드 전환에 쓸 수 있습니다.
.deb 파일이 열리지 않습니다
파일이 있는 폴더에서 터미널을 열고 ~sudo apt install ./Kotha-linux.deb~를 실행하세요. 64비트 Intel 또는 AMD 컴퓨터의 Ubuntu, Debian, Mint용입니다.
일부 데스크톱은 *AppIndicator and KStatusNotifierItem Support* 확장을 추가할 때까지 아이콘을 숨깁니다. 앱 메뉴에서 Kotha를 다시 열면 창이 나타납니다.
거절했다면 Kotha를 종료하고 다시 여세요. 한 번 더 묻습니다.
데스크톱이 Kotha의 입력을 허용하지 않으니 {Ctrl} {V}로 붙여넣으세요. 오래된 시스템(X11)에서는 ~xdotool~이 설치되어 있는지 확인하세요.
터미널에 아무것도 나타나지 않습니다
터미널은 {Ctrl} {V}로 붙여넣지 않습니다. 텍스트 편집기에서 말한 뒤 복사하세요.
새 시스템(Wayland)에서는 키보드 설정에 ~kotha-desktop --toggle~을 실행하는 단축키를 추가하세요. 막대의 *Stop* 버튼도 됩니다.
업데이트할 때 비밀번호를 묻습니다
관리자만 앱을 설치할 수 있어서 사용 중인 시스템이 묻는 것입니다. Kotha는 비밀번호를 보지 못합니다.
먼저 *kotha.zip*의 압축을 푸세요. 그런 다음 *Load unpacked*를 고르고 *manifest.json* 파일이 있는 폴더를 고르세요.
Kotha가 사라졌거나 꺼져 있습니다
~chrome://extensions~를 열고 *Developer mode*를 켜 두세요. 폴더를 옮기거나 지웠다면 압축을 다시 풀고 *Load unpacked*를 고르세요.
확장 프로그램은 스스로 업데이트하지 않습니다. 새 파일을 내려받아 폴더의 내용을 바꾸고 ~chrome://extensions~의 Kotha 카드에서 새로 고침 버튼을 누르세요.
글 상자에 마이크가 나타나지 않습니다
페이지를 새로 고치세요. 비밀번호 칸과 Chrome 자체 페이지에는 마이크가 나타나지 않습니다.
마이크가 무언가를 가립니다
다른 곳으로 끌어다 놓으세요. Kotha는 사이트마다 자리를 기억합니다.
막대의 *Allow microphone*을 누르고 *Allow*를 고르세요. Chrome이 묻지 않으면 ~chrome://settings/content/microphone~을 열고 차단 목록에서 Kotha를 지우세요.
Google Chrome을 쓰세요. Brave와 일부 브라우저에는 그 음성 서비스가 없습니다.
탭을 바꾸면 멈춥니다
보이지 않는 탭에서 마이크가 켜져 있지 않도록 일부러 그렇게 했습니다. 창을 옮겨 다니며 말하려면 컴퓨터용 앱을 쓰세요.
확장 프로그램은 Google Docs에 입력할 수 없습니다. *Copy*를 눌러 붙여넣거나 컴퓨터용 앱을 쓰세요.
{Ctrl} 두 번은 글 상자 안에서만 됩니다. 다른 단축키는 ~chrome://extensions/shortcuts~에서 정하세요.
고칠 수 있도록 무엇이 잘못됐는지 알려 주세요. 계정은 필요 없습니다. 보통 영업일 하루 안에 이메일로 답합니다.
Kotha를 어디에서 쓰나요?
고르세요
무엇이 문제인가요?
설치되지 않거나 열리지 않음
내 말을 듣지 못함
저절로 멈춤
말이 내 프로그램에 들어가지 않음
단어나 부호가 틀림
단축키가 되지 않음
업데이트되지 않음
다른 문제
Kotha 정보 (있다면)
앱에서 *Help*를 열고 *Copy details*를 눌러 여기에 붙여넣으세요. Kotha와 컴퓨터의 버전이 들어 있고, 말한 내용은 들어 있지 않습니다.
무엇을 했고, 무슨 일이 있었나요?
신고 보내기
후기 쓰기
무엇이 좋고 무엇이 아쉬운지 알려 주세요. 계정은 필요 없고, 이메일은 절대 보여 주지 않습니다.
Kotha는 어떤가요?
5점 만점에 {N}점
이 사이트에 제 이름과 후기를 보여 줘도 됩니다.
후기
후기 보내기
음성으로 입력하는 방법
말로 입력하는 무료 방법 세 가지: Google Docs, Kotha로 모든 프로그램, Android 휴대전화.
Google Docs에서
Chrome에서 docs.google.com의 문서를 여세요.
*Tools*, *Voice typing*을 차례로 선택하거나 {Ctrl} {Shift} {S}를 누르세요.
마이크 위에서 언어를 고르고 마이크를 클릭한 뒤 말하세요.
Google Docs 안에서만 됩니다. 채팅이나 이메일에 쓰려면 글을 복사하세요.
모든 입력란과 프로그램에서
Kotha는 무료입니다. Chrome 확장 프로그램은 사용 중인 입력란에 마이크를 띄우고, 앱은 컴퓨터의 모든 프로그램에 입력합니다.
Android 휴대전화에서
휴대전화에 Gboard가 없으면 Google Play에서 설치하고 키보드로 설정하세요.
Gboard 설정에서 *Languages*를 열고 언어를 추가하세요.
아무 앱이나 열고 키보드에서 그 언어를 고른 뒤 마이크를 누르고 말하세요.
작동하지 않으면
브라우저나 앱이 마이크를 쓸 수 있는지, 다른 프로그램이 쓰고 있지 않은지 확인하세요.
선택한 언어가 말하는 언어와 같은지 확인하세요.
마이크 가까이에서 완전한 문장으로 말하고 인터넷을 확인하세요.
보내기 전에 한 번 읽어 보세요. 이름과 숫자가 가장 자주 틀립니다.
보내는 중…
메시지를 받았습니다. 감사합니다!
보내지 못했습니다. 이메일 주소를 확인하고 잠시 후 다시 시도하세요.
도착했는지 확인하지 못했습니다. 인터넷을 확인하거나 이메일로 연락해 주세요.
Kotha의 모든 버전, 최신순입니다.
Gemini AI를 자동 폴백 지원 Gemini 3.5 Flash Lite로 업그레이드하고, 업데이트 403 오류를 해결했으며, 원클릭 오류 보고 기능을 추가했습니다.
Google Speech에서 전송/Enter 및 중지 음성 명령의 발음 인식과 문장부호 직후 감지를 개선했습니다.
핸즈프리 호출어 대기 모드를 추가했습니다. Alt+Space 없이 “Hey Kotha” 또는 “Kotha on”으로 입력을 시작하고, “Kotha off” 또는 “Kotha stop”으로 중지할 수 있습니다.
설정에 새로고침 버튼이 있는 전용 업데이트 카드, 메뉴 막대 업데이트 확인, 6시간 자동 확인, 원클릭 설치 파일 다운로드 및 실행 기능을 추가했습니다.
이전 버전에서 매끄럽게 자동 업데이트되는 정상 서명된 macOS 빌드, macOS의 완전 무테두리 플로팅 마이크 바, 내장 업데이트 확인 기능을 추가했습니다.
Rust로 네이티브 재구축(5 MB, 메모리 24 MB)되었으며 음성 명령(Kotha stop, Kotha open, Send now, Undo last), 11개 언어 앱 UI, 100개 이상 언어를 지원하는 무료 Groq/Gemini AI 연동(선택), 데스크톱과 Chrome 공통 4,208개 영단어를 지원합니다.
조용히 멈추는 문제를 해결했습니다: Chrome이 음성을 듣고도 텍스트를 반환하지 않으면 자동으로 복구하며 3초 이내에 깔끔하게 종료됩니다.
막대가 목소리에 맞춰 움직이고, Esc로 멈추며, 단축키를 직접 고릅니다. 웹사이트에 기기별 도움말이 있습니다.
Mac이 Chrome을 닫거나 인터넷이 잠깐 끊겨도 Kotha가 도중에 멈추지 않습니다. 앱에 설정, 도움말, 버전 창이 있습니다.
창 하나로 권한을 모두 받습니다. 그 뒤 Kotha는 메뉴 막대나 시계 옆에서 기다리고, 말은 화면 위에 나타나며, 컴퓨터와 함께 열릴 수 있습니다.
앱이 Windows와 Mac에서 스스로 업데이트합니다. Linux에서도 스스로 입력하고, 코드는 MIT 라이선스로 공개되어 있습니다.
Mac, Windows, Linux용 첫 컴퓨터 앱입니다. 마이크를 어디로든 끌 수 있습니다.
벵골어 문장 속 영어 단어는 영어로 쓰이고, 벵글리시는 사람들이 쓰는 대로 쓰입니다.
언어마다 알맞은 부호가 붙고, Kotha는 나라의 주요 언어로 시작하며, 단축키는 마우스 없이 됩니다.
Chrome 확장 프로그램: 마이크를 클릭하고 말하면 글로 입력됩니다.

zh
选择您在哪里使用 Kotha，然后选择您遇到的问题。
应用
扩展程序
先试试这些
打开任意网站，检查网络。Kotha 需要网络才能听到您。
退出 Kotha 再重新打开。在 Chrome 中请刷新页面。
在应用中打开 *Settings…* 和 *Permissions*。每一项都应有绿色对勾。
还是不行？
告诉我们发生了什么。我们会阅读每一份反馈，并通过邮件回复。
{D}：解决 Kotha 的问题
安装和打开
聆听
输入
快捷键和更新
Mac 无法验证 Kotha
Mac 提示不支持此应用
您下载的是另一种芯片的文件。在 Apple 菜单的 *About This Mac* 中查看芯片，然后下载正确的文件。
打开后找不到 Kotha
它在顶部的菜单栏里，不在 Dock 中。如果被摄像头刘海挡住，请从 *Applications* 重新打开 Kotha。
Mac 关闭了 Kotha 用来聆听的 Chrome。打开 *System Settings*、*General*、*Login Items & Extensions*，在 *App Background Activity* 下开启 *Google Chrome*。
请安装 Google Chrome 或 Microsoft Edge。Safari、Chromium 和 Flatpak 版 Chrome 不能使用。
打开 *System Settings*、*Privacy & Security*、*Microphone*，开启 Kotha。然后退出 Kotha 再重新打开。
重新连接麦克风。在声音设置中，应选择正确的麦克风作为输入，并且不能静音。
关闭 Zoom、Meet、Teams 或 OBS 等通话和录音程序，然后重新启动 Kotha。
检查网络。如果网络正常，请关闭 VPN 或换一个网络：有些公司和学校会屏蔽语音服务。
这多见于由公司或学校管理的电脑。请管理员允许 Chrome 使用语音识别。
重启电脑。如果仍然如此，请打开 Chrome，等它更新完成后再试。
一分钟没有说话，Kotha 会关闭麦克风。用快捷键重新开始即可。
绿色条不动
您的电脑关闭了动画效果。其他功能一切正常。
点击 Kotha 图标，打开 *Settings…*、*Permissions*。在输入一项旁点击 *Allow*。如果 Kotha 在 Mac 的列表中已开启，请先移除，再重新允许。
先检查语言。然后靠近麦克风，用正常语速说完整的句子。人名和数字最容易出错，请再读一遍。
可能有其他应用占用了相同的按键。点击 Kotha 图标，打开 *Settings…*，点击快捷键旁的 *Change*，换一组按键。
点击 Kotha 图标，选择 *About*，再点击 *Check for updates*。如果失败，请下载最新版本并覆盖安装。您的设置会保留。
这台 Windows 会阻止所有没有付费证书的应用，而且无法只允许其中一个。请保持该保护开启，改用 Chrome 版 Kotha。
杀毒软件删除了文件
请确认文件来自 kotha.softnove.com。不要关闭杀毒软件。请告诉我们，并暂时使用 Chrome 版 Kotha。
它在时钟旁边。点击那里的箭头 *^* 查看隐藏的图标，或从开始菜单重新打开 Kotha。
打开 *Settings*、*Privacy & security*、*Microphone*，开启 *Microphone access* 和 *Let desktop apps access your microphone*。
请先点击文字区域，让光标在那里闪烁。如果只有一个程序如此，它可能正以管理员身份运行。请用普通方式打开它。
Windows 可能用 {Alt} {Shift} 切换键盘。
.deb 文件打不开
在文件所在的文件夹中打开终端，运行 ~sudo apt install ./Kotha-linux.deb~。它适用于 64 位 Intel 或 AMD 电脑上的 Ubuntu、Debian 和 Mint。
有些桌面会隐藏图标，直到您添加扩展 *AppIndicator and KStatusNotifierItem Support*。从应用菜单重新打开 Kotha 会显示它的窗口。
如果您拒绝过，请退出 Kotha 再重新打开，它会再问一次。
您的桌面不允许 Kotha 输入，请用 {Ctrl} {V} 粘贴文字。在较旧的系统（X11）上，请检查是否已安装 ~xdotool~。
终端里什么都没有出现
终端不用 {Ctrl} {V} 粘贴。请在文本编辑器中听写，然后复制。
在较新的系统（Wayland）上，请在键盘设置中添加一个运行 ~kotha-desktop --toggle~ 的快捷键。条上的 *Stop* 按钮也可以用。
更新时要求输入密码
这是您自己的系统在询问，因为只有管理员才能安装应用。Kotha 看不到密码。
先解压 *kotha.zip*。然后选择 *Load unpacked*，再选择包含 *manifest.json* 的文件夹。
Kotha 不见了或被关闭
打开 ~chrome://extensions~，保持 *Developer mode* 开启。如果文件夹被移动或删除，请重新解压并选择 *Load unpacked*。
扩展程序不会自动更新。请下载新文件，替换文件夹里的内容，然后在 ~chrome://extensions~ 的 Kotha 卡片上点击重新加载按钮。
文本框上没有麦克风
请刷新页面。密码框和 Chrome 自己的页面不会显示麦克风。
麦克风挡住了内容
把它拖到别处。Kotha 会记住每个网站上的位置。
点击条上的 *Allow microphone*，选择 *Allow*。如果 Chrome 没有询问，请打开 ~chrome://settings/content/microphone~，把 Kotha 从屏蔽列表中移除。
请使用 Google Chrome。Brave 和其他一些浏览器没有它的语音服务。
切换标签页时会停止
这是有意的，这样麦克风不会在您看不到的标签页中一直开着。想边切换窗口边说话，请使用电脑应用。
扩展程序无法在 Google Docs 中输入。请点击 *Copy* 再粘贴，或使用电脑应用。
连按两次 {Ctrl} 只在文本框内有效。另一个快捷键可在 ~chrome://extensions/shortcuts~ 中设置。
告诉我们哪里有问题，我们才能修复。不需要账号。我们通过邮件回复，通常在一个工作日内。
您在哪里使用 Kotha？
请选择
是什么问题？
无法安装或打开
听不到我说话
自己停止
文字没有进入我的程序
文字或标点有误
快捷键无效
无法更新
其他问题
Kotha 详细信息（如果有）
在应用中打开 *Help*，点击 *Copy details*，然后粘贴到这里。其中有 Kotha 和电脑的版本，没有您说过的任何内容。
您做了什么？发生了什么？
发送反馈
写评价
告诉我们哪里好、哪里不好。不需要账号，我们绝不会显示您的邮箱。
您觉得 Kotha 怎么样？
{N} 分，满分 5 分
你们可以在本网站显示我的名字和评价。
您的评价
发送评价
如何用语音打字
三种免费的语音打字方法：在 Google Docs 中、用 Kotha 在任何程序中，以及在 Android 手机上。
在 Google Docs 中
用 Chrome 打开 docs.google.com 上的文档。
选择 *Tools*，再选 *Voice typing*，或按 {Ctrl} {Shift} {S}。
在麦克风上方选择语言，点击麦克风后说话。
只能在 Google Docs 中使用。要用在聊天或邮件里，请复制文字。
在任何输入框或程序中
Kotha 免费。它的 Chrome 扩展会在您使用的输入框上显示麦克风，应用则可以在电脑的任何程序中打字。
在 Android 手机上
手机上没有 Gboard 的话，请从 Google Play 安装，并设为键盘。
在 Gboard 设置中打开 *Languages*，添加您的语言。
打开任意应用，在键盘上选择该语言，点按麦克风后说话。
如果不能用
检查浏览器或应用是否可以使用麦克风，以及是否有其他程序正在使用。
检查所选语言是否就是您说的语言。
靠近麦克风说完整的句子，并检查网络。
发送前请读一遍。姓名和数字最容易出错。
正在发送…
消息已收到，谢谢！
未能发送。请检查邮箱地址，稍后再试。
无法确认是否送达。请检查网络，或给我们发邮件。
Kotha 的所有版本，最新的在前。
已将 Gemini AI 升级至带自动回退的 Gemini 3.5 Flash Lite，修复了检查更新时的 403 限流错误，并新增一键错误上报功能。
改进了 Google Speech 对发送/回车和停止语音命令的语音容错识别，并支持标点后的直接触发。
新增免提唤醒词待机模式：无需按 Alt+Space，说出 “Hey Kotha” 或 “Kotha on” 即可开始语音输入，说出 “Kotha off” 或 “Kotha stop” 即可停止并返回待机。
在设置中新增带刷新按钮的专用软件更新卡片、菜单栏更新检查、每 6 小时自动检测以及一键下载并打开安装程序。
正确签名的 macOS 版本可从旧版本无缝自动更新，修复了 macOS 悬浮麦克风条的灰框，并内置了更新检查器。
采用 Rust 原生重构（约 5 MB，内存约 24 MB），新增免提语音命令（Kotha stop、Kotha open、Send now、Undo last）、11 种界面语言、可选免费 Groq/Gemini AI（支持 100+ 语言），以及桌面端与 Chrome 同步的 4,208 个英文词库。
不再静默卡死：当 Chrome 听到声音却未返回文字时，Kotha 会自动重新恢复监听，并在 3 秒内干净停止。
条会随您的声音而动，Esc 可停止听写，快捷键由您自己选择。网站上有每种设备的帮助。
Mac 关闭 Chrome 或网络短暂中断时，Kotha 不再中途停止。应用有一个窗口，可查看设置、帮助和版本。
一个窗口完成所有授权。之后 Kotha 在菜单栏或时钟旁等待，文字显示在屏幕顶部，还可以随电脑启动。
电脑应用在 Windows 和 Mac 上自动更新。在 Linux 上也能自己输入，代码以 MIT 许可证开源。
首个电脑应用，适用于 Mac、Windows 和 Linux。麦克风可以拖到任何地方。
孟加拉语句子中的英文单词以英文写出，孟加拉式英文按人们的习惯拼写。
每种语言都有自己的标点，Kotha 以您所在国家的主要语言开始，快捷键无需鼠标。
Chrome 扩展程序：点击麦克风，说话，文字就会输入。

zh-tw
選擇您在哪裡使用 Kotha，再選擇您遇到的問題。
應用程式
擴充功能
先試試這些
開啟任何網站，檢查網路。Kotha 需要網路才能聽到您。
結束 Kotha 再重新開啟。在 Chrome 中請重新整理頁面。
在應用程式中開啟 *Settings…* 和 *Permissions*。每一項都應有綠色勾號。
還是不行？
告訴我們發生了什麼。我們會閱讀每一份回報，並以電子郵件回覆。
{D}：解決 Kotha 的問題
安裝和開啟
聆聽
輸入
快速鍵和更新
Mac 無法驗證 Kotha
Mac 表示不支援此應用程式
您下載的是另一種晶片的檔案。在 Apple 選單的 *About This Mac* 中查看晶片，再下載正確的檔案。
開啟後找不到 Kotha
它在上方的選單列，不在 Dock。如果被相機瀏海擋住，請從 *Applications* 重新開啟 Kotha。
Mac 關閉了 Kotha 用來聆聽的 Chrome。開啟 *System Settings*、*General*、*Login Items & Extensions*，在 *App Background Activity* 下開啟 *Google Chrome*。
請安裝 Google Chrome 或 Microsoft Edge。Safari、Chromium 和 Flatpak 版 Chrome 無法使用。
開啟 *System Settings*、*Privacy & Security*、*Microphone*，開啟 Kotha。然後結束 Kotha 再重新開啟。
重新連接麥克風。在聲音設定中，應選擇正確的麥克風作為輸入，而且不能靜音。
關閉 Zoom、Meet、Teams 或 OBS 等通話和錄音程式，再重新啟動 Kotha。
檢查網路。如果網路正常，請關閉 VPN 或換一個網路：有些公司和學校會封鎖語音服務。
這多見於由公司或學校管理的電腦。請管理員允許 Chrome 使用語音辨識。
重新啟動電腦。如果仍然如此，請開啟 Chrome，等它更新完成後再試。
一分鐘沒有說話，Kotha 會關閉麥克風。用快速鍵重新開始即可。
綠色長條不動
您的電腦關閉了動畫效果。其他功能一切正常。
點選 Kotha 圖示，開啟 *Settings…*、*Permissions*。在輸入一項旁按 *Allow*。如果 Kotha 在 Mac 的清單中已開啟，請先移除，再重新允許。
先檢查語言。然後靠近麥克風，以正常速度說完整的句子。人名和數字最容易出錯，請再讀一遍。
可能有其他應用程式使用相同的按鍵。點選 Kotha 圖示，開啟 *Settings…*，按快速鍵旁的 *Change*，改選其他按鍵。
點選 Kotha 圖示，選擇 *About*，再按 *Check for updates*。如果失敗，請下載最新版本並覆蓋安裝。您的設定會保留。
這台 Windows 會封鎖所有沒有付費憑證的應用程式，而且無法只允許其中一個。請保持該保護開啟，改用 Chrome 版 Kotha。
防毒軟體刪除了檔案
請確認檔案來自 kotha.softnove.com。不要關閉防毒軟體。請告訴我們，並暫時使用 Chrome 版 Kotha。
它在時鐘旁邊。點選那裡的箭頭 *^* 查看隱藏的圖示，或從開始功能表重新開啟 Kotha。
開啟 *Settings*、*Privacy & security*、*Microphone*，開啟 *Microphone access* 和 *Let desktop apps access your microphone*。
請先點一下文字區域，讓游標在那裡閃爍。如果只有一個程式如此，它可能正以系統管理員身分執行。請以一般方式開啟。
Windows 可能用 {Alt} {Shift} 切換鍵盤。
.deb 檔案打不開
在檔案所在的資料夾中開啟終端機，執行 ~sudo apt install ./Kotha-linux.deb~。它適用於 64 位元 Intel 或 AMD 電腦上的 Ubuntu、Debian 和 Mint。
有些桌面會隱藏圖示，直到您加入擴充功能 *AppIndicator and KStatusNotifierItem Support*。從應用程式選單重新開啟 Kotha 會顯示它的視窗。
如果您拒絕過，請結束 Kotha 再重新開啟，它會再問一次。
您的桌面不允許 Kotha 輸入，請用 {Ctrl} {V} 貼上文字。在較舊的系統（X11）上，請檢查是否已安裝 ~xdotool~。
終端機裡什麼都沒出現
終端機不用 {Ctrl} {V} 貼上。請在文字編輯器中聽寫，再複製。
在較新的系統（Wayland）上，請在鍵盤設定中加入一個執行 ~kotha-desktop --toggle~ 的快速鍵。長條上的 *Stop* 按鈕也可以用。
更新時要求輸入密碼
這是您自己的系統在詢問，因為只有管理員才能安裝應用程式。Kotha 看不到密碼。
先解壓縮 *kotha.zip*。然後選擇 *Load unpacked*，再選擇含有 *manifest.json* 的資料夾。
Kotha 不見了或被關閉
開啟 ~chrome://extensions~，保持 *Developer mode* 開啟。如果資料夾被移動或刪除，請重新解壓縮並選擇 *Load unpacked*。
擴充功能不會自動更新。請下載新檔案，取代資料夾裡的內容，再到 ~chrome://extensions~ 的 Kotha 卡片按重新載入按鈕。
文字方塊上沒有麥克風
請重新整理頁面。密碼欄位和 Chrome 自己的頁面不會顯示麥克風。
麥克風擋住了內容
把它拖到別處。Kotha 會記住每個網站上的位置。
按長條上的 *Allow microphone*，選擇 *Allow*。如果 Chrome 沒有詢問，請開啟 ~chrome://settings/content/microphone~，把 Kotha 從封鎖清單中移除。
請使用 Google Chrome。Brave 和其他一些瀏覽器沒有它的語音服務。
切換分頁時會停止
這是刻意的，這樣麥克風不會在您看不到的分頁中一直開著。想邊切換視窗邊說話，請使用電腦應用程式。
擴充功能無法在 Google Docs 中輸入。請按 *Copy* 再貼上，或使用電腦應用程式。
連按兩次 {Ctrl} 只在文字方塊內有效。另一個快速鍵可在 ~chrome://extensions/shortcuts~ 中設定。
告訴我們哪裡有問題，我們才能修正。不需要帳號。我們以電子郵件回覆，通常在一個工作天內。
您在哪裡使用 Kotha？
請選擇
是什麼問題？
無法安裝或開啟
聽不到我說話
自己停止
文字沒有進入我的程式
文字或標點有誤
快速鍵無效
無法更新
其他問題
Kotha 詳細資料（如果有）
在應用程式中開啟 *Help*，按 *Copy details*，再貼到這裡。其中有 Kotha 和電腦的版本，沒有您說過的任何內容。
您做了什麼？發生了什麼？
傳送回報
撰寫評論
告訴我們哪裡好、哪裡不好。不需要帳號，我們絕不會顯示您的電子郵件。
您覺得 Kotha 怎麼樣？
{N} 分，滿分 5 分
你們可以在本網站顯示我的名字和評論。
您的評論
傳送評論
如何用語音打字
三種免費的語音打字方法：在 Google Docs 中、用 Kotha 在任何程式中，以及在 Android 手機上。
在 Google Docs 中
用 Chrome 開啟 docs.google.com 上的文件。
選擇 *Tools*，再選 *Voice typing*，或按 {Ctrl} {Shift} {S}。
在麥克風上方選擇語言，點一下麥克風後說話。
只能在 Google Docs 中使用。要用在聊天或電子郵件裡，請複製文字。
在任何輸入框或程式中
Kotha 免費。它的 Chrome 擴充功能會在您使用的輸入框上顯示麥克風，應用程式則可以在電腦的任何程式中打字。
在 Android 手機上
手機上沒有 Gboard 的話，請從 Google Play 安裝，並設為鍵盤。
在 Gboard 設定中開啟 *Languages*，加入您的語言。
開啟任何應用程式，在鍵盤上選擇該語言，輕觸麥克風後說話。
如果不能用
檢查瀏覽器或應用程式是否可以使用麥克風，以及是否有其他程式正在使用。
檢查所選語言是否就是您說的語言。
靠近麥克風說完整的句子，並檢查網路。
傳送前請讀一遍。姓名和數字最容易出錯。
傳送中…
已收到訊息，謝謝！
無法傳送。請檢查電子郵件地址，稍後再試。
無法確認是否送達。請檢查網路，或寄電子郵件給我們。
Kotha 的所有版本，最新的在前。
已將 Gemini AI 升級至支援自動備援的 Gemini 3.5 Flash Lite，修復更新檢查時的 403 限流錯誤，並新增一鍵錯誤回報功能。
改進了 Google Speech 對傳送/Enter 與停止語音指令的語音容錯辨識，並支援標點後的直接觸發。
新增免持喚醒詞待機模式：無需按 Alt+Space，說出「Hey Kotha」或「Kotha on」即可開始語音輸入，說出「Kotha off」或「Kotha stop」即可停止並返回待機。
在設定中新增附重新整理按鈕的專用軟體更新卡片、選單列更新檢查、每 6 小時自動檢查以及一鍵下載並開啟安裝程式。
正確簽署的 macOS 版本可從舊版本無縫自動更新，修復了 macOS 懸浮麥克風列的灰框，並內建了更新檢查器。
採用 Rust 原生重構（約 5 MB，記憶體約 24 MB），新增免持語音指令（Kotha stop、Kotha open、Send now、Undo last）、11 種介面語言、可選免費 Groq/Gemini AI（支援 100+ 語言），以及桌面版與 Chrome 同步的 4,208 個英文詞庫。
不再靜默卡住：當 Chrome 聽到聲音卻未回傳文字時，Kotha 會自動重新恢復聆聽，並在 3 秒內乾淨停止。
長條會隨您的聲音而動，Esc 可停止聽寫，快速鍵由您自己選擇。網站上有每種裝置的說明。
Mac 關閉 Chrome 或網路短暫中斷時，Kotha 不再中途停止。應用程式有一個視窗，可查看設定、說明和版本。
一個視窗完成所有授權。之後 Kotha 在選單列或時鐘旁等待，文字顯示在螢幕上方，還可以隨電腦啟動。
電腦應用程式在 Windows 和 Mac 上自動更新。在 Linux 上也能自己輸入，程式碼以 MIT 授權開源。
首個電腦應用程式，適用於 Mac、Windows 和 Linux。麥克風可以拖到任何地方。
孟加拉語句子中的英文單字以英文寫出，孟加拉式英文按人們的習慣拼寫。
每種語言都有自己的標點，Kotha 以您所在國家的主要語言開始，快速鍵不需要滑鼠。
Chrome 擴充功能：點選麥克風，說話，文字就會輸入。

th
เลือกว่าคุณใช้ Kotha ที่ไหน แล้วเลือกปัญหาที่พบ
แอป
ส่วนขยาย
ลองสิ่งเหล่านี้ก่อน
เปิดเว็บไซต์ใดก็ได้เพื่อตรวจอินเทอร์เน็ต Kotha ต้องใช้อินเทอร์เน็ตเพื่อฟังคุณ
ปิด Kotha แล้วเปิดใหม่ ใน Chrome ให้โหลดหน้าใหม่
ในแอป เปิด *Settings…* และ *Permissions* ทุกข้อควรมีเครื่องหมายถูกสีเขียว
ยังใช้ไม่ได้ใช่ไหม
บอกเราว่าเกิดอะไรขึ้น เราอ่านทุกรายงานและตอบทางอีเมล
{D}: แก้ปัญหา Kotha
การติดตั้งและการเปิด
การฟัง
การพิมพ์
ปุ่มลัดและการอัปเดต
Mac ตรวจสอบ Kotha ไม่ได้
Mac บอกว่าไม่รองรับแอปนี้
คุณมีไฟล์สำหรับชิปอีกแบบ ดูชิปได้ที่ *About This Mac* ในเมนู Apple แล้วดาวน์โหลดไฟล์ที่ถูกต้อง
หา Kotha ไม่เจอหลังเปิด
Kotha รออยู่ที่แถบเมนูด้านบน ไม่ใช่ใน Dock ถ้ารอยบากกล้องบังอยู่ ให้เปิด Kotha อีกครั้งจาก *Applications*
Mac ปิด Chrome ที่ Kotha ใช้ฟัง เปิด *System Settings*, *General*, *Login Items & Extensions* แล้วเปิด *Google Chrome* ใต้ *App Background Activity*
ติดตั้ง Google Chrome หรือ Microsoft Edge ส่วน Safari, Chromium และ Chrome จาก Flatpak ใช้ไม่ได้
เปิด *System Settings*, *Privacy & Security*, *Microphone* แล้วเปิด Kotha จากนั้นปิด Kotha แล้วเปิดใหม่
ต่อไมโครโฟนใหม่ ในการตั้งค่าเสียงต้องเลือกไมโครโฟนที่ถูกต้องและไม่ปิดเสียงไว้
ปิดการโทรและโปรแกรมบันทึกเสียง เช่น Zoom, Meet, Teams หรือ OBS แล้วเริ่ม Kotha ใหม่
ตรวจอินเทอร์เน็ต ถ้าใช้ได้ ให้ปิด VPN หรือลองเครือข่ายอื่น สำนักงานและโรงเรียนบางแห่งบล็อกบริการเสียงพูด
มักเกิดกับคอมพิวเตอร์ที่สำนักงานหรือโรงเรียนดูแล ขอให้ผู้ดูแลอนุญาตการรู้จำเสียงพูดใน Chrome
รีสตาร์ตคอมพิวเตอร์ ถ้ายังเหมือนเดิม ให้เปิด Chrome รอให้อัปเดตเสร็จ แล้วลองใหม่
เมื่อไม่มีคำพูดหนึ่งนาที Kotha จะปิดไมโครโฟน เริ่มใหม่ได้ด้วยปุ่มลัด
แถบสีเขียวไม่ขยับ
คอมพิวเตอร์ของคุณปิดภาพเคลื่อนไหวไว้ ส่วนอื่นทำงานตามปกติ
คลิกไอคอน Kotha แล้วเปิด *Settings…*, *Permissions* กด *Allow* ข้างการพิมพ์ ถ้า Kotha เปิดอยู่แล้วในรายการของ Mac ให้ลบออกจากที่นั่นแล้วอนุญาตใหม่
ตรวจภาษาก่อน แล้วพูดเป็นประโยคเต็มด้วยความเร็วปกติใกล้ไมโครโฟน ชื่อและตัวเลขผิดบ่อยที่สุด จึงควรอ่านทวน
อาจมีแอปอื่นใช้ปุ่มเดียวกัน คลิกไอคอน Kotha เปิด *Settings…* กด *Change* ข้างปุ่มลัด แล้วเลือกปุ่มอื่น
คลิกไอคอน Kotha เลือก *About* แล้วกด *Check for updates* ถ้าไม่สำเร็จ ให้ดาวน์โหลดรุ่นล่าสุดแล้วติดตั้งทับ การตั้งค่าของคุณยังอยู่
Windows เครื่องนี้บล็อกทุกแอปที่ไม่มีใบรับรองแบบเสียเงิน และอนุญาตทีละแอปไม่ได้ ให้เปิดการป้องกันไว้แล้วใช้ Kotha สำหรับ Chrome
โปรแกรมป้องกันไวรัสลบไฟล์
ตรวจว่าคุณดาวน์โหลดจาก kotha.softnove.com อย่าปิดโปรแกรมป้องกันไวรัส แจ้งเราแล้วใช้ Kotha สำหรับ Chrome ไปก่อน
Kotha รออยู่ข้างนาฬิกา คลิกลูกศร *^* ตรงนั้นเพื่อดูไอคอนที่ซ่อนอยู่ หรือเปิด Kotha อีกครั้งจากเมนู Start
เปิด *Settings*, *Privacy & security*, *Microphone* แล้วเปิด *Microphone access* และ *Let desktop apps access your microphone*
คลิกในข้อความก่อนให้เคอร์เซอร์กะพริบตรงนั้น ถ้าเป็นแค่โปรแกรมเดียว โปรแกรมนั้นอาจทำงานในฐานะผู้ดูแลระบบ ให้เปิดแบบปกติ
Windows อาจใช้ {Alt} {Shift} เพื่อสลับแป้นพิมพ์
เปิดไฟล์ .deb ไม่ได้
เปิดเทอร์มินัลในโฟลเดอร์ของไฟล์แล้วรัน ~sudo apt install ./Kotha-linux.deb~ ไฟล์นี้สำหรับ Ubuntu, Debian และ Mint บนคอมพิวเตอร์ Intel หรือ AMD แบบ 64 บิต
เดสก์ท็อปบางแบบซ่อนไอคอนจนกว่าคุณจะเพิ่มส่วนขยาย *AppIndicator and KStatusNotifierItem Support* การเปิด Kotha อีกครั้งจากเมนูแอปจะแสดงหน้าต่างของ Kotha
ถ้าคุณปฏิเสธไป ให้ปิด Kotha แล้วเปิดใหม่ ระบบจะถามอีกครั้ง
เดสก์ท็อปของคุณไม่ให้ Kotha พิมพ์ จึงให้วางคำด้วย {Ctrl} {V} บนระบบเก่า (X11) ให้ตรวจว่าติดตั้ง ~xdotool~ แล้ว
ไม่มีอะไรขึ้นในเทอร์มินัล
เทอร์มินัลไม่วางด้วย {Ctrl} {V} ให้พูดลงในโปรแกรมแก้ไขข้อความแล้วคัดลอก
บนระบบใหม่ (Wayland) ให้เพิ่มปุ่มลัดในการตั้งค่าแป้นพิมพ์ที่รัน ~kotha-desktop --toggle~ ปุ่ม *Stop* บนแถบก็ใช้ได้
ขอรหัสผ่านตอนอัปเดต
ระบบของคุณเองเป็นผู้ถาม เพราะเฉพาะผู้ดูแลระบบเท่านั้นที่ติดตั้งแอปได้ Kotha ไม่เห็นรหัสผ่าน
แตกไฟล์ *kotha.zip* ก่อน แล้วเลือก *Load unpacked* และโฟลเดอร์ที่มีไฟล์ *manifest.json*
Kotha หายไปหรือปิดอยู่
เปิด ~chrome://extensions~ และเปิด *Developer mode* ไว้ ถ้าโฟลเดอร์ถูกย้ายหรือลบ ให้แตกไฟล์ใหม่แล้วเลือก *Load unpacked*
ส่วนขยายไม่อัปเดตเอง ดาวน์โหลดไฟล์ใหม่ แทนที่สิ่งที่อยู่ในโฟลเดอร์ แล้วกดปุ่มโหลดใหม่บนการ์ด Kotha ที่ ~chrome://extensions~
ไม่มีไมโครโฟนที่ช่องข้อความ
โหลดหน้าใหม่ ช่องรหัสผ่านและหน้าของ Chrome เองจะไม่มีไมโครโฟน
ไมโครโฟนบังบางอย่าง
ลากไปไว้ที่อื่น Kotha จำตำแหน่งในแต่ละเว็บไซต์
กด *Allow microphone* บนแถบแล้วเลือก *Allow* ถ้า Chrome ไม่ถาม ให้เปิด ~chrome://settings/content/microphone~ แล้วนำ Kotha ออกจากรายการที่ถูกบล็อก
ใช้ Google Chrome ส่วน Brave และเบราว์เซอร์อื่นบางตัวไม่มีบริการเสียงพูดนี้
หยุดเมื่อเปลี่ยนแท็บ
ตั้งใจให้เป็นเช่นนั้น เพื่อไม่ให้ไมโครโฟนเปิดค้างในแท็บที่คุณมองไม่เห็น ถ้าต้องการพูดขณะสลับหน้าต่าง ให้ใช้แอปคอมพิวเตอร์
ส่วนขยายพิมพ์ใน Google Docs ไม่ได้ กด *Copy* แล้ววาง หรือใช้แอปคอมพิวเตอร์
กด {Ctrl} สองครั้งใช้ได้เฉพาะในช่องข้อความ ตั้งปุ่มลัดอีกแบบได้ที่ ~chrome://extensions/shortcuts~
บอกเราว่ามีอะไรผิดปกติเพื่อให้เราแก้ไข ไม่ต้องมีบัญชี เราตอบทางอีเมล ปกติภายในหนึ่งวันทำการ
คุณใช้ Kotha ที่ไหน
เลือก
ปัญหาคืออะไร
ติดตั้งหรือเปิดไม่ได้
ไม่ได้ยินฉัน
หยุดเอง
คำไม่เข้าโปรแกรมของฉัน
คำหรือเครื่องหมายผิด
ปุ่มลัดใช้ไม่ได้
ไม่อัปเดต
อย่างอื่น
รายละเอียดของ Kotha (ถ้ามี)
ในแอป เปิด *Help* กด *Copy details* แล้ววางที่นี่ มีรุ่นของ Kotha และคอมพิวเตอร์ของคุณ ไม่มีสิ่งที่คุณพูด
คุณทำอะไร และเกิดอะไรขึ้น
ส่งรายงาน
เขียนรีวิว
บอกเราว่าอะไรดีและอะไรไม่ดี ไม่ต้องมีบัญชี และเราไม่แสดงอีเมลของคุณ
Kotha เป็นอย่างไรสำหรับคุณ
{N} จาก 5
แสดงชื่อและรีวิวของฉันบนเว็บไซต์นี้ได้
รีวิวของคุณ
ส่งรีวิว
วิธีพิมพ์ด้วยเสียง
สามวิธีฟรีในการพิมพ์ด้วยการพูด: ใน Google Docs, ในทุกโปรแกรมด้วย Kotha และบนโทรศัพท์ Android
ใน Google Docs
เปิดเอกสารที่ docs.google.com ใน Chrome
เลือก *Tools* แล้วเลือก *Voice typing* หรือกด {Ctrl} {Shift} {S}
เลือกภาษาของคุณเหนือไมโครโฟน คลิกไมโครโฟนแล้วพูด
ใช้ได้เฉพาะใน Google Docs หากจะใช้ในแชตหรืออีเมล ให้คัดลอกข้อความไป
ในทุกช่องข้อความและทุกโปรแกรม
Kotha ใช้ฟรี ส่วนขยาย Chrome จะแสดงไมโครโฟนที่ช่องข้อความที่คุณใช้ และแอปพิมพ์ได้ในทุกโปรแกรมบนคอมพิวเตอร์
บนโทรศัพท์ Android
หากโทรศัพท์ไม่มี Gboard ให้ติดตั้งจาก Google Play แล้วตั้งเป็นแป้นพิมพ์
ในการตั้งค่า Gboard เปิด *Languages* แล้วเพิ่มภาษาของคุณ
เปิดแอปใดก็ได้ เลือกภาษานั้นบนแป้นพิมพ์ แตะไมโครโฟนแล้วพูด
หากใช้ไม่ได้
ตรวจว่าเบราว์เซอร์หรือแอปได้รับอนุญาตให้ใช้ไมโครโฟน และไม่มีโปรแกรมอื่นใช้อยู่
ตรวจว่าภาษาที่เลือกเป็นภาษาที่คุณพูด
พูดเต็มประโยคใกล้ไมโครโฟน และตรวจอินเทอร์เน็ต
อ่านข้อความหนึ่งรอบก่อนส่ง ชื่อและตัวเลขมักผิดบ่อยที่สุด
กำลังส่ง…
ได้รับข้อความแล้ว ขอบคุณ!
ส่งไม่สำเร็จ โปรดตรวจอีเมลของคุณแล้วลองใหม่อีกสักครู่
ยังไม่แน่ใจว่าข้อความถึงหรือไม่ โปรดตรวจอินเทอร์เน็ต หรือส่งอีเมลถึงเรา
Kotha ทุกรุ่น ใหม่ที่สุดก่อน
อัปเกรด Gemini AI เป็น Gemini 3.5 Flash Lite พร้อมระบบสำรองอัตโนมัติ แก้ไขข้อผิดพลาด 403 ตอนตรวจอัปเดต และเพิ่มการรายงานข้อผิดพลาดในคลิกเดียว
ปรับปรุงความแม่นยำของคำสั่งเสียง Google Speech สำหรับส่ง/Enter และหยุด แม้พูดต่อจากเครื่องหมายวรรคตอน
เพิ่มโหมดสแตนด์บายคำปลุกแบบแฮนด์ฟรี: พูด “Hey Kotha” หรือ “Kotha on” เพื่อเริ่มพิมพ์โดยไม่ต้องกด Alt+Space และพูด “Kotha off” หรือ “Kotha stop” เพื่อหยุด
เพิ่มการ์ดอัปเดตเฉพาะในหน้าตั้งค่าพร้อมปุ่มรีเฟรช การตรวจจากแถบเมนู ตรวจอัตโนมัติทุก 6 ชั่วโมง และดาวน์โหลดพร้อมเปิดตัวติดตั้งใน 1 คลิก
บิลด์ macOS ที่ลงนามอย่างถูกต้องเพื่ออัปเดตอัตโนมัติจากเวอร์ชันเก่าได้อย่างราบรื่น แถบไมค์ลอยแบบไร้ขอบสมบูรณ์บน macOS และตัวตรวจเช็กอัปเดตในตัว
สร้างใหม่ด้วย Rust แบบเนทีฟ (5 MB, แรม 24 MB) พร้อมคำสั่งเสียง (Kotha stop, Kotha open, Send now, Undo last) อินเทอร์เฟซ 11 ภาษา AI ฟรีเสริมจาก Groq/Gemini รองรับกว่า 100 ภาษา และคำภาษาอังกฤษ 4,208 คำทั้งบนเดสก์ท็อปและ Chrome
ไม่ค้างเงียบอีกต่อไป: Kotha จะกู้คืนการฟังอัตโนมัติหาก Chrome ได้ยินเสียงแต่ไม่ส่งข้อความกลับมา และหยุดทำงานอย่างสมบูรณ์ภายใน 3 วินาที
แถบขยับตามเสียงของคุณ Esc หยุดการพูดพิมพ์ และคุณเลือกปุ่มลัดเอง เว็บไซต์มีความช่วยเหลือสำหรับแต่ละอุปกรณ์
Kotha ไม่หยุดกลางคันอีกเมื่อ Mac ปิด Chrome หรืออินเทอร์เน็ตหลุดชั่วครู่ แอปมีหน้าต่างสำหรับการตั้งค่า ความช่วยเหลือ และรุ่น
หน้าต่างเดียวจัดการสิทธิ์ทั้งหมด จากนั้น Kotha รอที่แถบเมนูหรือข้างนาฬิกา คำพูดขึ้นที่ด้านบนของจอ และเปิดพร้อมคอมพิวเตอร์ได้
แอปอัปเดตเองบน Windows และ Mac บน Linux ก็พิมพ์เองได้ และโค้ดเปิดภายใต้สัญญาอนุญาต MIT
แอปคอมพิวเตอร์รุ่นแรก สำหรับ Mac, Windows และ Linux ลากไมโครโฟนไปไว้ที่ไหนก็ได้
คำอังกฤษในประโยคเบงกาลีพิมพ์เป็นภาษาอังกฤษ และ Banglish สะกดแบบที่คนเขียนกัน
แต่ละภาษามีเครื่องหมายของตัวเอง Kotha เริ่มด้วยภาษาหลักของประเทศคุณ และปุ่มลัดใช้ได้โดยไม่ต้องใช้เมาส์
ส่วนขยาย Chrome: คลิกไมโครโฟน พูด แล้วคำของคุณจะถูกพิมพ์

hi
चुनें कि आप Kotha कहाँ इस्तेमाल करते हैं, फिर जो समस्या दिखती है।
ऐप
एक्सटेंशन
पहले ये आज़माएँ
इंटरनेट जाँचने के लिए कोई भी वेबसाइट खोलें। Kotha को आपको सुनने के लिए इंटरनेट चाहिए।
Kotha बंद करके फिर खोलें। Chrome में पेज रिफ़्रेश करें।
ऐप में *Settings…* और *Permissions* खोलें। वहाँ हर चीज़ पर हरा निशान होना चाहिए।
अब भी नहीं चल रहा?
हमें बताएँ कि क्या होता है। हम हर रिपोर्ट पढ़ते हैं और ईमेल से जवाब देते हैं।
{D}: Kotha की समस्याएँ सुलझाएँ
इंस्टॉल करना और खोलना
सुनना
लिखना
शॉर्टकट और अपडेट
Mac, Kotha की पुष्टि नहीं कर सका
Mac कहता है कि ऐप समर्थित नहीं है
आपके पास दूसरी चिप की फ़ाइल है। Apple मेन्यू के *About This Mac* में चिप देखें और सही फ़ाइल डाउनलोड करें।
खोलने के बाद Kotha नहीं मिलता
यह Dock में नहीं, ऊपर मेन्यू बार में रहता है। अगर कैमरे का नॉच इसे छिपा दे, तो *Applications* से Kotha फिर खोलें।
Mac वह Chrome बंद कर देता है जिससे Kotha सुनता है। *System Settings*, *General*, *Login Items & Extensions* खोलें और *App Background Activity* में *Google Chrome* चालू करें।
Google Chrome या Microsoft Edge इंस्टॉल करें। Safari, Chromium और Flatpak वाला Chrome काम नहीं करते।
*System Settings*, *Privacy & Security*, *Microphone* खोलें और Kotha चालू करें। फिर Kotha बंद करके दोबारा खोलें।
माइक फिर से जोड़ें। साउंड सेटिंग में सही माइक इनपुट के तौर पर चुना हो और म्यूट न हो।
Zoom, Meet, Teams या OBS जैसी कॉल और रिकॉर्डर बंद करें, फिर Kotha दोबारा शुरू करें।
अपना इंटरनेट जाँचें। अगर चल रहा है, तो VPN बंद करें या दूसरा नेटवर्क आज़माएँ: कुछ दफ़्तर और स्कूल वॉइस सेवा रोकते हैं।
ऐसा ज़्यादातर दफ़्तर या स्कूल के कंप्यूटर पर होता है। उसे सँभालने वाले से कहें कि Chrome में वॉइस पहचान की अनुमति दें।
कंप्यूटर रीस्टार्ट करें। फिर भी वैसा ही रहे, तो Chrome खोलें, अपडेट पूरा होने दें और दोबारा कोशिश करें।
एक मिनट तक कोई शब्द न हो, तो Kotha माइक बंद कर देता है। शॉर्टकट से फिर शुरू करें।
हरी पट्टियाँ नहीं हिलतीं
आपके कंप्यूटर पर ऐनिमेशन बंद है। बाकी सब हमेशा की तरह चलता है।
Kotha के आइकन पर क्लिक करें और *Settings…*, *Permissions* खोलें। लिखने के आगे *Allow* दबाएँ। अगर Mac की सूची में Kotha पहले से चालू है, तो उसे वहाँ से हटाकर फिर अनुमति दें।
पहले भाषा जाँचें। फिर माइक के पास, सामान्य गति से पूरे वाक्य बोलें। नाम और अंक सबसे ज़्यादा गलत होते हैं, इसलिए उन्हें दोबारा पढ़ें।
शायद कोई और ऐप यही कुंजियाँ इस्तेमाल करता है। Kotha के आइकन पर क्लिक करें, *Settings…* खोलें, शॉर्टकट के आगे *Change* दबाएँ और दूसरी चुनें।
Kotha के आइकन पर क्लिक करें, *About* चुनें और *Check for updates* दबाएँ। न हो पाए, तो सबसे नया वर्शन डाउनलोड करके पुराने के ऊपर इंस्टॉल करें। आपकी सेटिंग बनी रहती हैं।
यह Windows बिना सशुल्क सर्टिफ़िकेट वाले हर ऐप को रोकता है, और सिर्फ़ एक को अनुमति नहीं दी जा सकती। सुरक्षा चालू रहने दें और Chrome वाला Kotha इस्तेमाल करें।
ऐंटीवायरस फ़ाइल हटा देता है
देख लें कि फ़ाइल kotha.softnove.com से ली है। ऐंटीवायरस बंद न करें। हमें बताएँ और तब तक Chrome वाला Kotha इस्तेमाल करें।
यह घड़ी के पास रहता है। छिपे आइकन देखने के लिए वहाँ तीर *^* पर क्लिक करें, या Start मेन्यू से Kotha फिर खोलें।
*Settings*, *Privacy & security*, *Microphone* खोलें और *Microphone access* व *Let desktop apps access your microphone* चालू करें।
पहले टेक्स्ट में क्लिक करें ताकि कर्सर वहाँ झपके। अगर एक ही प्रोग्राम में ऐसा हो, तो शायद वह ऐडमिनिस्ट्रेटर के तौर पर चल रहा है। उसे सामान्य तरीके से खोलें।
Windows कीबोर्ड बदलने के लिए {Alt} {Shift} इस्तेमाल कर सकता है।
.deb फ़ाइल नहीं खुलती
फ़ाइल वाले फ़ोल्डर में टर्मिनल खोलें और ~sudo apt install ./Kotha-linux.deb~ चलाएँ। यह 64-बिट Intel या AMD कंप्यूटर पर Ubuntu, Debian और Mint के लिए है।
कुछ डेस्कटॉप इसे तब तक छिपाते हैं जब तक आप *AppIndicator and KStatusNotifierItem Support* एक्सटेंशन न जोड़ें। ऐप मेन्यू से Kotha फिर खोलने पर उसकी विंडो दिखती है।
अगर आपने मना किया था, तो Kotha बंद करके फिर खोलें, वह एक बार और पूछेगा।
आपका डेस्कटॉप Kotha को लिखने नहीं देता, इसलिए शब्द {Ctrl} {V} से पेस्ट करें। पुराने सिस्टम (X11) पर देखें कि ~xdotool~ इंस्टॉल है।
टर्मिनल में कुछ नहीं आता
टर्मिनल {Ctrl} {V} से पेस्ट नहीं करते। टेक्स्ट एडिटर में बोलें और कॉपी करें।
नए सिस्टम (Wayland) पर कीबोर्ड सेटिंग में एक शॉर्टकट जोड़ें जो ~kotha-desktop --toggle~ चलाए। पट्टी का *Stop* बटन भी काम करता है।
अपडेट के लिए पासवर्ड माँगता है
यह आपका अपना सिस्टम पूछता है, क्योंकि सिर्फ़ ऐडमिनिस्ट्रेटर ऐप इंस्टॉल कर सकता है। Kotha पासवर्ड नहीं देखता।
पहले *kotha.zip* को अनज़िप करें। फिर *Load unpacked* और वह फ़ोल्डर चुनें जिसमें *manifest.json* फ़ाइल है।
Kotha गायब है या बंद है
~chrome://extensions~ खोलें और *Developer mode* चालू रखें। अगर फ़ोल्डर हटा या मिटा है, तो फिर अनज़िप करें और *Load unpacked* चुनें।
एक्सटेंशन खुद अपडेट नहीं होता। नई फ़ाइल डाउनलोड करें, फ़ोल्डर की चीज़ें बदलें और ~chrome://extensions~ में Kotha के कार्ड पर रीलोड बटन दबाएँ।
टेक्स्ट बॉक्स पर माइक नहीं आता
पेज रिफ़्रेश करें। पासवर्ड वाले बॉक्स और Chrome के अपने पेजों पर माइक कभी नहीं आता।
माइक किसी चीज़ को ढकता है
उसे खींचकर कहीं और ले जाएँ। Kotha हर साइट पर जगह याद रखता है।
पट्टी पर *Allow microphone* दबाएँ और *Allow* चुनें। अगर Chrome न पूछे, तो ~chrome://settings/content/microphone~ खोलें और Kotha को ब्लॉक सूची से हटाएँ।
Google Chrome इस्तेमाल करें। Brave और कुछ दूसरे ब्राउज़र में इसकी वॉइस सेवा नहीं होती।
टैब बदलने पर रुक जाता है
ऐसा जान-बूझकर है, ताकि जो टैब आप नहीं देख रहे उसमें माइक कभी चालू न रहे। विंडो बदलते हुए बोलने के लिए डेस्कटॉप ऐप इस्तेमाल करें।
एक्सटेंशन Google Docs में नहीं लिख सकता। *Copy* दबाकर पेस्ट करें, या डेस्कटॉप ऐप इस्तेमाल करें।
दो बार {Ctrl} सिर्फ़ टेक्स्ट बॉक्स के अंदर चलता है। दूसरा शॉर्टकट ~chrome://extensions/shortcuts~ में सेट करें।
हमें बताएँ कि क्या गड़बड़ है, ताकि हम ठीक कर सकें। अकाउंट की ज़रूरत नहीं। हम ईमेल से जवाब देते हैं, आम तौर पर एक कामकाजी दिन में।
आप Kotha कहाँ इस्तेमाल करते हैं?
चुनें
समस्या क्या है?
इंस्टॉल नहीं होता या नहीं खुलता
मुझे नहीं सुनता
अपने-आप रुक जाता है
शब्द मेरे प्रोग्राम में नहीं आते
शब्द या चिह्न गलत हैं
शॉर्टकट नहीं चलता
अपडेट नहीं होता
कुछ और
Kotha की जानकारी (अगर हो)
ऐप में *Help* खोलें, *Copy details* दबाएँ और यहाँ पेस्ट करें। इसमें Kotha और आपके कंप्यूटर का वर्शन है, आपकी बोली हुई कोई बात नहीं।
आपने क्या किया, और क्या हुआ?
रिपोर्ट भेजें
रिव्यू लिखें
बताएँ कि क्या अच्छा है और क्या नहीं। अकाउंट की ज़रूरत नहीं, और हम आपका ईमेल कभी नहीं दिखाते।
आपको Kotha कैसा लगा?
5 में से {N}
आप मेरा नाम और रिव्यू इस साइट पर दिखा सकते हैं।
आपका रिव्यू
रिव्यू भेजें
बोलकर कैसे टाइप करें
बोलकर लिखने के तीन मुफ़्त तरीके: Google Docs में, Kotha से किसी भी प्रोग्राम में, और Android फ़ोन पर।
Google Docs में
Chrome में docs.google.com पर कोई दस्तावेज़ खोलें।
*Tools*, फिर *Voice typing* चुनें, या {Ctrl} {Shift} {S} दबाएँ।
माइक के ऊपर अपनी भाषा चुनें, माइक पर क्लिक करें और बोलें।
यह सिर्फ़ Google Docs में चलता है। चैट या ईमेल में इस्तेमाल के लिए टेक्स्ट कॉपी करें।
किसी भी टेक्स्ट बॉक्स या प्रोग्राम में
Kotha मुफ़्त है। इसका Chrome एक्सटेंशन आपके टेक्स्ट बॉक्स पर माइक दिखाता है, और इसका ऐप कंप्यूटर के हर प्रोग्राम में लिखता है।
Android फ़ोन पर
फ़ोन में Gboard न हो, तो Google Play से इंस्टॉल करें और उसे अपना कीबोर्ड बनाएँ।
Gboard की सेटिंग में *Languages* खोलें और अपनी भाषा जोड़ें।
कोई भी ऐप खोलें, कीबोर्ड पर वह भाषा चुनें, माइक दबाएँ और बोलें।
अगर काम न करे
देखें कि ब्राउज़र या ऐप को माइक की अनुमति है और कोई दूसरा प्रोग्राम उसे इस्तेमाल नहीं कर रहा।
देखें कि चुनी हुई भाषा वही है जो आप बोल रहे हैं।
माइक के पास पूरे वाक्य बोलें, और अपना इंटरनेट जाँचें।
भेजने से पहले एक बार पढ़ लें। नाम और अंक सबसे ज़्यादा गलत होते हैं।
भेजा जा रहा है…
संदेश मिल गया। धन्यवाद!
नहीं भेजा जा सका। अपना ईमेल पता जाँचें और थोड़ी देर बाद फिर कोशिश करें।
पता नहीं चल सका कि संदेश पहुँचा या नहीं। इंटरनेट जाँचें या हमें ईमेल करें।
Kotha के सभी वर्शन, सबसे नया पहले।
Gemini AI को ऑटो-फ़ॉलबैक के साथ Gemini 3.5 Flash Lite पर अपग्रेड किया गया, अपडेट 403 त्रुटि ठीक की गई और 1-क्लिक एरर रिपोर्टिंग जोड़ी गई।
Google Speech में Send/Enter और Stop वॉइस कमांड की पहचान बेहतर हुई, जिसमें विराम चिह्नों के तुरंत बाद के कमांड भी शामिल हैं।
हैंड्स-फ़्री वेक वर्ड स्टैंडबाय जोड़ा गया: बिना Alt+Space दबाए शुरू करने के लिए “Hey Kotha” या “Kotha on” बोलें, और रोकने के लिए “Kotha off” या “Kotha stop” बोलें।
सेटिंग्स में रिफ्रेश बटन के साथ अलग सॉफ़्टवेयर अपडेट कार्ड, मेनू बार अपडेट चेक, हर 6 घंटे ऑटो-चेक और 1-क्लिक इंस्टॉलर डाउनलोड व ओपन जोड़ा गया।
पुराने वर्ज़न से बिना रुकावट ऑटो-अपडेट के लिए सही तरीके से साइन किए गए macOS बिल्ड, macOS पर पूरी तरह बॉर्डर-रहित फ्लोटिंग माइक बार, और बिल्ट-इन अपडेट चेकर।
Rust में नेटिव रूप से फिर से बनाया गया (5 MB, 24 MB RAM): हैंड्स-फ़्री वॉइस कमांड (Kotha stop, Kotha open, Send now, Undo last), 11 भाषाओं का ऐप इंटरफ़ेस, 100+ भाषाओं के लिए वैकल्पिक मुफ़्त Groq/Gemini AI और डेस्कटॉप व Chrome में 4,208 अंग्रेज़ी शब्द।
अब चुपचाप फ्रीज़ नहीं होता: यदि Chrome आवाज़ सुनकर भी शब्द न भेजे तो Kotha अपने-आप फिर से सुनना शुरू करता है और 3 सेकंड में साफ़ बंद होता है।
पट्टी आपकी आवाज़ के साथ हिलती है, Esc बोलना रोकता है, और शॉर्टकट आप खुद चुनते हैं। वेबसाइट पर हर डिवाइस के लिए मदद है।
Mac के Chrome बंद करने या इंटरनेट पल भर जाने पर Kotha अब बीच में नहीं रुकता। ऐप में सेटिंग, मदद और वर्शन की विंडो है।
एक ही विंडो सारी अनुमतियाँ लेती है। फिर Kotha मेन्यू बार में या घड़ी के पास रहता है, शब्द स्क्रीन पर ऊपर दिखते हैं, और यह कंप्यूटर के साथ खुल सकता है।
डेस्कटॉप ऐप Windows और Mac पर खुद अपडेट होता है। Linux पर भी खुद लिखता है, और कोड MIT लाइसेंस के तहत खुला है।
पहला डेस्कटॉप ऐप, Mac, Windows और Linux के लिए। माइक को कहीं भी खींचा जा सकता है।
बांग्ला वाक्य में अंग्रेज़ी शब्द अंग्रेज़ी में लिखे जाते हैं, और बांग्लिश वैसे ही जैसे लोग लिखते हैं।
हर भाषा के अपने चिह्न हैं, Kotha आपके देश की मुख्य भाषा में शुरू होता है, और शॉर्टकट बिना माउस चलते हैं।
Chrome एक्सटेंशन: माइक पर क्लिक करें, बोलें, और आपके शब्द लिख जाते हैं।

ne
तपाईं Kotha कहाँ चलाउनुहुन्छ छान्नुहोस्, अनि देखिएको समस्या छान्नुहोस्।
एप
एक्सटेन्सन
पहिले यी गरेर हेर्नुहोस्
इन्टरनेट जाँच्न कुनै वेबसाइट खोल्नुहोस्। तपाईंलाई सुन्न Kotha लाई इन्टरनेट चाहिन्छ।
Kotha बन्द गरेर फेरि खोल्नुहोस्। Chrome मा पेज रिफ्रेस गर्नुहोस्।
एपमा *Settings…* र *Permissions* खोल्नुहोस्। त्यहाँ सबैमा हरियो चिन्ह हुनुपर्छ।
अझै चलेन?
के हुन्छ हामीलाई भन्नुहोस्। हामी हरेक रिपोर्ट पढ्छौँ र इमेलबाट जवाफ दिन्छौँ।
{D}: Kotha का समस्या समाधान
इन्स्टल गर्ने र खोल्ने
सुन्ने
लेख्ने
सर्टकट र अपडेट
Mac ले Kotha प्रमाणित गर्न सकेन
Mac ले एप मिल्दैन भन्छ
तपाईंसँग अर्को चिपको फाइल छ। Apple मेनुको *About This Mac* मा चिप हेर्नुहोस् र सही फाइल डाउनलोड गर्नुहोस्।
खोलेपछि Kotha भेटिँदैन
यो Dock मा होइन, माथिको मेनु बारमा हुन्छ। क्यामेराको नचले छोपेको छ भने *Applications* बाट Kotha फेरि खोल्नुहोस्।
Kotha ले सुन्ने Chrome लाई Mac ले बन्द गर्छ। *System Settings*, *General*, *Login Items & Extensions* खोल्नुहोस् र *App Background Activity* मा *Google Chrome* खोल्नुहोस्।
Google Chrome वा Microsoft Edge इन्स्टल गर्नुहोस्। Safari, Chromium र Flatpak को Chrome चल्दैनन्।
*System Settings*, *Privacy & Security*, *Microphone* खोल्नुहोस् र Kotha लाई अनुमति दिनुहोस्। त्यसपछि Kotha बन्द गरेर फेरि खोल्नुहोस्।
माइक फेरि जोड्नुहोस्। साउन्ड सेटिङमा सही माइक छानिएको र म्युट नभएको हुनुपर्छ।
Zoom, Meet, Teams वा OBS जस्ता कल र रेकर्डर बन्द गर्नुहोस्, अनि Kotha फेरि सुरु गर्नुहोस्।
इन्टरनेट जाँच्नुहोस्। चलेको छ भने VPN बन्द गर्नुहोस् वा अर्को नेटवर्क प्रयोग गर्नुहोस्: केही कार्यालय र विद्यालयले आवाज सेवा रोक्छन्।
यो प्रायः कार्यालय वा विद्यालयले चलाउने कम्प्युटरमा हुन्छ। जिम्मेवार व्यक्तिलाई Chrome मा आवाज पहिचानको अनुमति दिन भन्नुहोस्।
कम्प्युटर रिस्टार्ट गर्नुहोस्। उस्तै रहे Chrome खोल्नुहोस्, अपडेट सकिन दिनुहोस् र फेरि प्रयास गर्नुहोस्।
एक मिनेटसम्म शब्द नभए Kotha ले माइक बन्द गर्छ। सर्टकटबाट फेरि सुरु गर्नुहोस्।
हरिया पट्टी हल्लिँदैनन्
तपाईंको कम्प्युटरमा एनिमेसन बन्द छ। अरू सबै सधैँझैँ चल्छ।
Kotha को आइकनमा क्लिक गरेर *Settings…*, *Permissions* खोल्नुहोस्। लेख्नेको छेउमा *Allow* थिच्नुहोस्। Mac को सूचीमा Kotha पहिले नै खुला छ भने त्यहाँबाट हटाएर फेरि अनुमति दिनुहोस्।
पहिले भाषा जाँच्नुहोस्। अनि माइकको नजिक, सामान्य गतिमा पूरा वाक्य बोल्नुहोस्। नाम र अङ्क धेरै गलत हुन्छन्, त्यसैले फेरि पढ्नुहोस्।
सायद अर्को एपले यही कुञ्जी प्रयोग गर्छ। Kotha को आइकनमा क्लिक गर्नुहोस्, *Settings…* खोल्नुहोस्, सर्टकटको छेउमा *Change* थिचेर अर्को छान्नुहोस्।
Kotha को आइकनमा क्लिक गर्नुहोस्, *About* छानेर *Check for updates* थिच्नुहोस्। भएन भने नयाँ संस्करण डाउनलोड गरी पुरानोमाथि इन्स्टल गर्नुहोस्। सेटिङ जस्ताको तस्तै रहन्छ।
यो Windows ले सशुल्क प्रमाणपत्र नभएका सबै एप रोक्छ, र एउटा मात्र खोल्न मिल्दैन। सुरक्षा खुला राख्नुहोस् र Chrome को Kotha चलाउनुहोस्।
एन्टिभाइरसले फाइल हटाउँछ
फाइल kotha.softnove.com बाट लिएको हो कि जाँच्नुहोस्। एन्टिभाइरस बन्द नगर्नुहोस्। हामीलाई खबर गर्नुहोस् र अहिले Chrome को Kotha चलाउनुहोस्।
यो घडीको छेउमा हुन्छ। लुकेका आइकन हेर्न त्यहाँको बाण *^* मा क्लिक गर्नुहोस्, वा Start मेनुबाट Kotha फेरि खोल्नुहोस्।
*Settings*, *Privacy & security*, *Microphone* खोल्नुहोस् र *Microphone access* तथा *Let desktop apps access your microphone* खोल्नुहोस्।
पहिले लेखमा क्लिक गर्नुहोस्, कर्सर त्यहाँ झिम्किनुपर्छ। एउटै प्रोग्राममा मात्र यस्तो भए त्यो एडमिनिस्ट्रेटरका रूपमा चलेको हुन सक्छ। सामान्य तरिकाले खोल्नुहोस्।
Windows ले किबोर्ड बदल्न {Alt} {Shift} प्रयोग गर्न सक्छ।
.deb फाइल खुल्दैन
फाइल भएको फोल्डरमा टर्मिनल खोलेर ~sudo apt install ./Kotha-linux.deb~ चलाउनुहोस्। यो ६४-बिट Intel वा AMD कम्प्युटरको Ubuntu, Debian र Mint का लागि हो।
केही डेस्कटपले *AppIndicator and KStatusNotifierItem Support* एक्सटेन्सन नथपेसम्म यसलाई लुकाउँछन्। एप मेनुबाट Kotha फेरि खोल्दा यसको विन्डो देखिन्छ।
अस्वीकार गर्नुभएको भए Kotha बन्द गरेर फेरि खोल्नुहोस्, एक पटक फेरि सोध्छ।
तपाईंको डेस्कटपले Kotha लाई लेख्न दिँदैन, त्यसैले {Ctrl} {V} ले शब्द टाँस्नुहोस्। पुरानो सिस्टम (X11) मा ~xdotool~ इन्स्टल छ कि जाँच्नुहोस्।
टर्मिनलमा केही आउँदैन
टर्मिनलले {Ctrl} {V} ले टाँस्दैन। टेक्स्ट एडिटरमा बोलेर कपी गर्नुहोस्।
नयाँ सिस्टम (Wayland) मा किबोर्ड सेटिङमा ~kotha-desktop --toggle~ चलाउने सर्टकट थप्नुहोस्। पट्टीको *Stop* बटन पनि चल्छ।
अपडेट गर्दा पासवर्ड माग्छ
तपाईंकै सिस्टमले सोधेको हो, किनकि एडमिनिस्ट्रेटरले मात्र एप इन्स्टल गर्न सक्छ। Kotha ले पासवर्ड देख्दैन।
पहिले *kotha.zip* अनजिप गर्नुहोस्। अनि *Load unpacked* र *manifest.json* फाइल भएको फोल्डर छान्नुहोस्।
Kotha हरायो वा बन्द छ
~chrome://extensions~ खोल्नुहोस् र *Developer mode* खुला राख्नुहोस्। फोल्डर सारिएको वा मेटिएको भए फेरि अनजिप गरेर *Load unpacked* छान्नुहोस्।
एक्सटेन्सन आफैँ अपडेट हुँदैन। नयाँ फाइल डाउनलोड गर्नुहोस्, फोल्डरका कुरा बदल्नुहोस् र ~chrome://extensions~ मा Kotha को कार्डको रिलोड बटन थिच्नुहोस्।
टेक्स्ट बक्समा माइक आउँदैन
पेज रिफ्रेस गर्नुहोस्। पासवर्ड बक्स र Chrome का आफ्नै पेजमा माइक कहिल्यै आउँदैन।
माइकले केही छोप्छ
तानेर अर्को ठाउँमा लैजानुहोस्। Kotha ले हरेक साइटमा ठाउँ सम्झन्छ।
पट्टीमा *Allow microphone* थिचेर *Allow* छान्नुहोस्। Chrome ले सोधेन भने ~chrome://settings/content/microphone~ खोलेर Kotha लाई रोकिएको सूचीबाट हटाउनुहोस्।
Google Chrome चलाउनुहोस्। Brave र केही अन्य ब्राउजरमा यसको आवाज सेवा हुँदैन।
ट्याब बदल्दा रोकिन्छ
यो जानाजानी गरिएको हो, ताकि नदेखिने ट्याबमा माइक कहिल्यै खुला नरहोस्। विन्डो बदल्दै बोल्न डेस्कटप एप चलाउनुहोस्।
एक्सटेन्सनले Google Docs मा लेख्न सक्दैन। *Copy* थिचेर टाँस्नुहोस्, वा डेस्कटप एप चलाउनुहोस्।
दुई पटक {Ctrl} टेक्स्ट बक्सभित्र मात्र चल्छ। अर्को सर्टकट ~chrome://extensions/shortcuts~ मा राख्नुहोस्।
के बिग्रियो भन्नुहोस्, हामी मिलाउँछौँ। खाता चाहिँदैन। हामी इमेलबाट, प्रायः एक कार्यदिनभित्र जवाफ दिन्छौँ।
तपाईं Kotha कहाँ चलाउनुहुन्छ?
छान्नुहोस्
समस्या के हो?
इन्स्टल हुँदैन वा खुल्दैन
मलाई सुन्दैन
आफैँ रोकिन्छ
शब्द मेरो प्रोग्राममा आउँदैनन्
शब्द वा चिन्ह गलत छन्
सर्टकट चल्दैन
अपडेट हुँदैन
अरू केही
Kotha को विवरण (भए)
एपमा *Help* खोल्नुहोस्, *Copy details* थिचेर यहाँ टाँस्नुहोस्। यसमा Kotha र तपाईंको कम्प्युटरको संस्करण हुन्छ, तपाईंले बोलेको केही हुँदैन।
तपाईंले के गर्नुभयो, र के भयो?
रिपोर्ट पठाउनुहोस्
समीक्षा लेख्नुहोस्
के राम्रो छ र के छैन भन्नुहोस्। खाता चाहिँदैन, र हामी तपाईंको इमेल कहिल्यै देखाउँदैनौँ।
तपाईंलाई Kotha कस्तो लाग्यो?
५ मा {N}
मेरो नाम र समीक्षा यो साइटमा देखाउन सक्नुहुन्छ।
तपाईंको समीक्षा
समीक्षा पठाउनुहोस्
बोलेर कसरी टाइप गर्ने
बोलेर लेख्ने तीन निःशुल्क तरिका: Google Docs मा, Kotha बाट जुनसुकै प्रोग्राममा, र Android फोनमा।
Google Docs मा
Chrome मा docs.google.com को कुनै कागजात खोल्नुहोस्।
*Tools*, अनि *Voice typing* छान्नुहोस्, वा {Ctrl} {Shift} {S} थिच्नुहोस्।
माइकमाथि आफ्नो भाषा छान्नुहोस्, माइकमा क्लिक गरेर बोल्नुहोस्।
यो Google Docs मा मात्र चल्छ। च्याट वा इमेलमा चलाउन लेख कपी गर्नुहोस्।
जुनसुकै टेक्स्ट बक्स वा प्रोग्राममा
Kotha निःशुल्क छ। यसको Chrome एक्सटेन्सनले तपाईंको टेक्स्ट बक्समा माइक राख्छ, र यसको एपले कम्प्युटरको हरेक प्रोग्राममा लेख्छ।
Android फोनमा
फोनमा Gboard छैन भने Google Play बाट इन्स्टल गरी आफ्नो किबोर्ड बनाउनुहोस्।
Gboard को सेटिङमा *Languages* खोलेर आफ्नो भाषा थप्नुहोस्।
कुनै एप खोल्नुहोस्, किबोर्डमा त्यो भाषा छान्नुहोस्, माइक थिचेर बोल्नुहोस्।
चलेन भने
ब्राउजर वा एपलाई माइकको अनुमति छ र अर्को प्रोग्रामले चलाइरहेको छैन भन्ने जाँच्नुहोस्।
छानिएको भाषा तपाईंले बोल्ने भाषा नै हो कि जाँच्नुहोस्।
माइकको नजिक पूरा वाक्य बोल्नुहोस्, र इन्टरनेट जाँच्नुहोस्।
पठाउनुअघि एक पटक पढ्नुहोस्। नाम र अङ्क धेरै गलत हुन्छन्।
पठाउँदै…
सन्देश पायौँ। धन्यवाद!
पठाउन सकिएन। आफ्नो इमेल ठेगाना जाँचेर केही बेरपछि फेरि प्रयास गर्नुहोस्।
सन्देश पुग्यो कि पुगेन थाहा भएन। इन्टरनेट जाँच्नुहोस् वा हामीलाई इमेल गर्नुहोस्।
Kotha का सबै संस्करण, नयाँ पहिले।
Gemini AI लाई अटो-फलब्याकसहित Gemini 3.5 Flash Lite मा अपग्रेड गरियो, अपडेट 403 त्रुटि हटाइयो र १-क्लिक त्रुटि रिपोर्टिङ थपियो।
Google Speech मा Send/Enter र Stop भ्वाइस कमाण्ड पहिचान अझ सटीक बनाइयो, विरामचिह्नपछि पनि ठीकसँग चल्छ।
ह्यान्ड्स-फ्री वेक वर्ड स्ट्यान्डबाई थपियो: Alt+Space नथिची सुरु गर्न “Hey Kotha” वा “Kotha on” भन्नुहोस्, र रोक्न “Kotha off” वा “Kotha stop” भन्नुहोस्।
सेटिङ्समा रिफ्रेस बटनसहित छुट्टै सफ्टवेयर अपडेट कार्ड, मेनु बार अपडेट चेक, प्रत्येक ६ घण्टामा अटो-चेक र १-क्लिक इन्स्टलर डाउनलोड तथा ओपन थपियो।
पुराना संस्करणहरूबाट सहज अटो-अपडेटका लागि सही रूपमा साइन गरिएका macOS बिल्डहरू, macOS मा पूर्ण रूपमा बोर्डर-रहित फ्लोटिङ माइक बार, र बिल्ट-इन अपडेट चेकर।
Rust मा नेटिभ रूपमा पुनः निर्मित (5 MB, 24 MB RAM): भ्वाइस कमाण्ड (Kotha stop, Kotha open, Send now, Undo last), ११ भाषाको एप इन्टरफेस, १००+ भाषाका लागि ऐच्छिक निःशुल्क Groq/Gemini AI र डेस्कटप तथा Chrome मा ४,२०८ अङ्ग्रेजी शब्दहरू।
अब चुपचाप फ्रिज हुँदैन: Chrome ले आवाज सुनेर पनि शब्द नपठाएमा Kotha स्वतः पुनः सुरु हुन्छ र ३ सेकेन्डभित्र सफासँग रोकिन्छ।
पट्टी तपाईंको आवाजसँगै हल्लिन्छ, Esc ले रोक्छ, र सर्टकट आफैँ छान्नुहुन्छ। वेबसाइटमा हरेक यन्त्रका लागि सहायता छ।
Mac ले Chrome बन्द गर्दा वा इन्टरनेट एकछिन जाँदा Kotha अब बीचमा रोकिँदैन। एपमा सेटिङ, सहायता र संस्करणको विन्डो छ।
एउटै विन्डोले अनुमति लिन्छ। अनि Kotha मेनु बारमा वा घडीको छेउमा बस्छ, शब्द स्क्रिनको माथि देखिन्छन्, र यो कम्प्युटरसँगै खुल्न सक्छ।
डेस्कटप एप Windows र Mac मा आफैँ अपडेट हुन्छ। Linux मा पनि आफैँ लेख्छ, र कोड MIT लाइसेन्समा खुला छ।
Mac, Windows र Linux का लागि पहिलो डेस्कटप एप। माइक जहाँ पनि तान्न सकिन्छ।
बङ्गाली वाक्यका अङ्ग्रेजी शब्द अङ्ग्रेजीमै लेखिन्छन्, र बङ्लिस मानिसहरूले लेखेझैँ लेखिन्छ।
हरेक भाषाका आफ्नै चिन्ह छन्, Kotha तपाईंको देशको मुख्य भाषामा सुरु हुन्छ, र सर्टकट माउसबिना चल्छन्।
Chrome एक्सटेन्सन: माइकमा क्लिक गर्नुहोस्, बोल्नुहोस्, र तपाईंका शब्द लेखिन्छन्।

mr
तुम्ही Kotha कुठे वापरता ते निवडा, मग दिसणारी अडचण निवडा.
अ‍ॅप
एक्स्टेंशन
आधी हे करून पाहा
इंटरनेट तपासण्यासाठी कोणतीही वेबसाइट उघडा. तुम्हाला ऐकण्यासाठी Kotha ला इंटरनेट लागते.
Kotha बंद करून पुन्हा उघडा. Chrome मध्ये पेज रिफ्रेश करा.
अ‍ॅपमध्ये *Settings…* आणि *Permissions* उघडा. तिथे सगळ्यांवर हिरवी खूण असावी.
अजूनही चालत नाही?
काय होते ते आम्हाला सांगा. आम्ही प्रत्येक रिपोर्ट वाचतो आणि ईमेलने उत्तर देतो.
{D}: Kotha च्या अडचणी सोडवा
इन्स्टॉल करणे आणि उघडणे
ऐकणे
लिहिणे
शॉर्टकट आणि अपडेट
Mac ला Kotha ची पडताळणी करता आली नाही
Mac म्हणतो की अ‍ॅप चालणार नाही
तुमच्याकडे दुसऱ्या चिपची फाइल आहे. Apple मेनूतील *About This Mac* मध्ये चिप पाहा आणि योग्य फाइल डाउनलोड करा.
उघडल्यावर Kotha सापडत नाही
ते Dock मध्ये नाही, वर मेनू बारमध्ये असते. कॅमेऱ्याच्या नॉचमुळे झाकले असेल तर *Applications* मधून Kotha पुन्हा उघडा.
Kotha ज्या Chrome मधून ऐकते ते Mac बंद करतो. *System Settings*, *General*, *Login Items & Extensions* उघडा आणि *App Background Activity* खाली *Google Chrome* चालू करा.
Google Chrome किंवा Microsoft Edge इन्स्टॉल करा. Safari, Chromium आणि Flatpak चे Chrome चालत नाहीत.
*System Settings*, *Privacy & Security*, *Microphone* उघडा आणि Kotha चालू करा. मग Kotha बंद करून पुन्हा उघडा.
माइक पुन्हा जोडा. साउंड सेटिंगमध्ये योग्य माइक निवडलेला असावा आणि म्यूट नसावा.
Zoom, Meet, Teams किंवा OBS सारखे कॉल आणि रेकॉर्डर बंद करा, मग Kotha पुन्हा सुरू करा.
इंटरनेट तपासा. ते चालू असेल तर VPN बंद करा किंवा दुसरे नेटवर्क वापरा: काही कार्यालये आणि शाळा आवाज सेवा अडवतात.
हे बहुतेक कार्यालय किंवा शाळेच्या संगणकांवर होते. जबाबदार व्यक्तीला Chrome मध्ये आवाज ओळखण्याची परवानगी द्यायला सांगा.
संगणक रीस्टार्ट करा. तरीही तसेच असेल तर Chrome उघडा, अपडेट पूर्ण होऊ द्या आणि पुन्हा प्रयत्न करा.
एक मिनिट शब्द नसतील तर Kotha माइक बंद करते. शॉर्टकटने पुन्हा सुरू करा.
हिरव्या पट्ट्या हलत नाहीत
तुमच्या संगणकावर अ‍ॅनिमेशन बंद आहे. बाकी सगळे नेहमीसारखे चालते.
Kotha च्या आयकॉनवर क्लिक करून *Settings…*, *Permissions* उघडा. लिहिण्याच्या शेजारी *Allow* दाबा. Mac च्या यादीत Kotha आधीच चालू असेल तर तिथून काढून पुन्हा परवानगी द्या.
आधी भाषा तपासा. मग माइकजवळ, नेहमीच्या वेगाने पूर्ण वाक्ये बोला. नावे आणि आकडे सर्वात जास्त चुकतात, म्हणून पुन्हा वाचा.
बहुधा दुसरे अ‍ॅप हीच बटणे वापरते. Kotha च्या आयकॉनवर क्लिक करा, *Settings…* उघडा, शॉर्टकटशेजारी *Change* दाबून दुसरी निवडा.
Kotha च्या आयकॉनवर क्लिक करा, *About* निवडा आणि *Check for updates* दाबा. जमले नाही तर सर्वात नवी आवृत्ती डाउनलोड करून जुन्यावर इन्स्टॉल करा. सेटिंग तशीच राहतात.
हे Windows सशुल्क प्रमाणपत्र नसलेले प्रत्येक अ‍ॅप अडवते आणि फक्त एकाला परवानगी देता येत नाही. संरक्षण चालू ठेवा आणि Chrome साठीचे Kotha वापरा.
अँटिव्हायरस फाइल काढून टाकतो
फाइल kotha.softnove.com वरून घेतली आहे का ते पाहा. अँटिव्हायरस बंद करू नका. आम्हाला कळवा आणि तोपर्यंत Chrome साठीचे Kotha वापरा.
ते घड्याळाशेजारी असते. लपलेले आयकॉन पाहण्यासाठी तिथल्या *^* बाणावर क्लिक करा, किंवा Start मेनूतून Kotha पुन्हा उघडा.
*Settings*, *Privacy & security*, *Microphone* उघडा आणि *Microphone access* व *Let desktop apps access your microphone* चालू करा.
आधी मजकुरात क्लिक करा म्हणजे कर्सर तिथे लुकलुकेल. एकाच प्रोग्राममध्ये असे होत असेल तर तो अ‍ॅडमिनिस्ट्रेटर म्हणून चालू असू शकतो. तो नेहमीच्या पद्धतीने उघडा.
Windows कीबोर्ड बदलण्यासाठी {Alt} {Shift} वापरू शकते.
.deb फाइल उघडत नाही
फाइलच्या फोल्डरमध्ये टर्मिनल उघडून ~sudo apt install ./Kotha-linux.deb~ चालवा. ही 64-बिट Intel किंवा AMD संगणकावरील Ubuntu, Debian आणि Mint साठी आहे.
काही डेस्कटॉप *AppIndicator and KStatusNotifierItem Support* एक्स्टेंशन जोडेपर्यंत ते लपवतात. अ‍ॅप मेनूतून Kotha पुन्हा उघडल्यावर त्याची विंडो दिसते.
तुम्ही नकार दिला असेल तर Kotha बंद करून पुन्हा उघडा, ते पुन्हा विचारेल.
तुमचा डेस्कटॉप Kotha ला लिहू देत नाही, म्हणून शब्द {Ctrl} {V} ने पेस्ट करा. जुन्या सिस्टिमवर (X11) ~xdotool~ इन्स्टॉल आहे का ते पाहा.
टर्मिनलमध्ये काहीच येत नाही
टर्मिनल {Ctrl} {V} ने पेस्ट करत नाहीत. टेक्स्ट एडिटरमध्ये बोला आणि कॉपी करा.
नव्या सिस्टिमवर (Wayland) कीबोर्ड सेटिंगमध्ये ~kotha-desktop --toggle~ चालवणारा शॉर्टकट जोडा. पट्टीवरील *Stop* बटणही चालते.
अपडेट करताना पासवर्ड मागते
तुमची स्वतःची सिस्टिम विचारते, कारण फक्त अ‍ॅडमिनिस्ट्रेटर अ‍ॅप इन्स्टॉल करू शकतो. Kotha ला पासवर्ड दिसत नाही.
आधी *kotha.zip* अनझिप करा. मग *Load unpacked* आणि *manifest.json* फाइल असलेला फोल्डर निवडा.
Kotha गायब झाले किंवा बंद आहे
~chrome://extensions~ उघडा आणि *Developer mode* चालू ठेवा. फोल्डर हलवला किंवा हटवला असेल तर पुन्हा अनझिप करून *Load unpacked* निवडा.
एक्स्टेंशन स्वतः अपडेट होत नाही. नवी फाइल डाउनलोड करा, फोल्डरमधील गोष्टी बदला आणि ~chrome://extensions~ मध्ये Kotha च्या कार्डावरील रीलोड बटण दाबा.
मजकूर चौकटीवर माइक दिसत नाही
पेज रिफ्रेश करा. पासवर्ड चौकटी आणि Chrome च्या स्वतःच्या पेजवर माइक कधीच दिसत नाही.
माइक काहीतरी झाकतो
तो ओढून दुसरीकडे ठेवा. Kotha प्रत्येक साइटवर जागा लक्षात ठेवते.
पट्टीवर *Allow microphone* दाबून *Allow* निवडा. Chrome ने विचारले नाही तर ~chrome://settings/content/microphone~ उघडून Kotha ला ब्लॉक यादीतून काढा.
Google Chrome वापरा. Brave आणि काही इतर ब्राउझरमध्ये त्याची आवाज सेवा नसते.
टॅब बदलल्यावर थांबते
हे मुद्दाम केले आहे, म्हणजे न दिसणाऱ्या टॅबमध्ये माइक कधीच चालू राहत नाही. विंडो बदलत बोलण्यासाठी डेस्कटॉप अ‍ॅप वापरा.
एक्स्टेंशन Google Docs मध्ये लिहू शकत नाही. *Copy* दाबून पेस्ट करा, किंवा डेस्कटॉप अ‍ॅप वापरा.
दोनदा {Ctrl} फक्त मजकूर चौकटीत चालते. दुसरा शॉर्टकट ~chrome://extensions/shortcuts~ मध्ये ठेवा.
काय चुकते ते सांगा म्हणजे आम्ही दुरुस्त करू. खाते लागत नाही. आम्ही ईमेलने, सहसा एका कामाच्या दिवसात उत्तर देतो.
तुम्ही Kotha कुठे वापरता?
निवडा
अडचण काय आहे?
इन्स्टॉल होत नाही किंवा उघडत नाही
मला ऐकत नाही
आपोआप थांबते
शब्द माझ्या प्रोग्राममध्ये येत नाहीत
शब्द किंवा चिन्हे चुकीची आहेत
शॉर्टकट चालत नाही
अपडेट होत नाही
दुसरे काही
Kotha चा तपशील (असल्यास)
अ‍ॅपमध्ये *Help* उघडा, *Copy details* दाबून इथे पेस्ट करा. त्यात Kotha आणि तुमच्या संगणकाची आवृत्ती असते, तुम्ही बोललेले काहीही नसते.
तुम्ही काय केले, आणि काय झाले?
रिपोर्ट पाठवा
अभिप्राय लिहा
काय चांगले आहे आणि काय नाही ते सांगा. खाते लागत नाही, आणि आम्ही तुमचा ईमेल कधीच दाखवत नाही.
तुम्हाला Kotha कसे वाटले?
5 पैकी {N}
माझे नाव आणि अभिप्राय या साइटवर दाखवू शकता.
तुमचा अभिप्राय
अभिप्राय पाठवा
बोलून टाइप कसे करावे
बोलून लिहिण्याचे तीन मोफत मार्ग: Google Docs मध्ये, Kotha ने कोणत्याही प्रोग्राममध्ये, आणि Android फोनवर.
Google Docs मध्ये
Chrome मध्ये docs.google.com वर एखादा दस्तऐवज उघडा.
*Tools*, मग *Voice typing* निवडा, किंवा {Ctrl} {Shift} {S} दाबा.
माइकच्या वर तुमची भाषा निवडा, माइकवर क्लिक करा आणि बोला.
हे फक्त Google Docs मध्ये चालते. चॅट किंवा ईमेलमध्ये वापरण्यासाठी मजकूर कॉपी करा.
कोणत्याही मजकूर चौकटीत किंवा प्रोग्राममध्ये
Kotha मोफत आहे. त्याचे Chrome एक्स्टेंशन तुमच्या मजकूर चौकटीवर माइक दाखवते, आणि त्याचे अ‍ॅप संगणकावरील प्रत्येक प्रोग्राममध्ये लिहिते.
Android फोनवर
फोनमध्ये Gboard नसेल तर Google Play वरून इन्स्टॉल करा आणि तुमचा कीबोर्ड म्हणून निवडा.
Gboard च्या सेटिंगमध्ये *Languages* उघडा आणि तुमची भाषा जोडा.
कोणतेही अ‍ॅप उघडा, कीबोर्डवर ती भाषा निवडा, माइक दाबा आणि बोला.
चालत नसेल तर
ब्राउझर किंवा अ‍ॅपला माइकची परवानगी आहे आणि दुसरा प्रोग्राम तो वापरत नाही हे तपासा.
निवडलेली भाषा तुम्ही बोलता तीच आहे का ते तपासा.
माइकजवळ पूर्ण वाक्ये बोला, आणि इंटरनेट तपासा.
पाठवण्याआधी एकदा वाचा. नावे आणि आकडे सर्वात जास्त चुकतात.
पाठवत आहे…
संदेश मिळाला. धन्यवाद!
पाठवता आले नाही. तुमचा ईमेल पत्ता तपासा आणि थोड्या वेळाने पुन्हा प्रयत्न करा.
संदेश पोहोचला की नाही ते कळले नाही. इंटरनेट तपासा किंवा आम्हाला ईमेल करा.
Kotha च्या सर्व आवृत्त्या, नवीनतम आधी.
Gemini AI ला ऑटो-फॉलबॅकसह Gemini 3.5 Flash Lite वर अपग्रेड केले, अपडेट 403 त्रुटी दूर केली आणि १-क्लिक एरर रिपोर्टिंग जोडले.
Google Speech मध्ये Send/Enter आणि Stop व्हॉइस कमांड्सची अचूकता सुधारली, विरामचिन्हांनंतरही सहज काम करते.
हँड्स-फ्री वेक वर्ड स्टँडबाय जोडले: Alt+Space न दाबता सुरू करण्यासाठी “Hey Kotha” किंवा “Kotha on” म्हणा आणि थांबवण्यासाठी “Kotha off” किंवा “Kotha stop” म्हणा.
सेटिंग्जमध्ये रिफ्रेश बटणासह स्वतंत्र सॉफ्टवेअर अपडेट कार्ड, मेनू बार अपडेट चेक, दर ६ तासांनी ऑटो-चेक आणि १-क्लिक इन्स्टॉलर डाउनलोड व ओपन जोडले.
जुन्या आवृत्त्यांमधून सुरळीत ऑटो-अपडेटसाठी योग्य प्रकारे साइन केलेले macOS बिल्ड, macOS वर पूर्णपणे बॉर्डर-रहित फ्लोटिंग माइक बार आणि इनबिल्ट अपडेट चेकर.
Rust मध्ये नेटिव्हरीत्या पुन्हा तयार केले (5 MB, 24 MB RAM): व्हॉइस कमांड्स (Kotha stop, Kotha open, Send now, Undo last), 11 भाषांतील ॲप इंटरफेस, 100+ भाषांसाठी ऐच्छिक मोफत Groq/Gemini AI आणि डेस्कटॉप व Chrome मध्ये 4,208 इंग्रजी शब्द.
आता शांतपणे थांबत नाही: Chrome ने आवाज ऐकूनही शब्द परत न दिल्यास Kotha आपोआप पुन्हा सुरू होते आणि 3 सेकंदांत नीट थांबते.
पट्टी तुमच्या आवाजाबरोबर हलते, Esc बोलणे थांबवते, आणि शॉर्टकट तुम्ही निवडता. वेबसाइटवर प्रत्येक डिव्हाइससाठी मदत आहे.
Mac ने Chrome बंद केले किंवा इंटरनेट क्षणभर गेले तरी Kotha आता मध्येच थांबत नाही. अ‍ॅपमध्ये सेटिंग, मदत आणि आवृत्तीची विंडो आहे.
एकच विंडो सर्व परवानग्या घेते. मग Kotha मेनू बारमध्ये किंवा घड्याळाशेजारी थांबते, शब्द स्क्रीनच्या वर दिसतात, आणि ते संगणकाबरोबर उघडू शकते.
डेस्कटॉप अ‍ॅप Windows आणि Mac वर स्वतः अपडेट होते. Linux वरही स्वतः लिहिते, आणि कोड MIT परवान्याखाली खुला आहे.
Mac, Windows आणि Linux साठी पहिले डेस्कटॉप अ‍ॅप. माइक कुठेही ओढता येतो.
बंगाली वाक्यातील इंग्रजी शब्द इंग्रजीत लिहिले जातात, आणि बांग्लिश लोक लिहितात तसे.
प्रत्येक भाषेला स्वतःची चिन्हे मिळतात, Kotha तुमच्या देशाच्या मुख्य भाषेत सुरू होते, आणि शॉर्टकट माउसशिवाय चालतात.
Chrome एक्स्टेंशन: माइकवर क्लिक करा, बोला, आणि तुमचे शब्द लिहिले जातात.

gu
તમે Kotha ક્યાં વાપરો છો તે પસંદ કરો, પછી દેખાતી સમસ્યા પસંદ કરો.
ઍપ
એક્સ્ટેન્શન
પહેલાં આ અજમાવો
ઇન્ટરનેટ તપાસવા કોઈ પણ વેબસાઇટ ખોલો. તમને સાંભળવા Kotha ને ઇન્ટરનેટ જોઈએ છે.
Kotha બંધ કરીને ફરી ખોલો. Chrome માં પેજ રિફ્રેશ કરો.
ઍપમાં *Settings…* અને *Permissions* ખોલો. ત્યાં બધા પર લીલી નિશાની હોવી જોઈએ.
હજી ચાલતું નથી?
શું થાય છે તે અમને કહો. અમે દરેક રિપોર્ટ વાંચીએ છીએ અને ઇમેઇલથી જવાબ આપીએ છીએ.
{D}: Kotha ની સમસ્યાઓ ઉકેલો
ઇન્સ્ટોલ કરવું અને ખોલવું
સાંભળવું
લખવું
શૉર્ટકટ અને અપડેટ
Mac, Kotha ની ચકાસણી ન કરી શક્યું
Mac કહે છે કે ઍપ ચાલશે નહીં
તમારી પાસે બીજી ચિપની ફાઇલ છે. Apple મેનૂમાં *About This Mac* માં ચિપ જુઓ અને સાચી ફાઇલ ડાઉનલોડ કરો.
ખોલ્યા પછી Kotha મળતું નથી
તે Dock માં નહીં, ઉપર મેનૂ બારમાં હોય છે. કૅમેરાની નૉચ તેને ઢાંકે તો *Applications* માંથી Kotha ફરી ખોલો.
Kotha જે Chrome થી સાંભળે છે તેને Mac બંધ કરી દે છે. *System Settings*, *General*, *Login Items & Extensions* ખોલો અને *App Background Activity* માં *Google Chrome* ચાલુ કરો.
Google Chrome અથવા Microsoft Edge ઇન્સ્ટોલ કરો. Safari, Chromium અને Flatpak નું Chrome ચાલતાં નથી.
*System Settings*, *Privacy & Security*, *Microphone* ખોલો અને Kotha ચાલુ કરો. પછી Kotha બંધ કરીને ફરી ખોલો.
માઇક ફરી જોડો. સાઉન્ડ સેટિંગમાં સાચું માઇક પસંદ થયેલું હોવું જોઈએ અને મ્યૂટ ન હોવું જોઈએ.
Zoom, Meet, Teams કે OBS જેવા કૉલ અને રેકોર્ડર બંધ કરો, પછી Kotha ફરી શરૂ કરો.
ઇન્ટરનેટ તપાસો. તે ચાલતું હોય તો VPN બંધ કરો અથવા બીજું નેટવર્ક અજમાવો: કેટલીક ઑફિસ અને શાળાઓ અવાજની સેવા રોકે છે.
આવું મોટે ભાગે ઑફિસ કે શાળાના કમ્પ્યુટર પર થાય છે. તેના જવાબદારને Chrome માં અવાજ ઓળખવાની મંજૂરી આપવા કહો.
કમ્પ્યુટર ફરી ચાલુ કરો. તો પણ એમ જ રહે તો Chrome ખોલો, અપડેટ પૂરું થવા દો અને ફરી પ્રયત્ન કરો.
એક મિનિટ સુધી શબ્દો ન હોય તો Kotha માઇક બંધ કરે છે. શૉર્ટકટથી ફરી શરૂ કરો.
લીલી પટ્ટીઓ હલતી નથી
તમારા કમ્પ્યુટર પર ઍનિમેશન બંધ છે. બાકી બધું રાબેતા મુજબ ચાલે છે.
Kotha ના આઇકન પર ક્લિક કરીને *Settings…*, *Permissions* ખોલો. લખવાની બાજુમાં *Allow* દબાવો. Mac ની યાદીમાં Kotha પહેલેથી ચાલુ હોય તો ત્યાંથી કાઢીને ફરી મંજૂરી આપો.
પહેલાં ભાષા તપાસો. પછી માઇકની નજીક, સામાન્ય ઝડપે આખાં વાક્યો બોલો. નામ અને આંકડા સૌથી વધુ ખોટા પડે છે, તેથી ફરી વાંચો.
કદાચ બીજી ઍપ આ જ કી વાપરે છે. Kotha ના આઇકન પર ક્લિક કરો, *Settings…* ખોલો, શૉર્ટકટની બાજુમાં *Change* દબાવીને બીજી પસંદ કરો.
Kotha ના આઇકન પર ક્લિક કરો, *About* પસંદ કરીને *Check for updates* દબાવો. ન થાય તો સૌથી નવું વર્ઝન ડાઉનલોડ કરીને જૂના પર ઇન્સ્ટોલ કરો. તમારાં સેટિંગ રહે છે.
આ Windows પેઇડ પ્રમાણપત્ર વિનાની દરેક ઍપ રોકે છે, અને ફક્ત એકને મંજૂરી આપી શકાતી નથી. સુરક્ષા ચાલુ રહેવા દો અને Chrome માટેનું Kotha વાપરો.
ઍન્ટિવાયરસ ફાઇલ કાઢી નાખે છે
ફાઇલ kotha.softnove.com પરથી લીધી છે તે તપાસો. ઍન્ટિવાયરસ બંધ ન કરો. અમને જણાવો અને ત્યાં સુધી Chrome માટેનું Kotha વાપરો.
તે ઘડિયાળની બાજુમાં હોય છે. છુપાયેલા આઇકન જોવા ત્યાંના તીર *^* પર ક્લિક કરો, અથવા Start મેનૂમાંથી Kotha ફરી ખોલો.
*Settings*, *Privacy & security*, *Microphone* ખોલો અને *Microphone access* તથા *Let desktop apps access your microphone* ચાલુ કરો.
પહેલાં લખાણમાં ક્લિક કરો જેથી કર્સર ત્યાં ઝબકે. એક જ પ્રોગ્રામમાં આવું થાય તો તે કદાચ ઍડમિનિસ્ટ્રેટર તરીકે ચાલે છે. તેને સામાન્ય રીતે ખોલો.
Windows કીબોર્ડ બદલવા {Alt} {Shift} વાપરી શકે છે.
.deb ફાઇલ ખૂલતી નથી
ફાઇલના ફોલ્ડરમાં ટર્મિનલ ખોલીને ~sudo apt install ./Kotha-linux.deb~ ચલાવો. તે 64-બિટ Intel કે AMD કમ્પ્યુટર પરના Ubuntu, Debian અને Mint માટે છે.
કેટલાંક ડેસ્કટૉપ *AppIndicator and KStatusNotifierItem Support* એક્સ્ટેન્શન ઉમેરો ત્યાં સુધી તેને છુપાવે છે. ઍપ મેનૂમાંથી Kotha ફરી ખોલવાથી તેની વિન્ડો દેખાય છે.
તમે ના પાડી હોય તો Kotha બંધ કરીને ફરી ખોલો, તે એક વાર ફરી પૂછશે.
તમારું ડેસ્કટૉપ Kotha ને લખવા દેતું નથી, તેથી શબ્દો {Ctrl} {V} થી પેસ્ટ કરો. જૂની સિસ્ટમ (X11) પર ~xdotool~ ઇન્સ્ટોલ છે કે નહીં તે જુઓ.
ટર્મિનલમાં કશું આવતું નથી
ટર્મિનલ {Ctrl} {V} થી પેસ્ટ કરતાં નથી. ટેક્સ્ટ એડિટરમાં બોલો અને કૉપિ કરો.
નવી સિસ્ટમ (Wayland) પર કીબોર્ડ સેટિંગમાં ~kotha-desktop --toggle~ ચલાવતો શૉર્ટકટ ઉમેરો. પટ્ટી પરનું *Stop* બટન પણ ચાલે છે.
અપડેટ માટે પાસવર્ડ માગે છે
તમારી પોતાની સિસ્ટમ પૂછે છે, કારણ કે ફક્ત ઍડમિનિસ્ટ્રેટર ઍપ ઇન્સ્ટોલ કરી શકે છે. Kotha પાસવર્ડ જોતું નથી.
પહેલાં *kotha.zip* અનઝિપ કરો. પછી *Load unpacked* અને જેમાં *manifest.json* ફાઇલ છે તે ફોલ્ડર પસંદ કરો.
Kotha ગાયબ છે અથવા બંધ છે
~chrome://extensions~ ખોલો અને *Developer mode* ચાલુ રાખો. ફોલ્ડર ખસેડ્યું કે કાઢી નાખ્યું હોય તો ફરી અનઝિપ કરીને *Load unpacked* પસંદ કરો.
એક્સ્ટેન્શન જાતે અપડેટ થતું નથી. નવી ફાઇલ ડાઉનલોડ કરો, ફોલ્ડરની વસ્તુઓ બદલો અને ~chrome://extensions~ માં Kotha ના કાર્ડ પરનું રીલોડ બટન દબાવો.
ટેક્સ્ટ બૉક્સ પર માઇક દેખાતું નથી
પેજ રિફ્રેશ કરો. પાસવર્ડનાં ખાનાં અને Chrome નાં પોતાનાં પેજ પર માઇક ક્યારેય આવતું નથી.
માઇક કશુંક ઢાંકે છે
તેને ખેંચીને બીજે મૂકો. Kotha દરેક સાઇટ પર જગ્યા યાદ રાખે છે.
પટ્ટી પર *Allow microphone* દબાવીને *Allow* પસંદ કરો. Chrome ન પૂછે તો ~chrome://settings/content/microphone~ ખોલીને Kotha ને બ્લૉક યાદીમાંથી કાઢો.
Google Chrome વાપરો. Brave અને બીજાં કેટલાંક બ્રાઉઝરમાં તેની અવાજ સેવા હોતી નથી.
ટૅબ બદલું ત્યારે અટકી જાય છે
આ જાણી જોઈને છે, જેથી ન દેખાતી ટૅબમાં માઇક ક્યારેય ચાલુ ન રહે. વિન્ડો બદલતાં બોલવા ડેસ્કટૉપ ઍપ વાપરો.
એક્સ્ટેન્શન Google Docs માં લખી શકતું નથી. *Copy* દબાવીને પેસ્ટ કરો, અથવા ડેસ્કટૉપ ઍપ વાપરો.
બે વાર {Ctrl} ફક્ત ટેક્સ્ટ બૉક્સમાં ચાલે છે. બીજો શૉર્ટકટ ~chrome://extensions/shortcuts~ માં ગોઠવો.
શું ખોટું છે તે કહો જેથી અમે સુધારી શકીએ. ખાતાની જરૂર નથી. અમે ઇમેઇલથી, સામાન્ય રીતે એક કામકાજી દિવસમાં જવાબ આપીએ છીએ.
તમે Kotha ક્યાં વાપરો છો?
પસંદ કરો
સમસ્યા શું છે?
ઇન્સ્ટોલ થતું નથી કે ખૂલતું નથી
મને સાંભળતું નથી
જાતે અટકી જાય છે
શબ્દો મારા પ્રોગ્રામમાં આવતા નથી
શબ્દો કે ચિહ્નો ખોટાં છે
શૉર્ટકટ ચાલતો નથી
અપડેટ થતું નથી
બીજું કંઈક
Kotha ની વિગતો (હોય તો)
ઍપમાં *Help* ખોલો, *Copy details* દબાવીને અહીં પેસ્ટ કરો. તેમાં Kotha અને તમારા કમ્પ્યુટરનું વર્ઝન છે, તમે બોલેલું કશું નથી.
તમે શું કર્યું, અને શું થયું?
રિપોર્ટ મોકલો
રિવ્યૂ લખો
શું સારું છે અને શું નથી તે કહો. ખાતાની જરૂર નથી, અને અમે તમારો ઇમેઇલ ક્યારેય બતાવતા નથી.
તમને Kotha કેવું લાગ્યું?
5 માંથી {N}
મારું નામ અને રિવ્યૂ આ સાઇટ પર બતાવી શકો છો.
તમારો રિવ્યૂ
રિવ્યૂ મોકલો
બોલીને કેવી રીતે ટાઇપ કરવું
બોલીને લખવાની ત્રણ મફત રીતો: Google Docs માં, Kotha થી કોઈ પણ પ્રોગ્રામમાં, અને Android ફોન પર.
Google Docs માં
Chrome માં docs.google.com પર કોઈ દસ્તાવેજ ખોલો.
*Tools*, પછી *Voice typing* પસંદ કરો, અથવા {Ctrl} {Shift} {S} દબાવો.
માઇકની ઉપર તમારી ભાષા પસંદ કરો, માઇક પર ક્લિક કરો અને બોલો.
આ ફક્ત Google Docs માં ચાલે છે. ચૅટ કે ઇમેઇલમાં વાપરવા લખાણ કૉપિ કરો.
કોઈ પણ ટેક્સ્ટ બૉક્સ કે પ્રોગ્રામમાં
Kotha મફત છે. તેનું Chrome એક્સ્ટેન્શન તમારા ટેક્સ્ટ બૉક્સ પર માઇક બતાવે છે, અને તેની ઍપ કમ્પ્યુટરના દરેક પ્રોગ્રામમાં લખે છે.
Android ફોન પર
ફોનમાં Gboard ન હોય તો Google Play પરથી ઇન્સ્ટોલ કરો અને તેને તમારું કીબોર્ડ બનાવો.
Gboard ના સેટિંગમાં *Languages* ખોલો અને તમારી ભાષા ઉમેરો.
કોઈ પણ ઍપ ખોલો, કીબોર્ડ પર તે ભાષા પસંદ કરો, માઇક દબાવો અને બોલો.
ન ચાલે તો
બ્રાઉઝર કે ઍપને માઇકની મંજૂરી છે અને બીજો પ્રોગ્રામ તે વાપરતો નથી તે તપાસો.
પસંદ કરેલી ભાષા તમે બોલો છો તે જ છે કે નહીં તે તપાસો.
માઇકની નજીક આખાં વાક્યો બોલો, અને ઇન્ટરનેટ તપાસો.
મોકલતાં પહેલાં એક વાર વાંચો. નામ અને આંકડા સૌથી વધુ ખોટા પડે છે.
મોકલાઈ રહ્યું છે…
સંદેશ મળ્યો. આભાર!
મોકલી શકાયું નહીં. તમારું ઇમેઇલ સરનામું તપાસો અને થોડી વાર પછી ફરી પ્રયત્ન કરો.
સંદેશ પહોંચ્યો કે નહીં તે જાણી શકાયું નહીં. ઇન્ટરનેટ તપાસો અથવા અમને ઇમેઇલ કરો.
Kotha નાં બધાં વર્ઝન, સૌથી નવું પહેલાં.
Gemini AI ને ઓટો-ફોલબેક સાથે Gemini 3.5 Flash Lite પર અપગ્રેડ કર્યું, અપડેટ 403 ભૂલ દૂર કરી અને 1-ક્લિક એરર રિપોર્ટિંગ ઉમેર્યું.
Google Speech માં Send/Enter અને Stop વૉઇસ કમાન્ડની ઓળખ સુધારી, વિરામચિહ્નો પછી પણ ચોક્કસ કામ કરે છે.
હેન્ડ્સ-ફ્રી વેક વર્ડ સ્ટેન્ડબાય ઉમેરાયું: Alt+Space દબાવ્યા વિના શરૂ કરવા “Hey Kotha” અથવા “Kotha on” બોલો, અને બંધ કરવા “Kotha off” અથવા “Kotha stop” બોલો.
સેટિંગ્સમાં રિફ્રેશ બટન સાથે અલગ સોફ્ટવેર અપડેટ કાર્ડ, મેનુ બાર અપડેટ ચેક, દર 6 કલાકે ઓટો-ચેક અને 1-ક્લિક ઇન્સ્ટોલર ડાઉનલોડ અને ઓપન ઉમેરાયું.
જૂના વર્ઝનમાંથી સરળ ઓટો-અપડેટ માટે યોગ્ય રીતે સાઇન કરેલા macOS બિલ્ડ, macOS પર સંપૂર્ણ બોર્ડર-રહિત ફ્લોટિંગ માઇક બાર અને બિલ્ટ-ઇન અપડેટ ચેકર.
Rust માં નેટિવ રીતે ફરી બનાવાયું (5 MB, 24 MB RAM): વૉઇસ કમાન્ડ્સ (Kotha stop, Kotha open, Send now, Undo last), 11 ભાષાઓનું ઍપ ઇન્ટરફેસ, 100+ ભાષાઓ માટે વૈકલ્પિક ફ્રી Groq/Gemini AI અને ડેસ્કટૉપ તથા Chrome માં 4,208 અંગ્રેજી શબ્દો.
હવે ચૂપચાપ અટકતું નથી: જો Chrome અવાજ સાંભળીને પણ શબ્દો ન મોકલે તો Kotha આપમેળે ફરી સાંભળવાનું શરૂ કરે છે અને 3 સેકન્ડમાં બંધ થાય છે.
પટ્ટી તમારા અવાજ સાથે હલે છે, Esc બોલવાનું અટકાવે છે, અને શૉર્ટકટ તમે પસંદ કરો છો. વેબસાઇટ પર દરેક ઉપકરણ માટે મદદ છે.
Mac Chrome બંધ કરે કે ઇન્ટરનેટ ક્ષણભર જાય તો Kotha હવે વચ્ચે અટકતું નથી. ઍપમાં સેટિંગ, મદદ અને વર્ઝનની વિન્ડો છે.
એક જ વિન્ડો બધી મંજૂરી લે છે. પછી Kotha મેનૂ બારમાં કે ઘડિયાળની બાજુમાં રહે છે, શબ્દો સ્ક્રીનની ઉપર દેખાય છે, અને તે કમ્પ્યુટર સાથે ખૂલી શકે છે.
ડેસ્કટૉપ ઍપ Windows અને Mac પર જાતે અપડેટ થાય છે. Linux પર પણ જાતે લખે છે, અને કોડ MIT લાઇસન્સ હેઠળ ખુલ્લો છે.
Mac, Windows અને Linux માટે પહેલી ડેસ્કટૉપ ઍપ. માઇક ગમે ત્યાં ખેંચી શકાય છે.
બંગાળી વાક્યમાં અંગ્રેજી શબ્દો અંગ્રેજીમાં લખાય છે, અને બાંગ્લિશ લોકો લખે છે તેમ.
દરેક ભાષાને પોતાનાં ચિહ્નો મળે છે, Kotha તમારા દેશની મુખ્ય ભાષામાં શરૂ થાય છે, અને શૉર્ટકટ માઉસ વિના ચાલે છે.
Chrome એક્સ્ટેન્શન: માઇક પર ક્લિક કરો, બોલો, અને તમારા શબ્દો લખાય છે.

ta
நீங்கள் Kotha-வை எங்கே பயன்படுத்துகிறீர்கள் என்று தேர்ந்தெடுத்து, பிறகு உங்கள் சிக்கலைத் தேர்ந்தெடுங்கள்.
செயலி
நீட்டிப்பு
முதலில் இவற்றை முயலுங்கள்
இணையத்தைச் சோதிக்க ஏதாவது ஒரு தளத்தைத் திறங்கள். உங்களைக் கேட்க Kotha-வுக்கு இணையம் தேவை.
Kotha-வை மூடி மீண்டும் திறங்கள். Chrome-இல் பக்கத்தைப் புதுப்பியுங்கள்.
செயலியில் *Settings…* மற்றும் *Permissions* திறங்கள். அங்கே எல்லாவற்றிலும் பச்சைக் குறி இருக்க வேண்டும்.
இன்னும் வேலை செய்யவில்லையா?
என்ன நடக்கிறது என்று சொல்லுங்கள். ஒவ்வொரு புகாரையும் படித்து மின்னஞ்சலில் பதிலளிக்கிறோம்.
{D}: Kotha சிக்கல்களைத் தீர்க்க
நிறுவுதலும் திறப்பதும்
கேட்பது
எழுதுவது
குறுக்குவழியும் புதுப்பிப்புகளும்
Mac-ஆல் Kotha-வைச் சரிபார்க்க முடியவில்லை
இந்தச் செயலி ஆதரிக்கப்படவில்லை என்று Mac சொல்கிறது
உங்களிடம் வேறு சிப்புக்கான கோப்பு உள்ளது. Apple மெனுவில் *About This Mac* மூலம் சிப்பைப் பார்த்து சரியான கோப்பைப் பதிவிறக்குங்கள்.
திறந்த பிறகு Kotha-வைக் காணவில்லை
அது Dock-இல் அல்ல, மேலே மெனு பட்டியில் இருக்கும். கேமரா பகுதி மறைத்தால், *Applications* இலிருந்து Kotha-வை மீண்டும் திறங்கள்.
Kotha கேட்கப் பயன்படுத்தும் Chrome-ஐ Mac மூடிவிடுகிறது. *System Settings*, *General*, *Login Items & Extensions* திறந்து, *App Background Activity* கீழ் *Google Chrome* ஐ இயக்குங்கள்.
Google Chrome அல்லது Microsoft Edge நிறுவுங்கள். Safari, Chromium, Flatpak-இன் Chrome ஆகியவை வேலை செய்யாது.
*System Settings*, *Privacy & Security*, *Microphone* திறந்து Kotha-வை இயக்குங்கள். பிறகு Kotha-வை மூடி மீண்டும் திறங்கள்.
மைக்கை மீண்டும் இணையுங்கள். ஒலி அமைப்புகளில் சரியான மைக் தேர்வாகி, ஒலியடக்கப்படாமல் இருக்க வேண்டும்.
Zoom, Meet, Teams, OBS போன்ற அழைப்புகளையும் பதிவுகளையும் மூடி, Kotha-வை மீண்டும் தொடங்குங்கள்.
இணையத்தைச் சோதியுங்கள். அது வேலை செய்தால் VPN-ஐ அணைக்கவும் அல்லது வேறு நெட்வொர்க்கை முயலவும்: சில அலுவலகங்களும் பள்ளிகளும் பேச்சுச் சேவையைத் தடுக்கின்றன.
இது பெரும்பாலும் அலுவலகம் அல்லது பள்ளி நிர்வகிக்கும் கணினிகளில் நடக்கும். Chrome-இல் பேச்சறிதலை அனுமதிக்கும்படி பொறுப்பாளரிடம் கேளுங்கள்.
கணினியை மறுதொடக்கம் செய்யுங்கள். மாறாவிட்டால் Chrome-ஐத் திறந்து, புதுப்பிப்பு முடிந்ததும் மீண்டும் முயலுங்கள்.
ஒரு நிமிடம் சொற்கள் இல்லையென்றால் Kotha மைக்கை அணைக்கும். குறுக்குவழியால் மீண்டும் தொடங்குங்கள்.
பச்சைப் பட்டைகள் அசையவில்லை
உங்கள் கணினியில் அசைவூட்டம் அணைக்கப்பட்டுள்ளது. மற்ற எல்லாம் வழக்கம்போல் வேலை செய்யும்.
Kotha ஐகானைச் சொடுக்கி *Settings…*, *Permissions* திறங்கள். எழுதுவதற்கு அருகில் *Allow* அழுத்துங்கள். Mac பட்டியலில் Kotha ஏற்கெனவே இயக்கத்தில் இருந்தால், அங்கிருந்து நீக்கி மீண்டும் அனுமதியுங்கள்.
முதலில் மொழியைச் சரிபாருங்கள். பிறகு மைக்கின் அருகில், இயல்பான வேகத்தில் முழு வாக்கியங்களாகப் பேசுங்கள். பெயர்களும் எண்களும் அதிகம் தவறும், அவற்றை மீண்டும் படியுங்கள்.
வேறொரு செயலி அதே விசைகளைப் பயன்படுத்தலாம். Kotha ஐகானைச் சொடுக்கி, *Settings…* திறந்து, குறுக்குவழிக்கு அருகில் *Change* அழுத்தி வேறு விசைகளைத் தேர்ந்தெடுங்கள்.
Kotha ஐகானைச் சொடுக்கி, *About* தேர்ந்தெடுத்து *Check for updates* அழுத்துங்கள். முடியாவிட்டால் புதிய பதிப்பைப் பதிவிறக்கி பழையதன் மேல் நிறுவுங்கள். உங்கள் அமைப்புகள் அப்படியே இருக்கும்.
கட்டணச் சான்றிதழ் இல்லாத எல்லாச் செயலிகளையும் இந்த Windows தடுக்கிறது; ஒன்றை மட்டும் அனுமதிக்க முடியாது. பாதுகாப்பை இயக்கத்தில் வைத்து Chrome-க்கான Kotha-வைப் பயன்படுத்துங்கள்.
வைரஸ் தடுப்பு கோப்பை நீக்குகிறது
kotha.softnove.com இலிருந்து பதிவிறக்கியதா என்று பாருங்கள். வைரஸ் தடுப்பை அணைக்காதீர்கள். எங்களிடம் சொல்லுங்கள்; அதுவரை Chrome-க்கான Kotha-வைப் பயன்படுத்துங்கள்.
அது கடிகாரத்தின் அருகில் இருக்கும். மறைந்த ஐகான்களைக் காண அங்குள்ள *^* அம்பைச் சொடுக்குங்கள், அல்லது Start மெனுவிலிருந்து Kotha-வை மீண்டும் திறங்கள்.
*Settings*, *Privacy & security*, *Microphone* திறந்து *Microphone access* மற்றும் *Let desktop apps access your microphone* ஆகியவற்றை இயக்குங்கள்.
முதலில் உரைக்குள் சொடுக்குங்கள், கர்சர் அங்கே மின்ன வேண்டும். ஒரு நிரலில் மட்டும் இப்படியென்றால், அது நிர்வாகியாக இயங்கலாம். வழக்கமான முறையில் திறங்கள்.
விசைப்பலகையை மாற்ற Windows {Alt} {Shift} பயன்படுத்தலாம்.
.deb கோப்பு திறக்கவில்லை
கோப்பு உள்ள கோப்புறையில் டெர்மினலைத் திறந்து ~sudo apt install ./Kotha-linux.deb~ இயக்குங்கள். இது 64-பிட் Intel அல்லது AMD கணினியில் Ubuntu, Debian, Mint-க்கானது.
*AppIndicator and KStatusNotifierItem Support* நீட்டிப்பைச் சேர்க்கும் வரை சில டெஸ்க்டாப்கள் ஐகானை மறைக்கும். செயலி மெனுவிலிருந்து Kotha-வை மீண்டும் திறந்தால் அதன் சாளரம் தெரியும்.
நீங்கள் மறுத்திருந்தால், Kotha-வை மூடி மீண்டும் திறங்கள்; மறுபடி கேட்கும்.
உங்கள் டெஸ்க்டாப் Kotha-வை எழுத விடவில்லை, எனவே சொற்களை {Ctrl} {V} மூலம் ஒட்டுங்கள். பழைய அமைப்புகளில் (X11) ~xdotool~ நிறுவப்பட்டுள்ளதா என்று பாருங்கள்.
டெர்மினலில் எதுவும் வரவில்லை
டெர்மினல்கள் {Ctrl} {V} மூலம் ஒட்டாது. உரைத் திருத்தியில் பேசி நகலெடுங்கள்.
புதிய அமைப்புகளில் (Wayland), விசைப்பலகை அமைப்புகளில் ~kotha-desktop --toggle~ இயக்கும் குறுக்குவழியைச் சேருங்கள். பட்டியில் உள்ள *Stop* பொத்தானும் வேலை செய்யும்.
புதுப்பிக்க கடவுச்சொல் கேட்கிறது
உங்கள் கணினியே கேட்கிறது, ஏனெனில் நிர்வாகி மட்டுமே செயலிகளை நிறுவ முடியும். Kotha கடவுச்சொல்லைப் பார்ப்பதில்லை.
முதலில் *kotha.zip* ஐ விரித்தெடுங்கள். பிறகு *Load unpacked* தேர்ந்தெடுத்து, *manifest.json* உள்ள கோப்புறையைத் தேர்ந்தெடுங்கள்.
Kotha மறைந்துவிட்டது அல்லது அணைந்துள்ளது
~chrome://extensions~ திறந்து *Developer mode* இயக்கத்தில் வையுங்கள். கோப்புறை நகர்ந்தோ நீங்கியோ இருந்தால், மீண்டும் விரித்தெடுத்து *Load unpacked* தேர்ந்தெடுங்கள்.
நீட்டிப்பு தானாகப் புதுப்பிக்காது. புதிய கோப்பைப் பதிவிறக்கி, கோப்புறையில் உள்ளதை மாற்றி, ~chrome://extensions~ இல் Kotha அட்டையில் மீளேற்று பொத்தானை அழுத்துங்கள்.
உரைப்பெட்டியில் மைக் வரவில்லை
பக்கத்தைப் புதுப்பியுங்கள். கடவுச்சொல் பெட்டிகளிலும் Chrome-இன் சொந்தப் பக்கங்களிலும் மைக் வராது.
மைக் எதையோ மறைக்கிறது
அதை வேறு இடத்துக்கு இழுங்கள். ஒவ்வொரு தளத்திலும் Kotha இடத்தை நினைவில் வைக்கும்.
பட்டியில் *Allow microphone* அழுத்தி *Allow* தேர்ந்தெடுங்கள். Chrome கேட்காவிட்டால் ~chrome://settings/content/microphone~ திறந்து தடுக்கப்பட்ட பட்டியலிலிருந்து Kotha-வை நீக்குங்கள்.
Google Chrome பயன்படுத்துங்கள். Brave மற்றும் சில உலாவிகளில் அதன் பேச்சுச் சேவை இல்லை.
தாவலை மாற்றினால் நின்றுவிடுகிறது
நீங்கள் பார்க்காத தாவலில் மைக் இயங்கக் கூடாது என்பதற்காக இது வேண்டுமென்றே செய்யப்பட்டது. சாளரங்களை மாற்றிக்கொண்டே பேச கணினிச் செயலியைப் பயன்படுத்துங்கள்.
நீட்டிப்பால் Google Docs-இல் எழுத முடியாது. *Copy* அழுத்தி ஒட்டுங்கள், அல்லது கணினிச் செயலியைப் பயன்படுத்துங்கள்.
{Ctrl} இருமுறை என்பது உரைப்பெட்டிக்குள் மட்டுமே வேலை செய்யும். மற்ற குறுக்குவழியை ~chrome://extensions/shortcuts~ இல் அமையுங்கள்.
என்ன தவறு என்று சொல்லுங்கள், சரிசெய்கிறோம். கணக்கு தேவையில்லை. மின்னஞ்சலில், பொதுவாக ஒரு வேலை நாளுக்குள் பதிலளிக்கிறோம்.
Kotha-வை எங்கே பயன்படுத்துகிறீர்கள்?
தேர்ந்தெடுங்கள்
என்ன சிக்கல்?
நிறுவவோ திறக்கவோ முடியவில்லை
என்னைக் கேட்கவில்லை
தானாக நின்றுவிடுகிறது
சொற்கள் என் நிரலில் வரவில்லை
சொற்கள் அல்லது குறிகள் தவறு
குறுக்குவழி வேலை செய்யவில்லை
புதுப்பிக்கவில்லை
வேறு ஏதாவது
Kotha விவரங்கள் (இருந்தால்)
செயலியில் *Help* திறந்து, *Copy details* அழுத்தி இங்கே ஒட்டுங்கள். அதில் Kotha மற்றும் உங்கள் கணினியின் பதிப்பு இருக்கும்; நீங்கள் பேசியது எதுவும் இருக்காது.
என்ன செய்தீர்கள், என்ன நடந்தது?
புகாரை அனுப்பு
கருத்து எழுதுங்கள்
எது நன்றாக உள்ளது, எது இல்லை என்று சொல்லுங்கள். கணக்கு தேவையில்லை; உங்கள் மின்னஞ்சலை ஒருபோதும் காட்டமாட்டோம்.
Kotha உங்களுக்கு எப்படி இருக்கிறது?
5-இல் {N}
என் பெயரையும் கருத்தையும் இந்தத் தளத்தில் காட்டலாம்.
உங்கள் கருத்து
கருத்தை அனுப்பு
குரலால் தட்டச்சு செய்வது எப்படி
பேசி எழுத மூன்று இலவச வழிகள்: Google Docs-இல், Kotha மூலம் எந்த நிரலிலும், Android கைபேசியில்.
Google Docs-இல்
Chrome-இல் docs.google.com தளத்தில் ஓர் ஆவணத்தைத் திறங்கள்.
*Tools*, பிறகு *Voice typing* தேர்ந்தெடுங்கள், அல்லது {Ctrl} {Shift} {S} அழுத்துங்கள்.
மைக்கிற்கு மேலே உங்கள் மொழியைத் தேர்ந்தெடுத்து, மைக்கைச் சொடுக்கிப் பேசுங்கள்.
இது Google Docs-இல் மட்டுமே வேலை செய்யும். உரையாடலிலோ மின்னஞ்சலிலோ பயன்படுத்த உரையை நகலெடுங்கள்.
எந்த உரைப்பெட்டியிலும் நிரலிலும்
Kotha இலவசம். அதன் Chrome நீட்டிப்பு உங்கள் உரைப்பெட்டியில் மைக்கைக் காட்டும்; அதன் செயலி கணினியின் எல்லா நிரல்களிலும் எழுதும்.
Android கைபேசியில்
கைபேசியில் Gboard இல்லையென்றால் Google Play-இலிருந்து நிறுவி, உங்கள் விசைப்பலகையாக்குங்கள்.
Gboard அமைப்புகளில் *Languages* திறந்து உங்கள் மொழியைச் சேருங்கள்.
ஏதாவது ஒரு செயலியைத் திறந்து, விசைப்பலகையில் அந்த மொழியைத் தேர்ந்தெடுத்து, மைக்கைத் தொட்டுப் பேசுங்கள்.
வேலை செய்யாவிட்டால்
உலாவிக்கோ செயலிக்கோ மைக் அனுமதி உள்ளதா, வேறு நிரல் அதைப் பயன்படுத்தவில்லையா என்று பாருங்கள்.
தேர்ந்தெடுத்த மொழி நீங்கள் பேசும் மொழியா என்று பாருங்கள்.
மைக்கின் அருகில் முழு வாக்கியங்களாகப் பேசுங்கள்; இணையத்தையும் சோதியுங்கள்.
அனுப்பும் முன் ஒருமுறை படியுங்கள். பெயர்களும் எண்களும் அதிகம் தவறும்.
அனுப்புகிறது…
செய்தி கிடைத்தது. நன்றி!
அனுப்ப முடியவில்லை. உங்கள் மின்னஞ்சல் முகவரியைச் சரிபார்த்து, சற்று நேரம் கழித்து முயலுங்கள்.
செய்தி வந்ததா என்று தெரியவில்லை. இணையத்தைச் சோதியுங்கள் அல்லது எங்களுக்கு மின்னஞ்சல் அனுப்புங்கள்.
Kotha-வின் எல்லாப் பதிப்புகளும், புதியது முதலில்.
தானியங்கி மாற்றீட்டுடன் Gemini 3.5 Flash Lite ஆக மேம்படுத்தப்பட்டது, புதுப்பிப்பு 403 பிழை நீக்கப்பட்டது மற்றும் 1-கிளிக் பிழை புகார் சேர்க்கப்பட்டது.
Google Speech இல் Send/Enter மற்றும் Stop குரல் கட்டளைகளின் துல்லியம் மேம்படுத்தப்பட்டது, நிறுத்தற்குறிகளுக்குப் பிறகும் செயல்படும்.
ஹேண்ட்ஸ்-ஃப்ரீ வேக் வேர்ட் ஸ்டாண்ட்பை சேர்க்கப்பட்டது: Alt+Space அழுத்தாமல் தொடங்க “Hey Kotha” அல்லது “Kotha on” என்றும், நிறுத்த “Kotha off” அல்லது “Kotha stop” என்றும் சொல்லுங்கள்.
அமைப்புகளில் புதுப்பிப்பு பொத்தானுடன் தனி மென்பொருள் புதுப்பிப்பு அட்டை, மெனு பார் சரிபார்ப்பு, 6 மணி நேர தானியங்கி சரிபார்ப்பு மற்றும் 1-கிளிக் பதிவிறக்கம் & திறப்பு சேர்க்கப்பட்டது.
பழைய பதிப்புகளிலிருந்து தடையற்ற தானியங்கி புதுப்பிப்புகளுக்கு சரியாக கையொப்பமிடப்பட்ட macOS உருவாக்கங்கள், macOS-இல் முழுமையாக விளிம்பற்ற மிதக்கும் மைக் பார் மற்றும் உள்ளமைக்கப்பட்ட புதுப்பிப்பு சரிபார்ப்பி.
Rust-இல் நேட்டிவாக மீண்டும் உருவாக்கப்பட்டது (5 MB, 24 MB RAM): குரல் கட்டளைகள் (Kotha stop, Kotha open, Send now, Undo last), 11 மொழி இடைமுகம், 100+ மொழிகளுக்கான விருப்ப இலவச Groq/Gemini AI மற்றும் டெஸ்க்டாப், Chrome இரண்டிலும் 4,208 ஆங்கிலச் சொற்கள்.
இனி அமைதியாக உறையாது: Chrome குரலைக் கேட்டும் சொற்களைத் திருப்பி அனுப்பாவிட்டால் Kotha தானாக மீண்டு 3 வினாடிகளில் சுத்தமாக நிற்கும்.
பட்டி உங்கள் குரலுடன் அசைகிறது, Esc நிறுத்துகிறது, குறுக்குவழியை நீங்களே தேர்ந்தெடுக்கலாம். ஒவ்வொரு சாதனத்துக்கும் தளத்தில் உதவி உள்ளது.
Mac Chrome-ஐ மூடினாலும் இணையம் சற்று நின்றாலும் Kotha இனி பாதியில் நிற்காது. செயலியில் அமைப்புகள், உதவி, பதிப்பு ஆகியவற்றுக்கான சாளரம் உள்ளது.
ஒரே சாளரம் அனுமதிகளைப் பெறுகிறது. பிறகு Kotha மெனு பட்டியில் அல்லது கடிகாரத்தின் அருகில் காத்திருக்கும், சொற்கள் திரையின் மேல் தெரியும், கணினியுடன் சேர்ந்து திறக்கவும் முடியும்.
செயலி Windows மற்றும் Mac-இல் தானாகப் புதுப்பிக்கிறது. Linux-இலும் தானாக எழுதுகிறது; குறியீடு MIT உரிமத்தில் திறந்துள்ளது.
Mac, Windows, Linux-க்கான முதல் கணினிச் செயலி. மைக்கை எங்கும் இழுக்கலாம்.
வங்காள வாக்கியத்தில் உள்ள ஆங்கிலச் சொற்கள் ஆங்கிலத்தில் எழுதப்படும்; பாங்கிலிஷ் மக்கள் எழுதுவது போலவே எழுதப்படும்.
ஒவ்வொரு மொழிக்கும் அதன் குறிகள் உண்டு, Kotha உங்கள் நாட்டின் முதன்மை மொழியில் தொடங்கும், குறுக்குவழிகள் மவுஸ் இல்லாமல் வேலை செய்யும்.
Chrome நீட்டிப்பு: மைக்கைச் சொடுக்கி, பேசுங்கள், உங்கள் சொற்கள் எழுதப்படும்.

te
మీరు Kotha ను ఎక్కడ వాడుతున్నారో ఎంచుకోండి, తర్వాత మీకు కనిపించే సమస్యను ఎంచుకోండి.
యాప్
ఎక్స్‌టెన్షన్
ముందు ఇవి ప్రయత్నించండి
ఇంటర్నెట్ చూడటానికి ఏదైనా వెబ్‌సైట్ తెరవండి. మిమ్మల్ని వినడానికి Kotha కు ఇంటర్నెట్ కావాలి.
Kotha ను మూసి మళ్లీ తెరవండి. Chrome లో పేజీని రీఫ్రెష్ చేయండి.
యాప్‌లో *Settings…* మరియు *Permissions* తెరవండి. అక్కడ అన్నిటికీ ఆకుపచ్చ టిక్ ఉండాలి.
ఇంకా పనిచేయడం లేదా?
ఏం జరుగుతుందో మాకు చెప్పండి. ప్రతి రిపోర్ట్ చదివి ఈమెయిల్‌లో జవాబిస్తాం.
{D}: Kotha సమస్యల పరిష్కారం
ఇన్‌స్టాల్ చేయడం, తెరవడం
వినడం
రాయడం
షార్ట్‌కట్, అప్‌డేట్‌లు
Mac, Kotha ను ధృవీకరించలేకపోయింది
ఈ యాప్‌కు మద్దతు లేదని Mac చెబుతోంది
మీ దగ్గర వేరే చిప్ ఫైల్ ఉంది. Apple మెనూలో *About This Mac* లో చిప్ చూసి సరైన ఫైల్ డౌన్‌లోడ్ చేయండి.
తెరిచిన తర్వాత Kotha కనిపించడం లేదు
అది Dock లో కాదు, పైన మెనూ బార్‌లో ఉంటుంది. కెమెరా నాచ్ దాన్ని కప్పేస్తే, *Applications* నుంచి Kotha ను మళ్లీ తెరవండి.
Kotha వినడానికి వాడే Chrome ను Mac మూసేస్తోంది. *System Settings*, *General*, *Login Items & Extensions* తెరిచి, *App Background Activity* కింద *Google Chrome* ఆన్ చేయండి.
Google Chrome లేదా Microsoft Edge ఇన్‌స్టాల్ చేయండి. Safari, Chromium, Flatpak లోని Chrome పనిచేయవు.
*System Settings*, *Privacy & Security*, *Microphone* తెరిచి Kotha ను ఆన్ చేయండి. తర్వాత Kotha ను మూసి మళ్లీ తెరవండి.
మైక్‌ను మళ్లీ కనెక్ట్ చేయండి. సౌండ్ సెట్టింగ్‌లలో సరైన మైక్ ఎంపికై ఉండాలి, మ్యూట్‌లో ఉండకూడదు.
Zoom, Meet, Teams, OBS లాంటి కాల్స్, రికార్డర్లు మూసి Kotha ను మళ్లీ మొదలుపెట్టండి.
ఇంటర్నెట్ చూడండి. అది పనిచేస్తుంటే VPN ఆపండి లేదా వేరే నెట్‌వర్క్ ప్రయత్నించండి: కొన్ని ఆఫీసులు, పాఠశాలలు స్పీచ్ సేవను ఆపేస్తాయి.
ఇది ఎక్కువగా ఆఫీసు లేదా పాఠశాల నిర్వహించే కంప్యూటర్లలో జరుగుతుంది. Chrome లో స్పీచ్ గుర్తింపును అనుమతించమని బాధ్యులను అడగండి.
కంప్యూటర్‌ను రీస్టార్ట్ చేయండి. అలాగే ఉంటే Chrome తెరిచి, అప్‌డేట్ పూర్తయ్యాక మళ్లీ ప్రయత్నించండి.
ఒక నిమిషం మాటలు లేకపోతే Kotha మైక్ ఆపేస్తుంది. షార్ట్‌కట్‌తో మళ్లీ మొదలుపెట్టండి.
ఆకుపచ్చ పట్టీలు కదలడం లేదు
మీ కంప్యూటర్‌లో యానిమేషన్ ఆఫ్‌లో ఉంది. మిగతావన్నీ మామూలుగానే పనిచేస్తాయి.
Kotha ఐకాన్‌పై క్లిక్ చేసి *Settings…*, *Permissions* తెరవండి. రాయడం పక్కన *Allow* నొక్కండి. Mac జాబితాలో Kotha ముందే ఆన్‌లో ఉంటే, అక్కడ తీసేసి మళ్లీ అనుమతించండి.
ముందు భాష చూడండి. తర్వాత మైక్ దగ్గర, మామూలు వేగంతో పూర్తి వాక్యాలు మాట్లాడండి. పేర్లు, అంకెలు ఎక్కువగా తప్పు వస్తాయి, కాబట్టి మళ్లీ చదవండి.
బహుశా వేరే యాప్ అవే కీలను వాడుతోంది. Kotha ఐకాన్‌పై క్లిక్ చేసి, *Settings…* తెరిచి, షార్ట్‌కట్ పక్కన *Change* నొక్కి వేరేవి ఎంచుకోండి.
Kotha ఐకాన్‌పై క్లిక్ చేసి, *About* ఎంచుకుని *Check for updates* నొక్కండి. కాకపోతే కొత్త వెర్షన్ డౌన్‌లోడ్ చేసి పాతదానిపై ఇన్‌స్టాల్ చేయండి. మీ సెట్టింగ్‌లు అలాగే ఉంటాయి.
చెల్లింపు సర్టిఫికెట్ లేని ప్రతి యాప్‌ను ఈ Windows ఆపేస్తుంది, ఒక్కదాన్నే అనుమతించడం కుదరదు. ఆ రక్షణను ఆన్‌లోనే ఉంచి Chrome కోసం Kotha వాడండి.
యాంటీవైరస్ ఫైల్‌ను తీసేస్తోంది
ఫైల్ kotha.softnove.com నుంచే తీసుకున్నారా చూడండి. యాంటీవైరస్ ఆపకండి. మాకు తెలపండి, అప్పటిదాకా Chrome కోసం Kotha వాడండి.
అది గడియారం పక్కన ఉంటుంది. దాగిన ఐకాన్లు చూడటానికి అక్కడి *^* బాణంపై క్లిక్ చేయండి, లేదా Start మెనూ నుంచి Kotha మళ్లీ తెరవండి.
*Settings*, *Privacy & security*, *Microphone* తెరిచి *Microphone access* మరియు *Let desktop apps access your microphone* ఆన్ చేయండి.
ముందు టెక్స్ట్‌లో క్లిక్ చేయండి, కర్సర్ అక్కడ మెరవాలి. ఒక్క ప్రోగ్రామ్‌లోనే ఇలా ఉంటే, అది అడ్మినిస్ట్రేటర్‌గా నడుస్తుండవచ్చు. దాన్ని మామూలుగా తెరవండి.
కీబోర్డ్ మార్చడానికి Windows {Alt} {Shift} వాడవచ్చు.
.deb ఫైల్ తెరుచుకోవడం లేదు
ఫైల్ ఉన్న ఫోల్డర్‌లో టెర్మినల్ తెరిచి ~sudo apt install ./Kotha-linux.deb~ నడపండి. ఇది 64-బిట్ Intel లేదా AMD కంప్యూటర్‌లోని Ubuntu, Debian, Mint కోసం.
*AppIndicator and KStatusNotifierItem Support* ఎక్స్‌టెన్షన్ జోడించే వరకు కొన్ని డెస్క్‌టాప్‌లు దాన్ని దాచేస్తాయి. యాప్ మెనూ నుంచి Kotha మళ్లీ తెరిస్తే దాని విండో కనిపిస్తుంది.
మీరు వద్దన్నట్లయితే, Kotha ను మూసి మళ్లీ తెరవండి, అది ఇంకోసారి అడుగుతుంది.
మీ డెస్క్‌టాప్ Kotha ను రాయనివ్వడం లేదు, కాబట్టి మాటలను {Ctrl} {V} తో పేస్ట్ చేయండి. పాత సిస్టమ్‌లలో (X11) ~xdotool~ ఇన్‌స్టాల్ అయిందా చూడండి.
టెర్మినల్‌లో ఏమీ రావడం లేదు
టెర్మినల్‌లు {Ctrl} {V} తో పేస్ట్ చేయవు. టెక్స్ట్ ఎడిటర్‌లో మాట్లాడి కాపీ చేయండి.
కొత్త సిస్టమ్‌లలో (Wayland), కీబోర్డ్ సెట్టింగ్‌లలో ~kotha-desktop --toggle~ నడిపే షార్ట్‌కట్ జోడించండి. పట్టీపై *Stop* బటన్ కూడా పనిచేస్తుంది.
అప్‌డేట్‌కు నా పాస్‌వర్డ్ అడుగుతోంది
అడిగేది మీ సిస్టమే, ఎందుకంటే అడ్మినిస్ట్రేటర్ మాత్రమే యాప్‌లు ఇన్‌స్టాల్ చేయగలరు. Kotha కు పాస్‌వర్డ్ కనిపించదు.
ముందు *kotha.zip* ను అన్‌జిప్ చేయండి. తర్వాత *Load unpacked* ఎంచుకుని *manifest.json* ఫైల్ ఉన్న ఫోల్డర్‌ను ఎంచుకోండి.
Kotha కనిపించడం లేదు లేదా ఆఫ్‌లో ఉంది
~chrome://extensions~ తెరిచి *Developer mode* ఆన్‌లో ఉంచండి. ఫోల్డర్ కదిలినా తొలగినా, మళ్లీ అన్‌జిప్ చేసి *Load unpacked* ఎంచుకోండి.
ఎక్స్‌టెన్షన్ తనంతట తాను అప్‌డేట్ కాదు. కొత్త ఫైల్ డౌన్‌లోడ్ చేసి, ఫోల్డర్‌లోనివి మార్చి, ~chrome://extensions~ లో Kotha కార్డ్‌పై రీలోడ్ బటన్ నొక్కండి.
టెక్స్ట్ బాక్స్‌పై మైక్ కనిపించడం లేదు
పేజీని రీఫ్రెష్ చేయండి. పాస్‌వర్డ్ బాక్సుల్లో, Chrome సొంత పేజీల్లో మైక్ ఎప్పుడూ రాదు.
మైక్ దేన్నో కప్పేస్తోంది
దాన్ని వేరే చోటికి లాగండి. Kotha ప్రతి సైట్‌లో ఆ చోటు గుర్తుంచుకుంటుంది.
పట్టీపై *Allow microphone* నొక్కి *Allow* ఎంచుకోండి. Chrome అడగకపోతే ~chrome://settings/content/microphone~ తెరిచి, బ్లాక్ జాబితా నుంచి Kotha ను తీసేయండి.
Google Chrome వాడండి. Brave, మరికొన్ని బ్రౌజర్లలో దాని స్పీచ్ సేవ ఉండదు.
ట్యాబ్ మారిస్తే ఆగిపోతోంది
మీకు కనిపించని ట్యాబ్‌లో మైక్ ఎప్పుడూ ఆన్‌లో ఉండకూడదని కావాలనే అలా చేశాం. విండోలు మారుతూ మాట్లాడటానికి డెస్క్‌టాప్ యాప్ వాడండి.
ఎక్స్‌టెన్షన్ Google Docs లో రాయలేదు. *Copy* నొక్కి పేస్ట్ చేయండి, లేదా డెస్క్‌టాప్ యాప్ వాడండి.
{Ctrl} రెండుసార్లు టెక్స్ట్ బాక్స్‌లోనే పనిచేస్తుంది. ఇంకో షార్ట్‌కట్‌ను ~chrome://extensions/shortcuts~ లో పెట్టండి.
ఏది సరిగా లేదో చెప్పండి, సరిచేస్తాం. ఖాతా అవసరం లేదు. ఈమెయిల్‌లో, మామూలుగా ఒక పనిదినంలో జవాబిస్తాం.
మీరు Kotha ను ఎక్కడ వాడుతున్నారు?
ఎంచుకోండి
సమస్య ఏమిటి?
ఇన్‌స్టాల్ కావడం లేదు లేదా తెరుచుకోవడం లేదు
నా మాట వినడం లేదు
దానంతట అదే ఆగిపోతోంది
మాటలు నా ప్రోగ్రామ్‌లోకి రావడం లేదు
మాటలు లేదా గుర్తులు తప్పు
షార్ట్‌కట్ పనిచేయడం లేదు
అప్‌డేట్ కావడం లేదు
వేరే ఏదైనా
Kotha వివరాలు (ఉంటే)
యాప్‌లో *Help* తెరిచి, *Copy details* నొక్కి ఇక్కడ పేస్ట్ చేయండి. అందులో Kotha, మీ కంప్యూటర్ వెర్షన్ ఉంటాయి, మీరు మాట్లాడింది ఏదీ ఉండదు.
మీరు ఏం చేశారు, ఏం జరిగింది?
రిపోర్ట్ పంపండి
రివ్యూ రాయండి
ఏది బాగుందో, ఏది లేదో చెప్పండి. ఖాతా అవసరం లేదు, మీ ఈమెయిల్‌ను ఎప్పుడూ చూపించం.
Kotha మీకు ఎలా ఉంది?
5 లో {N}
నా పేరు, రివ్యూను ఈ సైట్‌లో చూపించవచ్చు.
మీ రివ్యూ
రివ్యూ పంపండి
మాట్లాడి ఎలా టైప్ చేయాలి
మాట్లాడి రాయడానికి మూడు ఉచిత మార్గాలు: Google Docs లో, Kotha తో ఏ ప్రోగ్రామ్‌లోనైనా, Android ఫోన్‌లో.
Google Docs లో
Chrome లో docs.google.com లో ఒక పత్రం తెరవండి.
*Tools*, తర్వాత *Voice typing* ఎంచుకోండి, లేదా {Ctrl} {Shift} {S} నొక్కండి.
మైక్ పైన మీ భాష ఎంచుకుని, మైక్‌పై క్లిక్ చేసి మాట్లాడండి.
ఇది Google Docs లోనే పనిచేస్తుంది. చాట్‌లో లేదా ఈమెయిల్‌లో వాడటానికి టెక్స్ట్ కాపీ చేయండి.
ఏ టెక్స్ట్ బాక్స్‌లోనైనా, ప్రోగ్రామ్‌లోనైనా
Kotha ఉచితం. దాని Chrome ఎక్స్‌టెన్షన్ మీ టెక్స్ట్ బాక్స్‌పై మైక్ చూపిస్తుంది, దాని యాప్ కంప్యూటర్‌లోని ప్రతి ప్రోగ్రామ్‌లో రాస్తుంది.
Android ఫోన్‌లో
ఫోన్‌లో Gboard లేకపోతే Google Play నుంచి ఇన్‌స్టాల్ చేసి మీ కీబోర్డ్‌గా పెట్టుకోండి.
Gboard సెట్టింగ్‌లలో *Languages* తెరిచి మీ భాష జోడించండి.
ఏదైనా యాప్ తెరిచి, కీబోర్డ్‌పై ఆ భాష ఎంచుకుని, మైక్ నొక్కి మాట్లాడండి.
పనిచేయకపోతే
బ్రౌజర్‌కు లేదా యాప్‌కు మైక్ అనుమతి ఉందో, వేరే ప్రోగ్రామ్ దాన్ని వాడడం లేదో చూడండి.
ఎంచుకున్న భాష మీరు మాట్లాడేదేనా చూడండి.
మైక్ దగ్గర పూర్తి వాక్యాలు మాట్లాడండి, ఇంటర్నెట్ చూడండి.
పంపే ముందు ఒకసారి చదవండి. పేర్లు, అంకెలు ఎక్కువగా తప్పు వస్తాయి.
పంపుతోంది…
సందేశం అందింది. ధన్యవాదాలు!
పంపలేకపోయాం. మీ ఈమెయిల్ చిరునామా చూసి కాసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.
సందేశం చేరిందో లేదో తెలియలేదు. ఇంటర్నెట్ చూడండి లేదా మాకు ఈమెయిల్ చేయండి.
Kotha అన్ని వెర్షన్లు, కొత్తది ముందు.
ఆటో-ఫాల్‌బ్యాక్‌తో Gemini 3.5 Flash Lite కి అప్‌గ్రేడ్ చేయబడింది, అప్‌డేట్ 403 లోపం తొలగించబడింది మరియు 1-క్లిక్ ఎర్రర్ రిపోర్టింగ్ జోడించబడింది.
Google Speech లో Send/Enter మరియు Stop వాయిస్ కమాండ్ల గుర్తింపు మెరుగుపడింది, విరామ చిహ్నాల తర్వాత కూడా ఖచ్చితంగా పనిచేస్తుంది.
హ్యాండ్స్-ఫ్రీ వేక్ వర్డ్ స్టాండ్‌బై జోడించబడింది: Alt+Space నొక్కకుండా ప్రారంభించడానికి “Hey Kotha” లేదా “Kotha on” అని, ఆపడానికి “Kotha off” లేదా “Kotha stop” అని చెప్పండి.
సెట్టింగ్స్‌లో రిఫ్రెష్ బటన్‌తో ప్రత్యేక సాఫ్ట్‌వేర్ అప్‌డేట్ కార్డ్, మెను బార్ చెక్, ప్రతి 6 గంటలకు ఆటో-చెక్ మరియు 1-క్లిక్ ఇన్‌స్టాలర్ డౌన్‌లోడ్ & ఓపెన్ చేర్చబడింది.
పాత వెర్షన్ల నుండి సాఫీగా ఆటో-అప్‌డేట్ కోసం సరిగ్గా సైన్ చేసిన macOS బిల్డ్‌లు, macOS లో పూర్తిగా బోర్డర్ లేని ఫ్లోటింగ్ మైక్ బార్ మరియు అంతర్నిర్మిత అప్‌డేట్ చెకర్.
Rust లో నేటివ్‌గా మళ్లీ నిర్మించబడింది (5 MB, 24 MB RAM): వాయిస్ కమాండ్స్ (Kotha stop, Kotha open, Send now, Undo last), 11 భాషల యాప్ ఇంటర్‌ఫేస్, 100+ భాషల కోసం ఐచ్ఛిక ఉచిత Groq/Gemini AI మరియు డెస్క్‌టాప్, Chrome లలో 4,208 ఇంగ్లీష్ పదాలు.
ఇకపై నిశ్శబ్దంగా నిలిచిపోదు: Chrome మాట విని కూడా పదాలు పంపకపోతే Kotha స్వయంగా మళ్లీ ప్రారంభిస్తుంది మరియు 3 సెకన్లలో శుభ్రంగా ఆగుతుంది.
పట్టీ మీ గొంతుతో పాటు కదులుతుంది, Esc ఆపుతుంది, షార్ట్‌కట్‌ను మీరే ఎంచుకుంటారు. ప్రతి పరికరానికి వెబ్‌సైట్‌లో సహాయం ఉంది.
Mac Chrome ను మూసినా, ఇంటర్నెట్ కాసేపు పోయినా Kotha ఇక మధ్యలో ఆగదు. యాప్‌లో సెట్టింగ్‌లు, సహాయం, వెర్షన్ కోసం విండో ఉంది.
ఒకే విండో అనుమతులు తీసుకుంటుంది. తర్వాత Kotha మెనూ బార్‌లో లేదా గడియారం పక్కన ఉంటుంది, మాటలు స్క్రీన్ పైన కనిపిస్తాయి, కంప్యూటర్‌తో పాటు తెరుచుకోగలదు.
డెస్క్‌టాప్ యాప్ Windows, Mac లో తానే అప్‌డేట్ అవుతుంది. Linux లో కూడా తానే రాస్తుంది, కోడ్ MIT లైసెన్స్ కింద తెరిచి ఉంది.
Mac, Windows, Linux కోసం మొదటి డెస్క్‌టాప్ యాప్. మైక్‌ను ఎక్కడికైనా లాగవచ్చు.
బెంగాలీ వాక్యంలోని ఇంగ్లిష్ పదాలు ఇంగ్లిష్‌లోనే వస్తాయి, బాంగ్లిష్ జనం రాసినట్లే వస్తుంది.
ప్రతి భాషకు దాని గుర్తులు ఉంటాయి, Kotha మీ దేశ ప్రధాన భాషలో మొదలవుతుంది, షార్ట్‌కట్‌లు మౌస్ లేకుండా పనిచేస్తాయి.
Chrome ఎక్స్‌టెన్షన్: మైక్‌పై క్లిక్ చేసి, మాట్లాడండి, మీ మాటలు టైప్ అవుతాయి.

kn
ನೀವು Kotha ಅನ್ನು ಎಲ್ಲಿ ಬಳಸುತ್ತೀರಿ ಎಂದು ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಕಾಣುವ ಸಮಸ್ಯೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.
ಆ್ಯಪ್
ವಿಸ್ತರಣೆ
ಮೊದಲು ಇವನ್ನು ಪ್ರಯತ್ನಿಸಿ
ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಲು ಯಾವುದಾದರೂ ವೆಬ್‌ಸೈಟ್ ತೆರೆಯಿರಿ. ನಿಮ್ಮನ್ನು ಕೇಳಲು Kotha ಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು.
Kotha ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ. Chrome ನಲ್ಲಿ ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ.
ಆ್ಯಪ್‌ನಲ್ಲಿ *Settings…* ಮತ್ತು *Permissions* ತೆರೆಯಿರಿ. ಅಲ್ಲಿ ಎಲ್ಲದಕ್ಕೂ ಹಸಿರು ಗುರುತು ಇರಬೇಕು.
ಇನ್ನೂ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲವೇ?
ಏನಾಗುತ್ತದೆ ಎಂದು ನಮಗೆ ತಿಳಿಸಿ. ಪ್ರತಿ ವರದಿಯನ್ನು ಓದಿ ಇಮೇಲ್ ಮೂಲಕ ಉತ್ತರಿಸುತ್ತೇವೆ.
{D}: Kotha ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಿ
ಸ್ಥಾಪನೆ ಮತ್ತು ತೆರೆಯುವುದು
ಕೇಳುವುದು
ಬರೆಯುವುದು
ಶಾರ್ಟ್‌ಕಟ್ ಮತ್ತು ಅಪ್‌ಡೇಟ್‌ಗಳು
Mac ಗೆ Kotha ಪರಿಶೀಲಿಸಲು ಆಗಲಿಲ್ಲ
ಆ್ಯಪ್‌ಗೆ ಬೆಂಬಲವಿಲ್ಲ ಎಂದು Mac ಹೇಳುತ್ತದೆ
ನಿಮ್ಮ ಬಳಿ ಬೇರೆ ಚಿಪ್‌ನ ಫೈಲ್ ಇದೆ. Apple ಮೆನುವಿನ *About This Mac* ನಲ್ಲಿ ಚಿಪ್ ನೋಡಿ, ಸರಿಯಾದ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.
ತೆರೆದ ನಂತರ Kotha ಸಿಗುತ್ತಿಲ್ಲ
ಅದು Dock ನಲ್ಲಿ ಅಲ್ಲ, ಮೇಲಿನ ಮೆನು ಬಾರ್‌ನಲ್ಲಿ ಇರುತ್ತದೆ. ಕ್ಯಾಮೆರಾ ನಾಚ್ ಅದನ್ನು ಮುಚ್ಚಿದರೆ, *Applications* ನಿಂದ Kotha ಮತ್ತೆ ತೆರೆಯಿರಿ.
Kotha ಕೇಳಲು ಬಳಸುವ Chrome ಅನ್ನು Mac ಮುಚ್ಚುತ್ತದೆ. *System Settings*, *General*, *Login Items & Extensions* ತೆರೆದು, *App Background Activity* ಅಡಿಯಲ್ಲಿ *Google Chrome* ಆನ್ ಮಾಡಿ.
Google Chrome ಅಥವಾ Microsoft Edge ಸ್ಥಾಪಿಸಿ. Safari, Chromium ಮತ್ತು Flatpak ನ Chrome ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ.
*System Settings*, *Privacy & Security*, *Microphone* ತೆರೆದು Kotha ಆನ್ ಮಾಡಿ. ನಂತರ Kotha ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ.
ಮೈಕ್ ಅನ್ನು ಮತ್ತೆ ಜೋಡಿಸಿ. ಸೌಂಡ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಸರಿಯಾದ ಮೈಕ್ ಆಯ್ಕೆಯಾಗಿರಬೇಕು ಮತ್ತು ಮ್ಯೂಟ್ ಆಗಿರಬಾರದು.
Zoom, Meet, Teams ಅಥವಾ OBS ನಂತಹ ಕರೆ ಮತ್ತು ರೆಕಾರ್ಡರ್‌ಗಳನ್ನು ಮುಚ್ಚಿ, Kotha ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ.
ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ. ಅದು ಸರಿಯಿದ್ದರೆ VPN ಆಫ್ ಮಾಡಿ ಅಥವಾ ಬೇರೆ ನೆಟ್‌ವರ್ಕ್ ಪ್ರಯತ್ನಿಸಿ: ಕೆಲವು ಕಚೇರಿ ಮತ್ತು ಶಾಲೆಗಳು ಧ್ವನಿ ಸೇವೆಯನ್ನು ತಡೆಯುತ್ತವೆ.
ಇದು ಹೆಚ್ಚಾಗಿ ಕಚೇರಿ ಅಥವಾ ಶಾಲೆ ನಿರ್ವಹಿಸುವ ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ ಆಗುತ್ತದೆ. Chrome ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ಅನುಮತಿ ನೀಡುವಂತೆ ಹೊಣೆಗಾರರನ್ನು ಕೇಳಿ.
ಕಂಪ್ಯೂಟರ್ ರೀಸ್ಟಾರ್ಟ್ ಮಾಡಿ. ಹಾಗೆಯೇ ಇದ್ದರೆ Chrome ತೆರೆದು, ಅಪ್‌ಡೇಟ್ ಮುಗಿದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
ಒಂದು ನಿಮಿಷ ಪದಗಳಿಲ್ಲದಿದ್ದರೆ Kotha ಮೈಕ್ ಆಫ್ ಮಾಡುತ್ತದೆ. ಶಾರ್ಟ್‌ಕಟ್‌ನಿಂದ ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ.
ಹಸಿರು ಪಟ್ಟಿಗಳು ಚಲಿಸುತ್ತಿಲ್ಲ
ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಅನಿಮೇಷನ್ ಆಫ್ ಆಗಿದೆ. ಉಳಿದೆಲ್ಲವೂ ಎಂದಿನಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.
Kotha ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ *Settings…*, *Permissions* ತೆರೆಯಿರಿ. ಬರೆಯುವುದರ ಪಕ್ಕ *Allow* ಒತ್ತಿ. Mac ಪಟ್ಟಿಯಲ್ಲಿ Kotha ಈಗಾಗಲೇ ಆನ್ ಇದ್ದರೆ, ಅಲ್ಲಿಂದ ತೆಗೆದು ಮತ್ತೆ ಅನುಮತಿಸಿ.
ಮೊದಲು ಭಾಷೆ ಪರಿಶೀಲಿಸಿ. ನಂತರ ಮೈಕ್ ಹತ್ತಿರ, ಸಾಮಾನ್ಯ ವೇಗದಲ್ಲಿ ಪೂರ್ಣ ವಾಕ್ಯಗಳನ್ನು ಮಾತನಾಡಿ. ಹೆಸರು ಮತ್ತು ಅಂಕಿಗಳು ಹೆಚ್ಚು ತಪ್ಪಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಮತ್ತೆ ಓದಿ.
ಬಹುಶಃ ಬೇರೆ ಆ್ಯಪ್ ಅದೇ ಕೀಲಿಗಳನ್ನು ಬಳಸುತ್ತಿದೆ. Kotha ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ, *Settings…* ತೆರೆದು, ಶಾರ್ಟ್‌ಕಟ್ ಪಕ್ಕ *Change* ಒತ್ತಿ ಬೇರೆಯದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.
Kotha ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ, *About* ಆಯ್ಕೆ ಮಾಡಿ *Check for updates* ಒತ್ತಿ. ಆಗದಿದ್ದರೆ ಹೊಸ ಆವೃತ್ತಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಹಳೆಯದರ ಮೇಲೆ ಸ್ಥಾಪಿಸಿ. ನಿಮ್ಮ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಉಳಿಯುತ್ತವೆ.
ಪಾವತಿಸಿದ ಪ್ರಮಾಣಪತ್ರವಿಲ್ಲದ ಪ್ರತಿ ಆ್ಯಪ್ ಅನ್ನು ಈ Windows ತಡೆಯುತ್ತದೆ, ಒಂದನ್ನು ಮಾತ್ರ ಅನುಮತಿಸಲು ಆಗುವುದಿಲ್ಲ. ರಕ್ಷಣೆ ಆನ್ ಇರಲಿ, Chrome ಗಾಗಿ ಇರುವ Kotha ಬಳಸಿ.
ಆಂಟಿವೈರಸ್ ಫೈಲ್ ತೆಗೆದುಹಾಕುತ್ತದೆ
ಫೈಲ್ ಅನ್ನು kotha.softnove.com ನಿಂದ ಪಡೆದಿದ್ದೀರಾ ಎಂದು ನೋಡಿ. ಆಂಟಿವೈರಸ್ ಆಫ್ ಮಾಡಬೇಡಿ. ನಮಗೆ ತಿಳಿಸಿ, ಅಲ್ಲಿಯವರೆಗೆ Chrome ಗಾಗಿ ಇರುವ Kotha ಬಳಸಿ.
ಅದು ಗಡಿಯಾರದ ಪಕ್ಕ ಇರುತ್ತದೆ. ಅಡಗಿದ ಐಕಾನ್‌ಗಳನ್ನು ನೋಡಲು ಅಲ್ಲಿನ *^* ಬಾಣವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ, ಅಥವಾ Start ಮೆನುವಿನಿಂದ Kotha ಮತ್ತೆ ತೆರೆಯಿರಿ.
*Settings*, *Privacy & security*, *Microphone* ತೆರೆದು *Microphone access* ಮತ್ತು *Let desktop apps access your microphone* ಆನ್ ಮಾಡಿ.
ಮೊದಲು ಪಠ್ಯದಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ, ಕರ್ಸರ್ ಅಲ್ಲಿ ಮಿನುಗಬೇಕು. ಒಂದೇ ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ ಹೀಗಾದರೆ, ಅದು ನಿರ್ವಾಹಕರಾಗಿ ಚಾಲನೆಯಲ್ಲಿರಬಹುದು. ಅದನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ತೆರೆಯಿರಿ.
ಕೀಬೋರ್ಡ್ ಬದಲಿಸಲು Windows {Alt} {Shift} ಬಳಸಬಹುದು.
.deb ಫೈಲ್ ತೆರೆಯುತ್ತಿಲ್ಲ
ಫೈಲ್ ಇರುವ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಟರ್ಮಿನಲ್ ತೆರೆದು ~sudo apt install ./Kotha-linux.deb~ ಚಲಾಯಿಸಿ. ಇದು 64-ಬಿಟ್ Intel ಅಥವಾ AMD ಕಂಪ್ಯೂಟರ್‌ನ Ubuntu, Debian ಮತ್ತು Mint ಗಾಗಿ.
*AppIndicator and KStatusNotifierItem Support* ವಿಸ್ತರಣೆ ಸೇರಿಸುವವರೆಗೆ ಕೆಲವು ಡೆಸ್ಕ್‌ಟಾಪ್‌ಗಳು ಅದನ್ನು ಅಡಗಿಸುತ್ತವೆ. ಆ್ಯಪ್ ಮೆನುವಿನಿಂದ Kotha ಮತ್ತೆ ತೆರೆದರೆ ಅದರ ವಿಂಡೋ ಕಾಣುತ್ತದೆ.
ನೀವು ನಿರಾಕರಿಸಿದ್ದರೆ, Kotha ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ, ಅದು ಇನ್ನೊಮ್ಮೆ ಕೇಳುತ್ತದೆ.
ನಿಮ್ಮ ಡೆಸ್ಕ್‌ಟಾಪ್ Kotha ಗೆ ಬರೆಯಲು ಬಿಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪದಗಳನ್ನು {Ctrl} {V} ನಿಂದ ಅಂಟಿಸಿ. ಹಳೆಯ ಸಿಸ್ಟಂಗಳಲ್ಲಿ (X11) ~xdotool~ ಸ್ಥಾಪಿತವಾಗಿದೆಯೇ ನೋಡಿ.
ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಏನೂ ಬರುತ್ತಿಲ್ಲ
ಟರ್ಮಿನಲ್‌ಗಳು {Ctrl} {V} ನಿಂದ ಅಂಟಿಸುವುದಿಲ್ಲ. ಪಠ್ಯ ಸಂಪಾದಕದಲ್ಲಿ ಮಾತನಾಡಿ ನಕಲಿಸಿ.
ಹೊಸ ಸಿಸ್ಟಂಗಳಲ್ಲಿ (Wayland), ಕೀಬೋರ್ಡ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ~kotha-desktop --toggle~ ಚಲಾಯಿಸುವ ಶಾರ್ಟ್‌ಕಟ್ ಸೇರಿಸಿ. ಪಟ್ಟಿಯ *Stop* ಬಟನ್ ಸಹ ಕೆಲಸ ಮಾಡುತ್ತದೆ.
ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುತ್ತದೆ
ಕೇಳುವುದು ನಿಮ್ಮದೇ ಸಿಸ್ಟಂ, ಏಕೆಂದರೆ ನಿರ್ವಾಹಕರು ಮಾತ್ರ ಆ್ಯಪ್ ಸ್ಥಾಪಿಸಬಹುದು. Kotha ಗೆ ಪಾಸ್‌ವರ್ಡ್ ಕಾಣುವುದಿಲ್ಲ.
ಮೊದಲು *kotha.zip* ಅನ್ನು ಅನ್‌ಜಿಪ್ ಮಾಡಿ. ನಂತರ *Load unpacked* ಮತ್ತು *manifest.json* ಫೈಲ್ ಇರುವ ಫೋಲ್ಡರ್ ಆಯ್ಕೆ ಮಾಡಿ.
Kotha ಕಾಣೆಯಾಗಿದೆ ಅಥವಾ ಆಫ್ ಆಗಿದೆ
~chrome://extensions~ ತೆರೆದು *Developer mode* ಆನ್ ಇರಿಸಿ. ಫೋಲ್ಡರ್ ಸ್ಥಳಾಂತರವಾಗಿದ್ದರೆ ಅಥವಾ ಅಳಿಸಿದ್ದರೆ, ಮತ್ತೆ ಅನ್‌ಜಿಪ್ ಮಾಡಿ *Load unpacked* ಆಯ್ಕೆ ಮಾಡಿ.
ವಿಸ್ತರಣೆ ತಾನಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗುವುದಿಲ್ಲ. ಹೊಸ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವುದನ್ನು ಬದಲಿಸಿ, ~chrome://extensions~ ನಲ್ಲಿ Kotha ಕಾರ್ಡ್‌ನ ರೀಲೋಡ್ ಬಟನ್ ಒತ್ತಿ.
ಪಠ್ಯ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಮೈಕ್ ಕಾಣುತ್ತಿಲ್ಲ
ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ. ಪಾಸ್‌ವರ್ಡ್ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ ಮತ್ತು Chrome ನ ಸ್ವಂತ ಪುಟಗಳಲ್ಲಿ ಮೈಕ್ ಎಂದಿಗೂ ಬರುವುದಿಲ್ಲ.
ಮೈಕ್ ಏನನ್ನೋ ಮುಚ್ಚುತ್ತದೆ
ಅದನ್ನು ಬೇರೆ ಕಡೆಗೆ ಎಳೆಯಿರಿ. Kotha ಪ್ರತಿ ಸೈಟ್‌ನಲ್ಲಿ ಜಾಗವನ್ನು ನೆನಪಿಡುತ್ತದೆ.
ಪಟ್ಟಿಯಲ್ಲಿ *Allow microphone* ಒತ್ತಿ *Allow* ಆಯ್ಕೆ ಮಾಡಿ. Chrome ಕೇಳದಿದ್ದರೆ ~chrome://settings/content/microphone~ ತೆರೆದು ನಿರ್ಬಂಧಿತ ಪಟ್ಟಿಯಿಂದ Kotha ತೆಗೆದುಹಾಕಿ.
Google Chrome ಬಳಸಿ. Brave ಮತ್ತು ಇತರ ಕೆಲವು ಬ್ರೌಸರ್‌ಗಳಲ್ಲಿ ಅದರ ಧ್ವನಿ ಸೇವೆ ಇಲ್ಲ.
ಟ್ಯಾಬ್ ಬದಲಿಸಿದಾಗ ನಿಲ್ಲುತ್ತದೆ
ನಿಮಗೆ ಕಾಣದ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಮೈಕ್ ಎಂದಿಗೂ ಆನ್ ಇರಬಾರದೆಂದು ಬೇಕೆಂದೇ ಹೀಗೆ ಮಾಡಲಾಗಿದೆ. ವಿಂಡೋ ಬದಲಿಸುತ್ತಾ ಮಾತನಾಡಲು ಡೆಸ್ಕ್‌ಟಾಪ್ ಆ್ಯಪ್ ಬಳಸಿ.
ವಿಸ್ತರಣೆಯು Google Docs ನಲ್ಲಿ ಬರೆಯಲಾರದು. *Copy* ಒತ್ತಿ ಅಂಟಿಸಿ, ಅಥವಾ ಡೆಸ್ಕ್‌ಟಾಪ್ ಆ್ಯಪ್ ಬಳಸಿ.
{Ctrl} ಎರಡು ಬಾರಿ ಪಠ್ಯ ಪೆಟ್ಟಿಗೆಯೊಳಗೆ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಇನ್ನೊಂದು ಶಾರ್ಟ್‌ಕಟ್ ಅನ್ನು ~chrome://extensions/shortcuts~ ನಲ್ಲಿ ಹೊಂದಿಸಿ.
ಏನು ಸರಿಯಿಲ್ಲ ಎಂದು ತಿಳಿಸಿ, ನಾವು ಸರಿಪಡಿಸುತ್ತೇವೆ. ಖಾತೆ ಬೇಕಿಲ್ಲ. ಇಮೇಲ್ ಮೂಲಕ, ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ಕೆಲಸದ ದಿನದಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇವೆ.
ನೀವು Kotha ಎಲ್ಲಿ ಬಳಸುತ್ತೀರಿ?
ಆಯ್ಕೆ ಮಾಡಿ
ಸಮಸ್ಯೆ ಏನು?
ಸ್ಥಾಪನೆಯಾಗುತ್ತಿಲ್ಲ ಅಥವಾ ತೆರೆಯುತ್ತಿಲ್ಲ
ನನ್ನನ್ನು ಕೇಳುತ್ತಿಲ್ಲ
ತಾನಾಗಿಯೇ ನಿಲ್ಲುತ್ತದೆ
ಪದಗಳು ನನ್ನ ಪ್ರೋಗ್ರಾಂಗೆ ಬರುತ್ತಿಲ್ಲ
ಪದಗಳು ಅಥವಾ ಚಿಹ್ನೆಗಳು ತಪ್ಪಾಗಿವೆ
ಶಾರ್ಟ್‌ಕಟ್ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ
ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತಿಲ್ಲ
ಬೇರೆ ಏನಾದರೂ
Kotha ವಿವರಗಳು (ಇದ್ದರೆ)
ಆ್ಯಪ್‌ನಲ್ಲಿ *Help* ತೆರೆದು, *Copy details* ಒತ್ತಿ ಇಲ್ಲಿ ಅಂಟಿಸಿ. ಅದರಲ್ಲಿ Kotha ಮತ್ತು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನ ಆವೃತ್ತಿ ಇರುತ್ತದೆ, ನೀವು ಹೇಳಿದ್ದು ಯಾವುದೂ ಇರುವುದಿಲ್ಲ.
ನೀವು ಏನು ಮಾಡಿದಿರಿ, ಏನಾಯಿತು?
ವರದಿ ಕಳುಹಿಸಿ
ವಿಮರ್ಶೆ ಬರೆಯಿರಿ
ಯಾವುದು ಚೆನ್ನಾಗಿದೆ, ಯಾವುದು ಇಲ್ಲ ಎಂದು ತಿಳಿಸಿ. ಖಾತೆ ಬೇಕಿಲ್ಲ, ನಿಮ್ಮ ಇಮೇಲ್ ಅನ್ನು ಎಂದಿಗೂ ತೋರಿಸುವುದಿಲ್ಲ.
Kotha ನಿಮಗೆ ಹೇಗಿದೆ?
5 ರಲ್ಲಿ {N}
ನನ್ನ ಹೆಸರು ಮತ್ತು ವಿಮರ್ಶೆಯನ್ನು ಈ ಸೈಟ್‌ನಲ್ಲಿ ತೋರಿಸಬಹುದು.
ನಿಮ್ಮ ವಿಮರ್ಶೆ
ವಿಮರ್ಶೆ ಕಳುಹಿಸಿ
ಮಾತನಾಡಿ ಟೈಪ್ ಮಾಡುವುದು ಹೇಗೆ
ಮಾತನಾಡಿ ಬರೆಯಲು ಮೂರು ಉಚಿತ ದಾರಿಗಳು: Google Docs ನಲ್ಲಿ, Kotha ದಿಂದ ಯಾವುದೇ ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ, ಮತ್ತು Android ಫೋನ್‌ನಲ್ಲಿ.
Google Docs ನಲ್ಲಿ
Chrome ನಲ್ಲಿ docs.google.com ನ ಒಂದು ದಾಖಲೆ ತೆರೆಯಿರಿ.
*Tools*, ನಂತರ *Voice typing* ಆಯ್ಕೆ ಮಾಡಿ, ಅಥವಾ {Ctrl} {Shift} {S} ಒತ್ತಿ.
ಮೈಕ್ ಮೇಲೆ ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ, ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಮಾತನಾಡಿ.
ಇದು Google Docs ನಲ್ಲಿ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಚಾಟ್ ಅಥವಾ ಇಮೇಲ್‌ನಲ್ಲಿ ಬಳಸಲು ಪಠ್ಯವನ್ನು ನಕಲಿಸಿ.
ಯಾವುದೇ ಪಠ್ಯ ಪೆಟ್ಟಿಗೆ ಅಥವಾ ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ
Kotha ಉಚಿತ. ಅದರ Chrome ವಿಸ್ತರಣೆ ನಿಮ್ಮ ಪಠ್ಯ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಮೈಕ್ ತೋರಿಸುತ್ತದೆ, ಅದರ ಆ್ಯಪ್ ಕಂಪ್ಯೂಟರ್‌ನ ಪ್ರತಿ ಪ್ರೋಗ್ರಾಂನಲ್ಲಿ ಬರೆಯುತ್ತದೆ.
Android ಫೋನ್‌ನಲ್ಲಿ
ಫೋನ್‌ನಲ್ಲಿ Gboard ಇಲ್ಲದಿದ್ದರೆ Google Play ನಿಂದ ಸ್ಥಾಪಿಸಿ, ನಿಮ್ಮ ಕೀಬೋರ್ಡ್ ಆಗಿ ಮಾಡಿ.
Gboard ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ *Languages* ತೆರೆದು ನಿಮ್ಮ ಭಾಷೆ ಸೇರಿಸಿ.
ಯಾವುದಾದರೂ ಆ್ಯಪ್ ತೆರೆದು, ಕೀಬೋರ್ಡ್‌ನಲ್ಲಿ ಆ ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ, ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ.
ಕೆಲಸ ಮಾಡದಿದ್ದರೆ
ಬ್ರೌಸರ್ ಅಥವಾ ಆ್ಯಪ್‌ಗೆ ಮೈಕ್ ಅನುಮತಿ ಇದೆಯೇ, ಬೇರೆ ಪ್ರೋಗ್ರಾಂ ಅದನ್ನು ಬಳಸುತ್ತಿಲ್ಲವೇ ಎಂದು ನೋಡಿ.
ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆ ನೀವು ಮಾತನಾಡುವ ಭಾಷೆಯೇ ಎಂದು ನೋಡಿ.
ಮೈಕ್ ಹತ್ತಿರ ಪೂರ್ಣ ವಾಕ್ಯಗಳನ್ನು ಮಾತನಾಡಿ, ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.
ಕಳುಹಿಸುವ ಮೊದಲು ಒಮ್ಮೆ ಓದಿ. ಹೆಸರು ಮತ್ತು ಅಂಕಿಗಳು ಹೆಚ್ಚು ತಪ್ಪಾಗುತ್ತವೆ.
ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…
ಸಂದೇಶ ತಲುಪಿದೆ. ಧನ್ಯವಾದಗಳು!
ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ಪರಿಶೀಲಿಸಿ, ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
ಸಂದೇಶ ತಲುಪಿತೇ ಎಂದು ತಿಳಿಯಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ನಮಗೆ ಇಮೇಲ್ ಮಾಡಿ.
Kotha ದ ಎಲ್ಲ ಆವೃತ್ತಿಗಳು, ಹೊಸದು ಮೊದಲು.
ಆಟೋ-ಫಾಲ್‌ಬ್ಯಾಕ್‌ನೊಂದಿಗೆ Gemini 3.5 Flash Lite ಗೆ ಅಪ್‌ಗ್ರೇಡ್ ಮಾಡಲಾಗಿದೆ, ಅಪ್‌ಡೇಟ್ 403 ದೋಷ ಸರಿಪಡಿಸಲಾಗಿದೆ ಮತ್ತು 1-ಕ್ಲಿಕ್ ದೋಷ ವರದಿ ಸೇರಿಸಲಾಗಿದೆ.
Google Speech ನಲ್ಲಿ Send/Enter ಮತ್ತು Stop ಧ್ವನಿ ಆಜ್ಞೆಗಳ ಗುರುತಿಸುವಿಕೆ ಸುಧಾರಿಸಿದೆ, ವಿರಾಮ ಚಿಹ್ನೆಗಳ ನಂತರವೂ ನಿಖರವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.
ಹ್ಯಾಂಡ್ಸ್-ಫ್ರೀ ವೇಕ್ ವರ್ಡ್ ಸ್ಟ್ಯಾಂಡ್‌ಬೈ ಸೇರಿಸಲಾಗಿದೆ: Alt+Space ಒತ್ತದೆ ಪ್ರಾರಂಭಿಸಲು “Hey Kotha” ಅಥವಾ “Kotha on” ಎಂದು, ನಿಲ್ಲಿಸಲು “Kotha off” ಅಥವಾ “Kotha stop” ಎಂದು ಹೇಳಿ.
ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ರಿಫ್ರೆಶ್ ಬಟನ್‌ನೊಂದಿಗೆ ಪ್ರತ್ಯೇಕ ಸಾಫ್ಟ್‌ವೇರ್ ಅಪ್‌ಡೇಟ್ ಕಾರ್ಡ್, ಮೆನು ಬಾರ್ ಚೆಕ್, ಪ್ರತಿ 6 ಗಂಟೆಗೊಮ್ಮೆ ಆಟೋ-ಚೆಕ್ ಮತ್ತು 1-ಕ್ಲಿಕ್ ಇನ್‌ಸ್ಟಾಲರ್ ಡೌನ್‌ಲೋಡ್ ಹಾಗೂ ಓಪನ್ ಸೇರಿಸಲಾಗಿದೆ.
ಹಳೆಯ ಆವೃತ್ತಿಗಳಿಂದ ಸುಗಮ ಆಟೋ-ಅಪ್‌ಡೇಟ್‌ಗಾಗಿ ಸರಿಯಾಗಿ ಸಹಿ ಮಾಡಿದ macOS ಬಿಲ್ಡ್‌ಗಳು, macOS ನಲ್ಲಿ ಸಂಪೂರ್ಣ ಬಾರ್ಡರ್-ರಹಿತ ಫ್ಲೋಟಿಂಗ್ ಮೈಕ್ ಬಾರ್ ಮತ್ತು ಅಂತರ್ನಿರ್ಮಿತ ಅಪ್‌ಡೇಟ್ ಚೆಕರ್.
Rust ನಲ್ಲಿ ನೇಟಿವ್ ಆಗಿ ಮರುನಿರ್ಮಿಸಲಾಗಿದೆ (5 MB, 24 MB RAM): ಧ್ವನಿ ಆದೇಶಗಳು (Kotha stop, Kotha open, Send now, Undo last), 11 ಭಾಷೆಗಳ ಆ್ಯಪ್ ಇಂಟರ್‌ಫೇಸ್, 100+ ಭಾಷೆಗಳಿಗೆ ಐಚ್ಛಿಕ ಉಚಿತ Groq/Gemini AI ಮತ್ತು ಡೆಸ್ಕ್‌ಟಾಪ್ ಹಾಗೂ Chrome ನಲ್ಲಿ 4,208 ಇಂಗ್ಲಿಷ್ ಪದಗಳು.
ಇನ್ನು ಮೌನವಾಗಿ ಸ್ಥಗಿತಗೊಳ್ಳುವುದಿಲ್ಲ: Chrome ಧ್ವನಿ ಕೇಳಿಯೂ ಪದಗಳನ್ನು ಕಳುಹಿಸದಿದ್ದರೆ Kotha ತಾನಾಗಿಯೇ ಮರುಪ್ರಾರಂಭವಾಗುತ್ತದೆ ಮತ್ತು 3 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.
ಪಟ್ಟಿ ನಿಮ್ಮ ಧ್ವನಿಯೊಂದಿಗೆ ಚಲಿಸುತ್ತದೆ, Esc ನಿಲ್ಲಿಸುತ್ತದೆ, ಶಾರ್ಟ್‌ಕಟ್ ಅನ್ನು ನೀವೇ ಆಯ್ಕೆ ಮಾಡುತ್ತೀರಿ. ಪ್ರತಿ ಸಾಧನಕ್ಕೂ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಸಹಾಯವಿದೆ.
Mac Chrome ಮುಚ್ಚಿದರೂ ಇಂಟರ್ನೆಟ್ ಸ್ವಲ್ಪ ಹೊತ್ತು ಹೋದರೂ Kotha ಈಗ ಮಧ್ಯದಲ್ಲಿ ನಿಲ್ಲುವುದಿಲ್ಲ. ಆ್ಯಪ್‌ನಲ್ಲಿ ಸೆಟ್ಟಿಂಗ್, ಸಹಾಯ ಮತ್ತು ಆವೃತ್ತಿಯ ವಿಂಡೋ ಇದೆ.
ಒಂದೇ ವಿಂಡೋ ಅನುಮತಿಗಳನ್ನು ಪಡೆಯುತ್ತದೆ. ನಂತರ Kotha ಮೆನು ಬಾರ್‌ನಲ್ಲಿ ಅಥವಾ ಗಡಿಯಾರದ ಪಕ್ಕ ಇರುತ್ತದೆ, ಪದಗಳು ಪರದೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕಾಣುತ್ತವೆ, ಕಂಪ್ಯೂಟರ್ ಜೊತೆಗೇ ತೆರೆಯಬಹುದು.
ಡೆಸ್ಕ್‌ಟಾಪ್ ಆ್ಯಪ್ Windows ಮತ್ತು Mac ನಲ್ಲಿ ತಾನಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತದೆ. Linux ನಲ್ಲೂ ತಾನಾಗಿ ಬರೆಯುತ್ತದೆ, ಕೋಡ್ MIT ಪರವಾನಗಿಯಡಿ ಮುಕ್ತವಾಗಿದೆ.
Mac, Windows ಮತ್ತು Linux ಗಾಗಿ ಮೊದಲ ಡೆಸ್ಕ್‌ಟಾಪ್ ಆ್ಯಪ್. ಮೈಕ್ ಅನ್ನು ಎಲ್ಲಿಗಾದರೂ ಎಳೆಯಬಹುದು.
ಬಂಗಾಳಿ ವಾಕ್ಯದಲ್ಲಿನ ಇಂಗ್ಲಿಷ್ ಪದಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲೇ ಬರುತ್ತವೆ, ಬಾಂಗ್ಲಿಷ್ ಜನರು ಬರೆಯುವಂತೆಯೇ ಬರುತ್ತದೆ.
ಪ್ರತಿ ಭಾಷೆಗೂ ಅದರದೇ ಚಿಹ್ನೆಗಳಿವೆ, Kotha ನಿಮ್ಮ ದೇಶದ ಮುಖ್ಯ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ, ಶಾರ್ಟ್‌ಕಟ್‌ಗಳು ಮೌಸ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.
Chrome ವಿಸ್ತರಣೆ: ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ, ಮಾತನಾಡಿ, ನಿಮ್ಮ ಪದಗಳು ಟೈಪ್ ಆಗುತ್ತವೆ.

ml
നിങ്ങൾ Kotha എവിടെ ഉപയോഗിക്കുന്നു എന്ന് തിരഞ്ഞെടുക്കുക, പിന്നെ കാണുന്ന പ്രശ്നം തിരഞ്ഞെടുക്കുക.
ആപ്പ്
എക്സ്റ്റൻഷൻ
ആദ്യം ഇവ പരീക്ഷിക്കുക
ഇന്റർനെറ്റ് നോക്കാൻ ഏതെങ്കിലും വെബ്സൈറ്റ് തുറക്കുക. നിങ്ങളെ കേൾക്കാൻ Kotha-യ്ക്ക് ഇന്റർനെറ്റ് വേണം.
Kotha അടച്ച് വീണ്ടും തുറക്കുക. Chrome-ൽ പേജ് പുതുക്കുക.
ആപ്പിൽ *Settings…*, *Permissions* എന്നിവ തുറക്കുക. അവിടെ എല്ലാറ്റിനും പച്ച അടയാളം വേണം.
ഇപ്പോഴും പ്രവർത്തിക്കുന്നില്ലേ?
എന്താണ് സംഭവിക്കുന്നതെന്ന് പറയുക. ഓരോ റിപ്പോർട്ടും വായിച്ച് ഇമെയിലിൽ മറുപടി നൽകുന്നു.
{D}: Kotha പ്രശ്നങ്ങൾ പരിഹരിക്കാം
ഇൻസ്റ്റാൾ ചെയ്യലും തുറക്കലും
കേൾക്കൽ
എഴുത്ത്
ഷോർട്ട്കട്ടും അപ്ഡേറ്റുകളും
Mac-ന് Kotha പരിശോധിക്കാനായില്ല
ആപ്പിന് പിന്തുണയില്ലെന്ന് Mac പറയുന്നു
നിങ്ങളുടെ പക്കൽ മറ്റേ ചിപ്പിന്റെ ഫയലാണ്. Apple മെനുവിലെ *About This Mac* വഴി ചിപ്പ് നോക്കി ശരിയായ ഫയൽ ഡൗൺലോഡ് ചെയ്യുക.
തുറന്ന ശേഷം Kotha കാണുന്നില്ല
അത് Dock-ൽ അല്ല, മുകളിലെ മെനു ബാറിലാണ്. ക്യാമറ നോച്ച് മറച്ചാൽ *Applications* വഴി Kotha വീണ്ടും തുറക്കുക.
Kotha കേൾക്കാൻ ഉപയോഗിക്കുന്ന Chrome Mac അടയ്ക്കുന്നു. *System Settings*, *General*, *Login Items & Extensions* തുറന്ന് *App Background Activity* എന്നതിനു കീഴിൽ *Google Chrome* ഓണാക്കുക.
Google Chrome അല്ലെങ്കിൽ Microsoft Edge ഇൻസ്റ്റാൾ ചെയ്യുക. Safari, Chromium, Flatpak-ലെ Chrome എന്നിവ പ്രവർത്തിക്കില്ല.
*System Settings*, *Privacy & Security*, *Microphone* തുറന്ന് Kotha ഓണാക്കുക. പിന്നെ Kotha അടച്ച് വീണ്ടും തുറക്കുക.
മൈക്ക് വീണ്ടും ബന്ധിപ്പിക്കുക. സൗണ്ട് ക്രമീകരണത്തിൽ ശരിയായ മൈക്ക് തിരഞ്ഞെടുത്തിരിക്കണം, മ്യൂട്ട് ആയിരിക്കരുത്.
Zoom, Meet, Teams, OBS പോലുള്ള കോളുകളും റെക്കോർഡറുകളും അടച്ച് Kotha വീണ്ടും തുടങ്ങുക.
ഇന്റർനെറ്റ് നോക്കുക. അത് പ്രവർത്തിക്കുന്നുണ്ടെങ്കിൽ VPN ഓഫാക്കുക, അല്ലെങ്കിൽ മറ്റൊരു നെറ്റ്‌വർക്ക് പരീക്ഷിക്കുക: ചില ഓഫീസുകളും സ്കൂളുകളും സംഭാഷണ സേവനം തടയുന്നു.
ഓഫീസോ സ്കൂളോ നിയന്ത്രിക്കുന്ന കമ്പ്യൂട്ടറുകളിലാണ് ഇത് കൂടുതലും. Chrome-ൽ സംഭാഷണം തിരിച്ചറിയൽ അനുവദിക്കാൻ ചുമതലക്കാരോട് പറയുക.
കമ്പ്യൂട്ടർ റീസ്റ്റാർട്ട് ചെയ്യുക. മാറ്റമില്ലെങ്കിൽ Chrome തുറന്ന്, അപ്ഡേറ്റ് കഴിഞ്ഞ ശേഷം വീണ്ടും ശ്രമിക്കുക.
ഒരു മിനിറ്റ് വാക്കുകളില്ലെങ്കിൽ Kotha മൈക്ക് ഓഫാക്കും. ഷോർട്ട്കട്ട് ഉപയോഗിച്ച് വീണ്ടും തുടങ്ങുക.
പച്ച ബാറുകൾ അനങ്ങുന്നില്ല
നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ ആനിമേഷൻ ഓഫാണ്. ബാക്കിയെല്ലാം പതിവുപോലെ പ്രവർത്തിക്കും.
Kotha ഐക്കണിൽ ക്ലിക്ക് ചെയ്ത് *Settings…*, *Permissions* തുറക്കുക. എഴുത്തിനടുത്തുള്ള *Allow* അമർത്തുക. Mac പട്ടികയിൽ Kotha നേരത്തേ ഓണാണെങ്കിൽ, അവിടെ നിന്ന് നീക്കി വീണ്ടും അനുവദിക്കുക.
ആദ്യം ഭാഷ നോക്കുക. പിന്നെ മൈക്കിനടുത്ത്, സാധാരണ വേഗത്തിൽ മുഴുവൻ വാക്യങ്ങൾ പറയുക. പേരുകളും അക്കങ്ങളുമാണ് കൂടുതൽ തെറ്റുന്നത്, അതിനാൽ വീണ്ടും വായിക്കുക.
മറ്റൊരു ആപ്പ് അതേ കീകൾ ഉപയോഗിക്കുന്നുണ്ടാകാം. Kotha ഐക്കണിൽ ക്ലിക്ക് ചെയ്ത്, *Settings…* തുറന്ന്, ഷോർട്ട്കട്ടിനടുത്തുള്ള *Change* അമർത്തി വേറെ തിരഞ്ഞെടുക്കുക.
Kotha ഐക്കണിൽ ക്ലിക്ക് ചെയ്ത്, *About* തിരഞ്ഞെടുത്ത് *Check for updates* അമർത്തുക. പറ്റിയില്ലെങ്കിൽ പുതിയ പതിപ്പ് ഡൗൺലോഡ് ചെയ്ത് പഴയതിനു മുകളിൽ ഇൻസ്റ്റാൾ ചെയ്യുക. ക്രമീകരണങ്ങൾ അതേപടി നിൽക്കും.
പണമടച്ച സർട്ടിഫിക്കറ്റ് ഇല്ലാത്ത എല്ലാ ആപ്പും ഈ Windows തടയുന്നു, ഒന്നു മാത്രം അനുവദിക്കാനാവില്ല. ആ സംരക്ഷണം ഓണായിത്തന്നെ വച്ച് Chrome-നുള്ള Kotha ഉപയോഗിക്കുക.
ആന്റിവൈറസ് ഫയൽ നീക്കുന്നു
ഫയൽ kotha.softnove.com-ൽ നിന്നാണെന്ന് ഉറപ്പാക്കുക. ആന്റിവൈറസ് ഓഫാക്കരുത്. ഞങ്ങളെ അറിയിക്കുക, അതുവരെ Chrome-നുള്ള Kotha ഉപയോഗിക്കുക.
അത് ക്ലോക്കിനടുത്താണ്. മറഞ്ഞ ഐക്കണുകൾ കാണാൻ അവിടത്തെ *^* അമ്പടയാളത്തിൽ ക്ലിക്ക് ചെയ്യുക, അല്ലെങ്കിൽ Start മെനുവിൽ നിന്ന് Kotha വീണ്ടും തുറക്കുക.
*Settings*, *Privacy & security*, *Microphone* തുറന്ന് *Microphone access*, *Let desktop apps access your microphone* എന്നിവ ഓണാക്കുക.
ആദ്യം എഴുത്തിനുള്ളിൽ ക്ലിക്ക് ചെയ്യുക, കഴ്സർ അവിടെ മിന്നണം. ഒരു പ്രോഗ്രാമിൽ മാത്രമാണെങ്കിൽ, അത് അഡ്മിനിസ്ട്രേറ്ററായി ഓടുന്നുണ്ടാകാം. സാധാരണ രീതിയിൽ തുറക്കുക.
കീബോർഡ് മാറ്റാൻ Windows {Alt} {Shift} ഉപയോഗിച്ചേക്കാം.
.deb ഫയൽ തുറക്കുന്നില്ല
ഫയലുള്ള ഫോൾഡറിൽ ടെർമിനൽ തുറന്ന് ~sudo apt install ./Kotha-linux.deb~ പ്രവർത്തിപ്പിക്കുക. ഇത് 64-ബിറ്റ് Intel അല്ലെങ്കിൽ AMD കമ്പ്യൂട്ടറിലെ Ubuntu, Debian, Mint എന്നിവയ്ക്കുള്ളതാണ്.
*AppIndicator and KStatusNotifierItem Support* എക്സ്റ്റൻഷൻ ചേർക്കുന്നതുവരെ ചില ഡെസ്ക്ടോപ്പുകൾ അത് മറയ്ക്കും. ആപ്പ് മെനുവിൽ നിന്ന് Kotha വീണ്ടും തുറന്നാൽ അതിന്റെ വിൻഡോ കാണാം.
നിങ്ങൾ നിരസിച്ചെങ്കിൽ, Kotha അടച്ച് വീണ്ടും തുറക്കുക, ഒരിക്കൽക്കൂടി ചോദിക്കും.
നിങ്ങളുടെ ഡെസ്ക്ടോപ്പ് Kotha-യെ എഴുതാൻ അനുവദിക്കുന്നില്ല, അതിനാൽ വാക്കുകൾ {Ctrl} {V} കൊണ്ട് ഒട്ടിക്കുക. പഴയ സിസ്റ്റങ്ങളിൽ (X11) ~xdotool~ ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ടോ എന്ന് നോക്കുക.
ടെർമിനലിൽ ഒന്നും വരുന്നില്ല
ടെർമിനലുകൾ {Ctrl} {V} കൊണ്ട് ഒട്ടിക്കില്ല. ടെക്സ്റ്റ് എഡിറ്ററിൽ പറഞ്ഞ് പകർത്തുക.
പുതിയ സിസ്റ്റങ്ങളിൽ (Wayland), കീബോർഡ് ക്രമീകരണത്തിൽ ~kotha-desktop --toggle~ പ്രവർത്തിപ്പിക്കുന്ന ഷോർട്ട്കട്ട് ചേർക്കുക. ബാറിലെ *Stop* ബട്ടണും പ്രവർത്തിക്കും.
അപ്ഡേറ്റിന് പാസ്‌വേഡ് ചോദിക്കുന്നു
നിങ്ങളുടെ സിസ്റ്റം തന്നെയാണ് ചോദിക്കുന്നത്, കാരണം അഡ്മിനിസ്ട്രേറ്റർക്കു മാത്രമേ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാനാകൂ. Kotha പാസ്‌വേഡ് കാണുന്നില്ല.
ആദ്യം *kotha.zip* അൺസിപ്പ് ചെയ്യുക. പിന്നെ *Load unpacked*, *manifest.json* ഫയലുള്ള ഫോൾഡർ എന്നിവ തിരഞ്ഞെടുക്കുക.
Kotha കാണാനില്ല അല്ലെങ്കിൽ ഓഫാണ്
~chrome://extensions~ തുറന്ന് *Developer mode* ഓണായി വയ്ക്കുക. ഫോൾഡർ മാറ്റുകയോ മായ്ക്കുകയോ ചെയ്തെങ്കിൽ, വീണ്ടും അൺസിപ്പ് ചെയ്ത് *Load unpacked* തിരഞ്ഞെടുക്കുക.
എക്സ്റ്റൻഷൻ സ്വയം അപ്ഡേറ്റ് ആകില്ല. പുതിയ ഫയൽ ഡൗൺലോഡ് ചെയ്ത്, ഫോൾഡറിലുള്ളത് മാറ്റി, ~chrome://extensions~ എന്നതിലെ Kotha കാർഡിൽ റീലോഡ് ബട്ടൺ അമർത്തുക.
ടെക്സ്റ്റ് ബോക്സിൽ മൈക്ക് വരുന്നില്ല
പേജ് പുതുക്കുക. പാസ്‌വേഡ് ബോക്സുകളിലും Chrome-ന്റെ സ്വന്തം പേജുകളിലും മൈക്ക് ഒരിക്കലും വരില്ല.
മൈക്ക് എന്തോ മറയ്ക്കുന്നു
മറ്റൊരിടത്തേക്ക് വലിച്ചിടുക. ഓരോ സൈറ്റിലും Kotha സ്ഥാനം ഓർക്കും.
ബാറിലെ *Allow microphone* അമർത്തി *Allow* തിരഞ്ഞെടുക്കുക. Chrome ചോദിക്കുന്നില്ലെങ്കിൽ ~chrome://settings/content/microphone~ തുറന്ന് തടഞ്ഞ പട്ടികയിൽ നിന്ന് Kotha നീക്കുക.
Google Chrome ഉപയോഗിക്കുക. Brave-ലും മറ്റു ചില ബ്രൗസറുകളിലും അതിന്റെ സംഭാഷണ സേവനമില്ല.
ടാബ് മാറ്റുമ്പോൾ നിൽക്കുന്നു
നിങ്ങൾ കാണാത്ത ടാബിൽ മൈക്ക് ഒരിക്കലും ഓണായിരിക്കാതിരിക്കാൻ മനഃപൂർവം ചെയ്തതാണ്. വിൻഡോകൾ മാറിക്കൊണ്ട് സംസാരിക്കാൻ ഡെസ്ക്ടോപ്പ് ആപ്പ് ഉപയോഗിക്കുക.
എക്സ്റ്റൻഷന് Google Docs-ൽ എഴുതാനാവില്ല. *Copy* അമർത്തി ഒട്ടിക്കുക, അല്ലെങ്കിൽ ഡെസ്ക്ടോപ്പ് ആപ്പ് ഉപയോഗിക്കുക.
{Ctrl} രണ്ടുതവണ എന്നത് ടെക്സ്റ്റ് ബോക്സിനുള്ളിൽ മാത്രമേ പ്രവർത്തിക്കൂ. മറ്റേ ഷോർട്ട്കട്ട് ~chrome://extensions/shortcuts~ എന്നതിൽ സജ്ജമാക്കുക.
എന്താണ് കുഴപ്പമെന്ന് പറയുക, ഞങ്ങൾ ശരിയാക്കാം. അക്കൗണ്ട് വേണ്ട. ഇമെയിലിൽ, സാധാരണ ഒരു പ്രവൃത്തിദിവസത്തിനകം മറുപടി നൽകും.
നിങ്ങൾ Kotha എവിടെ ഉപയോഗിക്കുന്നു?
തിരഞ്ഞെടുക്കുക
എന്താണ് പ്രശ്നം?
ഇൻസ്റ്റാൾ ആകുന്നില്ല അല്ലെങ്കിൽ തുറക്കുന്നില്ല
എന്നെ കേൾക്കുന്നില്ല
തനിയെ നിൽക്കുന്നു
വാക്കുകൾ എന്റെ പ്രോഗ്രാമിൽ എത്തുന്നില്ല
വാക്കുകളോ ചിഹ്നങ്ങളോ തെറ്റാണ്
ഷോർട്ട്കട്ട് പ്രവർത്തിക്കുന്നില്ല
അപ്ഡേറ്റ് ആകുന്നില്ല
മറ്റെന്തെങ്കിലും
Kotha വിവരങ്ങൾ (ഉണ്ടെങ്കിൽ)
ആപ്പിൽ *Help* തുറന്ന്, *Copy details* അമർത്തി ഇവിടെ ഒട്ടിക്കുക. അതിൽ Kotha-യുടെയും കമ്പ്യൂട്ടറിന്റെയും പതിപ്പുണ്ട്, നിങ്ങൾ പറഞ്ഞതൊന്നുമില്ല.
നിങ്ങൾ എന്തു ചെയ്തു, എന്തു സംഭവിച്ചു?
റിപ്പോർട്ട് അയയ്ക്കുക
അവലോകനം എഴുതുക
എന്താണ് നല്ലത്, എന്തല്ല എന്ന് പറയുക. അക്കൗണ്ട് വേണ്ട, നിങ്ങളുടെ ഇമെയിൽ ഒരിക്കലും കാണിക്കില്ല.
Kotha എങ്ങനെയുണ്ട്?
5-ൽ {N}
എന്റെ പേരും അവലോകനവും ഈ സൈറ്റിൽ കാണിക്കാം.
നിങ്ങളുടെ അവലോകനം
അവലോകനം അയയ്ക്കുക
സംസാരിച്ച് ടൈപ്പ് ചെയ്യുന്നത് എങ്ങനെ
സംസാരിച്ച് എഴുതാൻ മൂന്ന് സൗജന്യ വഴികൾ: Google Docs-ൽ, Kotha ഉപയോഗിച്ച് ഏതു പ്രോഗ്രാമിലും, Android ഫോണിൽ.
Google Docs-ൽ
Chrome-ൽ docs.google.com എന്നതിലെ ഒരു ഡോക്യുമെന്റ് തുറക്കുക.
*Tools*, പിന്നെ *Voice typing* തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ {Ctrl} {Shift} {S} അമർത്തുക.
മൈക്കിനു മുകളിൽ നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുത്ത്, മൈക്കിൽ ക്ലിക്ക് ചെയ്ത് സംസാരിക്കുക.
ഇത് Google Docs-ൽ മാത്രമേ പ്രവർത്തിക്കൂ. ചാറ്റിലോ ഇമെയിലിലോ ഉപയോഗിക്കാൻ എഴുത്ത് പകർത്തുക.
ഏതു ടെക്സ്റ്റ് ബോക്സിലും പ്രോഗ്രാമിലും
Kotha സൗജന്യമാണ്. അതിന്റെ Chrome എക്സ്റ്റൻഷൻ നിങ്ങളുടെ ടെക്സ്റ്റ് ബോക്സിൽ മൈക്ക് കാണിക്കുന്നു, ആപ്പ് കമ്പ്യൂട്ടറിലെ എല്ലാ പ്രോഗ്രാമിലും എഴുതുന്നു.
Android ഫോണിൽ
ഫോണിൽ Gboard ഇല്ലെങ്കിൽ Google Play-ൽ നിന്ന് ഇൻസ്റ്റാൾ ചെയ്ത് നിങ്ങളുടെ കീബോർഡാക്കുക.
Gboard ക്രമീകരണത്തിൽ *Languages* തുറന്ന് നിങ്ങളുടെ ഭാഷ ചേർക്കുക.
ഏതെങ്കിലും ആപ്പ് തുറന്ന്, കീബോർഡിൽ ആ ഭാഷ തിരഞ്ഞെടുത്ത്, മൈക്ക് അമർത്തി സംസാരിക്കുക.
പ്രവർത്തിക്കുന്നില്ലെങ്കിൽ
ബ്രൗസറിനോ ആപ്പിനോ മൈക്ക് അനുമതിയുണ്ടെന്നും മറ്റൊരു പ്രോഗ്രാം അത് ഉപയോഗിക്കുന്നില്ലെന്നും നോക്കുക.
തിരഞ്ഞെടുത്ത ഭാഷ നിങ്ങൾ സംസാരിക്കുന്നതു തന്നെയാണോ എന്ന് നോക്കുക.
മൈക്കിനടുത്ത് മുഴുവൻ വാക്യങ്ങൾ പറയുക, ഇന്റർനെറ്റും നോക്കുക.
അയയ്ക്കുന്നതിനു മുമ്പ് ഒരിക്കൽ വായിക്കുക. പേരുകളും അക്കങ്ങളുമാണ് കൂടുതൽ തെറ്റുന്നത്.
അയയ്ക്കുന്നു…
സന്ദേശം കിട്ടി. നന്ദി!
അയയ്ക്കാനായില്ല. ഇമെയിൽ വിലാസം നോക്കി അൽപസമയം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.
സന്ദേശം എത്തിയോ എന്ന് ഉറപ്പില്ല. ഇന്റർനെറ്റ് നോക്കുക, അല്ലെങ്കിൽ ഞങ്ങൾക്ക് ഇമെയിൽ അയയ്ക്കുക.
Kotha-യുടെ എല്ലാ പതിപ്പുകളും, പുതിയത് ആദ്യം.
ഓട്ടോ-ഫോൾബാക്കോടെ Gemini 3.5 Flash Lite-ലേക്ക് അപ്‌ഗ്രേഡ് ചെയ്തു, അപ്‌ഡേറ്റ് 403 പിശക് പരിഹരിച്ചു, 1-ക്ലിക്ക് എറർ റിപ്പോർട്ടിംഗ് ചേർത്തു.
Google Speech-ൽ Send/Enter, Stop വോയ്‌സ് കമാൻഡുകളുടെ കൃത്യത മെച്ചപ്പെടുത്തി, ചിഹ്നങ്ങൾക്ക് ശേഷവും ശരിയായി പ്രവർത്തിക്കും.
ഹാൻഡ്സ്-ഫ്രീ വേക്ക് വേർഡ് സ്റ്റാൻഡ്ബൈ ചേർത്തു: Alt+Space അമർത്താതെ തുടങ്ങാൻ “Hey Kotha” അല്ലെങ്കിൽ “Kotha on” എന്നും, നിർത്താൻ “Kotha off” അല്ലെങ്കിൽ “Kotha stop” എന്നും പറയുക.
സെറ്റിംഗ്സിൽ റിഫ്രഷ് ബട്ടണുള്ള പ്രത്യേക സോഫ്റ്റ്‌വെയർ അപ്‌ഡേറ്റ് കാർഡ്, മെനു ബാർ പരിശോധന, 6 മണിക്കൂർ ഇടവിട്ടുള്ള ഓട്ടോ-ചെക്ക്, 1-ക്ലിക്ക് ഡൗൺലോഡും ഓപ്പണും ചേർത്തു.
പഴയ പതിപ്പുകളിൽ നിന്ന് തടസ്സമില്ലാതെ ഓട്ടോ-അപ്‌ഡേറ്റ് ചെയ്യാൻ ശരിയായി സൈൻ ചെയ്ത macOS ബിൽഡുകൾ, macOS-ൽ പൂർണ്ണമായും ബോർഡറില്ലാത്ത ഫ്ലോട്ടിംഗ് മൈക്ക് ബാർ, ബിൽറ്റ്-ഇൻ അപ്‌ഡേറ്റ് ചെക്കർ.
Rust-ൽ നേറ്റീവായി പുനർനിർമ്മിച്ചു (5 MB, 24 MB RAM): വോയ്സ് കമാൻഡുകൾ (Kotha stop, Kotha open, Send now, Undo last), 11 ഭാഷകളിലെ ആപ്പ് ഇന്റർഫേസ്, 100+ ഭാഷകൾക്കായി ഓപ്ഷണൽ സൗജന്യ Groq/Gemini AI, ഡെസ്ക്ടോപ്പിലും Chrome-ലും 4,208 ഇംഗ്ലീഷ് വാക്കുകൾ.
ഇനി നിശബ്ദമായി സ്തംഭിക്കില്ല: Chrome ശബ്ദം കേട്ടിട്ടും വാക്കുകൾ തിരികെ നൽകുന്നില്ലെങ്കിൽ Kotha സ്വയം വീണ്ടെടുക്കുകയും 3 സെക്കൻഡിനുള്ളിൽ കൃത്യമായി നിർത്തുകയും ചെയ്യും.
ബാർ നിങ്ങളുടെ ശബ്ദത്തിനൊപ്പം അനങ്ങുന്നു, Esc നിർത്തുന്നു, ഷോർട്ട്കട്ട് നിങ്ങൾ തന്നെ തിരഞ്ഞെടുക്കുന്നു. ഓരോ ഉപകരണത്തിനും വെബ്സൈറ്റിൽ സഹായമുണ്ട്.
Mac Chrome അടച്ചാലും ഇന്റർനെറ്റ് അൽപനേരം പോയാലും Kotha ഇനി പാതിവഴിയിൽ നിൽക്കില്ല. ആപ്പിൽ ക്രമീകരണം, സഹായം, പതിപ്പ് എന്നിവയ്ക്ക് വിൻഡോയുണ്ട്.
ഒരൊറ്റ വിൻഡോ അനുമതികൾ വാങ്ങുന്നു. പിന്നെ Kotha മെനു ബാറിലോ ക്ലോക്കിനടുത്തോ കാത്തിരിക്കും, വാക്കുകൾ സ്ക്രീനിനു മുകളിൽ കാണും, കമ്പ്യൂട്ടറിനൊപ്പം തുറക്കാനും കഴിയും.
ഡെസ്ക്ടോപ്പ് ആപ്പ് Windows-ലും Mac-ലും സ്വയം അപ്ഡേറ്റ് ആകുന്നു. Linux-ലും സ്വയം എഴുതുന്നു, കോഡ് MIT ലൈസൻസിൽ തുറന്നതാണ്.
Mac, Windows, Linux എന്നിവയ്ക്കുള്ള ആദ്യ ഡെസ്ക്ടോപ്പ് ആപ്പ്. മൈക്ക് എവിടേക്കും വലിക്കാം.
ബംഗാളി വാക്യത്തിലെ ഇംഗ്ലീഷ് വാക്കുകൾ ഇംഗ്ലീഷിൽ തന്നെ വരുന്നു, ബാംഗ്ലിഷ് ആളുകൾ എഴുതുന്നതുപോലെയും.
ഓരോ ഭാഷയ്ക്കും അതിന്റെ ചിഹ്നങ്ങളുണ്ട്, Kotha നിങ്ങളുടെ രാജ്യത്തെ പ്രധാന ഭാഷയിൽ തുടങ്ങുന്നു, ഷോർട്ട്കട്ടുകൾ മൗസില്ലാതെ പ്രവർത്തിക്കുന്നു.
Chrome എക്സ്റ്റൻഷൻ: മൈക്കിൽ ക്ലിക്ക് ചെയ്ത് സംസാരിക്കുക, നിങ്ങളുടെ വാക്കുകൾ ടൈപ്പ് ആകും.

si
ඔබ Kotha භාවිත කරන තැන තෝරන්න, ඉන්පසු ඔබට පෙනෙන ගැටලුව තෝරන්න.
යෙදුම
දිගුව
මුලින් මේවා උත්සාහ කරන්න
අන්තර්ජාලය බලන්න ඕනෑම වෙබ් අඩවියක් විවෘත කරන්න. ඔබට සවන් දෙන්න Kotha ට අන්තර්ජාලය අවශ්‍යයි.
Kotha වසා නැවත විවෘත කරන්න. Chrome හි පිටුව නැවුම් කරන්න.
යෙදුමේ *Settings…* සහ *Permissions* විවෘත කරන්න. එහි සියල්ලට කොළ පාට ලකුණක් තිබිය යුතුයි.
තවමත් ක්‍රියා නොකරයිද?
සිදුවන දේ අපට කියන්න. අපි සෑම වාර්තාවක්ම කියවා විද්‍යුත් තැපෑලෙන් පිළිතුරු දෙනවා.
{D}: Kotha ගැටලු විසඳන්න
ස්ථාපනය සහ විවෘත කිරීම
සවන් දීම
ලිවීම
කෙටිමඟ සහ යාවත්කාලීන
Mac හට Kotha තහවුරු කළ නොහැකි විය
යෙදුමට සහාය නැති බව Mac කියයි
ඔබ ළඟ ඇත්තේ අනෙක් චිපයේ ගොනුවයි. Apple මෙනුවේ *About This Mac* හි චිපය බලා නිවැරදි ගොනුව බාගන්න.
විවෘත කළ පසු Kotha හමු නොවේ
එය Dock හි නොව, ඉහළ මෙනු තීරුවේ ඇත. කැමරා කැපුම එය වසන්නේ නම්, *Applications* වෙතින් Kotha නැවත විවෘත කරන්න.
Kotha සවන් දෙන Chrome එක Mac වසා දමයි. *System Settings*, *General*, *Login Items & Extensions* විවෘත කර, *App Background Activity* යටතේ *Google Chrome* සක්‍රිය කරන්න.
Google Chrome හෝ Microsoft Edge ස්ථාපනය කරන්න. Safari, Chromium සහ Flatpak හි Chrome ක්‍රියා නොකරයි.
*System Settings*, *Privacy & Security*, *Microphone* විවෘත කර Kotha සක්‍රිය කරන්න. ඉන්පසු Kotha වසා නැවත විවෘත කරන්න.
මයික්‍රෆෝනය නැවත සම්බන්ධ කරන්න. ශබ්ද සැකසීම්වල නිවැරදි මයික්‍රෆෝනය තෝරා තිබිය යුතු අතර නිහඬ කර නොතිබිය යුතුයි.
Zoom, Meet, Teams හෝ OBS වැනි ඇමතුම් සහ පටිගත කිරීම් වසා, Kotha නැවත අරඹන්න.
අන්තර්ජාලය බලන්න. එය ක්‍රියා කරන්නේ නම්, VPN අක්‍රිය කරන්න හෝ වෙනත් ජාලයක් උත්සාහ කරන්න: සමහර කාර්යාල සහ පාසල් කථන සේවාව අවහිර කරයි.
මෙය බොහෝ විට සිදු වන්නේ කාර්යාලයක් හෝ පාසලක් පාලනය කරන පරිගණකවලයි. Chrome හි කථන හඳුනාගැනීමට ඉඩ දෙන ලෙස භාරකරුගෙන් ඉල්ලන්න.
පරිගණකය නැවත අරඹන්න. වෙනසක් නැත්නම් Chrome විවෘත කර, යාවත්කාලීනය අවසන් වූ පසු නැවත උත්සාහ කරන්න.
විනාඩියක් වචන නැති වූ විට Kotha මයික්‍රෆෝනය අක්‍රිය කරයි. කෙටිමඟින් නැවත අරඹන්න.
කොළ පාට තීරු චලනය නොවේ
ඔබේ පරිගණකයේ සජීවන අක්‍රියයි. අනෙක් සියල්ල සාමාන්‍ය පරිදි ක්‍රියා කරයි.
Kotha අයිකනය ක්ලික් කර *Settings…*, *Permissions* විවෘත කරන්න. ලිවීම අසල *Allow* ඔබන්න. Mac ලැයිස්තුවේ Kotha දැනටමත් සක්‍රිය නම්, එතැනින් ඉවත් කර නැවත ඉඩ දෙන්න.
මුලින් භාෂාව බලන්න. ඉන්පසු මයික්‍රෆෝනය ළඟ, සාමාන්‍ය වේගයෙන් සම්පූර්ණ වාක්‍ය කියන්න. නම් සහ අංක වැඩිපුරම වරදින නිසා නැවත කියවන්න.
වෙනත් යෙදුමක් එම යතුරුම භාවිත කරනවා විය හැකියි. Kotha අයිකනය ක්ලික් කර, *Settings…* විවෘත කර, කෙටිමඟ අසල *Change* ඔබා වෙනත් යතුරු තෝරන්න.
Kotha අයිකනය ක්ලික් කර, *About* තෝරා *Check for updates* ඔබන්න. නොහැකි නම් අලුත්ම අනුවාදය බාගෙන පරණ එක මත ස්ථාපනය කරන්න. ඔබේ සැකසීම් එලෙසම පවතී.
ගෙවූ සහතිකයක් නැති සෑම යෙදුමක්ම මෙම Windows අවහිර කරන අතර, එකකට පමණක් ඉඩ දිය නොහැක. එම ආරක්ෂාව සක්‍රියව තබා Chrome සඳහා වන Kotha භාවිත කරන්න.
ප්‍රතිවෛරසය ගොනුව ඉවත් කරයි
ගොනුව kotha.softnove.com වෙතින් ගත් බව තහවුරු කරගන්න. ප්‍රතිවෛරසය අක්‍රිය කරන්න එපා. අපට දන්වා, එතෙක් Chrome සඳහා වන Kotha භාවිත කරන්න.
එය ඔරලෝසුව අසල ඇත. සැඟවුණු අයිකන බලන්න එහි *^* ඊතලය ක්ලික් කරන්න, නැත්නම් Start මෙනුවෙන් Kotha නැවත විවෘත කරන්න.
*Settings*, *Privacy & security*, *Microphone* විවෘත කර *Microphone access* සහ *Let desktop apps access your microphone* සක්‍රිය කරන්න.
මුලින් පෙළ තුළ ක්ලික් කරන්න, කර්සරය එහි දැල්විය යුතුයි. එක වැඩසටහනක පමණක් මෙසේ නම්, එය පරිපාලක ලෙස ධාවනය වෙනවා විය හැකියි. එය සාමාන්‍ය ලෙස විවෘත කරන්න.
යතුරුපුවරුව මාරු කරන්න Windows {Alt} {Shift} භාවිත කළ හැකියි.
.deb ගොනුව විවෘත නොවේ
ගොනුව ඇති ෆෝල්ඩරයේ ටර්මිනලයක් විවෘත කර ~sudo apt install ./Kotha-linux.deb~ ධාවනය කරන්න. මෙය 64-bit Intel හෝ AMD පරිගණකවල Ubuntu, Debian සහ Mint සඳහායි.
*AppIndicator and KStatusNotifierItem Support* දිගුව එක් කරන තුරු සමහර ඩෙස්ක්ටොප් එය සඟවයි. යෙදුම් මෙනුවෙන් Kotha නැවත විවෘත කළ විට එහි කවුළුව පෙනේ.
ඔබ ප්‍රතික්ෂේප කළා නම්, Kotha වසා නැවත විවෘත කරන්න, එය තවත් වරක් අසයි.
ඔබේ ඩෙස්ක්ටොප් Kotha ට ලිවීමට ඉඩ නොදෙන නිසා, වචන {Ctrl} {V} මගින් අලවන්න. පැරණි පද්ධතිවල (X11) ~xdotool~ ස්ථාපනය කර ඇත්දැයි බලන්න.
ටර්මිනලයේ කිසිවක් නොපෙනේ
ටර්මිනල {Ctrl} {V} මගින් අලවන්නේ නැත. පෙළ සංස්කාරකයක කියා පිටපත් කරන්න.
නව පද්ධතිවල (Wayland), යතුරුපුවරු සැකසීම්වල ~kotha-desktop --toggle~ ධාවනය කරන කෙටිමඟක් එක් කරන්න. තීරුවේ *Stop* බොත්තමද ක්‍රියා කරයි.
යාවත්කාලීන කරන්න මගේ මුරපදය අසයි
අසන්නේ ඔබේම පද්ධතියයි, මන්ද යෙදුම් ස්ථාපනය කළ හැක්කේ පරිපාලකයෙකුට පමණයි. Kotha මුරපදය දකින්නේ නැත.
මුලින් *kotha.zip* දිගහරින්න. ඉන්පසු *Load unpacked* සහ *manifest.json* ගොනුව ඇති ෆෝල්ඩරය තෝරන්න.
Kotha අතුරුදන් වී හෝ අක්‍රිය වී ඇත
~chrome://extensions~ විවෘත කර *Developer mode* සක්‍රියව තබන්න. ෆෝල්ඩරය ගෙන ගොස් හෝ මකා ඇත්නම්, නැවත දිගහැර *Load unpacked* තෝරන්න.
දිගුව තනිවම යාවත්කාලීන නොවේ. නව ගොනුව බාගෙන, ෆෝල්ඩරයේ ඇති දේ මාරු කර, ~chrome://extensions~ හි Kotha කාඩ්පතේ නැවත පූරණය බොත්තම ඔබන්න.
පෙළ කොටුවේ මයික්‍රෆෝනය නොපෙනේ
පිටුව නැවුම් කරන්න. මුරපද කොටුවල සහ Chrome හි තමන්ගේම පිටුවල මයික්‍රෆෝනය කිසිදා නොපෙනේ.
මයික්‍රෆෝනය යමක් වසයි
එය වෙනත් තැනකට ඇදගෙන යන්න. Kotha සෑම අඩවියකම තැන මතක තබාගනී.
තීරුවේ *Allow microphone* ඔබා *Allow* තෝරන්න. Chrome නොඅසන්නේ නම්, ~chrome://settings/content/microphone~ විවෘත කර අවහිර ලැයිස්තුවෙන් Kotha ඉවත් කරන්න.
Google Chrome භාවිත කරන්න. Brave සහ තවත් බ්‍රවුසර කිහිපයක එහි කථන සේවාව නැත.
ටැබය මාරු කළ විට නවතී
ඔබට නොපෙනෙන ටැබයක මයික්‍රෆෝනය කිසිදා සක්‍රියව නොතිබෙන්න මෙය හිතාමතා කළ දෙයක්. කවුළු මාරු කරමින් කතා කරන්න පරිගණක යෙදුම භාවිත කරන්න.
දිගුවකට Google Docs හි ලිවිය නොහැක. *Copy* ඔබා අලවන්න, නැත්නම් පරිගණක යෙදුම භාවිත කරන්න.
{Ctrl} දෙවරක් ක්‍රියා කරන්නේ පෙළ කොටුවක් තුළ පමණයි. අනෙක් කෙටිමඟ ~chrome://extensions/shortcuts~ හි සකසන්න.
වැරදි දේ අපට කියන්න, අපි නිවැරදි කරන්නම්. ගිණුමක් අවශ්‍ය නැත. අපි විද්‍යුත් තැපෑලෙන්, සාමාන්‍යයෙන් වැඩ කරන දිනක් ඇතුළත පිළිතුරු දෙනවා.
ඔබ Kotha භාවිත කරන්නේ කොහේද?
තෝරන්න
ගැටලුව කුමක්ද?
ස්ථාපනය හෝ විවෘත නොවේ
මට සවන් නොදෙයි
තනිවම නවතී
වචන මගේ වැඩසටහනට නොපැමිණේ
වචන හෝ ලකුණු වැරදියි
කෙටිමඟ ක්‍රියා නොකරයි
යාවත්කාලීන නොවේ
වෙනත් දෙයක්
Kotha විස්තර (ඇත්නම්)
යෙදුමේ *Help* විවෘත කර, *Copy details* ඔබා මෙහි අලවන්න. එහි Kotha සහ ඔබේ පරිගණකයේ අනුවාදය ඇත, ඔබ කී කිසිවක් නැත.
ඔබ කළේ කුමක්ද, සිදු වූයේ කුමක්ද?
වාර්තාව යවන්න
සමාලෝචනයක් ලියන්න
හොඳ දේ සහ හොඳ නැති දේ කියන්න. ගිණුමක් අවශ්‍ය නැත, ඔබේ විද්‍යුත් තැපෑල අපි කිසිදා පෙන්වන්නේ නැත.
Kotha ඔබට කොහොමද?
5න් {N}
මගේ නම සහ සමාලෝචනය මෙම අඩවියේ පෙන්විය හැකියි.
ඔබේ සමාලෝචනය
සමාලෝචනය යවන්න
කතා කර ටයිප් කරන්නේ කෙසේද
කතා කර ලියන්න නොමිලේ ක්‍රම තුනක්: Google Docs හි, Kotha සමඟ ඕනෑම වැඩසටහනක, සහ Android දුරකථනයක.
Google Docs හි
Chrome හි docs.google.com වෙත ගොස් ලේඛනයක් විවෘත කරන්න.
*Tools*, ඉන්පසු *Voice typing* තෝරන්න, නැත්නම් {Ctrl} {Shift} {S} ඔබන්න.
මයික්‍රෆෝනයට ඉහළින් ඔබේ භාෂාව තෝරා, මයික්‍රෆෝනය ක්ලික් කර කතා කරන්න.
මෙය ක්‍රියා කරන්නේ Google Docs හි පමණයි. චැට් එකක හෝ විද්‍යුත් තැපෑලක භාවිත කරන්න පෙළ පිටපත් කරන්න.
ඕනෑම පෙළ කොටුවක හෝ වැඩසටහනක
Kotha නොමිලේ. එහි Chrome දිගුව ඔබේ පෙළ කොටුවේ මයික්‍රෆෝනයක් පෙන්වයි, එහි යෙදුම පරිගණකයේ සෑම වැඩසටහනකම ලියයි.
Android දුරකථනයක
දුරකථනයේ Gboard නැත්නම් Google Play වෙතින් ස්ථාපනය කර, ඔබේ යතුරුපුවරුව කරගන්න.
Gboard සැකසීම්වල *Languages* විවෘත කර ඔබේ භාෂාව එක් කරන්න.
ඕනෑම යෙදුමක් විවෘත කර, යතුරුපුවරුවේ එම භාෂාව තෝරා, මයික්‍රෆෝනය ඔබා කතා කරන්න.
ක්‍රියා නොකරන්නේ නම්
බ්‍රවුසරයට හෝ යෙදුමට මයික්‍රෆෝන අවසරය ඇති බවත්, වෙනත් වැඩසටහනක් එය භාවිත නොකරන බවත් බලන්න.
තේරූ භාෂාව ඔබ කතා කරන භාෂාවදැයි බලන්න.
මයික්‍රෆෝනය ළඟ සම්පූර්ණ වාක්‍ය කියන්න, අන්තර්ජාලයත් බලන්න.
යවන්න පෙර එක් වරක් කියවන්න. නම් සහ අංක වැඩිපුරම වරදියි.
යවමින්…
පණිවිඩය ලැබුණා. ස්තුතියි!
යැවිය නොහැකි විය. ඔබේ විද්‍යුත් තැපැල් ලිපිනය බලා ටික වේලාවකින් නැවත උත්සාහ කරන්න.
පණිවිඩය ලැබුණාදැයි තහවුරු නොවීය. අන්තර්ජාලය බලන්න, නැත්නම් අපට විද්‍යුත් තැපෑලක් එවන්න.
Kotha හි සියලු අනුවාද, අලුත්ම එක මුලින්.
අත්-රහිත Wake Word Standby එක් කරන ලදී: Alt+Space නොඔබා ආරම්භ කිරීමට “Hey Kotha” හෝ “Kotha on” කියන්න, නවතා දැමීමට “Kotha off” හෝ “Kotha stop” කියන්න.
ස්වයංක්‍රීය විකල්ප සමඟ Gemini 3.5 Flash Lite වෙත යාවත්කාලීන කළා, 403 යාවත්කාලීන දෝෂය විසඳා 1-ක්ලික් දෝෂ වාර්තාකරණය එක් කළා.
Google Speech හි Send/Enter සහ Stop හඬ විධාන හඳුනාගැනීම වැඩිදියුණු කළා, විරාම ලකුණු වලින් පසුවද නිවැරදිව ක්‍රියා කරයි.
සැකසුම් තුළ Refresh බොත්තමක් සහිත වෙනම යාවත්කාලීන කාඩ්පතක්, මෙනු තීරුවෙන් පරීක්ෂා කිරීම, පැය 6කට වරක් ස්වයංක්‍රීය පරීක්ෂාව සහ එක් ක්ලික් කිරීමකින් බාගත කර විවෘත කිරීම එක් කරන ලදී.
පැරණි අනුවාදවලින් බාධාවකින් තොරව ස්වයංක්‍රීය යාවත්කාලීන කිරීම සඳහා නිවැරදිව අත්සන් කළ macOS ගොඩනැගීම්, macOS හි සම්පූර්ණයෙන්ම මායිම් රහිත පාවෙන මයික් තීරුව සහ බිල්ට්-ඉන් යාවත්කාලීන පරීක්ෂකය.
Rust වලින් අලුතින් නිර්මාණය කරන ලදී (5 MB, 24 MB RAM): හඬ විධාන (Kotha stop, Kotha open, Send now, Undo last), භාෂා 11 ක අතුරුමුහුණත, භාෂා 100+ සඳහා විකල්ප නොමිලේ Groq/Gemini AI සහ ඩෙස්ක්ටොප් හා Chrome දෙකෙහිම ඉංග්‍රීසි වචන 4,208 ක්.
නිහඬව හිරවීම තවදුරටත් නැත: Chrome හඬ අසා වචන නොඑවන්නේ නම් Kotha ස්වයංක්‍රීයව නැවත ක්‍රියාත්මක වන අතර තත්පර 3 කින් පිරිසිදුව නවතී.
තීරුව ඔබේ හඬ සමඟ චලනය වේ, Esc නවත්වයි, කෙටිමඟ ඔබම තෝරයි. සෑම උපාංගයකටම වෙබ් අඩවියේ උදව් ඇත.
Mac විසින් Chrome වැසුවත් අන්තර්ජාලය මොහොතකට ගියත් Kotha තවදුරටත් අතරමග නවතින්නේ නැත. යෙදුමේ සැකසීම්, උදව් සහ අනුවාදය සඳහා කවුළුවක් ඇත.
එක් කවුළුවක් අවසර සියල්ල ගනී. ඉන්පසු Kotha මෙනු තීරුවේ හෝ ඔරලෝසුව අසල රැඳේ, වචන තිරයේ ඉහළින් පෙනේ, පරිගණකය සමඟම විවෘත විය හැකියි.
පරිගණක යෙදුම Windows සහ Mac හි තනිවම යාවත්කාලීන වේ. Linux හිද තනිවම ලියයි, කේතය MIT බලපත්‍රය යටතේ විවෘතයි.
Mac, Windows සහ Linux සඳහා පළමු පරිගණක යෙදුම. මයික්‍රෆෝනය ඕනෑම තැනකට ඇදගෙන යා හැකියි.
බෙංගාලි වාක්‍යයක ඉංග්‍රීසි වචන ඉංග්‍රීසියෙන්ම ලියැවේ, බංග්ලිෂ් මිනිසුන් ලියන ආකාරයටම ලියැවේ.
සෑම භාෂාවකටම තමන්ගේ ලකුණු ඇත, Kotha ඔබේ රටේ ප්‍රධාන භාෂාවෙන් අරඹයි, කෙටිමං මූසිකය නැතිව ක්‍රියා කරයි.
Chrome දිගුව: මයික්‍රෆෝනය ක්ලික් කර කතා කරන්න, ඔබේ වචන ලියැවේ.
`;

const blocks = TEXTS.trim().split('\n\n').map((block) => block.split('\n'));

/** The English lines, and address → the same lines in that language. */
export const MORE_ENGLISH = blocks[0].slice(1);
export const MORE = Object.fromEntries(blocks.slice(1).map(([code, ...lines]) => [code, lines]));

const place = new Map(MORE_ENGLISH.map((english, i) => [english, i]));
/** The line in that language for its English, or undefined. */
export const more = (lang, english) => MORE[lang][place.get(english)];
