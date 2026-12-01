import { choice, order, sentence, writing } from '../activity.js';

const base = 'Retrieving the base sentence';
const time = 'Adding a time';
const place = 'Adding a place';
const company = 'Adding who with';
const link = 'Connecting ideas';

export default {
  id: 'W02',
  title: 'Expanding sentences',
  goal: 'Add time, place or company to make a short message more useful.',
  cue: 'Find the verb first, then ask when, where or with whom.',
  stretch: 'Move a time phrase to the front and read the sentence back for clarity.',
  paper: 'Booklet pages 3–4 · Add useful details to a complete idea.',
  learn: [
    ['Retrieve the base / Recupera la frase base', 'From W01: name the action first. What is the verb in **Leo cómics**? Say it aloud, then open the example below.', 'Primero identifica el verbo. Después añade información útil.', [['**Leo**', 'I read.'], ['**Leo cómics.**', 'I read comics.']]],
    ['Add useful details / Añade información', '**En** often gives a place, **con** names a companion and **los + day** can describe a weekly habit. A time phrase can also go at the start.', 'Añade dónde, cuándo o con quién. El tiempo puede ir al principio.', [['**Leo cómics en la biblioteca con mi prima.**', 'I read comics in the library with my cousin.'], ['**Los viernes leo cómics.**', 'On Fridays I read comics.']]],
    ['Link two ideas / Une dos ideas', '**Y** adds another idea. **Pero** introduces a contrast. Each idea should make sense to your reader.', 'Usa **y** para añadir una idea y **pero** para marcar un contraste.', [['**Leo cómics y dibujo en casa.**', 'I read comics and draw at home.'], ['**Leo por la tarde, pero por la mañana trabajo.**', 'I read in the afternoon, but in the morning I work.']]],
  ],
  recognise: [
    choice(base, 'Which is a complete action you can expand?', 'Preparo la cena.', ['En la cocina.', 'Con mi padre.'], '**Preparo** is a verb. The other phrases tell you where or with whom.', 'Look for the word that says what someone does.'),
    choice(time, 'Which phrase answers “When?”', 'Después de comer.', ['En el centro.', 'Con mi prima.'], '**Después de comer** means “after eating”. It answers when.', '**después de** = after'),
    choice(place, '“Say where you practise.” Which reply fits?', 'Practico en el gimnasio.', ['Practico por la tarde.', 'Practico con mi equipo.'], '**En el gimnasio** gives a place.', '**el gimnasio** = the gym'),
    choice(company, 'Which sentence tells the reader who joins you?', 'Paseo con mi abuelo.', ['Paseo los lunes.', 'Paseo junto al río.'], '**Con mi abuelo** tells us who is with you.', '**con** = with'),
    choice(base, 'Which base sentence says “I prepare food”?', 'Preparo comida.', ['No preparo comida.', 'Con comida.'], '**Preparo** gives the action. Adding **no** changes it to a negative.', '**preparo** = I prepare'),
    choice(time, 'Which phrase means “every Thursday”?', 'Los jueves.', ['El próximo jueves.', 'Por la noche.'], '**Los jueves** describes a habit. **El próximo jueves** refers to one upcoming Thursday.', '**jueves** = Thursday'),
    choice(place, 'Which phrase answers “Where?”', 'En el polideportivo.', ['A las cuatro.', 'Con mis vecinos.'], '**En el polideportivo** gives the place. **A las cuatro** gives the time.', '**el polideportivo** = sports centre'),
    choice(link, 'Which word marks a contrast? **Dibujo por la mañana, ___ mi amigo dibuja por la noche.**', 'pero', ['y', 'porque'], '**Pero** highlights the contrast between the two times. **Y** would simply add the idea.', '**pero** = but'),
  ],
  build: [
    order(time, 'Build “I draw on Tuesdays”. Try verb first or time first.', ['los martes', 'dibujo'], ['Dibujo los martes.', 'Los martes dibujo.'], 'The time phrase can go before or after the action.', '**los martes** = on Tuesdays'),
    sentence(place, 'Fill the gap with “in the kitchen”. **Preparo la cena ___ .**', ['en la cocina'], 'Use **en** plus the place: **en la cocina**.', '**la cocina** = the kitchen'),
    order(company, 'Build “I dance with my friends”.', ['mis amigos', 'bailo', 'con'], ['Bailo con mis amigos.'], 'Use **con** before the people who join you.', '**bailo** = I dance'),
    sentence(time, 'Translate “I read in the evening”. You can put the time first or last.', ['Leo por la noche.', 'Por la noche leo.', 'Yo leo por la noche.', 'Por la noche yo leo.', 'Leo a la noche.', 'A la noche leo.', 'Yo leo a la noche.', 'A la noche yo leo.'], '**Por la noche** is a natural way to give the time. The time phrase can go in either position.', '**leo** = I read · **la noche** = the evening/night'),
    order(place, 'Build “I take photos at the beach”. You may put the place first.', ['en la playa', 'saco', 'fotos'], ['Saco fotos en la playa.', 'En la playa saco fotos.'], '**Saco fotos** is the core idea. **En la playa** adds the location.', '**saco fotos** = I take photos'),
    sentence(company, 'Fill the gap with “with my neighbours”. **Camino ___ .** Use the masculine or mixed plural.', ['con mis vecinos'], '**Con mis vecinos** gives company. Use **mis** with plural **vecinos**.', '**vecinos** = neighbours'),
    order(time, 'Build “I train at five”. Try verb first or time first.', ['las cinco', 'entreno', 'a'], ['Entreno a las cinco.', 'A las cinco entreno.'], '**A las cinco** gives the time of the activity.', '**entreno** = I train'),
    sentence(link, 'Add the word that connects two activities. **Leo ___ dibujo.** Use “and”.', ['y'], '**Y** links the two actions: reading and drawing.', 'The word you need adds information.'),
  ],
  adapt: [
    sentence(time, 'Replace “in the morning” with “after class”. **Dibujo por la mañana.** Keep the action.', ['Dibujo después de clase.', 'Después de clase dibujo.', 'Yo dibujo después de clase.', 'Después de clase yo dibujo.', 'Dibujo después de las clases.', 'Después de las clases dibujo.', 'Yo dibujo después de las clases.', 'Después de las clases yo dibujo.'], 'Keep **dibujo** and change the time phrase. **Después de clase** and **después de las clases** both work.', '**después de** = after'),
    sentence(place, 'Repair this sentence. The intended meaning is “I skate in the square”. **Patino la plaza.**', ['Patino en la plaza.', 'En la plaza patino.', 'Yo patino en la plaza.', 'En la plaza yo patino.'], 'Use **en** to show where you skate.', '**la plaza** = the square', [['patino la plaza', 'Add **en** before **la plaza**.']]),
    sentence(company, 'Change who you play with to your sister. **Juego al baloncesto con mis amigos.**', ['Juego al baloncesto con mi hermana.', 'Yo juego al baloncesto con mi hermana.', 'Con mi hermana juego al baloncesto.'], 'Keep the action. Replace **con mis amigos** with **con mi hermana**. Use **mi** with one person.', '**hermana** = sister'),
    sentence(link, 'Combine these using “but”, in this order. **Toco la guitarra. No canto.**', ['Toco la guitarra, pero no canto.', 'Yo toco la guitarra, pero no canto.'], '**Pero** links the contrast. Keep **no** before **canto**.', '**pero** = but', [[' y ', 'The task asks for a contrast. Use **pero**.']]),
    sentence(time, 'Rewrite to say “on Sundays” instead of “on Mondays”. **Corro los lunes.**', ['Corro los domingos.', 'Los domingos corro.', 'Yo corro los domingos.', 'Los domingos yo corro.', 'Corro todos los domingos.', 'Todos los domingos corro.', 'Yo corro todos los domingos.', 'Todos los domingos yo corro.'], '**Los domingos** or **todos los domingos** gives a regular time. Keep **corro**.', '**domingo** = Sunday'),
    sentence(place, 'Add “at home” to **Hago los deberes**. Keep the action.', ['Hago los deberes en casa.', 'En casa hago los deberes.', 'Yo hago los deberes en casa.', 'En casa yo hago los deberes.'], '**En casa** adds where you do the homework.', '**en casa** = at home'),
    sentence(link, 'Join these using “and”, in this order. **Nado. Corro.**', ['Nado y corro.', 'Yo nado y corro.', 'Nado y yo corro.', 'Yo nado y yo corro.'], '**Y** adds the second action without changing its meaning.', 'Keep both verbs.'),
    sentence(base, 'Repair “I live in Oviedo”. **Vivo Oviedo.**', ['Vivo en Oviedo.', 'Yo vivo en Oviedo.', 'En Oviedo vivo.', 'En Oviedo yo vivo.', 'Resido en Oviedo.', 'Yo resido en Oviedo.'], 'From W01: **vivo en** or **resido en** gives your current home.', 'Read your sentence and look for the word introducing the place.'),
  ],
  apply: [
    writing('A rehearsal update', 'A Spanish-speaking exchange partner wants to know about a hobby you do regularly. Write a brief reply in Spanish with invented details.', ['Say what you practise.', 'Say when and where.', 'Say who goes with you.'], ['I gave an activity with a verb.', 'I included both time and place.', 'I said who joins me.'], 'Toco el violín los miércoles en el centro cultural. Practico con una amiga.', '**toco** (I play an instrument) · **los miércoles** (on Wednesdays) · **en** · **con**', 'Underline the action in your mind, then check time, place and company.', 'Add a contrasting activity linked with **pero**.'),
    writing('A photo club reply', 'A school magazine asks what you do away from school. Write a short reply as a fictional contributor.', ['Name a regular activity.', 'Say where and when you do it.', 'Add a second activity using “and” or “but”.'], ['I used a verb for each activity.', 'I gave a place and a time.', 'My connector matches the relationship between the ideas.'], 'Los domingos saco fotos en el centro, pero por la tarde dibujo en casa.', '**saco fotos** (I take photos) · **los domingos** · **en casa** · **y / pero**', 'Answer “where?” and “when?” before you connect the second idea.', 'Change the position of one time phrase to bring that detail into focus.'),
  ],
  checkpoint: [
    writing('A message about helping at an event', 'A Spanish youth centre asks what you normally do to help. Write a short message as a fictional volunteer.', ['Name one task you do.', 'Give the time and place.', 'Mention who helps alongside you.'], ['I named a task with a verb.', 'I gave a time and a place.', 'I said who joins me.'], 'Los viernes preparo la merienda en el centro juvenil con mi primo.'),
    writing('A weekend column', 'Your fictional character is answering a Spanish school blog. Write a short reply about the weekend.', ['Name a morning activity.', 'Give a place for it.', 'Add a different activity for later in the day.'], ['I gave two activities with verbs.', 'I included a place for the first activity.', 'The times make the two activities clear.'], 'Por la mañana paseo por el bosque. Por la tarde preparo la cena en casa.'),
    writing('A library noticeboard reply', 'An exchange group is putting together a list of after-school activities. Reply as a fictional member.', ['Say what you do after school.', 'Give the place.', 'Say who joins you.'], ['I used a verb for the activity.', 'I gave the time and the place.', 'I said who joins me.'], 'Después de clase leo en la biblioteca con mi amiga.'),
  ],
};
