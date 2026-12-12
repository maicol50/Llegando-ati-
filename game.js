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
      friends: true,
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
    },
    {
      friends: true,
      title: "Mi nombre es Sawako",
      gameTitle: "Un nombre en la lista",
      background: "./assets/images (2).jpg",
      sign: "PASILLO<br>DEL AULA",
      clue: "Lista",
      storyLabel: "NOMBRE",
      choiceTitle: "Pedir que te llamen por tu nombre",
      clueText: "La lista de asistencia tiene un apodo escrito al margen con lápiz, medio borrado. Debajo, con letra firme, alguien corrigió: el nombre completo de Sawako. Un nombre dicho con respeto pesa más que cualquier etiqueta.",
      panels: [
        "Una semana después, el pasillo huele a papel recién sacado y a lluvia ligera. Sawako entra al aula con su paso medido de siempre. Hay risas al fondo; no sabe si son por ella, pero ya no baja la cabeza tan rápido como antes.",
        "Un compañero de otra clase la llama «Sadako», el apodo que circula por el instituto desde hace tiempo. No lo dice con crueldad, sino por costumbre, y esa costumbre es justo lo que le encoge los hombros. Sawako sonríe por educación y siente que el apodo le queda frío y ajeno.",
        "Chizuru lo oye desde la puerta y se pone de pie con tanto ímpetu que casi tira su silla. Dice el nombre de Sawako, completo y en voz alta, como quien presenta a una amiga importante. Ayane añade que a ellas también les gusta más así, y deja que el silencio haga el resto.",
        "Kazehaya se une sin hacer una escena. Pronuncia el nombre con la naturalidad de siempre y le pide al compañero que lo intente. Nadie se burla; el chico lo repite despacio, algo avergonzado, y descubre que el nombre real suena mucho mejor que el apodo.",
        "Sawako respira. No fue un gran discurso ni una victoria, solo unas pocas sílabas dichas con cuidado. Entiende que pedir que la llamen por su nombre no es exigir demasiado: es una forma tranquila de decir quién es, sin empujar a nadie."
      ],
      greeting: "Ayane y Chizuru guardan sus bolsos junto a la puerta; Kazehaya revisa la lista de asistencia sin levantar la voz. El apodo todavía flota en el aire. Sawako te mira esperando ver cómo reaccionas, sin pedirte nada.",
      prompt: "Alguien ha usado un apodo que incomoda a Sawako. ¿Cómo respondes sin avergonzar a nadie?",
      promptAlt: "Sawako se ha quedado callada ante el apodo. ¿Cómo la apoyas sin hablar en su lugar?",
      options: [
        ["«Prefiero que me llamen Sawako. Me hace sentir más cerca de ustedes.»", "«Si quieres, di tú tu nombre. Yo estaré a tu lado mientras lo haces.»", 3],
        ["«Sé que no lo dijiste con mala intención, pero preferiría otro nombre.»", "«Es fácil acostumbrarse a un apodo. ¿Probamos con su nombre de verdad?»", 3],
        ["Sonreír y dejar pasar el tema, aunque el apodo todavía duela un poco.", "Cambiar de tema para aliviar el momento y preguntarle después cómo se siente.", 2]
      ],
      reply: "El compañero asiente, un poco colorado, y repite el nombre dos veces para acostumbrarse. {other} sonríe sin presionar. Chizuru aplaude demasiado fuerte y Ayane le tapa la boca entre risas; el pasillo suena distinto, más ligero.",
      minigame: null,
      talk: {
        ayane: {
          open: ["«Los apodos se pegan solos, pero los nombres se eligen», comenta Ayane, ordenando su estuche junto a la ventana.", "«{name}, el pasillo sonó distinto esta mañana, y no fue casualidad», dice Ayane, con una sonrisa serena."],
          me: ["«Me costó pedirlo, pero se sintió bien decir cómo me gusta que me llamen.»", "«Sawako lo dijo a su manera y eso bastó. Yo solo estuve cerca por si me necesitaba.»"],
          close: ["«Pedir respeto no es molestar», responde Ayane. «Es una forma tranquila de cuidarse».", "«Eso también es confianza», responde Ayane. «Ya no te escondes detrás de una etiqueta, y los demás lo notan»."]
        },
        chizuru: {
          open: ["«¡{name}! ¿Viste la cara del chico? ¡Dijo el nombre de Sawako como si fuera un trofeo!», exclama Chizuru, y enseguida baja el tono para no asustar a nadie.", "«{name}, juro que casi me emociono. Ese nombre suena bien en voz alta, ¿sabes?», dice Chizuru, con los ojos brillantes."],
          me: ["«Gracias por levantarte así. Nunca había sentido que alguien me defendiera sin hacerme sentir pequeña.»", "«Chizuru defiende a quienes quiere a su manera: ruidosa, pero siempre sincera.»"],
          close: ["«Para eso estamos», contesta Chizuru, golpeándose el pecho. «Y si alguien se equivoca, ¡lo practicamos hasta que le salga!».", "«¡Entonces mañana lo repetimos todos juntos!», contesta Chizuru entre risas. «Hasta que nadie se acuerde del apodo»."]
        }
      }
    },
    {
      friends: true,
      title: "Repaso en la biblioteca",
      gameTitle: "Tarde de repaso",
      background: "./assets/ce2746afefa289210a09a4412149d437.webp",
      sign: "SALA<br>DE ESTUDIO",
      clue: "Libreta",
      storyLabel: "BIBLIOTECA",
      choiceTitle: "Atreverse a preguntar",
      clueText: "La libreta de repaso tiene tres colores de resaltador y flechas que conectan ideas. En una esquina hay una pregunta sin respuesta, escrita con letra pequeña. Preguntar no es un fallo: es el primer paso para entender.",
      panels: [
        "Se acercan los exámenes y la biblioteca del instituto se llena de un silencio estudioso. Chizuru llega con una pila de cuadernos y cara de rendición anticipada; Ayane, con un termo de té y una lista de temas ordenada por prioridad.",
        "Sawako ha reservado una mesa grande al fondo. Reparte sus apuntes con cuidado y explica un tema difícil con una paciencia que sorprende a todos. Nadie se burla de ella ni de las preguntas ajenas; por primera vez, estudiar se siente como estar acompañada.",
        "Ryu se asoma desde otra mesa, tan tranquilo como siempre, y comenta algo sobre el cansancio. Chizuru se sonroja un segundo, finge que no pasa nada y vuelve a su cuaderno con una concentración exagerada que no engaña a Ayane.",
        "Kazehaya se sienta frente a Sawako y confiesa que una fórmula se le resiste. Ella duda: no quiere equivocarse delante de todos. Aun así plantea su respuesta, y descubre que un error dicho en voz alta se corrige entre varios sin que nadie se sienta juzgado.",
        "Cae la tarde y la bibliotecaria avisa que cierran pronto. Nadie quiere irse todavía. Mientras recogen, Ayane propone repetir el plan la semana siguiente; Sawako acepta sin pensarlo demasiado y se da cuenta de que ya no cuenta los días, solo espera el próximo encuentro."
      ],
      greeting: "La luz dorada entra por los ventanales de la biblioteca. Ayane revisa sus notas y Chizuru bosteza con dramatismo. Sawako ordena su libreta junto a la mesa. Hay trabajo por delante, pero también ganas de hacerlo juntos.",
      prompt: "Sawako duda si preguntar lo que no entiende. ¿Qué le dices al grupo?",
      promptAlt: "Sawako duda si preguntar. ¿Cómo haces que sienta que su pregunta es bienvenida?",
      options: [
        ["«Hay algo que no entiendo. ¿Me ayudan a verlo juntas?»", "«Yo también tengo dudas. ¿Las revisamos entre todos?»", 3],
        ["«Creo que me equivoqué. ¿Puedo intentarlo otra vez?»", "«Equivocarse es parte de aprender. Inténtalo, aquí te escuchamos.»", 3],
        ["Anotar la duda en la libreta y esperar a que sea más fácil preguntarla.", "Dejarle una nota discreta con la pregunta para que la responda a su ritmo.", 2]
      ],
      reply: "La duda no desaparece de golpe, pero entre varias explicaciones distintas la fórmula por fin tiene sentido. {other} respira con alivio. Chizuru celebra como si hubieran ganado un campeonato y Ayane le pide que baje la voz sin esconder su sonrisa.",
      minigame: "courage",
      talk: {
        ayane: {
          open: ["«Hice un plan de repaso por colores, pero sé que los planes cambian», dice Ayane, empujando una taza de té hacia ti.", "«{name}, esta vez preguntaste antes de que el problema creciera. Eso se nota», dice Ayane, anotando algo en su lista."],
          me: ["«Preguntar me da nervios, pero con ustedes cerca me cuesta menos.»", "«No tengo todas las respuestas, pero puedo escuchar y buscar con ella.»"],
          close: ["«Entonces empecemos por lo que sí sabemos y vayamos avanzando», responde Ayane.", "«Seguiremos así», responde Ayane. «Cada pregunta hace que el siguiente tema pese menos»."]
        },
        chizuru: {
          open: ["«¡No entiendo nada de química y no me da vergüenza decirlo!», declara Chizuru, con una carcajada que hace girar la cabeza a media biblioteca.", "«{name}, ¿viste que me atreví a preguntar? ¡Hasta Ryu levantó una ceja!», dice Chizuru, intentando disimular un sonrojo."],
          me: ["«Me alegra que lo digas sin miedo. Me recuerda que yo también puedo preguntar.»", "«Hablar sin miedo es buena idea. Yo también quiero aprender a hacerlo.»"],
          close: ["«Aquí nadie sobra», dice Chizuru, bajando la voz. «Pregunta lo que quieras; para eso hay cuatro cabezas en esta mesa».", "«¡Y la próxima vez traigo galletas!», promete Chizuru. «Se estudia mejor comiendo»."]
        }
      }
    },
    {
      title: "Un festival para todos",
      gameTitle: "Preparativos del festival",
      background: "./assets/images (1).jpg",
      sign: "FESTIVAL<br>ESCOLAR",
      clue: "Cartel",
      storyLabel: "FESTIVAL",
      choiceTitle: "Mantener la calma en equipo",
      clueText: "El cartel del festival está a medio pintar: faltan los últimos pétalos y alguien dejó el pincel sobre la mesa. Al lado, una nota pide voluntarios sin exigir nada. Participar, a veces, empieza con acercarse a mirar.",
      panels: [
        "El instituto amanece cubierto de cintas de colores y carteles pintados a mano. Hoy se prepara el festival de primavera, y la clase de Sawako montará un puesto de té y dulces. Hay nervios, listas y mucho trabajo por repartir.",
        "Kurumi, una compañera muy popular, coordina a un grupo y reparte tareas con una sonrisa impecable. Al ver a Sawako duda un instante: aún no sabe si debe sumarla a su equipo. No es hostil, solo cautelosa, y Sawako lo nota sin tomarlo como una puerta cerrada.",
        "Sawako ofrece su ayuda sin pedir un puesto especial. Se encarga de las tazas, las etiqueta con cuidado y las reparte por las mesas. Pasa horas sin sentarse ni quejarse, hasta que Kurumi repara en todo el trabajo silencioso que ha terminado sin que nadie se lo pidiera.",
        "Surge un problema de última hora: falta una caja de dulces. El grupo se tensa y alguien sugiere buscar a quien llegó tarde. Sawako propone buscar primero la caja y no al culpable; Kazehaya ya revisa el almacén mientras Ayane y Chizuru se reparten los pasillos como una brigada de rescate.",
        "La caja aparece junto a la puerta, tapada por una cortina. Todos se ríen de puro alivio. Kurumi admite que juzgó sin conocerla y le propone servir juntas el primer turno. El festival empieza con la clase unida y Sawako, al frente, sostiene una bandeja con una sonrisa nueva."
      ],
      greeting: "El patio huele a té caliente y a cinta recién cortada. Kazehaya ayuda a colgar el último cartel; Ayane y Chizuru discuten entre risas dónde poner la mesa de dulces. Sawako sostiene una bandeja con la mirada de quien llevaba tiempo esperando este día.",
      prompt: "Hay una caja de dulces perdida y el grupo está tenso. ¿Cómo ayudas a mantener la calma?",
      promptAlt: "El grupo se tensa por un error. ¿Cómo ayudas a Sawako a mantener la calma y buscar soluciones?",
      options: [
        ["«Busquemos la caja primero. Después veremos qué pasó.»", "«Sawako tiene razón: busquemos juntos antes de culpar a nadie.»", 3],
        ["«Cometer un error no nos hace menos equipo. Dividamos los pasillos.»", "«Dividámonos por zonas y volvemos a vernos en cinco minutos.»", 3],
        ["Ofrecerme a quedarme en el puesto mientras los demás buscan.", "Quedarme con ella en el puesto para que no cargue sola con todo.", 2]
      ],
      reply: "Entre varias manos, la búsqueda es rápida y ordenada. {other} sonríe al ver que nadie terminó señalando a otra persona. Al otro lado del patio suena la música del festival y el grupo vuelve al puesto sin rencores.",
      minigame: null,
      talk: {
        main: {
          open: ["«Faltan pocos minutos para abrir y siento un cosquilleo en el estómago», dice {speaker}, acomodando una cinta.", "«{name}, mira lo que lograron: nadie buscó culpables y el puesto sigue en pie», dice {speaker}, con una sonrisa."],
          me: ["Sawako respira hondo y mira las mesas, los carteles y a sus amigos. Por primera vez no siente que observa desde fuera: está dentro del lugar y es parte de él.", "Kazehaya observa el puesto y al grupo reunido. Piensa que nadie necesitó una gran frase para mantener la calma: bastó con escuchar y repartir el trabajo entre todos."],
          close: ["«Gracias por estar aquí», responde {speaker}. «Pase lo que pase en el festival, ya lo estamos viviendo juntos».", "«Gracias por llegar hasta aquí», responde {speaker}. «Lo que sigue también lo recorremos a nuestro ritmo, con todos ellos al lado»."]
        }
      }
    },
    {
      friends: true,
      title: "Un almuerzo para compartir",
      gameTitle: "La hora del almuerzo",
      background: "./assets/images.jpg",
      sign: "PATIO<br>DEL ALMUERZO",
      clue: "Bento",
      storyLabel: "ALMUERZO",
      choiceTitle: "Ofrecer un lugar en la mesa",
      clueText: "La caja de almuerzo de Sawako guarda una nota doblada con el menú del día, escrita con letra cuidadosa por si alguien quería probar un poco. No es una prueba ni una invitación forzada; es otra forma de decir «aquí también hay lugar para ti».",
      panels: [
        "Llega el mediodía y el patio se llena de cajas de almuerzo abiertas y conversaciones que se cruzan. Sawako carga la suya con las dos manos, como si llevara algo frágil. Hace semanas comía sola; hoy sabe que alguien podría hacerle sitio.",
        "Ayane abre su caja y descubre que su plato favorito se repite por tercera vez en la semana. Chizuru, en cambio, vuelve de la tienda con tres panes y ninguna idea de cómo repartirlos. Entre las dos improvisan un menú que cambia a cada minuto.",
        "Sawako les ofrece probar el relleno que preparó con su abuela. Teme que sepa raro o que parezca demasiado casero, pero Chizuru lo prueba con los ojos cerrados y declara que es el mejor descubrimiento del trimestre. Ayane lo prueba despacio y pregunta por la receta.",
        "Una compañera de otra clase se detiene a mirar desde lejos. Sawako lo nota: conoce esa manera de quedarse en el borde de un grupo. Duda un instante, porque no quiere incomodar, y luego mueve su bolso para dejar libre un hueco en la banca.",
        "La compañera acepta, se sienta y confiesa que nunca se atrevía a acercarse. Nadie hace un discurso; solo se reparten el pan y se ríen cuando Chizuru deja caer un onigiri. Sawako comprende que hacer sitio también es una manera de agradecer el que le hicieron."
      ],
      greeting: "El patio huele a arroz recién abierto y a fruta pelada. Ayane ordena sus palillos y Chizuru cuenta, con cara de tragedia, que se le olvidó el postre. Sawako sostiene su caja con una sonrisa insegura, pero dispuesta a compartirla.",
      prompt: "Alguien se detiene cerca de la banca sin atreverse a sentarse. ¿Qué haces?",
      promptAlt: "Sawako ha notado a alguien que mira desde lejos. ¿Cómo la animas a invitarla?",
      options: [
        ["«Hay espacio aquí. ¿Quieres acompañarnos a almorzar?»", "«Sawako sabe lo que se siente. Anímate a invitarla, yo te acompaño.»", 3],
        ["«Preparé de más. ¿Te gustaría probar un poco?»", "«Si quieres compartir tu almuerzo, es una buena forma de empezar.»", 3],
        ["Sonreír desde la banca y esperar a que decida acercarse.", "Quedarme cerca y no apresurarla, por si prefiere acercarse sola.", 2]
      ],
      reply: "La compañera se sienta con cuidado y acepta un trozo de tortilla. {other} sonríe al ver la escena. Chizuru anuncia que la banca oficialmente necesita más sitio, y Ayane responde que ya se encargará de conseguirlo.",
      minigame: null,
      talk: {
        ayane: {
          open: ["«Estaba pensando que una mesa se parece a una amistad: al principio parece pequeña, y luego descubres que cabe más gente», dice Ayane, repartiendo servilletas.", "«{name}, hoy fuiste tú quien dejó un hueco libre. Lo noté, y creo que ella también», dice Ayane, con una sonrisa tranquila."],
          me: ["«Antes yo era la que miraba desde lejos. Hoy me tocó hacer espacio y me dio mucha alegría.»", "«Sawako lo hizo sin pensarlo demasiado. A veces la bondad llega antes que las palabras.»"],
          close: ["«Eso es lo que hace especial a este grupo», responde Ayane. «Nadie tuvo que pedir permiso para entrar».", "«Así se construye un lugar», responde Ayane. «Con gestos pequeños que se repiten todos los días»."]
        },
        chizuru: {
          open: ["«¡{name}! Si fuera por mí, esta banca sería una fiesta permanente, pero tú le pusiste el ambiente justo», dice Chizuru, con la boca llena.", "«{name}, ¿viste lo que hiciste? ¡Casi nadie se atreve a invitar! Yo me quedo callada de la emoción», dice Chizuru, y se tapa la boca al darse cuenta de lo que dijo."],
          me: ["«Gracias por probar mi comida sin hacer caras. Me dio confianza.»", "«Chizuru siempre sabe hacer sentir bien a los demás, incluso cuando se le cae el almuerzo.»"],
          close: ["«¡Es que tu comida estaba rica!», responde Chizuru. «Y además, ahora tengo excusa para pedirte la receta».", "«¡Prometo guardar siempre un trozo para quien llegue!», contesta Chizuru. «Y no solo de pan»."]
        }
      }
    },
    {
      title: "Cambio de asientos",
      gameTitle: "El sorteo de la clase",
      background: "./assets/images (2).jpg",
      sign: "SALÓN<br>DE CLASES",
      clue: "Papeleta",
      storyLabel: "ASIENTOS",
      choiceTitle: "Saludar al nuevo vecino de mesa",
      clueText: "La papeleta del sorteo tiene un número escrito con lápiz y una esquina arrugada de tanto apretarla. Sawako la sostuvo con las dos manos antes de abrirla. Un número no decide cómo será el trato con los demás, pero sí puede abrir una puerta.",
      panels: [
        "Esta mañana, el profesor anuncia un cambio de asientos. Toda la clase protesta y Sawako no dice nada, pero siente que algo se le encoge en el pecho. Se había acostumbrado a su rincón, a su ventana y a las caras conocidas que lo rodeaban.",
        "Los números se reparten desde una caja y las bromas se multiplican. Chizuru jura que tiene un presentimiento sobre su suerte; Ayane espera con calma. Sawako sostiene su papeleta hasta que le tiemblan los dedos, y al fin la abre.",
        "Su nueva mesa queda en el centro del aula, rodeada de compañeros con quienes casi nunca habló. Al sentarse, escucha un murmullo de curiosidad. No sabe si es bienvenida o es solo una pausa; respira hondo y deja sus cuadernos con cuidado.",
        "Su nuevo vecino de mesa, un chico algo distraído, le pregunta si puede pedir prestado un lápiz. Sawako tarda en responder porque busca la mejor manera de decir que sí. Cuando por fin le entrega el lápiz, el chico se ríe: acaba de notar que él tenía otro en la oreja.",
        "La risa suena amable, y Sawako se descubre riéndose también. En el fondo del aula, Kazehaya la mira de reojo y sonríe; no hace falta que se acerque. Entiende que cambiar de lugar puede ser un poco incómodo, pero también una oportunidad para conocer gente nueva."
      ],
      greeting: "El aula está llena de sillas arrastradas y cuadernos que cambian de dueño. Sawako coloca sus cosas en la mesa del centro con mucho cuidado. A pocos pasos, {other} espera a que el movimiento termine para poder saludarla sin interrumpir.",
      prompt: "Tu nuevo compañero de mesa te saluda con timidez. ¿Cómo respondes?",
      promptAlt: "Sawako tiene un compañero de mesa nuevo y no sabe cómo empezar. ¿Cómo le das confianza?",
      options: [
        ["«Hola, soy Sawako. Encantada de compartir mesa contigo.»", "«No te preocupes si es difícil empezar. Ya habrá tiempo de conocerse.»", 3],
        ["«Puedo prestarte mi lápiz si lo necesitas. Tengo de sobra.»", "«Un gesto pequeño, como prestar un lápiz, ayuda a romper el hielo.»", 3],
        ["Sonreír y esperar a que él empiece la conversación.", "Quedarme cerca por si ella quiere que la ayude a empezar.", 2]
      ],
      reply: "El compañero se anima a presentarse y menciona que le gusta dibujar. {other} se acerca un momento a saludar y ofrece una sonrisa de aliento. Sawako descubre que cambiar de mesa no significa perderlo todo, sino sumar caras nuevas.",
      minigame: null,
      talk: {
        main: {
          open: ["«Cambiar de lugar da un poco de miedo, pero me alegra haber visto cómo te presentaste», dice {speaker}, apoyándose en un pupitre.", "«{name}, parece que ya te acostumbraste a tu nueva mesa. Fue más rápido de lo que pensé», dice {speaker}, con una sonrisa."],
          me: ["Sawako reconoce que al principio quiso volver a su rincón, pero ahora entiende que los lugares no son lo importante: lo son las personas que los llenan.", "Kazehaya piensa que él también tuvo que aprender a cambiar de sitio y a conocer gente nueva, y que esa tarea nunca termina."],
          close: ["«Lo hiciste bien», responde {speaker}. «Y si en algún momento te sientes incómodo, podemos volver a hablar».", "«Estoy contento de que te hayas sentado donde te tocó», responde {speaker}. «Se ve que los demás también»."]
        }
      }
    },
    {
      friends: true,
      title: "Determinación",
      gameTitle: "Un paso decidido",
      background: "./assets/ce2746afefa289210a09a4412149d437.webp",
      sign: "AULA<br>DE TAREAS",
      clue: "Lista de tareas",
      storyLabel: "DECISIÓN",
      choiceTitle: "Tomar una decisión propia",
      clueText: "La lista de tareas de la clase tiene un nombre casi borrado al final: el de Sawako, escrito con trazo firme para limpiar el aula después de las clases. Nadie se lo pidió; ella decidió apuntarse. Elegir por uno mismo también es una forma de valentía.",
      panels: [
        "Un día cualquiera, Sawako se queda mirando la lista de tareas de limpieza. Nadie quiere el turno de la tarde. Ayane sugiere dejarlo al azar, y Chizuru ya está pensando en una excusa. Sawako siente que debería decir algo, pero no encuentra el momento.",
        "Durante la tarde, repasa las razones por las que dudaba. Teme parecer demasiado servicial, o que la tomen por alguien que quiere llamar la atención. Aun así, algo dentro de ella le dice que el miedo no es una buena razón para quedarse callada.",
        "Respira hondo, camina hasta el frente del aula y escribe su nombre en la lista. No lo hace por obligación ni para impresionar a nadie; lo hace porque quiere. Al soltar el marcador, descubre que sus manos ya no tiemblan tanto como antes.",
        "Ayane se acerca y escribe su nombre debajo, sin comentar nada. Chizuru las mira un segundo, suspira con teatralidad y añade el suyo. Pocos minutos después, la lista tiene seis nombres más. Un gesto decidido puede ser contagioso.",
        "Al terminar el día, el aula brilla bajo la luz anaranjada y el trabajo compartido resulta ligero. Sawako se apoya en una escoba y piensa que su decisión no cambió el mundo, pero sí su manera de mirarse: ya no es alguien que espera, sino alguien que elige."
      ],
      greeting: "El sol de la tarde dibuja franjas anaranjadas sobre el piso del aula. Ayane revisa la lista y Chizuru finge buscar la escoba más pequeña. Sawako sostiene el marcador con firmeza, lista para dar un paso que lleva días pensando.",
      prompt: "Sawako quiere apuntarse al turno de limpieza. ¿Cómo la acompañas?",
      promptAlt: "Sawako quiere dar un paso por su cuenta. ¿Cómo la apoyas sin decidir por ella?",
      options: [
        ["«Quiero hacerlo. Me gustaría ayudar a que el aula quede bien.»", "«Es tu decisión, Sawako. Estaré aquí si necesitas algo.»", 3],
        ["«Me da nervios, pero prefiero intentarlo a quedarme con la duda.»", "«Si te sientes lista, adelante. Nadie te va a juzgar por intentarlo.»", 3],
        ["Esperar a ver si alguien más se anima y sumarme después.", "Acompañarla con el marcador en la mano, sin apresurarla.", 2]
      ],
      reply: "El nombre queda escrito con trazo firme y otros compañeros lo siguen. {other} asiente con respeto. Chizuru levanta una escoba como si fuera una bandera, y Ayane sonríe al ver que el aula se llena de voces y risas mientras se reparten las tareas.",
      minigame: "courage",
      talk: {
        ayane: {
          open: ["«Decidir algo por uno mismo siempre cuesta, pero después se siente como abrir una ventana», dice Ayane, recogiendo un trapo.", "«{name}, lo hiciste sin esperar a que nadie te lo pidiera. Eso cambia el ambiente de toda una clase», dice Ayane."],
          me: ["«Tenía miedo de parecer exagerada, pero ahora sé que mi decisión importa.»", "«Sawako se animó sola. Yo solo quise estar cerca por si me necesitaba.»"],
          close: ["«Con eso basta», responde Ayane. «No hace falta que los demás lo entiendan al instante».", "«Seguirás sorprendiéndote», responde Ayane. «Ya verás cuánto te alegra cada decisión propia»."]
        },
        chizuru: {
          open: ["«¡{name}! ¿Quién iba a decir que limpiar el aula sería tan emocionante?», exclama Chizuru, agitando la escoba.", "«{name}, juro que casi me escondo cuando vi la lista, pero verte decidida me dio vergüenza de mí misma», dice Chizuru, riendo."],
          me: ["«Gracias por apuntarte conmigo. Se siente más ligero cuando se hace en grupo.»", "«Chizuru tiene la costumbre de contagiar ánimo, aunque a veces sea sin querer.»"],
          close: ["«¡Para eso están los equipos!», responde Chizuru. «Si alguien se cansa, le pasamos la escoba».", "«¡Y después nos merecemos un helado!», responde Chizuru. «Que la valentía también se celebra»."]
        }
      }
    },
    {
      title: "Un mensaje malinterpretado",
      gameTitle: "El camino de regreso",
      background: "./assets/d0f72c8f6cbc3c3fe3e52829d3856469.webp",
      sign: "CAMINO<br>DE VUELTA",
      clue: "Mensaje",
      storyLabel: "MALENTENDIDO",
      choiceTitle: "Preguntar antes de suponer",
      clueText: "El mensaje está escrito con prisa y le faltan dos palabras clave, lo que cambia su sentido por completo. Quien lo leyó solo vio lo que temía ver. Una pregunta a tiempo habría bastado para entenderlo; basta una frase más para que la duda no crezca.",
      panels: [
        "La tarde es tibia y el camino de vuelta está casi vacío. Sawako camina sola, repasando mentalmente una conversación que no terminó de entender. Un mensaje recibido hace horas le sigue dando vueltas en la cabeza y le aprieta el estómago.",
        "Alguien le contó que Kazehaya dijo algo sobre ella, sin explicar bien qué. En su mente, la frase se transforma en lo peor: que lo molestó, que se cansó de su torpeza. Cada paso aumenta la duda, y su respiración se vuelve más corta.",
        "Kurumi la alcanza en la esquina y le habla con amabilidad, pero deja caer comentarios que no ayudan: «Quizá deberías darle espacio». Sawako lo toma como una confirmación. Agradece el consejo por educación y sigue caminando con el corazón encogido.",
        "Más adelante, encuentra a Kazehaya esperándola junto a un poste. Está agitado, como si hubiera corrido; trae un papel arrugado en la mano. Antes de que ella hable, él explica que quiso aclarar algo y que su mensaje salió mal escrito. Su voz suena sincera y preocupada.",
        "Sawako comprende que la frase, tal como la había imaginado, no existía. Se ríen del malentendido, aunque con un poco de nervios. Aprende que preguntar y escuchar es mejor que adivinar, y que una duda dicha en voz alta pesa menos que una guardada."
      ],
      greeting: "El camino de regreso se tiñe de naranja y las sombras se alargan. Kazehaya espera junto al poste con un papel arrugado en la mano. Sawako se detiene a unos pasos, con la duda todavía latiendo bajo el pecho.",
      prompt: "Hubo un malentendido por un mensaje mal escrito. ¿Cómo lo resuelves?",
      promptAlt: "Sawako cree que algo salió mal por tu mensaje. ¿Cómo lo aclaras con calma?",
      options: [
        ["«Leí tu mensaje y me confundí. ¿Me explicas qué quisiste decir?»", "«Quiero aclarar el mensaje. Seguro que no quise decir lo que parece.»", 3],
        ["«Prefiero preguntarte a quedarme imaginando cosas.»", "«Gracias por esperar. Dime lo que sentiste y lo hablamos sin prisa.»", 3],
        ["Guardar el mensaje y esperar a que pase el momento incómodo.", "Dar un paso atrás y esperar a que ella decida cuándo hablar.", 2]
      ],
      reply: "La explicación es sencilla y el nudo se deshace poco a poco. {other} suspira aliviado y le pide que, la próxima vez, pregunte antes de suponer. Caminan juntos el resto del trayecto, con una confianza un poco más firme que antes.",
      minigame: null,
      talk: {
        main: {
          open: ["«Corrí para alcanzarte porque no quería que te quedaras con una idea equivocada», dice {speaker}, recuperando el aliento.", "«{name}, me alegra que preguntaras. Si no, la duda habría crecido en silencio», dice {speaker}, con una sonrisa aliviada."],
          me: ["Sawako reconoce que, al leer el mensaje, su mente corrió hacia lo peor. Ahora entiende que escuchar la versión de la otra persona es una forma de cuidar la amistad.", "Kazehaya piensa que escribir con prisa fue un error, y que hablar en persona lo habría evitado. Se promete explicar mejor lo que siente."],
          close: ["«A veces uno imagina más de lo que ocurre», responde {speaker}. «Lo importante es que lo aclaramos».", "«Gracias por darme la oportunidad de explicarme», responde {speaker}. «Es mejor hablar claro y a tiempo»."]
        }
      }
    },
    {
      friends: true,
      title: "Una tarde de verano",
      gameTitle: "El río en vacaciones",
      background: "./assets/images (1).jpg",
      sign: "TARDE<br>DE VERANO",
      clue: "Abanico",
      storyLabel: "VERANO",
      choiceTitle: "Proponer un plan en grupo",
      clueText: "El abanico tiene un dibujo de pétalos y una frase escrita a lápiz en una esquina: «Nos vemos el sábado». La tinta es nueva y el papel está tibio, como si alguien lo hubiera usado hace un momento. Un plan sencillo puede ser el comienzo de un buen recuerdo.",
      panels: [
        "Llega el verano y con él las vacaciones. El aire huele a hierba tibia y las cigarras zumban sin parar. Sawako lee un mensaje de Ayane en el que propone pasar una tarde junto al río. Lo relee tres veces antes de atreverse a responder.",
        "El sábado, Sawako llega con una cesta de frutas y la sensación de que lleva algo importante entre las manos. Chizuru ya está descalza en la orilla, y Ayane extiende una manta con calma. Nadie le pide nada especial; solo que se siente a su lado.",
        "Ryu aparece más tarde con una bolsa de hielo y una caña de pescar que nadie pidió. Chizuru intenta comportarse con naturalidad, pero se le cae un zapato al agua. Ayane se ríe con discreción y Sawako corre a rescatarlo con las medias mojadas hasta las rodillas.",
        "Kazehaya llega al caer la tarde, algo agitado, con una sonrisa que contagia al grupo. Se sienta junto a Sawako y le cuenta que casi no pudo venir. Ella comprende que, para él, estar ahí también fue una decisión. El río refleja los últimos rayos de sol.",
        "Al anochecer, el grupo se queda en silencio mirando el agua. Sawako piensa en cuántas cosas cambiaron desde la primavera: ya no cuenta las miradas, sino los momentos. Mientras los mosquitos zumban y alguien reparte el último trozo de sandía, comprende que este verano será distinto."
      ],
      greeting: "La luz dorada se desliza sobre el agua y las cigarras llenan el aire. Ayane acomoda una manta junto a la orilla, y Chizuru intenta atrapar un zapato que flota río abajo. Sawako sostiene una cesta de frutas con los ojos brillantes.",
      prompt: "El grupo busca un plan para el próximo fin de semana. ¿Qué propones?",
      promptAlt: "Sawako quiere proponer un plan pero duda. ¿Cómo la animas a hacerlo?",
      options: [
        ["«¿Qué les parece si el próximo sábado vamos a ver los fuegos artificiales?»", "«Si tienes una idea, ¡dila! Seguro que todos estaremos encantados.»", 3],
        ["«Me gustaría preparar algo para llevar. ¿Alguien quiere ayudarme?»", "«Tu cesta estuvo genial. ¿Te animas a repetirla para el próximo plan?»", 3],
        ["Decir que lo que decidan está bien y acompañar al grupo.", "Dejar que ella tome la iniciativa y acompañarla en lo que elija.", 2]
      ],
      reply: "Chizuru lanza un grito de alegría y Ayane sonríe ante la idea. {other} asiente con entusiasmo. Mientras el cielo se oscurece, empiezan a repartir tareas y bromas para el próximo plan, y el río sigue su curso como si también quisiera participar.",
      minigame: null,
      talk: {
        ayane: {
          open: ["«El verano tiene algo especial: hace que los planes parezcan más fáciles», dice Ayane, mientras pela una naranja.", "«{name}, me alegra que hayas propuesto algo. Ahora siento que de verdad somos un grupo», dice Ayane."],
          me: ["«Nunca pensé que tendría tantos planes en vacaciones. Gracias por invitarme.»", "«Sawako tiene ideas más hermosas de lo que cree. Solo necesita atreverse a decirlas.»"],
          close: ["«Lo bonito es que no hay prisa», responde Ayane. «Cada plan puede crecer a su ritmo».", "«Y todavía quedan muchos veranos por delante», responde Ayane. «No lo olvides»."]
        },
        chizuru: {
          open: ["«¡{name}! ¿Viste mi zapato? Se fue de viaje sin avisar», dice Chizuru, escurriendo agua de la media.", "«{name}, ¿puedes creer que ya estamos organizando el próximo plan? ¡Qué rápido pasa el tiempo!», dice Chizuru, con las manos en las mejillas."],
          me: ["«Contigo cerca, hasta perder un zapato se vuelve una aventura divertida.»", "«A Chizuru todo le parece una aventura, y eso hace que el grupo nunca se aburra.»"],
          close: ["«¡Y la próxima vez traigo un zapato de repuesto!», responde Chizuru, entre risas.", "«¡Será el mejor verano de todos!», responde Chizuru. «Y tú vas a recordarlo con una sonrisa»."]
        }
      }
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
    sincerity = Math.min(maxSincerity(), sincerity + points);
    $("#sincerity-value").textContent = String(sincerity);
    $("#sincerity-fill").style.width = `${(sincerity / maxSincerity()) * 100}%`;
  }

  function setImage(image, src, alt) {
    image.hidden = false;
    image.dataset.fallbackApplied = "false";
    image.src = src;
    image.alt = alt;
  }

  const maxSincerity = () => Math.max(30, chapters.length * 3);

  function hasFriends() {
    return Boolean(chapters[chapterIndex].friends);
  }

  function goNextChapter() {
    if (chapterIndex >= chapters.length - 1) showEnding();
    else startChapter(chapterIndex + 1);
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
    $("#home-eyebrow").textContent = `KIMI NI TODOKE · CAPÍTULO ${chapterIndex + 1} DE ${chapters.length}`;
    $("#start-button").innerHTML = `Comenzar el capítulo <span aria-hidden="true">→</span>`;
    $("#cover-caption").innerHTML = `${chapterIndex + 1} de ${chapters.length} capítulos<br>para llegar a ti`;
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
    const isFriendsChapter = hasFriends();
    $("#story-eyebrow").textContent = `${chapterLabel()} · ESCENA ${chapterIndex + 1}.1`;
    $("#story-title").textContent = chapter.title;
    $("#story-subtitle").textContent = `Viñetas narradas · ${storyIndex + 1} de ${chapter.panels.length}`;
    $("#panel-count").textContent = `0${storyIndex + 1} / 0${chapter.panels.length}`;
    $("#story-next").innerHTML = storyIndex === chapter.panels.length - 1
      ? 'Ir a la escena jugable <span aria-hidden="true">→</span>'
      : 'Siguiente viñeta <span aria-hidden="true">→</span>';
    $("#story-background-label").textContent = chapter.storyLabel || (chapterIndex === 0 ? "SAKURA" : hasFriends() ? "AMISTAD" : "INSTITUTO");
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
      hasFriends() ? "./assets/Ayane.webp" : player.otherImage,
      hasFriends() ? "Ayane Yano" : player.other);
    $("#companion").classList.toggle("visible", hasFriends());
    $("#companion").setAttribute("aria-hidden", String(!hasFriends()));
    $("#friend").setAttribute("aria-label", hasFriends() ? "Ayane Yano" : player.other);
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
      : nearPerson ? `¡Estás cerca de ${target.name}! Pulsa INTERACTUAR` : `Acércate a ${hasFriends() ? "Ayane o Chizuru" : characters[selectedPlayer].other}`;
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
    if (hasFriends()) {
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
    $("#game-hint").textContent = `Pista encontrada. Ahora puedes acercarte a ${hasFriends() ? "Ayane o Chizuru" : characters[selectedPlayer].other}.`;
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
    const custom = chapter.talk && chapter.talk[target.id];
    if (custom) {
      const fill = (text) => text
        .replaceAll("{name}", playerName)
        .replaceAll("{other}", characters[selectedPlayer].other)
        .replaceAll("{speaker}", target.name);
      return [
        { speaker: target.name, text: fill(custom.open[warmResponse ? 1 : 0]) },
        { speaker: playerName, text: fill(custom.me[selectedPlayer === "sawako" ? 0 : 1]) },
        { speaker: target.name, text: fill(custom.close[warmResponse ? 1 : 0]) }
      ];
    }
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
    if (!chapters[chapterIndex].options.length) {
      goNextChapter();
      return;
    }
    renderChoices();
  }

  function renderChoices() {
    const chapter = chapters[chapterIndex];
    $("#choice-eyebrow").textContent = `${chapterLabel()} · ESCENA ${chapterIndex + 1}.3`;
    $("#choice-title").textContent = chapterIndex === 0 ? "Responder al saludo" : chapterIndex === 3 ? "Dar un paso con sinceridad" : chapterIndex === 1 ? "Hablar frente a los rumores" : "Una amistad de confianza";
    if (chapter.choiceTitle) $("#choice-title").textContent = chapter.choiceTitle;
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
    setDialogue(hasFriends() ? "Ayane y Chizuru" : characters[selectedPlayer].other, reply);
    if (chapter.minigame) {
      $("#action-button").textContent = chapter.minigame === "petals" ? "Jugar al reto" : "Comenzar reto";
      $("#action-button").dataset.step = chapter.minigame;
      $("#game-hint").textContent = chapter.minigame === "petals"
        ? "¡Una ráfaga de sakura! Prepárate para atrapar pétalos."
        : "Un pequeño reto para dar ese paso con valor.";
    } else {
      $("#action-button").textContent = chapterIndex === 3 ? "Ir al reto" : "Continuar capítulo";
      $("#action-button").dataset.step = chapterIndex === 3 ? "courage" : "next";
      $("#game-hint").textContent = hasFriends() ? "El compañerismo también se construye compartiendo." : "Tu voz ha sido escuchada. Puedes seguir cuando quieras.";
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
      goNextChapter();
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
    $("#ending-message").textContent = sincerity >= maxSincerity() * 0.6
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
    $("#friend").addEventListener("click", () => beginInteraction(hasFriends() ? "ayane" : "main"));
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
    $("#challenge-continue").addEventListener("click", goNextChapter);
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