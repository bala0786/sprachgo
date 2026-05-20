export function initGrammar(intelligence) {
    let grammarData = [

        
        {
            id: 'g_a1_01',
            level: 'A1',
            title: `Verb Position 2 (V2 Rule)`,
            icon: 'fa-solid fa-layer-group',
            explanation: `<p>In German main clauses, the conjugated verb ALWAYS goes in position 2. Position 1 can be the subject, a time word, or any other element.</p><table class='table table-bordered table-sm mt-2'><tr><th>Pos 1</th><th>Pos 2 (Verb)</th><th>Rest</th></tr><tr><td>Ich</td><td><b>lerne</b></td><td>Deutsch.</td></tr><tr><td>Heute</td><td><b>lerne</b></td><td>ich Deutsch.</td></tr><tr><td>Deutsch</td><td><b>lerne</b></td><td>ich heute.</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div><b>Ich</b> gehe heute ins Kino.</div><div><b>Heute</b> gehe ich ins Kino.</div><div><b>Ins Kino</b> gehe ich heute.</div><div><b>Am Montag</b> fahre ich nach Berlin.</div></div>`
        },
        {
            id: 'g_a1_02',
            level: 'A1',
            title: `W-Fragen & Ja/Nein-Fragen`,
            icon: 'fa-solid fa-question',
            explanation: `<p><b>W-Fragen:</b> Question word in Pos 1, verb in Pos 2.<br><b>Ja/Nein-Fragen:</b> Verb in Pos 1.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div><b>Woher</b> kommst du?</div><div><b>Was</b> machst du heute?</div><div><b>Wann</b> beginnt der Kurs?</div><div><b>Kommst</b> du aus Berlin? — Ja / Nein.</div><div><b>Hast</b> du Zeit? — Ja, ich habe Zeit.</div></div>`
        },
        {
            id: 'g_a1_03',
            level: 'A1',
            title: `Präsens (Regular + Irregular)`,
            icon: 'fa-solid fa-clock',
            explanation: `<p>Regular verbs: stem + endings (-e, -st, -t, -en, -t, -en). Irregular verbs change the vowel in du/er forms (e→i/ie, a→ä).</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>machen</th><th>sprechen</th><th>fahren</th></tr><tr><td>ich</td><td>mache</td><td>spreche</td><td>fahre</td></tr><tr><td>du</td><td>machst</td><td>spr<b>i</b>chst</td><td>f<b>ä</b>hrst</td></tr><tr><td>er/sie/es</td><td>macht</td><td>spr<b>i</b>cht</td><td>f<b>ä</b>hrt</td></tr><tr><td>wir</td><td>machen</td><td>sprechen</td><td>fahren</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>mache</b> die Hausaufgaben.</div><div>Er <b>spricht</b> sehr gut Deutsch.</div><div>Du <b>fährst</b> morgen nach München.</div><div>Sie <b>liest</b> ein spannendes Buch.</div></div>`
        },
        {
            id: 'g_a1_04',
            level: 'A1',
            title: `sein & haben`,
            icon: 'fa-solid fa-star',
            explanation: `<p>The two most important verbs. Both highly irregular.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>sein</th><th>haben</th></tr><tr><td>ich</td><td>bin</td><td>habe</td></tr><tr><td>du</td><td>bist</td><td>hast</td></tr><tr><td>er/sie/es</td><td>ist</td><td>hat</td></tr><tr><td>wir</td><td>sind</td><td>haben</td></tr><tr><td>ihr</td><td>seid</td><td>habt</td></tr><tr><td>sie/Sie</td><td>sind</td><td>haben</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>bin</b> müde.</div><div>Er <b>hat</b> ein schönes Auto.</div><div>Wir <b>sind</b> Studenten.</div><div><b>Bist</b> du fertig?</div></div>`
        },
        {
            id: 'g_a1_05',
            level: 'A1',
            title: `Modalverben (Basic)`,
            icon: 'fa-solid fa-hand',
            explanation: `<p>Modal verb goes to Pos 2 (conjugated). Main verb goes to the END in infinitive form.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th></tr><tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td></tr><tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td></tr><tr><td>er</td><td>kann</td><td>muss</td><td>will</td><td>darf</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>kann</b> gut Deutsch <b>sprechen</b>.</div><div>Du <b>musst</b> jetzt <b>lernen</b>.</div><div>Wir <b>wollen</b> morgen ins Kino <b>gehen</b>.</div><div>Hier <b>darf</b> man nicht <b>rauchen</b>.</div></div>`
        },
        {
            id: 'g_a1_06',
            level: 'A1',
            title: `Artikel (der/die/das) & Plural`,
            icon: 'fa-solid fa-tag',
            explanation: `<p>Every German noun has a gender. You MUST learn the article with each noun. Plural always uses <b>die</b>.</p><table class='table table-bordered table-sm mt-2'><tr><th>Maskulin</th><th>Feminin</th><th>Neutrum</th><th>Plural</th></tr><tr><td>der Mann</td><td>die Frau</td><td>das Kind</td><td>die Kinder</td></tr><tr><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td><td>— Kinder</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div><b>Der</b> Hund ist groß.</div><div><b>Die</b> Katze schläft.</div><div><b>Das</b> Buch ist interessant.</div><div>Ich habe <b>einen</b> Bruder und <b>eine</b> Schwester.</div></div>`
        },
        {
            id: 'g_a1_07',
            level: 'A1',
            title: `Nominativ & Akkusativ`,
            icon: 'fa-solid fa-list',
            explanation: `<p><b>Nominativ</b> = Subject (wer/was?). <b>Akkusativ</b> = Direct object (wen/was?). Only masculine articles change!</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>Maskulin</th><th>Feminin</th><th>Neutrum</th></tr><tr><td>Nom</td><td>der / ein</td><td>die / eine</td><td>das / ein</td></tr><tr><td>Akk</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div><b>Der Hund</b> (Nom) beißt <b>den Mann</b> (Akk).</div><div>Ich kaufe <b>einen</b> Apfel.</div><div>Siehst du <b>die</b> Frau?</div><div>Er trinkt <b>das</b> Wasser.</div></div><h6 class='fw-bold mt-4 mb-2'>Bestimmtes /<br>  Unbestimmtes Wort</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th></th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th><th>Remarks</th></tr><tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / keine</td><td>R-E-S-E</td></tr><tr><td>Akkusativ</td><td>den / einen</td><td>die / eine</td><td>das / ein</td><td>die / keine</td><td>N-E-S-E</td></tr><tr><td>Dativ</td><td>dem / einem</td><td>der / einer</td><td>dem / einem</td><td>der / keinen</td><td>M-ER - M-ER</td></tr><tr><td>Genetiv</td><td>des / eines</td><td>der / einer</td><td>des / eines</td><td>der / keiner</td><td>S-ER - S-ER</td></tr></table></div>`
        },
        {
            id: 'g_a1_08',
            level: 'A1',
            title: `Personal- & Possessivpronomen`,
            icon: 'fa-solid fa-user',
            explanation: `<p>Personal: ich, du, er, sie, es, wir, ihr, sie, Sie. Possessiv: mein, dein, sein, ihr, unser, euer, ihr, Ihr.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Das ist <b>mein</b> Buch.</div><div><b>Seine</b> Schwester wohnt in Berlin.</div><div>Ich sehe <b>ihn</b> jeden Tag.</div><div>Kannst du <b>mir</b> helfen?</div></div><h6 class='fw-bold mt-4 mb-2'>Personal Pronomen</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th></th><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th><th>Genetiv</th></tr><tr><td>I</td><td>ich</td><td>mich = me</td><td>mir = to me</td><td>meiner = of me</td></tr><tr><td>you (inf.)</td><td>du</td><td>dich = you</td><td>dir = to you</td><td>deiner = of you</td></tr><tr><td>he/she/it</td><td>er/sie/es</td><td>ihn/sie/es =<br>  him/her/it</td><td>ihm/ihr/ihm = to<br>  him/her/it</td><td>seiner/ ihrer /<br>  seiner = of him/her/it</td></tr><tr><td>we</td><td>wir</td><td>uns = us</td><td>uns = to us</td><td>unser = of us</td></tr><tr><td>you (pl.,inf.)</td><td>ihr</td><td>euch = you (inf.) all</td><td>euch = to you (inf.)<br>  all</td><td>euer = of you (inf.)<br>  all</td></tr><tr><td>you (form.)/they</td><td>Sie/sie</td><td>Sie/sie = you</td><td>Ihnen/ihnen = to you</td><td>Ihrer/ihrer = of you<br>  (form.)/them</td></tr></table></div><h6 class='fw-bold mt-4 mb-2'>Personal Pronomen Adjektiv Deklanation</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Nominativ</th><th></th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th></tr><tr><td>ich</td><td>mein</td><td>meine</td><td>mein</td><td>meine</td></tr><tr><td>du</td><td>dein</td><td>deine</td><td>dein</td><td>deine</td></tr><tr><td>er/es</td><td>sein</td><td>seine</td><td>sein</td><td>seine</td></tr><tr><td>sie/sie</td><td>ihr</td><td>ihre</td><td>ihr</td><td>ihre</td></tr><tr><td>wir</td><td>unser</td><td>unsere</td><td>unser</td><td>unsere</td></tr><tr><td>ihr</td><td>euer</td><td>eure</td><td>euer</td><td>eure</td></tr><tr><td>Sie</td><td>Ihr</td><td>Ihre</td><td>Ihr</td><td>Ihre</td></tr><tr><td>Akkusativ</td><td></td><td>Maskulin</td><td>Feminin</td><td>Neuter</td><td>Plural</td></tr><tr><td>ich</td><td>meinen</td><td>meine</td><td>mein</td><td>meine</td></tr><tr><td>du</td><td>deinen</td><td>deine</td><td>dein</td><td>deine</td></tr><tr><td>er/es</td><td>seinen</td><td>seine</td><td>sein</td><td>seine</td></tr><tr><td>sie/sie</td><td>ihren</td><td>ihre</td><td>ihr</td><td>ihre</td></tr><tr><td>wir</td><td>unseren</td><td>unsere</td><td>unser</td><td>unsere</td></tr><tr><td>ihr</td><td>eueren</td><td>eure</td><td>euer</td><td>eure</td></tr><tr><td>Sie</td><td>Ihren</td><td>Ihre</td><td>Ihr</td><td>Ihre</td></tr><tr><td>Dativ</td><td></td><td>Maskulin</td><td>Feminin</td><td>Neuter</td><td>Plural</td></tr><tr><td>ich</td><td>meinem</td><td>meiner</td><td>meinem</td><td>meinen (+n)</td></tr><tr><td>du</td><td>deinem</td><td>deiner</td><td>deinem</td><td>deinen (+n)</td></tr><tr><td>er/es</td><td>seinem</td><td>seiner</td><td>seinem</td><td>seinen (+n)</td></tr><tr><td>sie/sie</td><td>ihrem</td><td>ihrer</td><td>ihrem</td><td>ihren (+n)</td></tr><tr><td>wir</td><td>unserem</td><td>unserer</td><td>unserem</td><td>unseren (+n)</td></tr><tr><td>ihr</td><td>euerem</td><td>eurer</td><td>euerem</td><td>euren<br>  (+n)</td></tr><tr><td>Sie</td><td>Ihrem</td><td>Ihrer</td><td>Ihrem</td><td>Ihren (+n)</td></tr></table></div>`
        },
        {
            id: 'g_a1_09',
            level: 'A1',
            title: `Negation: nicht vs. kein`,
            icon: 'fa-solid fa-ban',
            explanation: `<p><b>kein</b> negates nouns with ein/eine or no article. <b>nicht</b> negates verbs, adjectives, and nouns with der/die/das or possessive.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Das ist <b>kein</b> Apfel. (ein Apfel → kein Apfel)</div><div>Ich habe <b>keine</b> Zeit.</div><div>Ich schlafe <b>nicht</b>. (negates verb)</div><div>Das ist <b>nicht</b> mein Auto. (negates possessive)</div></div>`
        },
        {
            id: 'g_a1_10',
            level: 'A1',
            title: `Grundpräpositionen`,
            icon: 'fa-solid fa-location-dot',
            explanation: `<p><b>Akk-Präpositionen:</b> durch, für, gegen, ohne, um.<br><b>Dat-Präpositionen:</b> aus, bei, mit, nach, seit, von, zu.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Das Geschenk ist <b>für den</b> Vater. (für+Akk)</div><div>Ich fahre <b>mit dem</b> Bus. (mit+Dat)</div><div>Er kommt <b>aus der</b> Türkei. (aus+Dat)</div><div>Wir gehen <b>nach</b> Hause.</div></div><h6 class='fw-bold mt-4 mb-2'>Präpostionen</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Akkusativ<br><br>    (O-FUDGE-bis)</th><th>Dativ<br><br>    (MAAN-VS-BAGZ)</th><th>Wechsel<br>  <br><br>    (displacement vs position)<br><br>    (UÜ VIZ. HAAN)</th></tr><tr><td>ohne</td><td>mit</td><td>unter = under</td></tr><tr><td>für</td><td>außer = except</td><td>über = above (akk. if about a<br>  person/thing)</td></tr><tr><td>um</td><td>ab</td><td>vor = in front of</td></tr><tr><td>durch</td><td>nach</td><td>in</td></tr><tr><td>gegen = against</td><td>von</td><td>zwischen</td></tr><tr><td>entlang = along</td><td>seit</td><td>hinter = behind</td></tr><tr><td>bis</td><td>bei</td><td>an = at</td></tr><tr><td></td><td>aus</td><td>auf = on</td></tr><tr><td></td><td>gegenüber = opp.</td><td>neben = next</td></tr></table></div>`
        },
        {
            id: 'g_a1_11',
            level: 'A1',
            title: `Imperativ`,
            icon: 'fa-solid fa-exclamation',
            explanation: `<p>Commands: <b>du</b>-form (drop -st), <b>ihr</b>-form (same as ihr), <b>Sie</b>-form (verb + Sie).</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div><b>Komm</b> her! (du)</div><div><b>Macht</b> die Tür zu! (ihr)</div><div><b>Lesen Sie</b> den Text! (Sie)</div><div><b>Sprich</b> langsamer! (du, irregular)</div></div>`
        },
        {
            id: 'g_a2_01',
            level: 'A2',
            title: `Perfekt (Spoken Past)`,
            icon: 'fa-solid fa-clock-rotate-left',
            explanation: `<p>haben/sein (Pos 2) + Partizip II (End). Use <b>sein</b> for movement/state-change verbs.</p><table class='table table-bordered table-sm mt-2'><tr><th>haben</th><th>sein</th></tr><tr><td>gemacht, gelernt, gekauft</td><td>gegangen, gefahren, geblieben</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>habe</b> gestern viel <b>gelernt</b>.</div><div>Wir <b>sind</b> nach Berlin <b>gefahren</b>.</div><div>Er <b>hat</b> den Brief <b>geschrieben</b>.</div><div>Sie <b>ist</b> um 7 Uhr <b>aufgestanden</b>.</div></div>`
        },
        {
            id: 'g_a2_02',
            level: 'A2',
            title: `Präteritum (sein/haben/Modalverben)`,
            icon: 'fa-solid fa-book',
            explanation: `<p>In spoken German, Präteritum is mainly used for sein, haben, and modal verbs.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>sein</th><th>haben</th><th>können</th></tr><tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td></tr><tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td></tr><tr><td>er</td><td>war</td><td>hatte</td><td>konnte</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>war</b> gestern sehr müde.</div><div>Er <b>hatte</b> keine Zeit.</div><div>Wir <b>konnten</b> nicht kommen.</div><div>Sie <b>musste</b> früh aufstehen.</div></div>`
        },
        {
            id: 'g_a2_03',
            level: 'A2',
            title: `Trennbare & Untrennbare Verben`,
            icon: 'fa-solid fa-scissors',
            explanation: `<p><b>Trennbar:</b> ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-. Prefix goes to END.<br><b>Untrennbar:</b> be-, emp-, ent-, er-, ge-, miss-, ver-, zer-. Never separates.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>stehe</b> um 7 Uhr <b>auf</b>. (trennbar)</div><div>Er <b>ruft</b> seine Mutter <b>an</b>. (trennbar)</div><div>Ich <b>verstehe</b> das nicht. (untrennbar)</div><div>Sie <b>bekommt</b> ein Geschenk. (untrennbar)</div></div>`
        },
        {
            id: 'g_a2_04',
            level: 'A2',
            title: `Reflexivverben ⭐`,
            icon: 'fa-solid fa-arrows-spin',
            explanation: `<p>Reflexive verbs need a reflexive pronoun (mich/dich/sich/uns/euch/sich). Most use <b>Akkusativ</b>. If there's already an Akk object, the pronoun becomes <b>Dativ</b>.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>Akk</th><th>Dat</th></tr><tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr><tr><td>er/sie/es</td><td>sich</td><td>sich</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td></tr></table><p class='mt-2'><b>Common reflexive verbs:</b> sich freuen, sich ärgern, sich erinnern, sich fühlen, sich treffen, sich unterhalten, sich waschen, sich anziehen, sich setzen, sich entscheiden, sich bewerben, sich beschweren, sich vorstellen</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich freue <b>mich</b> auf den Urlaub. (Akk)</div><div>Er wäscht <b>sich</b>. (Akk)</div><div>Ich wasche <b>mir</b> die Hände. (Dat — die Hände is Akk object)</div><div>Setz <b>dich</b> bitte! (Imperativ + reflexiv)</div><div>Wir haben <b>uns</b> getroffen. (Perfekt + reflexiv)</div></div>`
        },
        {
            id: 'g_a2_05',
            level: 'A2',
            title: `Dativ`,
            icon: 'fa-solid fa-gift',
            explanation: `<p>The Dativ case marks the indirect object (wem?). Some verbs ALWAYS take Dativ: helfen, danken, gehören, gefallen, passen, fehlen, schmecken.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>Mask</th><th>Fem</th><th>Neutr</th><th>Plural</th></tr><tr><td>Dat</td><td>dem/einem</td><td>der/einer</td><td>dem/einem</td><td>den + -n</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich helfe <b>dem Mann</b>.</div><div>Das Buch gehört <b>der Frau</b>.</div><div>Wie geht es <b>dir</b>?</div><div>Ich gebe <b>meinem Bruder</b> ein Geschenk.</div></div>`
        },
        {
            id: 'g_a2_06',
            level: 'A2',
            title: `Wechselpräpositionen`,
            icon: 'fa-solid fa-arrows-up-down',
            explanation: `<p>in, an, auf, neben, hinter, über, unter, vor, zwischen. <b>Wohin? → Akkusativ</b> (movement). <b>Wo? → Dativ</b> (location).</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich gehe <b>in das</b> Kino. (Wohin? → Akk)</div><div>Ich bin <b>in dem</b> Kino. (Wo? → Dat)</div><div>Er legt das Buch <b>auf den</b> Tisch. (Wohin?)</div><div>Das Buch liegt <b>auf dem</b> Tisch. (Wo?)</div></div><h6 class='fw-bold mt-4 mb-2'>Wechsel Verben (Wohin<br>  oder wo?)</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Akkusativ<br>  (Displacement)</th><th>Dativ (Position)</th><th>Examples</th></tr><tr><td>legen =  place horizontally</td><td>hat gelegt</td><td>liegen<br>  !<br><br>    (not legen)</td><td>hat<br>  gelegen !<br><br>    (not gelegt)</td><td>•<br>  Ich lege das Buch auf den Tisch. (I put the book on the table) → Ich<br>  habe das Buch auf den Tisch gelegt.<br><br>    • Das Buch liegt auf dem Tisch. (The book is lying on the table) →<br>  Das Buch hat auf dem Tisch gelegen.</td></tr><tr><td>setzen = sit</td><td>hat gesetzt</td><td>sitzen<br>  !<br><br>    (not setzen)</td><td>hat<br>  gesessen !<br><br>    (not gegessen)</td><td>•<br>  Ich setze mich auf den Stuhl. (I am sitting down on the chair) → Ich<br>  habe mich auf den Stuhl gesetzt.<br><br>    • Ich sitze auf dem Stuhl. (I am [already] sitting on the chair) →<br>  Ich habe auf dem Stuhl gesessen.</td></tr><tr><td>stellen = place<br>  upright</td><td>hat gestellt</td><td>stehen<br>  !<br><br>    (not stellen)</td><td>hat<br>  gestanden !<br><br>    (not gestellt)</td><td>•<br>  Ich stelle die Flasche auf den Tisch. (I place the bottle on the table)<br>  → Ich habe die Flasche auf den Tisch gestellt.<br><br>    • Die Flasche steht auf dem Tisch. (The bottle is standing on the table)<br>  → Die Flasche hat auf dem Tisch gestanden.</td></tr><tr><td>hängen = hang</td><td>hat gehängt</td><td>hängen</td><td>hat<br>  gehangen !<br><br>    (not gehängt)</td><td>•<br>  Ich hänge das Bild an die Wand. (I hang the picture on the wall) → Ich habe das Bild an die<br>  Wand gehängt. (I hung the picture on the wall)<br><br>    • Das Bild hängt an der Wand. (The picture is hanging on the wall) → Das Bild hat an der Wand<br>  gehangen. (The picture was hanging on the wall)</td></tr></table></div>`
        },
        {
            id: 'g_a2_07',
            level: 'A2',
            title: `Adjektivdeklination (Intro) ⭐`,
            icon: 'fa-solid fa-palette',
            explanation: `<p>Adjectives before nouns need endings. After <b>definite articles</b>: mostly -e or -en.</p><table class='table table-bordered table-sm mt-2'><tr><th>nach der/die/das</th><th>Nom</th><th>Akk</th><th>Dat</th></tr><tr><td>Mask</td><td>der alt<b>e</b> Mann</td><td>den alt<b>en</b> Mann</td><td>dem alt<b>en</b> Mann</td></tr><tr><td>Fem</td><td>die alt<b>e</b> Frau</td><td>die alt<b>e</b> Frau</td><td>der alt<b>en</b> Frau</td></tr><tr><td>Neutr</td><td>das alt<b>e</b> Kind</td><td>das alt<b>e</b> Kind</td><td>dem alt<b>en</b> Kind</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Der <b>neue</b> Lehrer ist nett.</div><div>Ich kaufe den <b>roten</b> Apfel.</div><div>Mit dem <b>schnellen</b> Zug.</div><div>Die <b>kleine</b> Katze schläft.</div></div>`
        },
        {
            id: 'g_a2_08',
            level: 'A2',
            title: `Komparativ & Superlativ`,
            icon: 'fa-solid fa-balance-scale',
            explanation: `<p><b>wie</b> = equal. <b>als</b> = unequal. Komparativ: +er. Superlativ: am +-sten.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Er ist <b>so groß wie</b> ich.</div><div>Sie ist <b>schneller als</b> du.</div><div>Das ist <b>am besten</b>.</div><div>Berlin ist <b>größer als</b> München.</div></div>`
        },
        {
            id: 'g_a2_09',
            level: 'A2',
            title: `Nebensätze: weil, dass, wenn ⭐`,
            icon: 'fa-solid fa-link',
            explanation: `<p>Subordinating conjunctions push the verb to the END of the clause. When the Nebensatz comes first, the main clause starts with the verb!</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich denke, <b>dass</b> er heute <b>kommt</b>.</div><div>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</div><div><b>Wenn</b> es <b>regnet</b>, bleibe ich zu Hause.</div><div>Er sagt, <b>dass</b> er morgen nicht <b>arbeiten kann</b>. (Modal im NS → Modal am Ende)</div></div>`
        },
        {
            id: 'g_a2_10',
            level: 'A2',
            title: `Futur I`,
            icon: 'fa-solid fa-forward',
            explanation: `<p>werden (conjugated, Pos 2) + Infinitiv (End).</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich <b>werde</b> morgen <b>lernen</b>.</div><div>Es <b>wird</b> bald <b>regnen</b>.</div><div>Wir <b>werden</b> nächstes Jahr nach Japan <b>fliegen</b>.</div></div>`
        },
        {
            id: 'g_a2_11',
            level: 'A2',
            title: `TeKaMoLo (Word Order)`,
            icon: 'fa-solid fa-sort',
            explanation: `<p>When multiple adverbs appear: <b>Te</b>mporal → <b>Ka</b>usal → <b>Mo</b>dal → <b>Lo</b>kal.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-primary rounded'><div>Ich fahre <b>heute</b> (T) <b>wegen des Wetters</b> (K) <b>schnell</b> (M) <b>nach Hause</b> (L).</div></div>`
        },
        {
            id: 'g_b1_01',
            level: 'B1',
            title: `Präteritum (All Verbs)`,
            icon: 'fa-solid fa-scale-balanced',
            explanation: `<p>Written past tense for ALL verbs. Weak verbs: stem + -te. Strong verbs: vowel change.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Spoken: Ich <b>habe</b> das Buch <b>gelesen</b>.</div><div>Written: Ich <b>las</b> das Buch.</div><div>Er <b>ging</b> nach Hause.</div><div>Sie <b>schrieb</b> einen Brief.</div></div>`
        },
        {
            id: 'g_b1_02',
            level: 'B1',
            title: `Vorgangspassiv`,
            icon: 'fa-solid fa-users',
            explanation: `<p>werden (conjugated) + Partizip II. Agent: von + Dativ.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Das Haus <b>wird gebaut</b>.</div><div>Der Brief <b>wurde</b> von dem Lehrer <b>geschrieben</b>.</div><div>Die Tür <b>wird geöffnet</b>.</div></div>`
        },
        {
            id: 'g_b1_03',
            level: 'B1',
            title: `Relativsätze ⭐`,
            icon: 'fa-solid fa-link',
            explanation: `<p>Relative clauses describe a noun. The relative pronoun matches the GENDER/NUMBER of the noun it refers to, but takes the CASE required by its role in the relative clause. Verb goes to END.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>Mask</th><th>Fem</th><th>Neutr</th><th>Plural</th></tr><tr><td>Nom</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Akk</td><td>den</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Dat</td><td>dem</td><td>der</td><td>dem</td><td>denen</td></tr><tr><td>Gen</td><td>dessen</td><td>deren</td><td>dessen</td><td>deren</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Der Mann, <b>der</b> dort <b>steht</b>, ist mein Lehrer. (Nom)</div><div>Das Buch, <b>das</b> ich <b>lese</b>, ist spannend. (Akk)</div><div>Die Frau, <b>der</b> ich <b>geholfen habe</b>, dankt mir. (Dat)</div><div>Der Student, <b>dessen</b> Arbeit gut <b>war</b>, hat bestanden. (Gen)</div><div>Die Kinder, <b>mit denen</b> ich <b>spiele</b>, sind lustig. (Präp+Dat)</div></div><h6 class='fw-bold mt-4 mb-2'>Relativpronomen</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Case</th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th></tr><tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td>denen</td></tr><tr><td>Genetiv</td><td>dessen</td><td>deren</td><td>dessen</td><td>deren</td></tr></table></div><h6 class='fw-bold mt-4 mb-2'>Relativ Satz (Just<br>  like 'which', 'who', etc. in English)</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Das ist das Paar, das letzte Woche geheiratet hat.</th><th>1) The first<br>  part of the statement is nominativ (HS)<br><br>    2) The second part is an NS<br><br>    3) The first word in the NS is the rel. pronomen (if there's a preposition,<br>  it takes the first place and the rel. pronomen goes to the 2nd place)<br><br>    4) The rel. pronomen corresponds to the subject in the HS<br><br>    5) The case of the pronoun depends on the case of the NS</th></tr></table></div>`
        },
        {
            id: 'g_b1_04',
            level: 'B1',
            title: `Nebensätze: obwohl, als, wenn, damit ⭐`,
            icon: 'fa-solid fa-code-branch',
            explanation: `<p><b>obwohl</b>=although, <b>als</b>=single past event, <b>wenn</b>=present/repeated/future, <b>damit</b>=so that (different subjects).</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Ich gehe raus, <b>obwohl</b> es stark <b>regnet</b>.</div><div><b>Als</b> ich klein <b>war</b>, lebte ich in Berlin. (single past)</div><div>Immer <b>wenn</b> ich ihn <b>sehe</b>, freue ich mich. (repeated)</div><div>Ich lerne Deutsch, <b>damit</b> ich in Deutschland <b>studieren kann</b>.</div></div>`
        },
        {
            id: 'g_b1_05',
            level: 'B1',
            title: `Infinitivkonstruktionen: um...zu, ohne...zu, anstatt...zu`,
            icon: 'fa-solid fa-bullseye',
            explanation: `<p>Same subject in both clauses. zu + Infinitiv at the end.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Ich lerne, <b>um</b> die Prüfung <b>zu bestehen</b>.</div><div>Er ging, <b>ohne</b> ein Wort <b>zu sagen</b>.</div><div><b>Anstatt zu lernen</b>, spielt er Videospiele.</div></div>`
        },
        {
            id: 'g_b1_06',
            level: 'B1',
            title: `Adjektivdeklination (Complete) ⭐`,
            icon: 'fa-solid fa-list-check',
            explanation: `<p>Three paradigms: after definite article (weak), after indefinite article (mixed), without article (strong).</p><table class='table table-bordered table-sm mt-2'><caption>Nominativ</caption><tr><th></th><th>def. Art.</th><th>indef. Art.</th><th>ohne Art.</th></tr><tr><td>Mask</td><td>der alt<b>e</b></td><td>ein alt<b>er</b></td><td>alt<b>er</b></td></tr><tr><td>Fem</td><td>die alt<b>e</b></td><td>eine alt<b>e</b></td><td>alt<b>e</b></td></tr><tr><td>Neutr</td><td>das alt<b>e</b></td><td>ein alt<b>es</b></td><td>alt<b>es</b></td></tr><tr><td>Plural</td><td>die alt<b>en</b></td><td>— alt<b>e</b></td><td>alt<b>e</b></td></tr></table>`,
            examples: `<h6 class='fw-bold mt-4 mb-2'>Adjektiv Deklanation<br>  (mit bestimmten artikel der/die/das)</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th></th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th></tr><tr><td>Nominativ</td><td>-e</td><td>-e</td><td>-e</td><td>-en</td></tr><tr><td>Akkusativ</td><td>-en</td><td>-e</td><td>-e</td><td>-en</td></tr><tr><td>Dativ</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr><tr><td>Genetiv</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table></div><h6 class='fw-bold mt-4 mb-2'>Adjektiv Deklanation<br>  (mit unbestimmten artikel ein/eine/ein)</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th></th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th></tr><tr><td>Nominativ</td><td>-er</td><td>-e</td><td>-es</td><td>-en</td></tr><tr><td>Akkusativ</td><td>-en</td><td>-e</td><td>-es</td><td>-en</td></tr><tr><td>Dativ</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr><tr><td>Genetiv</td><td>-en</td><td>-en</td><td>-er</td><td>-en</td></tr></table></div><h6 class='fw-bold mt-4 mb-2'>Adjektiv Deklanation<br>  (ohne artikel)</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th></th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th></tr><tr><td>Nominativ</td><td>-er</td><td>-e</td><td>-es</td><td>-e</td></tr><tr><td>Akkusativ</td><td>-en</td><td>-e</td><td>-es</td><td>-e</td></tr><tr><td>Dativ</td><td>-em</td><td>-er</td><td>-em</td><td>-en</td></tr><tr><td>Genetiv</td><td>-en</td><td>-er</td><td>-en</td><td>-er</td></tr></table></div><h6 class='fw-bold mt-4 mb-2'>Examples of Adjektiv Deklanation</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Case</th><th>Type</th><th>Maskulin</th><th>Feminin</th><th>Neuter</th><th>Plural</th></tr><tr><td>Nominativ</td><td>Kein Adjektiv</td><td>Der/Ein          Mann<br>  liest.</td><td>Die/Eine         Frau lacht.</td><td>Das/Ein           Kind spielt.</td><td>Die/Keine        Kinder singen.</td></tr><tr><td>bestimmte Artikel</td><td>Der   <br>  kleine   Mann liest.</td><td>Die       kleine Frau lacht.</td><td>Das   <br>  kleine    Kind spielt.</td><td>Die      kleinen  Kinder singen.</td></tr><tr><td>unbestimmte Artikel</td><td>Ein     kleiner  Mann liest.</td><td>Eine    <br>  kleine Frau<br>  lacht.</td><td>Ein     kleines  Kind spielt.</td><td>Kleine   Kinder singen.</td></tr><tr><td>Negation/Pers.<br>  Pron.</td><td>Kein   kleiner  Mann liest.</td><td>Keine  <br>  kleine Frau<br>  lacht.</td><td>Kein   kleines  Kind spielt.</td><td>Keine <br>  kleinen Kinder<br>  singen.</td></tr><tr><td>Kein Artikel</td><td>Kleiner  Mann liest.</td><td>Kleine Frau lacht.</td><td>Kleines  Kind spielt.</td><td>Kleine   Kinder singen.</td></tr><tr><td>Akkusativ</td><td>Kein Adjektiv</td><td>Ich sehe den/einen        Mann.</td><td>Ich<br>  kenne die/eine       Frau.</td><td>Ich<br>  habe das/ein        Kind.</td><td>Ich<br>  sehe die/keine        Kinder.</td></tr><tr><td>bestimmte Artikel</td><td>Ich sehe den      kleinen Mann.</td><td>Ich kenne die    <br>  kleine Frau.</td><td>Ich habe das <br>  kleine   Kind.</td><td>Ich sehe die    <br>  kleinen Kinder.</td></tr><tr><td>unbestimmte Artikel</td><td>Ich sehe einen   kleinen Mann.</td><td>Ich kenne eine  <br>  kleine Frau.</td><td>Ich habe ein   kleines Kind.</td><td>Ich sehe            kleine    Kinder.</td></tr><tr><td>Negation/Pers.<br>  Pron.</td><td>Ich sehe keinen kleinen<br>  Mann.</td><td>Ich kenne keine kleine Frau.</td><td>Ich habe kein kleines<br>  Kind.</td><td>Ich sehe keine kleinen  Kinder.</td></tr><tr><td>Kein Artikel</td><td>Ich sehe              kleinen Mann.</td><td>Ich kenne            kleine Frau.</td><td>Ich habe          kleines Kind.</td><td>Ich sehe            kleine    Kinder.</td></tr><tr><td>Dativ</td><td>Kein Adjektiv</td><td>Ich helfe dem/einem       Mann.</td><td>Ich<br>  danke der/einer         Frau.</td><td>Ich<br>  gebe dem/einem       Kind etwas.</td><td>Ich<br>  erzähle den/keinen      Kindern etwas.</td></tr><tr><td>bestimmte Artikel</td><td>Ich helfe dem      kleinen Mann.</td><td>Ich<br>  danke der      kleinen Frau.</td><td>Ich<br>  gebe dem      kleinen Kind etwas.</td><td>Ich<br>  erzähle den      kleinen Kindern<br>  etwas.</td></tr><tr><td>unbestimmte Artikel</td><td>Ich helfe einem  <br>  kleinen Mann.</td><td>Ich<br>  danke einer   kleinen Frau.</td><td>Ich<br>  gebe einem   kleinen Kind etwas.</td><td>Ich<br>  erzähle              kleinen Kindern etwas.</td></tr><tr><td>Negation/Pers.<br>  Pron.</td><td>Ich helfe keinem kleinen<br>  Mann.</td><td>Ich<br>  danke keiner kleinen Frau.</td><td>Ich<br>  gebe keinem kleinen Kind etwas.</td><td>Ich<br>  erzähle keinen kleinen Kindern.</td></tr><tr><td>Kein Artikel</td><td>Ich helfe               kleinem Mann.</td><td>Ich<br>  danke             kleiner Frau.</td><td>Ich<br>  gebe               kleinem Kind etwas.</td><td>Ich<br>  erzähle              kleinen Kindern etwas.</td></tr><tr><td>Genetiv</td><td>Kein Adjektiv</td><td>Das Auto des                   Mannes.</td><td>Das<br>  Kleid der                   Frau.</td><td>Das<br>  Spielzeug des                   Kindes.</td><td>Die<br>  Schule der                   Kinder.</td></tr><tr><td>bestimmte Artikel</td><td>Das Auto des      kleinen Mannes.</td><td>Das<br>  Kleid der      kleinen Frau.</td><td>Das<br>  Spielzeug des      kleinen Kindes.</td><td>Die<br>  Schule der      kleinen Kinder.</td></tr><tr><td>unbestimmte Artikel</td><td>Das Auto eines  <br>  kleinen Mannes.</td><td>Das<br>  Kleid einer   kleinen Frau.</td><td>Das<br>  Spielzeug eines   kleinen Kindes.</td><td>Die<br>  Schule             kleiner Kinder.</td></tr><tr><td>Negation/Pers.<br>  Pron.</td><td>Das Auto keines kleinen Mannes.</td><td>Das<br>  Kleid keiner kleinen Frau.</td><td>Das<br>  Spielzeug keines kleinen Kindes.</td><td>Die<br>  Schule keiner kleinen Kinder.</td></tr><tr><td>Kein Artikel</td><td>Das Auto              kleinen Mannes.</td><td>Das<br>  Kleid              kleiner Frau.</td><td>Das<br>  Spielzeug              kleinen Kindes.</td><td>Die<br>  Schule              kleiner Kinder.</td></tr></table></div>`
        },
        {
            id: 'g_b1_07',
            level: 'B1',
            title: `N-Deklination`,
            icon: 'fa-solid fa-n',
            explanation: `<p>Certain masculine nouns add -(e)n in ALL cases except Nom Singular.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Nom: Der <b>Student</b> lernt.</div><div>Akk: Ich kenne den <b>Studenten</b>.</div><div>Dat: Ich helfe dem <b>Jungen</b>.</div><div>Gen: Das Auto des <b>Kollegen</b>.</div></div><h6 class='fw-bold mt-4 mb-2'>N-Deklanation</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Kriterium</th><th>Details / Beispiele</th></tr><tr><td>Grammatische<br>  Merkmale</td><td>-<br>  Männliche Nomen (der-Wörter)</td></tr></table></div><h6 class='fw-bold mt-4 mb-2'>-<br>  Akkusative / Dative</h6><h6 class='fw-bold mt-4 mb-2'>-<br>  Mensch oder Tier</h6><h6 class='fw-bold mt-4 mb-2'>-<br>  Plural auf -en</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Endungen<br>  typischer Wörter</th><th>Maskuline<br>  Wörter, die enden auf: -e (Sg)</th></tr></table></div>`
        },
        {
            id: 'g_b1_08',
            level: 'B1',
            title: `Genitiv`,
            icon: 'fa-solid fa-crown',
            explanation: `<p>Possession case. Mask/Neutr nouns add -(e)s.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Das Auto <b>des Vaters</b>.</div><div>Die Tasche <b>der Frau</b>.</div><div>Am Ende <b>des Tages</b>.</div><div>Trotz <b>des schlechten Wetters</b>.</div></div>`
        },
        {
            id: 'g_b1_09',
            level: 'B1',
            title: `Konjunktiv II (Politeness & Wishes)`,
            icon: 'fa-solid fa-wand-magic-sparkles',
            explanation: `<p>würde + Infinitiv (most verbs). hätte, wäre, könnte, müsste (common forms).</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-warning rounded'><div>Wenn ich reich <b>wäre</b>, <b>würde</b> ich eine Villa <b>kaufen</b>.</div><div><b>Hätten</b> Sie einen Moment Zeit?</div><div>Ich <b>könnte</b> dir helfen.</div><div>Ich <b>würde</b> gern einen Kaffee <b>bestellen</b>.</div></div>`
        },
        {
            id: 'g_b2_01',
            level: 'B2',
            title: `Plusquamperfekt & Futur II`,
            icon: 'fa-solid fa-timeline',
            explanation: `<p><b>Plusquam:</b> hatte/war + Partizip II (past before past). <b>Futur II:</b> werden + Partizip II + haben/sein.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div><b>Nachdem</b> ich gegessen <b>hatte</b>, ging ich ins Bett.</div><div>Bis morgen <b>werde</b> ich es erledigt <b>haben</b>.</div></div>`
        },
        {
            id: 'g_b2_02',
            level: 'B2',
            title: `Konjunktiv I (Indirekte Rede)`,
            icon: 'fa-solid fa-comment-dots',
            explanation: `<p>Used in journalism to report speech. Formed from infinitive stem + endings.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div>Der Kanzler sagte, er <b>wolle</b> die Steuern senken.</div><div>Die Polizei berichtet, der Dieb <b>sei</b> entkommen.</div></div>`
        },
        {
            id: 'g_b2_03',
            level: 'B2',
            title: `Passiv in allen Zeiten`,
            icon: 'fa-solid fa-layer-group',
            explanation: `<p>Passive across all tenses. Note: Perfekt Passiv uses <b>worden</b> (not geworden).</p><table class='table table-bordered table-sm mt-2'><tr><th>Tense</th><th>Example</th></tr><tr><td>Präsens</td><td>wird gebaut</td></tr><tr><td>Präteritum</td><td>wurde gebaut</td></tr><tr><td>Perfekt</td><td>ist gebaut <b>worden</b></td></tr><tr><td>Plusquam</td><td>war gebaut worden</td></tr><tr><td>Futur I</td><td>wird gebaut werden</td></tr></table>`,
            examples: `<h6 class='fw-bold mt-4 mb-2'>Passivsätze</h6><div class='table-responsive mb-4 shadow-sm rounded'><table class='table table-bordered table-striped table-hover mb-0'><tr><th>Präsens</th><th>werden + Partizip II</th></tr><tr><td>Singular</td><td>Das Fahrrad wird geputzt.</td></tr><tr><td>Plural</td><td>Die Fahrräder werden geputzt.</td></tr><tr><td>MV - Singular</td><td>Das Fahrrad muss geputzt werden.</td></tr><tr><td>MV - Plural</td><td>Die Fahrräder müssen geputzt werden.</td></tr><tr><td>NS - Singular</td><td>Er sagte, dass das Fahrrad geputzt wird.</td></tr><tr><td>NS - Plural</td><td>Er sagte, dass die<br>  Fahrräder geputzt werden.</td></tr><tr><td>NS mit MV - Sin.</td><td>Er sagte, dass das Fahrrad geputzt werden muss.</td></tr><tr><td>NS mit MV - Pl.</td><td>Er sagte, dass die<br>  Fahrräder geputzt werden müssen.</td></tr><tr><td>Präteritum</td><td>wurden + Partizip II</td></tr><tr><td>Singular</td><td>Das Fahrrad wurde geputzt.</td></tr><tr><td>Plural</td><td>Die Fahrräder wurden geputzt.</td></tr><tr><td>MV - Singular</td><td>Das Fahrrad musste geputzt werden.</td></tr><tr><td>MV - Plural</td><td>Die Fahrräder mussten geputzt werden.</td></tr><tr><td>NS - Singular</td><td>Er sagte, dass das Fahrrad geputzt wurde.</td></tr><tr><td>NS - Plural</td><td>Er sagte, dass die<br>  Fahrräder geputzt wurden.</td></tr><tr><td>NS mit MV - Sin.</td><td>Er sagte, dass das Fahrrad geputzt werden musste.</td></tr><tr><td>NS mit MV - Pl.</td><td>Er sagte, dass die<br>  Fahrräder geputzt werden mussten.</td></tr><tr><td>Perfekt</td><td>sein/haben + Partizip II +<br>  worden</td></tr><tr><td>Singular</td><td>Das Fahrrad ist geputzt worden.</td></tr><tr><td>Plural</td><td>Die Fahrräder sind geputzt worden.</td></tr><tr><td>MV - Singular</td><td>Das<br>  Fahrrad hat geputzt werden müssen. (haben + Partizip II + werden<br>  Infinitiv + MV Infinitiv)</td></tr><tr><td>MV - Plural</td><td>Die Fahrräder haben geputzt werden müssen.</td></tr><tr><td>NS - Singular</td><td>Er sagte, dass das Fahrrad geputzt worden ist.</td></tr><tr><td>NS - Plural</td><td>Er sagte, dass die<br>  Fahrräder geputzt worden sind.</td></tr><tr><td>NS mit MV - Sin.</td><td>Er<br>  sagte, dass das Fahrrad hat geputzt werden müssen. (Achtung: konjugiertes Verb nicht am Ende!!!!)</td></tr><tr><td>NS mit MV - Pl.</td><td>Er sagte, dass die<br>  Fahrräder haben geputzt werden müssen.</td></tr><tr><td>Plusquamperfekt</td><td>war + Part. II + worden</td></tr><tr><td>Singular</td><td>Das Fahrrad war geputzt worden.</td></tr><tr><td>Plural</td><td>Die Fahrräder waren geputzt worden.</td></tr><tr><td>MV - Singular</td><td>Das<br>  Fahrrad hatte geputzt werden müssen. (hatten + Partizip II + werden<br>  Infinitiv + MV Infinitiv)</td></tr><tr><td>MV - Plural</td><td>Die<br>  Fahrräder hatten geputzt werden müssen.</td></tr><tr><td>NS - Singular</td><td>Er<br>  sagte, dass das Fahrrad geputzt worden war.</td></tr><tr><td>NS - Plural</td><td>Er<br>  sagte, dass die Fahrräder geputzt worden waren.</td></tr><tr><td>NS mit MV - Sin.</td><td>Er<br>  sagte, dass das Fahrrad hatte geputzt werden müssen. (Achtung: konjugiertes Verb nicht am Ende!!!!)</td></tr><tr><td>NS mit MV - Pl.</td><td>Er<br>  sagte, dass die Fahrräder hatten geputzt werden müssen.</td></tr><tr><td>Futur I</td><td>werden<br>  + Part. II + werden</td></tr><tr><td>Singular</td><td>Das<br>  Fahrrad wird geputzt werden.</td></tr><tr><td>Plural</td><td>Die Fahrräder werden<br>  geputzt werden.</td></tr><tr><td>MV - Singular</td><td>Das<br>  Fahrrad muss geputzt werden. /<br>  Das Fahrrad wird geputzt werden müssen.</td></tr><tr><td>MV - Plural</td><td>Die<br>  Fahrräder müssen geputzt werden.<br>  / Die Fahrräder werden geputzt werden müssen.</td></tr><tr><td>NS - Singular</td><td>Er<br>  sagte, dass das Fahrrad geputzt (werden) wird.</td></tr><tr><td>NS - Plural</td><td>Er<br>  sagte, dass die Fahrräder geputzt (werden) werden.</td></tr><tr><td>NS mit MV - Sin.</td><td>Er<br>  sagte, dass das Fahrrad geputzt werden muss. / Er sagte, dass das Fahrrad wird<br>  geputzt werden müssen. (Achtung: konjugiertes Verb<br>  nicht am Ende!!!!)</td></tr><tr><td>NS mit MV - Pl.</td><td>Er<br>  sagte, dass die Fahrräder geputzt werden müssen. / Er sagte, dass die Fahrräder werden<br>  geputzt werden müssen.</td></tr><tr><td>Futur II</td><td>werden<br>  + Partizip II + worden + sein</td></tr><tr><td>Singular</td><td>Das<br>  Fahrrad wird geputzt worden sein.</td></tr><tr><td>Plural</td><td>Die<br>  Fahrräder werden geputzt worden sein.</td></tr><tr><td>MV - Singular</td><td>Das Fahrrad wird geputzt worden sein müssen.</td></tr><tr><td>MV - Plural</td><td>Die Fahrräder werden geputzt worden sein müssen.</td></tr><tr><td>NS - Singular</td><td>Er sagte, dass das Fahrrad geputzt worden sein wird.</td></tr><tr><td>NS - Plural</td><td>Er sagte, dass die<br>  Fahrräder geputzt worden sein werden.</td></tr><tr><td>NS mit MV - Sin.</td><td>Er sagte, dass das Fahrrad geputzt worden sein müssen wird.</td></tr><tr><td>NS mit MV - Pl.</td><td>Er sagte, dass die<br>  Fahrräder geputzt worden sein müssen werden.</td></tr></table></div>`
        },
        {
            id: 'g_b2_04',
            level: 'B2',
            title: `Zustandspassiv`,
            icon: 'fa-solid fa-lock',
            explanation: `<p>sein + Partizip II = resulting STATE (not action).</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div>Vorgang: Die Tür <b>wird</b> geschlossen. (being closed)</div><div>Zustand: Die Tür <b>ist</b> geschlossen. (is closed)</div></div>`
        },
        {
            id: 'g_b2_05',
            level: 'B2',
            title: `Passiversatzformen`,
            icon: 'fa-solid fa-shuffle',
            explanation: `<p>sich lassen + Inf, sein + zu + Inf, -bar/-lich adjectives.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div>Das <b>lässt sich</b> leicht <b>lösen</b>.</div><div>Die Aufgabe <b>ist</b> schnell <b>zu erledigen</b>.</div><div>Das Wasser ist <b>trinkbar</b>.</div></div>`
        },
        {
            id: 'g_b2_06',
            level: 'B2',
            title: `Demonstrativartikel ⭐`,
            icon: 'fa-solid fa-hand-point-right',
            explanation: `<p>dieser/diese/dieses (this), jener/jene/jenes (that), solcher/solche/solches (such). They decline like definite articles.</p><table class='table table-bordered table-sm mt-2'><tr><th></th><th>Mask</th><th>Fem</th><th>Neutr</th><th>Plural</th></tr><tr><td>Nom</td><td>dieser</td><td>diese</td><td>dieses</td><td>diese</td></tr><tr><td>Akk</td><td>diesen</td><td>diese</td><td>dieses</td><td>diese</td></tr><tr><td>Dat</td><td>diesem</td><td>dieser</td><td>diesem</td><td>diesen</td></tr><tr><td>Gen</td><td>dieses</td><td>dieser</td><td>dieses</td><td>dieser</td></tr></table>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div><b>Dieser</b> Mann ist mein Nachbar.</div><div>Ich kaufe <b>dieses</b> Buch.</div><div>Mit <b>diesem</b> Auto fahre ich gern.</div><div><b>Solche</b> Probleme kenne ich gut.</div><div>Kennst du <b>jenen</b> Professor?</div></div>`
        },
        {
            id: 'g_b2_07',
            level: 'B2',
            title: `Reflexivverben im Nebensatz ⭐`,
            icon: 'fa-solid fa-arrows-spin',
            explanation: `<p>In subordinate clauses, the reflexive pronoun stays RIGHT AFTER the subject. The verb goes to the end as normal.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div>Ich weiß, dass er <b>sich</b> auf die Prüfung <b>vorbereitet</b>.</div><div>Obwohl sie <b>sich</b> sehr <b>bemüht hat</b>, hat sie die Prüfung nicht bestanden.</div><div>Wenn du <b>dich</b> beeilst, schaffen wir es noch.</div><div>Der Mann, <b>der sich</b> dort <b>hinsetzt</b>, ist mein Chef.</div><div>Nachdem ich <b>mich</b> geduscht <b>hatte</b>, frühstückte ich.</div></div>`
        },
        {
            id: 'g_b2_08',
            level: 'B2',
            title: `Partizipialattribute`,
            icon: 'fa-solid fa-compress',
            explanation: `<p>Partizip I (active/ongoing) and Partizip II (passive/completed) used as adjectives before nouns.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div>Das <b>weinende</b> Kind. (Partizip I)</div><div>Das <b>gestohlene</b> Auto. (Partizip II)</div><div>Das <b>von der Polizei schnell gefundene</b> Auto.</div></div>`
        },
        {
            id: 'g_b2_09',
            level: 'B2',
            title: `Doppelkonjunktionen`,
            icon: 'fa-solid fa-puzzle-piece',
            explanation: `<p>sowohl...als auch, nicht nur...sondern auch, entweder...oder, weder...noch, je...desto.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div><b>Sowohl</b> ich <b>als auch</b> er sind dabei.</div><div><b>Je mehr</b> ich lerne, <b>desto besser</b> werde ich.</div><div><b>Weder</b> der Vater <b>noch</b> die Mutter wusste das.</div></div>`
        },
        {
            id: 'g_b2_10',
            level: 'B2',
            title: `Genitivpräpositionen`,
            icon: 'fa-solid fa-crown',
            explanation: `<p>wegen, trotz, während, innerhalb, außerhalb, aufgrund, anstatt, hinsichtlich.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-info rounded'><div><b>Trotz des</b> schlechten Wetters sind wir gewandert.</div><div><b>Aufgrund seiner</b> Verdienste wurde er befördert.</div><div><b>Innerhalb einer</b> Woche muss das fertig sein.</div><div><b>Während des</b> Unterrichts darf man nicht telefonieren.</div></div>`
        },
        {
            id: 'g_c1_01',
            level: 'C1',
            title: `Nominalisierung`,
            icon: 'fa-solid fa-exchange-alt',
            explanation: `<p>Academic German transforms verbal clauses into nominal phrases.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-danger rounded'><div>Verbal: <b>Weil</b> es stark <b>regnete</b>...</div><div>Nominal: <b>Wegen des starken Regens</b>...</div><div>Verbal: <b>Als</b> er <b>ankam</b>...</div><div>Nominal: <b>Bei seiner Ankunft</b>...</div></div>`
        },
        {
            id: 'g_c1_02',
            level: 'C1',
            title: `Erweiterte Partizipialattribute`,
            icon: 'fa-solid fa-compress',
            explanation: `<p>Long participial phrases placed before the noun, compressing entire relative clauses.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-danger rounded'><div>Die <b>in den letzten Jahren stark gestiegenen</b> Mieten...</div><div>Der <b>von allen Experten als revolutionär bezeichnete</b> Ansatz...</div></div>`
        },
        {
            id: 'g_c1_03',
            level: 'C1',
            title: `Funktionsverbgefüge`,
            icon: 'fa-solid fa-language',
            explanation: `<p>Formal noun-verb combinations replacing simple verbs.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-danger rounded'><div>Statt 'diskutieren': <b>zur Diskussion stellen</b></div><div>Statt 'entscheiden': eine <b>Entscheidung treffen</b></div><div>Statt 'kritisieren': <b>Kritik üben an</b></div><div>Statt 'fragen': eine <b>Frage stellen</b></div></div>`
        },
        {
            id: 'g_c1_04',
            level: 'C1',
            title: `Konjunktiv II Vergangenheit`,
            icon: 'fa-solid fa-brain',
            explanation: `<p>hätte/wäre + Partizip II for unreal past situations.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-danger rounded'><div>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich nicht <b>gekommen</b>.</div><div>Er <b>hätte</b> die Prüfung <b>bestanden</b>, wenn er mehr gelernt <b>hätte</b>.</div></div>`
        },
        {
            id: 'g_c1_05',
            level: 'C1',
            title: `Registertransformation`,
            icon: 'fa-solid fa-pen-nib',
            explanation: `<p>Shifting between colloquial, standard, and academic German.</p>`,
            examples: `<div class='p-3 bg-light border-start border-4 border-danger rounded'><div>Umgangssprache: Wenn man mehr lernt, wird man schlauer.</div><div>Standardsprache: Wer mehr lernt, vergrößert sein Wissen.</div><div>Wissenschaftssprache: Eine Intensivierung des Lernprozesses korreliert mit signifikanter Wissensaneignung.</div></div>`
        }
    ];
    let currentData = [...grammarData];
    function renderGrammarList(level) {
        let levelData = currentData.filter(g => g.level === level);
        const container = document.getElementById(`grammar-${level.toLowerCase()}-content`);
        if (!container) return;
        const customGrammar = intelligence.getCustomGrammar();
        const customForLevel = customGrammar.filter(g => g.level === level);
        const dataMap = new Map();
        levelData.forEach(item => dataMap.set(item.id, item));
        customForLevel.forEach(item => dataMap.set(item.id, item));
        const mergedData = Array.from(dataMap.values());
        let html = '';
        
        if (mergedData.length > 0) {
            html += `<div class="grammar-index mb-4 p-3 bg-light rounded shadow-sm border-start border-4 border-secondary">
                        <h6 class="fw-bold text-secondary mb-2"><i class="fa-solid fa-list me-2"></i>Topics Index</h6>
                        <ul class="list-inline mb-0">`;
            mergedData.forEach(item => {
                html += `<li class="list-inline-item mb-2"><a href="#${item.id}" class="badge bg-white text-dark border text-decoration-none py-2 px-3 shadow-sm hover-primary"><i class="${item.icon} me-1"></i>${item.title}</a></li>`;
            });
            html += `   </ul>
                     </div>`;
        }

        mergedData.forEach(item => {
            html += `
                <div id="${item.id}" class="mb-5 pb-4 border-bottom" style="scroll-margin-top: 100px;">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h4 class="fw-bold text-dark mb-0"><i class="${item.icon} me-2 text-primary"></i>${item.title}</h4>
                        <button class="btn btn-sm btn-outline-secondary rounded-pill" onclick="window.grammarApp.openEditGrammarModal('${item.id}')"><i class="fa-solid fa-pen me-1"></i>Edit</button>
                    </div>
                    ${item.explanation}
                    ${item.examples}
                </div>`;
        });
        if (mergedData.length === 0) html = '<p class="text-muted">No grammar topics for this level yet.</p>';
        container.innerHTML = html;
    }
    function renderAllLevels() { ['A1','A2','B1','B2','C1'].forEach(l => renderGrammarList(l)); }
    renderAllLevels();
    return {
        openAddGrammarModal: (level) => {
            document.getElementById('editGrammarForm').reset();
            document.getElementById('editGrammarId').value = '';
            document.getElementById('editGrammarLevel').value = level;
            document.getElementById('editGrammarModalTitle').innerText = 'Add Grammar Topic';
            new bootstrap.Modal(document.getElementById('editGrammarModal')).show();
        },
        openEditGrammarModal: (id) => {
            const allGrammar = [...currentData, ...intelligence.getCustomGrammar()];
            const item = allGrammar.find(g => g.id === id);
            if (!item) return;
            document.getElementById('editGrammarId').value = item.id;
            document.getElementById('editGrammarTitle').value = item.title;
            document.getElementById('editGrammarLevel').value = item.level;
            document.getElementById('editGrammarIcon').value = item.icon;
            document.getElementById('editGrammarExplanation').value = item.explanation;
            document.getElementById('editGrammarExamples').value = item.examples;
            document.getElementById('editGrammarModalTitle').innerText = 'Edit Grammar Topic';
            new bootstrap.Modal(document.getElementById('editGrammarModal')).show();
        },
        saveEditedGrammar: () => {
            const id = document.getElementById('editGrammarId').value || 'g_custom_' + Date.now();
            const level = document.getElementById('editGrammarLevel').value;
            const newItem = {
                id, level,
                title: document.getElementById('editGrammarTitle').value,
                icon: document.getElementById('editGrammarIcon').value || 'fa-solid fa-book',
                explanation: document.getElementById('editGrammarExplanation').value,
                examples: document.getElementById('editGrammarExamples').value
            };
            intelligence.saveCustomGrammar(newItem);
            renderGrammarList(level);
            bootstrap.Modal.getInstance(document.getElementById('editGrammarModal')).hide();
        }
    };
}
