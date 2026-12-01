import { choice, order, sentence, writing } from '../activity.js';

const verb = 'Choosing the verb';
const detail = 'Completing the detail';
const negative = 'Making a negative';
const task = 'Reading the instruction';

export default {
  id: 'W01',
  title: 'Building simple sentences',
  goal: 'Choose a verb and add the detail your reader needs.',
  cue: 'Name the idea first: identity, home, age, family or study.',
  stretch: 'Think of a second way to express the same idea. Check that the meaning stays the same.',
  paper: 'Booklet pages 1–2 · Build a complete idea with a verb and a detail.',
  learn: [
    ['Start with the verb / Empieza por el verbo', 'Choose the verb that does the job. The ending already signals “I”, so **yo** is optional.', 'Elige el verbo según lo que quieras decir. Puedes usar **yo** u omitirlo.', [['**Soy músico.**', 'I am a musician.'], ['**Vivo en León.**', 'I live in León.']]],
    ['Finish the idea / Completa la idea', 'Use **tener** for age and possessions, **vivir en** for where you live and **estudiar** directly before the subject. **Soy de** gives your origin. **Vivo en** gives your current home.', 'Usa **tener** para la edad, **vivir en** para el lugar de residencia y **estudiar** seguido de la asignatura.', [['**Tengo quince años.**', 'I am fifteen years old.'], ['**Estudio arte.**', 'I study art.']]],
    ['Change the meaning / Cambia el sentido', 'Put **no** immediately before the verb to make a negative. If you include **yo**, put it before **no**.', 'Para negar, coloca **no** delante del verbo.', [['**No estudio italiano.**', 'I don’t study Italian.'], ['**Yo no vivo en León.**', 'I don’t live in León.']]],
  ],
  recognise: [
    choice(verb, 'Which sentence says “I am sixteen years old”?', 'Tengo dieciséis años.', ['Soy dieciséis años.', 'Vivo dieciséis años.'], 'Spanish uses **tener** to give someone’s age.', '**tengo** = I have · **soy** = I am'),
    choice(task, '“Say where you live.” Which sentence answers that instruction?', 'Vivo en Lugo.', ['Soy de Lugo.', 'Estudio geografía.'], '**Vivo en** tells the reader where your home is.', '**vivir** = to live', { 'Soy de Lugo.': '**Soy de** gives your origin. For your current home, use **vivo en**.' }),
    choice(detail, 'Which sentence means “I study biology”?', 'Estudio biología.', ['Estudio en biología.', 'Soy biología.'], 'Put the subject directly after **estudio**. **En** would introduce a place or a language of instruction.', '**biología** = biology'),
    choice(negative, 'Which sentence says “I don’t have a cat”?', 'No tengo gato.', ['Tengo no gato.', 'No soy un gato.'], 'Put **no** before **tengo**. Both **No tengo gato** and **No tengo un gato** can express the intended idea.', '**tengo** = I have'),
    choice(verb, 'Which sentence gives someone’s role?', 'Soy voluntaria.', ['Tengo una bicicleta.', 'Vivo en Oviedo.'], '**Soy** can identify your role. **Voluntaria** is the feminine form.', '**voluntaria** = volunteer'),
    choice(task, '“Say where you are from.” Which sentence fits?', 'Soy de Almería.', ['Vivo en Almería.', 'Estudio en Almería.'], '**Soy de** gives your origin. The other answers talk about where you live or study.', '**de** = from'),
    choice(detail, 'Which sentence says “I have a sister”?', 'Tengo una hermana.', ['Tengo un hermana.', 'Soy una hermana.'], 'Use **una** with **hermana**. **Tengo** tells the reader about a family member.', '**una hermana** = a sister'),
    choice(negative, 'Which sentence says “I don’t study French”?', 'No estudio francés.', ['Estudio francés no.', 'No vivo en Francia.'], '**No** comes before **estudio**. **Francés** is the subject studied.', '**estudio** = I study'),
  ],
  build: [
    order(detail, 'Build “I live in a village”.', ['un pueblo', 'vivo', 'en'], ['Vivo en un pueblo.'], 'Keep the place phrase together: **en un pueblo**.', '**vivo** = I live'),
    sentence(verb, 'Complete the gap. “I am a student.” **___ estudiante.**', ['soy'], '**Soy** identifies your role. Write **Soy estudiante** as a full sentence.', 'Think of the first-person form of **ser**.'),
    order(negative, 'Build “I don’t study German”. Use all the pieces.', ['alemán', 'yo', 'estudio', 'no'], ['Yo no estudio alemán.'], 'With **yo** included, the usual order is **yo + no + verb + detail**.', '**alemán** = German'),
    sentence(detail, 'Translate “I have three cousins”. Use the feminine plural.', ['Tengo tres primas.', 'Yo tengo tres primas.'], 'Use **tengo** and the plural **primas** after **tres**.', '**prima** = female cousin', [['^(yo )?soy ', 'Use **tengo** when saying who you have in your family.'], ['^.*(dos|cuatro|prima)$', 'Check the number: use **tres primas**.']]),
    order(detail, 'Build “I am from Valencia”.', ['Valencia', 'de', 'soy'], ['Soy de Valencia.'], '**De** introduces where you are from.', '**soy** = I am'),
    sentence(verb, 'Complete the gap. “I study geography.” **___ geografía.**', ['estudio'], '**Estudio** is the verb that means “I study”.', 'Use the **yo** form of **estudiar**.'),
    order(negative, 'Build “I don’t live in Madrid”.', ['Madrid', 'en', 'vivo', 'no'], ['No vivo en Madrid.'], 'Use **no + vivo** and then **en + place**.', '**vivir en** = to live in'),
    sentence(detail, 'Translate “I am fourteen years old”. Write the number in words.', ['Tengo catorce años.', 'Yo tengo catorce años.'], '**Tengo** expresses age and **años** is plural.', '**catorce** = fourteen', [['^soy ', 'For age, start with **tengo**.'], [' año$', 'Use the plural **años**.']]),
  ],
  adapt: [
    sentence(negative, 'Make this negative. **Tengo una bicicleta.** Keep the detail about the bicycle.', ['No tengo una bicicleta.', 'Yo no tengo una bicicleta.', 'No tengo bicicleta.', 'Yo no tengo bicicleta.', 'No tengo ninguna bicicleta.', 'Yo no tengo ninguna bicicleta.'], 'Move from **tengo** to **no tengo**. With possessions, the article may be omitted here.', 'Put **no** immediately before the verb.', [['^tengo no', 'Place **no** before **tengo**.']]),
    sentence(detail, 'Change the subject to chemistry. **Estudio música.**', ['Estudio química.', 'Yo estudio química.'], 'Keep the verb and replace only the subject. Use **química** after **estudio**.', '**química** = chemistry'),
    sentence(verb, 'Repair this sentence. The intended meaning is “I’m eighteen”. **Soy dieciocho años.**', ['Tengo dieciocho años.', 'Yo tengo dieciocho años.', 'Tengo 18 años.', 'Yo tengo 18 años.'], '**Tener** is the Spanish verb used to give your age.', 'The age stays. Change the verb.', [['^(yo )?soy ', 'Use **tengo** for age.']]),
    sentence(task, 'Camila is from Murcia but now lives in Segovia. Write as Camila. Give only your current home.', ['Vivo en Segovia.', 'Yo vivo en Segovia.', 'Resido en Segovia.', 'Yo resido en Segovia.'], '**Vivo en Segovia** answers where Camila lives now. **Resido en Segovia** also works.', 'Which city answers the instruction?', [['murcia', 'Murcia is the place of origin. The instruction asks for the current home.']]),
    sentence(detail, 'Replace the family detail with “two brothers”. **Tengo una hermana.**', ['Tengo dos hermanos.', 'Yo tengo dos hermanos.'], 'Change the number and use the plural masculine form **hermanos**.', '**hermano** = brother'),
    sentence(negative, 'Make this negative. **Estudio historia.**', ['No estudio historia.', 'Yo no estudio historia.'], 'Put **no** before **estudio** and keep the subject.', 'Write the full sentence.', [['^estudio no', '**No** goes before **estudio**.']]),
    sentence(verb, 'Repair “I live in Salamanca”. **Tengo en Salamanca.**', ['Vivo en Salamanca.', 'Yo vivo en Salamanca.', 'Resido en Salamanca.', 'Yo resido en Salamanca.'], '**Vivo** or **resido** can give your current home. Keep **en** before the city.', 'Which verb describes where you live?'),
    sentence(task, 'Nerea lives in Córdoba and is from Cádiz. Write as Nerea. Give only your place of origin.', ['Soy de Cádiz.', 'Yo soy de Cádiz.'], '**Soy de** answers where Nerea is from.', 'Pick the verb and place that match the instruction.', [['córdoba', 'Córdoba is where Nerea lives now. Look for her place of origin.']]),
  ],
  apply: [
    writing('A welcome card', 'A school radio team wants a short introduction from a fictional new member. Write two or three sentences in Spanish.', ['Give your age.', 'Mention a pet you have or say you have no pets.', 'Say what language you study.'], ['I gave an age with a verb.', 'I mentioned a pet or said I have none.', 'I named a language I study.'], 'Tengo diecisiete años. No tengo mascotas. Estudio portugués.', '**tengo … años** · **tengo / no tengo** · **estudio** · **portugués** (Portuguese) · **un conejo** (a rabbit)', 'Give each bullet its own verb.', 'Add a short, relevant detail about where your character lives.'),
    writing('A buddy profile', 'A bilingual youth group is pairing new members. Write a short profile in Spanish as an imaginary participant.', ['Say where you are from.', 'Mention a family member.', 'Say what subject you do not study.'], ['I gave my place of origin.', 'I mentioned a family member.', 'I used a negative before the right verb.'], 'Soy de Zaragoza. Tengo una prima. No estudio alemán.', '**soy de** · **tengo** · **no estudio** · **una prima** (a cousin) · **alemán** (German)', 'Choose one verb per idea. Check where the negative goes.', 'Add your current town as a separate detail.'),
  ],
  checkpoint: [
    writing('A club registration reply', 'The coordinator of a Spanish youth club asks for a brief introduction. Reply in Spanish as an imaginary member.', ['Say where you live now.', 'Say how old you are.', 'Mention one thing you have that you can bring to the club.'], ['I gave my current home.', 'I expressed my age in Spanish.', 'I said what I have.', 'Each idea has a verb.'], 'Vivo en Huelva. Tengo quince años. Tengo una cámara.'),
    writing('A short profile for a class board', 'A partner school is making a class display. Write a short introduction as a fictional student.', ['Say where you are from.', 'Mention one subject you study.', 'Say you do not have a pet.'], ['I gave my origin.', 'I named a subject I study.', 'I used a negative to say I have no pet.', 'Each idea has a verb.'], 'Soy de Málaga. Estudio dibujo. No tengo mascotas.'),
    writing('A reply to the youth magazine', 'A Spanish youth magazine is featuring new contributors. Send a short introduction for an invented contributor.', ['Give your age.', 'Say where you live.', 'Mention a subject you do not study.'], ['I used a verb to give my age.', 'I said where I live now.', 'I used a negative for a subject I do not study.'], 'Tengo diecisiete años. Vivo en Jaén. No estudio tecnología.'),
  ],
};
