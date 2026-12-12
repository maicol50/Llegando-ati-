(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const screens = {
    home: $("#home-screen"),
    story: $("#story-screen"),
    game: $("#game-screen"),
    choice: $("#choice-screen"),
    petals: $("#petal-screen"),
    challenge: $("#challenge-screen"),
    ending: $("#ending-screen")
  };
  const characters = {
    sawako: { name: "Sawako", image: "./assets/Sawako.webp", other: "Kazehaya", otherImage: "./assets/images.jpg" },
    kazehaya: { name: "Kazehaya", image: "./assets/images.jpg", other: "Sawako", otherImage: "./assets/Sawako.webp" }
  };
  const chapters = [
    {
      title: "El encuentro bajo los cerezos",
      gameTitle: "El camino bajo los cerezos",
      background: "./assets/images (1).jpg",
      sign: "CAMINO<br>AL AULA",
      clue: "Cuaderno",
      clueText: "El cuaderno está cerrado y tiene una esquina doblada. Entre sus páginas sobresale un horario anotado con cuidado; alguien lo dejó junto al sendero y Sawako se aseguró de que no se mojara. El gesto silencioso te recuerda que la amabilidad también empieza antes de que alguien la vea.",
      panels: [
        "La mañana apenas ha calentado el sendero del instituto. La luz se filtra entre las ramas cargadas de flores y tiñe de rosa los charcos de lluvia. Sawako camina despacio, cuidando de no pisar los pétalos que se han quedado junto a sus zapatos.",
        "Al otro lado del patio, varias voces bajan de volumen cuando ella pasa. Su cabello largo y su gesto concentrado parecen severos desde lejos; Sawako nota las miradas, aprieta las correas de su mochila y se pregunta si otra vez habrá hecho algo extraño sin darse cuenta.",
        "Un cuaderno se desliza de una pila junto a la entrada. Sawako se agacha para recogerlo antes de que el viento lo arrastre, alisa con cuidado una esquina doblada y lo deja donde su dueño pueda encontrarlo. No espera que nadie la vea.",
        "Kazehaya ha observado el gesto. Se acerca a una distancia amable, sin invadir su espacio, y la saluda con una sonrisa abierta. Sawako parpadea, sorprendida de que alguien la mire directamente; el saludo parece tan sencillo que por un instante no sabe si está dirigido a ella.",
        "Cuando comprende que Kazehaya espera su respuesta y no se burla, el nudo en sus hombros se afloja. Sawako inclina la cabeza, reúne valor para devolverle el saludo y siente que el rumor que la seguía por el patio ya no ocupa todo el aire."
      ],
      greeting: "Kazehaya te ve devolver el cuaderno y se acerca sin apuro. «Hola, Sawako. Qué mañana tan bonita, ¿verdad?» La brisa mueve las flores sobre sus cabezas; su expresión abierta deja claro que espera conocerte, no juzgarte.",
      prompt: "Kazehaya te ha saludado con calidez. ¿Qué te gustaría responderle?",
      promptAlt: "Sawako parece sorprendida por tu saludo. ¿Cómo le das espacio para responder?",
      options: [
        ["«Gracias por acercarte. Me gustaría hablar contigo otro día también.»", "«Hola, Sawako. Si te parece, podemos conversar cuando tú quieras.»", 3],
        ["«Me pongo nerviosa, pero me alegra que me hayas saludado.»", "«No hace falta que tengas prisa. Me alegra que estemos hablando.»", 3],
        ["«A veces pienso que los demás ya decidieron cómo soy antes de conocerme.»", "«He oído comentarios, pero prefiero descubrir por mí mismo quién eres.»", 2]
      ],
      reply: "«Gracias por decírmelo», responde {other}, con una sonrisa que no exige nada a cambio. Una ráfaga llena el sendero de pétalos; ambos intentan atrapar uno y terminan riéndose de su torpeza.",
      minigame: "petals"
    },
    {
      title: "La voz en el aula",
      gameTitle: "Un momento en el salón",
      background: "./assets/images (2).jpg",
      sign: "SALÓN<br>DE CLASES",
      clue: "Apuntes",
      clueText: "Los apuntes están ordenados por tema y tienen una explicación escrita al margen para quien no entendiera la actividad. No eran una copia escondida: Sawako los preparó para compartirlos. La confusión nació porque nadie le preguntó primero.",
      panels: [
        "La luz de media mañana entra por las ventanas del salón y dibuja rectángulos sobre los pupitres. Entre el ruido de sillas y conversaciones, Sawako guarda sus libros con cuidado y escucha antes de encontrar un momento para intervenir.",
        "Una compañera no entiende las instrucciones de una actividad. Sawako se ofrece a explicarlas, ordena los papeles para que nadie se confunda y habla con paciencia. Cuando termina, recibe un agradecimiento tímido que le ilumina el rostro más que cualquier elogio delante de toda la clase.",
        "Alguien ve los apuntes que Sawako ha dejado en un pupitre y supone que estaba copiando el trabajo ajeno. El comentario se extiende antes de que ella pueda explicarlo; varias miradas se vuelven hacia su mesa y sus dedos se quedan inmóviles sobre la tapa del cuaderno.",
        "Kazehaya percibe su desconcierto, pero no responde por ella. Le acerca los apuntes con un gesto discreto y pregunta qué ocurrió. Ese espacio para hablar —sin poner palabras en su boca— ayuda a Sawako a respirar y ordenar sus pensamientos.",
        "Sawako alza la mirada. La voz le tiembla al principio, aunque cada frase sale más clara: había preparado una explicación para compartirla. El aula se queda en silencio; algunas expresiones cambian cuando los demás se detienen por fin a escuchar."
      ],
      greeting: "En el aula, un comentario apresurado ha confundido a varios compañeros. Sawako sostiene sus apuntes junto al pupitre, seria pero no enfadada. Kazehaya está cerca y espera a que ella pueda explicar lo ocurrido.",
      prompt: "Un rumor vuelve a circular en el aula. ¿Cómo respondes sin dejar de escuchar?",
      promptAlt: "Ves que un comentario ha incomodado a Sawako. ¿Cómo la apoyas sin hablar por ella?",
      options: [
        ["«Puedo explicar lo que preparé. ¿Me escuchan un momento?»", "«Creo que hay un malentendido. Sawako, ¿quieres contarnos qué pasó?»", 3],
        ["«Me cuesta hablar cuando todos me miran, pero quiero intentarlo.»", "«Estoy aquí contigo. Tómate el tiempo que necesites para responder.»", 3],
        ["Dejar los apuntes a la vista y pedir un momento para ordenar las ideas.", "Detener los comentarios con calma y preguntarle en privado cómo ayudar.", 2]
      ],
      reply: "La explicación no borra de golpe todas las dudas, pero cambia el tono del salón. {other} escucha hasta el final y un compañero reconoce que se apresuró. Sawako guarda sus apuntes con las manos un poco menos tensas.",
      minigame: null
    },
    {
      title: "Entre risas: Ayane y Chizuru",
      gameTitle: "Un rato con nuevas amigas",
      background: "./assets/images.jpg",
      sign: "PATIO<br>DEL INSTITUTO",
      clue: "Pañuelo",
      clueText: "El pañuelo tiene una pequeña mancha de tierra y una nota de agradecimiento doblada en una esquina. Chizuru lo había usado para limpiar la banca antes de que llegaran sus amigas. El detalle muestra cómo cada una cuida el espacio compartido a su manera.",
      panels: [
        "A la hora del descanso, el patio se llena de voces y el olor de los almuerzos. Sawako elige un rincón tranquilo, convencida de que los grupos ya tienen su lugar. Entonces Ayane la saluda desde una banca y deja un espacio libre a su lado.",
        "Ayane observa con atención, pero su sonrisa no presiona. Chizuru llega contando una historia sobre un entrenamiento y exagera tanto el final que hasta ella misma pierde el hilo. Sawako escucha, sin saber todavía si debe reírse; Chizuru se ríe primero de sí misma y le quita importancia a la pausa.",
        "Un pañuelo cae cerca de la banca. Sawako lo recoge y se lo devuelve a Chizuru, que lo recibe con un agradecimiento efusivo. Ayane aprovecha el gesto para preguntarle qué le gusta hacer, no para ponerla a prueba, sino para encontrar algo que puedan compartir.",
        "Sawako responde en frases cortas. Teme que su entusiasmo parezca extraño, pero Ayane espera cada palabra y Chizuru hace preguntas genuinas. Cuando descubren que Sawako practica cómo saludar a la gente, las dos la escuchan con cariño en vez de reírse de ella.",
        "La risa llega por una anécdota pequeña que las tres cuentan de forma distinta. Sawako se tapa la boca por costumbre y luego deja caer la mano: esta vez no está intentando ocultarse. En la banca hay sitio para su silencio, sus palabras y su sonrisa."
      ],
      greeting: "Ayane y Chizuru comparten la banca del patio. Ayane te saluda con una mirada cómplice; Chizuru acaba de perder el hilo de su propia historia y se ríe de eso. Puedes acercarte a cualquiera de las dos.",
      prompt: "Ayane y Chizuru te han hecho un lugar. ¿Qué quieres compartir con ellas?",
      promptAlt: "Sawako empieza a confiar en ustedes. ¿Cómo la reciben sin apurarla?",
      options: [
        ["«Me pongo nerviosa, pero sí quiero ser su amiga y conocerlas mejor.»", "«Nos alegra que quieras acercarte. Queremos conocerte tal como eres.»", 3],
        ["«Gracias por esperarme. Me siento incluida cuando me hacen preguntas.»", "«Gracias por confiar en nosotras. Puedes contar con nuestra amistad.»", 3],
        ["«A veces no sé qué decir. ¿Puedo escuchar un rato antes de hablar?»", "«Claro. También podemos compartir el silencio y seguir aquí contigo.»", 2]
      ],
      reply: "Chizuru celebra la respuesta como si fuera una gran noticia; Ayane sonríe y le pasa a Sawako un trozo de merienda. Ninguna espera que la conversación sea perfecta. Las tres siguen hablando, ahora con un poco menos de distancia.",
      minigame: null
    },
    {
      title: "Un paso más cerca",
      gameTitle: "Una conversación pendiente",
      background: "./assets/ce2746afefa289210a09a4412149d437.webp",
      sign: "UN PASO<br>MÁS CERCA",
      clue: "Carta",
      clueText: "La carta no tiene destinatario ni una confesión escrita. Solo hay varias frases de agradecimiento, tachadas y vueltas a empezar. Sawako está buscando palabras sinceras, no una respuesta perfecta; la página puede esperar hasta que ella quiera compartirla.",
      panels: [
        "Después de clase, la luz de la tarde se vuelve dorada sobre el sendero. Sawako camina junto a Kazehaya; ya no necesitan llenar cada pausa, aunque los dos recuerdan pequeños detalles de sus conversaciones anteriores.",
        "Sawako espera con ilusión sus saludos y enseguida se preocupa por si esa ilusión se nota demasiado. Se acomoda el cabello detrás de la oreja, mira al suelo y vuelve a levantar la vista para escuchar lo que Kazehaya cuenta.",
        "Kazehaya quiere expresar cuánto admira su manera de ayudar a los demás. Ensaya una frase y cambia de idea: teme que un cumplido demasiado grande la haga sentir observada. En vez de apresurarse, pregunta cómo estuvo su día y deja que ella elija por dónde empezar.",
        "Una carta sin terminar asoma de la mochila de Sawako. Ella la esconde por reflejo y luego se detiene; no era una confesión, solo un intento de poner en palabras lo que agradece. Kazehaya no pregunta qué dice. Su discreción le devuelve la decisión.",
        "El silencio de ambos está lleno de nervios, pero también de confianza. Sawako encuentra una frase propia; Kazehaya escucha sin adelantarse a la respuesta. A veces acercarse no es cruzar toda la distancia, sino mostrar que uno está dispuesto a dar el siguiente paso."
      ],
      greeting: "El sol cae sobre el camino y Kazehaya te espera junto a un banco. Sawako tiene una carta a medio escribir; él no pregunta por ella, solo ofrece quedarse un momento. Hay nervios, pero también confianza.",
      prompt: "¿Cómo expresas lo que sientes sin pedir una respuesta inmediata?",
      promptAlt: "¿Cómo acompañas a Sawako para que pueda hablar a su propio ritmo?",
      options: [
        ["«Me haces feliz. Quería decírtelo aunque me dé vergüenza.»", "«No tienes que responder ahora. Solo quiero que sepas que me importas.»", 3],
        ["«Quiero seguir conociéndote, paso a paso, si tú también quieres.»", "«Podemos avanzar a tu ritmo. Me importa que te sientas cómoda.»", 3],
        ["«Todavía no encuentro las palabras, pero confío en ti y quería intentarlo.»", "«Gracias por confiar en mí. Te escucharé cuando encuentres tus palabras.»", 2]
      ],
      reply: "La respuesta no resuelve todos los nervios, pero les permite compartirlos. {other} asiente y deja que la tarde continúe sin exigir promesas; el siguiente paso podrá llegar cuando ambos estén preparados.",
      minigame: "courage"
    },
    {
      title: "Llegando a ti",
      gameTitle: "El camino que compartimos",
      background: "./assets/d0f72c8f6cbc3c3fe3e52829d3856469.webp",
      sign: "LLEGANDO<br>A TI",
      clue: "Fotografía",
      clueText: "La fotografía muestra al grupo en el patio, a mitad de una risa y sin que nadie pose para la cámara. Al reverso hay una fecha y una frase breve: «Nuestro primer día juntos». No recuerda un final, sino el comienzo de muchos días por venir.",
      panels: [
        "La última tarde de este recorrido, el patio conserva la luz cálida del atardecer. Los cerezos ya no están cubiertos de flores, pero unas pocas siguen prendidas en las ramas. Sawako mira el camino que antes cruzaba en silencio y reconoce cada paso que la trajo hasta aquí.",
        "En el aula aprendió que podía aclarar un malentendido con su propia voz. No siempre encontró las palabras enseguida y no todas las personas cambiaron de opinión a la vez; aun así, hubo compañeros que se detuvieron a escuchar y gestos amables que hicieron más fácil volver a intentarlo.",
        "Ayane y Chizuru se acercan discutiendo cuál de las dos recuerda mejor la primera conversación en la banca. Chizuru exagera su versión y Ayane la corrige con una sonrisa. Sawako las escucha y aporta un detalle que ninguna había notado; las tres terminan riéndose.",
        "Kazehaya espera junto al sendero. No hay un gran discurso preparado, solo una mirada tranquila y la costumbre nueva de saludarse con naturalidad. Sawako descubre que puede alegrarse de verlo sin esconderlo, y que él puede esperar mientras ella encuentra qué decir.",
        "Al mirar a sus amigos, Sawako comprende que llegar a los demás no significó convertirse en otra persona. Significó ofrecer su bondad, aceptar ayuda y dar espacio a una voz que siempre había estado allí. El camino sigue abierto, y ahora sabe que no tiene que recorrerlo sola."
      ],
      greeting: "El grupo se reúne al final de la tarde. Ayane y Chizuru intercambian bromas mientras Kazehaya deja espacio para que Sawako hable. La fotografía junto al sendero guarda el recuerdo de aquel primer saludo.",
      prompt: "",
      promptAlt: "",
      options: [],
      reply: ""
    }
  ];

  let selectedPlayer = "sawako";
  let chapterIndex = 0;
  let storyIndex = 0;
  let sincerity = 0;
  let playerPosition = 12;
  let friendPosition = 77;
  let companionPosition = 56;
  let cluePosition = 40;
  let facing = 1;
  let speechEnabled = false;
  let lastSpokenText = "";
  let activeUtterance = null;
  let clueInspected = false;
  let conversationSteps = [];
  let conversationIndex = 0;
  let interactionTarget = "";
  let typeTimer = 0;
  let movementTimer = 0;
  let petalSpawnTimer = 0;
  let petalClockTimer = 0;
  let challengeTimer = 0;
  let petalSeconds = 15;
  let petalCount = 0;
  let challengeSeconds = 8;
  let challengeCount = 0;
  let petalRoundActive = false;
  let challengeActive = false;
  const petalExpiryTimers = new Map();

  function clearTypewriter() {
    if (typeTimer) window.clearInterval(typeTimer);
    typeTimer = 0;
  }

  function clearPetalTimers() {
    petalRoundActive = false;
    if (petalSpawnTimer) window.clearInterval(petalSpawnTimer);
    if (petalClockTimer) window.clearInterval(petalClockTimer);
    petalSpawnTimer = 0;
    petalClockTimer = 0;
    petalExpiryTimers.forEach((timer) => window.clearTimeout(timer));
    petalExpiryTimers.clear();
    $("#petal-field").querySelectorAll(".catch-petal").forEach((petal) => petal.remove());
  }

  function clearChallengeTimer() {
    challengeActive = false;
    if (challengeTimer) window.clearInterval(challengeTimer);
    challengeTimer = 0;
  }

  function clearTransientState() {
    clearTypewriter();
    stopMovement();
    clearPetalTimers();
    clearChallengeTimer();
    cancelSpeech();
  }

  function showScreen(name) {
    clearTypewriter();
    cancelSpeech();
    if (name !== "game") stopMovement();
    if (name !== "petals") clearPetalTimers();
    if (name !== "challenge") clearChallengeTimer();
    Object.entries(screens).forEach(([key, screen]) => screen.classList.toggle("hidden", key !== name));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setTypewriter(element, text, speed = 22, onComplete) {
    clearTypewriter();
    element.textContent = "";
    let index = 0;
    typeTimer = window.setInterval(() => {
      element.textContent += text.charAt(index);
      index += 1;
      if (index >= text.length) {
        clearTypewriter();
        if (typeof onComplete === "function") onComplete();
      }
    }, speed);
  }

  function cleanSpeechText(text) {
    return text
      .replace(/[«»“”„‟"'`*_~]/g, "")
      .replace(/[✿◆►→←—–•]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function spanishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const priorities = ["es-MX", "es-419", "es-ES"];
    for (const language of priorities) {
      const voice = voices.find((candidate) => candidate.lang.toLowerCase() === language.toLowerCase());
      if (voice) return voice;
    }
    return voices.find((candidate) => candidate.lang.toLowerCase().startsWith("es")) || null;
  }

  function cancelSpeech(status) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    activeUtterance = null;
    $("#voice-status").textContent = status || (speechEnabled ? "Voz activada · lista" : "Voz apagada");
  }

  function speak(text) {
    lastSpokenText = text;
    $("#voice-repeat").disabled = !speechEnabled || !lastSpokenText;
    $("#voice-stop").disabled = !speechEnabled;
    if (!speechEnabled || !("speechSynthesis" in window)) return;
    const cleanText = cleanSpeechText(text);
    if (!cleanText) return;
    window.speechSynthesis.cancel();
    activeUtterance = null;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voice = spanishVoice();
    utterance.lang = voice ? voice.lang : "es-ES";
    if (voice) utterance.voice = voice;
    utterance.rate = 0.94;
    utterance.pitch = 1.02;
    activeUtterance = utterance;
    utterance.onstart = () => {
      if (activeUtterance === utterance) $("#voice-status").textContent = `Narrando · ${utterance.lang}`;
    };
    utterance.onend = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
        $("#voice-status").textContent = "Narración completa";
      }
    };
    utterance.onerror = (event) => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
        $("#voice-status").textContent = `Voz no disponible (${event.error})`;
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  function setDialogue(name, text) {
    cancelSpeech();
    $("#dialogue-name").textContent = name;
    setTypewriter($("#dialogue-text"), text, 19);
    speak(text);
  }

  function updateSincerity(points) {
    sincerity = Math.min(20, sincerity + points);
    $("#sincerity-value").textContent = String(sincerity);
    $("#sincerity-fill").style.width = `${sincerity * 5}%`;
  }

  function setImage(image, src, alt) {
    image.hidden = false;
    image.dataset.fallbackApplied = "false";
    image.src = src;
    image.alt = alt;
  }

  function chapterLabel(index = chapterIndex) {
    return `CAPÍTULO ${index + 1} · ${chapters[index].title.toLocaleUpperCase("es")}`;
  }

  function selectPlayer(id) {
    selectedPlayer = id;
    document.querySelectorAll(".character-choice").forEach((button) => {
      const selected = button.dataset.player === id;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function startChapter(index, showHome = false) {
    const startingFromHome = !screens.home.classList.contains("hidden");
    clearTransientState();
    chapterIndex = Math.max(0, Math.min(chapters.length - 1, index));
    storyIndex = 0;
    clueInspected = false;
    conversationSteps = [];
    conversationIndex = 0;
    interactionTarget = "";
    playerPosition = 12;
    friendPosition = 77;
    companionPosition = 56;
    $("#chapter-picker").value = String(chapterIndex);
    $("body").dataset.chapter = String(chapterIndex);
    $("#home-eyebrow").textContent = `KIMI NI TODOKE · CAPÍTULO ${chapterIndex + 1} DE 5`;
    $("#start-button").innerHTML = `Comenzar el capítulo <span aria-hidden="true">→</span>`;
    $("#cover-caption").innerHTML = `${chapterIndex + 1} de 5 capítulos<br>para llegar a ti`;
    if (showHome) {
      showScreen("home");
      return;
    }
    if (startingFromHome || chapterIndex === 0) {
      sincerity = 0;
      $("#sincerity-value").textContent = "0";
      $("#sincerity-fill").style.width = "0%";
    }
    showScreen("story");
    renderStoryPanel();
  }

  function renderStoryPanel() {
    const chapter = chapters[chapterIndex];
    const player = characters[selectedPlayer];
    const isFriendsChapter = chapterIndex === 2;
    $("#story-eyebrow").textContent = `${chapterLabel()} · ESCENA ${chapterIndex + 1}.1`;
    $("#story-title").textContent = chapter.title;
    $("#story-subtitle").textContent = `Viñetas narradas · ${storyIndex + 1} de ${chapter.panels.length}`;
    $("#panel-count").textContent = `0${storyIndex + 1} / 0${chapter.panels.length}`;
    $("#story-next").innerHTML = storyIndex === chapter.panels.length - 1
      ? 'Ir a la escena jugable <span aria-hidden="true">→</span>'
      : 'Siguiente viñeta <span aria-hidden="true">→</span>';
    $("#story-background-label").textContent = chapterIndex === 0 ? "SAKURA" : chapterIndex === 2 ? "AMISTAD" : "INSTITUTO";
    setImage($("#story-figure"), player.image, player.name);
    setImage($("#story-friend"), isFriendsChapter ? "./assets/Anime_-_Chizuru.webp" : player.otherImage, isFriendsChapter ? "Chizuru Yoshida" : player.other);
    $("#story-secondary").hidden = !isFriendsChapter;
    $("#story-tertiary").hidden = true;
    $("#story-secondary").alt = isFriendsChapter ? "Ayane Yano" : "";
    $("#story-tertiary").alt = "";
    cancelSpeech();
    setTypewriter($("#story-text"), chapter.panels[storyIndex], 23);
    speak(chapter.panels[storyIndex]);
    $("#story-panel").classList.remove("panel-enter");
    void $("#story-panel").offsetWidth;
    $("#story-panel").classList.add("panel-enter");
  }

  function enterGame() {
    const chapter = chapters[chapterIndex];
    const player = characters[selectedPlayer];
    const friend = $("#friend");
    clueInspected = false;
    conversationSteps = [];
    conversationIndex = 0;
    interactionTarget = "";
    playerPosition = 12;
    friendPosition = 77;
    companionPosition = 56;
    setImage($("#player").querySelector(".character-art"), player.image, player.name);
    setImage(friend.querySelector(".character-art"),
      chapterIndex === 2 ? "./assets/Ayane.webp" : player.otherImage,
      chapterIndex === 2 ? "Ayane Yano" : player.other);
    $("#companion").classList.toggle("visible", chapterIndex === 2);
    $("#companion").setAttribute("aria-hidden", String(chapterIndex !== 2));
    $("#friend").setAttribute("aria-label", chapterIndex === 2 ? "Ayane Yano" : player.other);
    $("#field-memory").src = chapter.background;
    $("#field-sign").innerHTML = chapter.sign;
    $("#clue-label").textContent = chapter.clue;
    $("#field-clue").classList.remove("inspected");
    $("#field-clue").setAttribute("aria-label", `Inspeccionar ${chapter.clue.toLocaleLowerCase("es")}`);
    $("#game-eyebrow").textContent = `${chapterLabel()} · ESCENA ${chapterIndex + 1}.2`;
    $("#game-title").textContent = chapter.gameTitle;
    $("#game-hint").textContent = `Acércate al ${chapter.clue.toLocaleLowerCase("es")} y pulsa INSPECCIONAR`;
    $("#action-button").textContent = "Inspeccionar pista";
    $("#action-button").dataset.step = "clue";
    renderPositions();
    showScreen("game");
    setDialogue("Narración", chapter.greeting);
  }

  function renderPositions() {
    $("#player").style.left = `${playerPosition}%`;
    $("#player").style.transform = facing < 0 ? "scaleX(-1)" : "scaleX(1)";
    $("#friend").style.left = `${friendPosition}%`;
    $("#companion").style.left = `${companionPosition}%`;
    $("#field-clue").style.left = `${cluePosition}%`;
  }

  function move(direction) {
    if (screens.game.classList.contains("hidden")) return;
    facing = direction;
    playerPosition = Math.max(3, Math.min(87, playerPosition + direction * 2.8));
    renderPositions();
    $("#player").classList.add("walking");
    const nearClue = Math.abs(playerPosition - cluePosition) <= 12;
    const target = nearestCharacter();
    const nearPerson = target && Math.abs(playerPosition - target.position) <= 19;
    $("#game-hint").textContent = !clueInspected
      ? nearClue ? `¡Encontraste una pista! Pulsa INSPECCIONAR` : `Busca e inspecciona el ${chapters[chapterIndex].clue.toLocaleLowerCase("es")} antes de hablar`
      : nearPerson ? `¡Estás cerca de ${target.name}! Pulsa INTERACTUAR` : `Acércate a ${chapterIndex === 2 ? "Ayane o Chizuru" : characters[selectedPlayer].other}`;
  }

  function startMovement(direction) {
    stopMovement();
    move(direction);
    movementTimer = window.setInterval(() => move(direction), 95);
  }

  function stopMovement() {
    if (movementTimer) window.clearInterval(movementTimer);
    movementTimer = 0;
    const player = $("#player");
    if (player) player.classList.remove("walking");
  }

  function nearestCharacter() {
    if (chapterIndex === 2) {
      const friends = [
        { id: "ayane", name: "Ayane", position: friendPosition },
        { id: "chizuru", name: "Chizuru", position: companionPosition }
      ];
      return friends.find((friend) => friend.id === interactionTarget)
        || friends.reduce((nearest, friend) =>
          Math.abs(playerPosition - friend.position) < Math.abs(playerPosition - nearest.position) ? friend : nearest);
    }
    return {
      id: "main",
      name: characters[selectedPlayer].other,
      position: friendPosition
    };
  }

  function inspectClue() {
    if (screens.game.classList.contains("hidden") || clueInspected) return;
    if (Math.abs(playerPosition - cluePosition) > 12) {
      $("#game-hint").textContent = `Acércate al ${chapters[chapterIndex].clue.toLocaleLowerCase("es")} para inspeccionarlo`;
      setDialogue("Narración", `La pista está un poco más adelante. Acércate al ${chapters[chapterIndex].clue.toLocaleLowerCase("es")} y vuelve a inspeccionarlo antes de hablar con alguien.`);
      return;
    }
    clueInspected = true;
    $("#field-clue").classList.add("inspected");
    $("#clue-label").textContent = "Pista vista";
    $("#field-clue").setAttribute("aria-label", "Pista inspeccionada");
    $("#game-hint").textContent = `Pista encontrada. Ahora puedes acercarte a ${chapterIndex === 2 ? "Ayane o Chizuru" : characters[selectedPlayer].other}.`;
    $("#action-button").textContent = "Interactuar";
    $("#action-button").dataset.step = "interact";
    const clueText = chapters[chapterIndex].clueText;
    setDialogue("Narración", clueText);
  }

  function buildConversation(target) {
    const chapter = chapters[chapterIndex];
    const playerName = characters[selectedPlayer].name;
    const warmResponse = sincerity >= 8;
    const familiarName = target.name;
    let opening;
    let playerLine;
    let closing;

    if (target.id === "ayane") {
      opening = warmResponse
        ? `«${playerName}, ya no te quedas al borde del grupo. Me alegra que hayas encontrado una manera cómoda de estar aquí», dice Ayane, con una sonrisa tranquila.`
        : `«Hola, ${playerName}. Guardamos un sitio para ti. No tienes que pensar en una respuesta especial», dice Ayane, apartando su bolso de la banca.`;
      playerLine = selectedPlayer === "sawako"
        ? "«A veces todavía me cuesta entrar en una conversación, pero me gusta que me esperen sin apurarme.»"
        : "«Quiero que Sawako sepa que puede acercarse cuando quiera; no necesita demostrar nada para sentarse con nosotros.»";
      closing = warmResponse
        ? "Ayane asiente. «Eso también es confianza: poder llegar a tu manera y saber que el sitio sigue aquí»."
        : "«Podemos empezar por escuchar», responde Ayane. «No hay prisa; una amistad también crece en las pausas».";
    } else if (target.id === "chizuru") {
      opening = warmResponse
        ? `«${playerName}, tengo otra historia del entrenamiento, pero esta vez prometo recordar el final», bromea Chizuru; después baja la voz para que puedas contestar con calma.`
        : `«¡${playerName}! Ven, te guardé un poco de merienda», dice Chizuru. Su energía llena el patio, pero enseguida modera el tono al notar tu expresión nerviosa.`;
      playerLine = selectedPlayer === "sawako"
        ? "«Gracias por hacerme un lugar. A veces me pierdo en lo que quiero decir, pero quiero seguir escuchándolas.»"
        : "«Sawako está intentando decir algo importante. Me quedaré a su lado y dejaré que encuentre sus propias palabras.»";
      closing = warmResponse
        ? "Chizuru se ríe, orgullosa de sí misma por recordar el final. «¡Trato hecho! La próxima historia también tiene lugar para ti»."
        : "«Entonces te cuento despacito», dice Chizuru, ofreciéndote la merienda. Ayane sonríe y la conversación encuentra su ritmo.";
    } else {
      const other = characters[selectedPlayer].other;
      opening = chapterIndex === 4
        ? `«${playerName}, me alegra que hayamos compartido todo este camino», dice ${familiarName}. «Aquel primer saludo todavía me hace sonreír».`
        : warmResponse
          ? `«${playerName}, recuerdo cuando apenas podíamos sostener la mirada. Ahora me alegra que podamos hablar con esta confianza», dice ${familiarName}.`
          : `«Hola, ${playerName}. Podemos hablar con calma; no tienes que encontrar todas las palabras de inmediato», dice ${familiarName}.`;
      playerLine = selectedPlayer === "sawako"
        ? sincerity >= 8
          ? "Sawako reconoce que todavía siente nervios, pero ya no confunde el silencio con una puerta cerrada. Se permite mirar a Kazehaya mientras responde."
          : "Sawako junta las manos para tranquilizarse. Le cuesta empezar, aunque esta vez sabe que puede pedir un momento para ordenar lo que siente."
        : sincerity >= 8
          ? "Kazehaya piensa que escuchar con paciencia fue más importante que buscar la frase perfecta. Sonríe y espera a que Sawako complete su idea."
          : "Kazehaya nota que Sawako está nerviosa. En vez de llenar la pausa, le ofrece una sonrisa y deja que ella decida cómo continuar.";
      closing = chapterIndex === 4
        ? `«Gracias por dejarme conocerte, ${playerName}», responde ${familiarName}. «Lo que viene también podemos recorrerlo a nuestro ritmo».`
        : warmResponse
          ? `«Me gusta que podamos ser honestos», contesta ${familiarName}. «Lo que me dices importa, y quiero seguir escuchándote».`
          : `«Está bien tomarse el tiempo que haga falta», responde ${familiarName}. «Me quedo aquí para escucharte cuando quieras seguir».`;
      if (selectedPlayer === "kazehaya" && other !== "Sawako") {
        closing = `«Gracias por escucharme, ${playerName}», responde Sawako. «Me siento un poco más tranquila cuando no tengo que apresurarme».`;
      }
    }

    return [
      { speaker: target.name, text: opening },
      { speaker: playerName, text: playerLine },
      { speaker: target.name, text: closing }
    ];
  }

  function beginInteraction(targetId = "") {
    if (screens.game.classList.contains("hidden")) return;
    if (!clueInspected) {
      if (Math.abs(playerPosition - cluePosition) <= 12) inspectClue();
      else {
        $("#game-hint").textContent = `Primero inspecciona el ${chapters[chapterIndex].clue.toLocaleLowerCase("es")}.`;
        setDialogue("Narración", `Antes de conversar, busca el ${chapters[chapterIndex].clue.toLocaleLowerCase("es")} del escenario y descubre la pista que guarda.`);
      }
      return;
    }
    if (targetId) interactionTarget = targetId;
    const target = nearestCharacter();
    if (!target || Math.abs(playerPosition - target.position) > 19) {
      $("#game-hint").textContent = `Acércate a ${target ? target.name : "tus compañeros"} para conversar`;
      setDialogue("Narración", `Todavía estás un poco lejos. Avanza por el escenario para acercarte a ${target ? target.name : "tus compañeros"} y vuelve a intentarlo.`);
      return;
    }
    stopMovement();
    interactionTarget = target.id;
    conversationSteps = buildConversation(target);
    conversationIndex = 0;
    $("#action-button").textContent = "Continuar diálogo";
    $("#action-button").dataset.step = "conversation";
    $("#game-hint").textContent = `Conversación con ${target.name} · avanza para escuchar`;
    setDialogue(conversationSteps[conversationIndex].speaker, conversationSteps[conversationIndex].text);
  }

  function advanceConversation() {
    conversationIndex += 1;
    if (conversationIndex < conversationSteps.length) {
      const step = conversationSteps[conversationIndex];
      setDialogue(step.speaker, step.text);
      return;
    }
    if (chapterIndex === 4) {
      showEnding();
      return;
    }
    renderChoices();
  }

  function renderChoices() {
    const chapter = chapters[chapterIndex];
    $("#choice-eyebrow").textContent = `${chapterLabel()} · ESCENA ${chapterIndex + 1}.3`;
    $("#choice-title").textContent = chapterIndex === 0 ? "Responder al saludo" : chapterIndex === 3 ? "Dar un paso con sinceridad" : chapterIndex === 1 ? "Hablar frente a los rumores" : "Una amistad de confianza";
    $("#choice-prompt").textContent = selectedPlayer === "kazehaya" ? chapter.promptAlt : chapter.prompt;
    const container = $("#choice-options");
    container.replaceChildren();
    chapter.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-option";
      const number = document.createElement("span");
      number.textContent = `0${optionIndex + 1}`;
      button.append(number, document.createTextNode(selectedPlayer === "kazehaya" ? option[1] : option[0]));
      button.addEventListener("click", () => selectChoice(option));
      container.append(button);
    });
    showScreen("choice");
    speak($("#choice-prompt").textContent);
  }

  function selectChoice(option) {
    updateSincerity(option[2]);
    const chapter = chapters[chapterIndex];
    const reply = chapter.reply.replaceAll("{other}", characters[selectedPlayer].other);
    showScreen("game");
    setDialogue(chapterIndex === 2 ? "Ayane y Chizuru" : characters[selectedPlayer].other, reply);
    if (chapter.minigame) {
      $("#action-button").textContent = chapter.minigame === "petals" ? "Jugar al reto" : "Comenzar reto";
      $("#action-button").dataset.step = chapter.minigame;
      $("#game-hint").textContent = chapter.minigame === "petals"
        ? "¡Una ráfaga de sakura! Prepárate para atrapar pétalos."
        : "Un pequeño reto para dar ese paso con valor.";
    } else {
      $("#action-button").textContent = chapterIndex === 3 ? "Ir al reto" : "Continuar capítulo";
      $("#action-button").dataset.step = chapterIndex === 3 ? "courage" : "next";
      $("#game-hint").textContent = chapterIndex === 2 ? "El compañerismo también se construye compartiendo." : "Tu voz ha sido escuchada. Puedes seguir cuando quieras.";
    }
  }

  function continueFromGame() {
    const step = $("#action-button").dataset.step;
    if (step === "clue") {
      inspectClue();
      return;
    }
    if (step === "conversation") {
      advanceConversation();
      return;
    }
    if (step === "petals") {
      startPetalRound();
      return;
    }
    if (step === "courage") {
      startQuickChallenge();
      return;
    }
    if (step === "next") {
      startChapter(chapterIndex + 1);
      return;
    }
    beginInteraction();
  }

  function startPetalRound() {
    clearPetalTimers();
    petalCount = 0;
    petalSeconds = 15;
    petalRoundActive = true;
    $("#petal-eyebrow").textContent = `${chapterLabel()} · RETO`;
    $("#petal-title").textContent = "Atrapa los pétalos";
    $("#petal-instructions").textContent = "Toca tantos pétalos de sakura como puedas en 15 segundos.";
    $("#petal-score").textContent = "0";
    $("#petal-timer").textContent = "15";
    $("#petal-field").querySelector(".petal-ready").textContent = "¡Listos, a tocar!";
    showScreen("petals");
    petalSpawnTimer = window.setInterval(spawnPetal, 520);
    petalClockTimer = window.setInterval(() => {
      petalSeconds -= 1;
      $("#petal-timer").textContent = String(petalSeconds);
      if (petalSeconds <= 0) finishPetalRound();
    }, 1000);
  }

  function spawnPetal() {
    if (!petalRoundActive) return;
    const field = $("#petal-field");
    const petal = document.createElement("button");
    petal.type = "button";
    petal.className = "catch-petal";
    petal.textContent = "✿";
    petal.setAttribute("aria-label", "Atrapar pétalo");
    const maxX = Math.max(20, field.clientWidth - 60);
    const maxY = Math.max(80, field.clientHeight - 70);
    petal.style.left = `${15 + Math.random() * (maxX - 15)}px`;
    petal.style.top = `${55 + Math.random() * (maxY - 55)}px`;
    petal.addEventListener("click", () => {
      if (!petalRoundActive) return;
      const timer = petalExpiryTimers.get(petal);
      if (timer) window.clearTimeout(timer);
      petalExpiryTimers.delete(petal);
      petalCount += 1;
      $("#petal-score").textContent = String(petalCount);
      petal.remove();
    }, { once: true });
    field.append(petal);
    const timer = window.setTimeout(() => {
      petalExpiryTimers.delete(petal);
      petal.remove();
    }, 2200);
    petalExpiryTimers.set(petal, timer);
  }

  function finishPetalRound() {
    if (!petalRoundActive) return;
    const count = petalCount;
    clearPetalTimers();
    updateSincerity(Math.min(3, Math.floor(count / 3)));
    $("#petal-field").querySelector(".petal-ready").textContent = `¡Atrapaste ${count} pétalo${count === 1 ? "" : "s"}!`;
    showScreen("game");
    setDialogue("Narración", `Atrapaste ${count} pétalo${count === 1 ? "" : "s"}. Entre risas, Sawako y Kazehaya vuelven a clase con un recuerdo compartido.`);
    $("#action-button").textContent = "Continuar capítulo";
    $("#action-button").dataset.step = "next";
  }

  function startQuickChallenge() {
    clearChallengeTimer();
    challengeCount = 0;
    challengeSeconds = 8;
    challengeActive = true;
    $("#challenge-eyebrow").textContent = `${chapterLabel()} · RETO RÁPIDO`;
    $("#challenge-title").textContent = "Un pequeño paso";
    $("#challenge-instructions").textContent = "Toca la flor cinco veces antes de que termine el tiempo.";
    $("#challenge-score").textContent = "0";
    $("#challenge-timer").textContent = "8";
    $("#challenge-tap").disabled = false;
    $("#challenge-tap").classList.remove("hidden");
    $("#challenge-continue").classList.add("hidden");
    showScreen("challenge");
    challengeTimer = window.setInterval(() => {
      challengeSeconds -= 1;
      $("#challenge-timer").textContent = String(challengeSeconds);
      if (challengeSeconds <= 0) finishQuickChallenge(challengeCount >= 5);
    }, 1000);
  }

  function finishQuickChallenge(success) {
    if (!challengeActive) return;
    clearChallengeTimer();
    updateSincerity(success ? 3 : 1);
    $("#challenge-instructions").textContent = success
      ? "¡Lo lograste! A veces el valor empieza con un gesto pequeño."
      : "El tiempo terminó. Lo importante es haberlo intentado con sinceridad.";
    $("#challenge-tap").disabled = true;
    $("#challenge-continue").classList.remove("hidden");
  }

  function showEnding() {
    clearTransientState();
    $("#ending-message").textContent = sincerity >= 12
      ? "Desde el primer saludo hasta las risas compartidas, Sawako ha encontrado personas que la escuchan y la comprenden. Lo que construyeron juntos también le ayuda a confiar en su propia voz."
      : "Cada encuentro dejó algo valioso. Sawako ya no está sola frente a los rumores: tiene amistades sinceras y sabe que puede seguir acercándose a los demás a su propio ritmo.";
    let saved = "";
    try {
      saved = window.localStorage.getItem("kimi-ni-todoke-dedicatoria") || "";
    } catch (error) {
      console.error("No se pudo leer la dedicatoria guardada:", error);
    }
    $("#dedication-input").value = saved;
    $("#letter-dedication").textContent = saved || "Que esta primavera te regale nuevos comienzos.";
    $("#letter").classList.remove("open");
    $("#letter").setAttribute("aria-expanded", "false");
    showScreen("ending");
  }

  function toggleSpeech() {
    speechEnabled = !speechEnabled;
    $("#sound-toggle").setAttribute("aria-pressed", String(speechEnabled));
    $("#sound-toggle").setAttribute("aria-label", speechEnabled ? "Desactivar narración por voz" : "Activar narración por voz");
    $("#sound-label").textContent = speechEnabled ? "Voz activada" : "Voz apagada";
    $("#sound-icon").textContent = speechEnabled ? "◖♪" : "◖))";
    if (!speechEnabled) {
      $("#voice-repeat").disabled = true;
      $("#voice-stop").disabled = true;
      cancelSpeech();
      return;
    }
    $("#voice-repeat").disabled = !lastSpokenText;
    $("#voice-stop").disabled = false;
    if (!("speechSynthesis" in window)) {
      $("#voice-status").textContent = "Este dispositivo no ofrece síntesis de voz";
      return;
    }
    $("#voice-status").textContent = "Voz activada · lista";
    speak(lastSpokenText || $(".intro-copy").textContent || $("#dialogue-text").textContent);
  }

  function repeatSpeech() {
    const text = lastSpokenText || $("#dialogue-text").textContent;
    if (text) speak(text);
  }

  function setupImageFallbacks() {
    document.querySelectorAll("img[data-fallback]").forEach((image) => {
      image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied !== "true") {
          image.dataset.fallbackApplied = "true";
          image.src = image.dataset.fallback;
        } else {
          image.hidden = true;
          image.parentElement.classList.add("image-unavailable");
        }
      });
    });
  }

  function setupSakuraCanvas() {
    const canvas = $("#sakura-canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    const petals = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    const amount = reduceMotion ? 0 : Math.min(25, Math.ceil(window.innerWidth / 55));
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    function createPetal(randomY = false) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -15,
        size: 3 + Math.random() * 5,
        speed: .5 + Math.random() * 1.25,
        sway: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - .5) * .035,
        opacity: .3 + Math.random() * .45
      };
    }
    for (let index = 0; index < amount; index += 1) petals.push(createPetal(true));
    function draw() {
      context.clearRect(0, 0, width, height);
      petals.forEach((petal, index) => {
        petal.y += petal.speed;
        petal.sway += .018;
        petal.rotation += petal.spin;
        petal.x += Math.sin(petal.sway) * .35;
        if (petal.y > height + 12) petals[index] = createPetal();
        context.save();
        context.translate(petal.x, petal.y);
        context.rotate(petal.rotation);
        context.globalAlpha = petal.opacity;
        context.fillStyle = "#d98ba0";
        context.beginPath();
        context.ellipse(0, 0, petal.size * .62, petal.size, 0, 0, Math.PI * 2);
        context.fill();
        context.restore();
      });
      frame = window.requestAnimationFrame(draw);
    }
    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pagehide", () => window.cancelAnimationFrame(frame), { once: true });
  }

  function setupControls() {
    document.querySelectorAll(".character-choice").forEach((button) => {
      button.addEventListener("click", () => selectPlayer(button.dataset.player));
    });
    $("#chapter-picker").addEventListener("change", (event) => {
      startChapter(Number(event.currentTarget.value), screens.home.classList.contains("hidden") === false);
    });
    $("#start-button").addEventListener("click", () => startChapter(chapterIndex));
    $("#story-next").addEventListener("click", () => {
      if (storyIndex < chapters[chapterIndex].panels.length - 1) {
        storyIndex += 1;
        renderStoryPanel();
      } else {
        enterGame();
      }
    });
    $("#story-skip").addEventListener("click", enterGame);
    $("#field-clue").addEventListener("click", inspectClue);
    $("#friend").addEventListener("click", () => beginInteraction(chapterIndex === 2 ? "ayane" : "main"));
    $("#companion").addEventListener("click", () => beginInteraction("chizuru"));
    const beginHold = (direction) => (event) => {
      event.preventDefault();
      if (event.currentTarget.setPointerCapture) event.currentTarget.setPointerCapture(event.pointerId);
      startMovement(direction);
    };
    $("#left-button").addEventListener("pointerdown", beginHold(-1));
    $("#right-button").addEventListener("pointerdown", beginHold(1));
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((name) => {
      $("#left-button").addEventListener(name, stopMovement);
      $("#right-button").addEventListener(name, stopMovement);
    });
    $("#action-button").addEventListener("click", continueFromGame);
    $("#sound-toggle").addEventListener("click", toggleSpeech);
    $("#voice-repeat").addEventListener("click", repeatSpeech);
    $("#voice-stop").addEventListener("click", () => cancelSpeech("Narración detenida"));
    if ("speechSynthesis" in window) {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        if (speechEnabled && activeUtterance) {
          $("#voice-status").textContent = `Narrando · ${activeUtterance.lang}`;
        }
      });
    }
    $("#letter").addEventListener("click", () => {
      const open = $("#letter").classList.toggle("open");
      $("#letter").setAttribute("aria-expanded", String(open));
    });
    $("#dedication-input").addEventListener("input", (event) => {
      $("#letter-dedication").textContent = event.currentTarget.value.trim() || "Que esta primavera te regale nuevos comienzos.";
      $("#save-status").textContent = "";
    });
    $("#save-letter").addEventListener("click", () => {
      try {
        window.localStorage.setItem("kimi-ni-todoke-dedicatoria", $("#dedication-input").value.trim());
        $("#save-status").textContent = "Tu dedicatoria quedó guardada en este dispositivo.";
      } catch (error) {
        $("#save-status").textContent = "No se pudo guardar la dedicatoria en este dispositivo.";
        console.error("No se pudo guardar la dedicatoria:", error);
      }
    });
    $("#replay-button").addEventListener("click", () => startChapter(0, true));
    $("#challenge-tap").addEventListener("click", () => {
      if (!challengeActive) return;
      challengeCount += 1;
      $("#challenge-score").textContent = String(challengeCount);
      if (challengeCount >= 5) finishQuickChallenge(true);
    });
    $("#challenge-continue").addEventListener("click", () => startChapter(chapterIndex + 1));
    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        if (!event.repeat) startMovement(event.key === "ArrowLeft" ? -1 : 1);
        event.preventDefault();
      } else if (event.key === " " || event.key === "Enter") {
        if (!screens.game.classList.contains("hidden") && event.target.tagName !== "BUTTON") {
          continueFromGame();
          event.preventDefault();
        }
      }
    });
    document.addEventListener("keyup", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") stopMovement();
    });
    window.addEventListener("blur", stopMovement);
    window.addEventListener("pagehide", clearTransientState, { once: true });
  }

  setupImageFallbacks();
  setupSakuraCanvas();
  setupControls();
})();
