import json

VERBS_A1 = [
    ("machen","to do/make","A1"),("gehen","to go","A1"),("kommen","to come","A1"),
    ("haben","to have","A1"),("sein","to be","A1"),("werden","to become","A1"),
    ("sagen","to say","A1"),("fragen","to ask","A1"),("antworten","to answer","A1"),
    ("kaufen","to buy","A1"),("trinken","to drink","A1"),("essen","to eat","A1"),
    ("schlafen","to sleep","A1"),("wohnen","to live/reside","A1"),("heißen","to be called","A1"),
    ("sprechen","to speak","A1"),("lesen","to read","A1"),("schreiben","to write","A1"),
    ("hören","to hear/listen","A1"),("sehen","to see","A1"),("spielen","to play","A1"),
    ("lernen","to learn","A1"),("arbeiten","to work","A1"),("fahren","to drive/travel","A1"),
    ("nehmen","to take","A1"),("geben","to give","A1"),("suchen","to search","A1"),
    ("finden","to find","A1"),("kennen","to know (person)","A1"),("wissen","to know (fact)","A1"),
    ("mögen","to like","A1"),("müssen","must/have to","A1"),("können","can/be able to","A1"),
    ("wollen","to want","A1"),("dürfen","may/be allowed to","A1"),("sollen","should/be supposed to","A1"),
    ("brauchen","to need","A1"),("bringen","to bring","A1"),("bleiben","to stay","A1"),
    ("laufen","to run/walk","A1"),("stehen","to stand","A1"),("sitzen","to sit","A1"),
    ("liegen","to lie/be located","A1"),("öffnen","to open","A1"),("schließen","to close","A1"),
    ("kosten","to cost","A1"),("bezahlen","to pay","A1"),("helfen","to help","A1"),
    ("verstehen","to understand","A1"),("beginnen","to begin","A1"),("beenden","to end","A1"),
    ("warten","to wait","A1"),("zeigen","to show","A1"),("stellen","to place/put","A1"),
    ("legen","to lay/put","A1"),("holen","to fetch/get","A1"),("rufen","to call","A1"),
    ("heizen","to heat","A1"),("kochen","to cook","A1"),("waschen","to wash","A1"),
    ("putzen","to clean","A1"),("aufräumen","to tidy up","A1"),("einkaufen","to shop","A1"),
]

VERBS_A2 = [
    ("aufstehen","to get up","A2"),("einschlafen","to fall asleep","A2"),
    ("ankommen","to arrive","A2"),("abfahren","to depart","A2"),("umsteigen","to change (transport)","A2"),
    ("anrufen","to call (phone)","A2"),("abholen","to pick up","A2"),("mitbringen","to bring along","A2"),
    ("vorstellen","to introduce","A2"),("sich freuen","to be happy/look forward","A2"),
    ("sich ärgern","to get annoyed","A2"),("sich interessieren","to be interested","A2"),
    ("sich erinnern","to remember","A2"),("sich fühlen","to feel","A2"),
    ("sich treffen","to meet","A2"),("sich unterhalten","to chat/converse","A2"),
    ("erzählen","to tell/narrate","A2"),("erklären","to explain","A2"),
    ("einladen","to invite","A2"),("gratulieren","to congratulate","A2"),
    ("feiern","to celebrate","A2"),("planen","to plan","A2"),("buchen","to book","A2"),
    ("reservieren","to reserve","A2"),("bestellen","to order","A2"),("empfehlen","to recommend","A2"),
    ("versuchen","to try","A2"),("vergessen","to forget","A2"),("verlieren","to lose","A2"),
    ("gewinnen","to win","A2"),("wechseln","to change/exchange","A2"),("tauschen","to swap","A2"),
    ("bedeuten","to mean","A2"),("gehören","to belong to","A2"),("gefallen","to please/like","A2"),
    ("passen","to fit/suit","A2"),("klappen","to work out","A2"),("erlauben","to allow","A2"),
    ("verbieten","to forbid","A2"),("besuchen","to visit","A2"),("spazieren gehen","to go for a walk","A2"),
    ("schwimmen","to swim","A2"),("tanzen","to dance","A2"),("singen","to sing","A2"),
    ("zeichnen","to draw","A2"),("malen","to paint","A2"),("fotografieren","to photograph","A2"),
    ("reisen","to travel","A2"),("mieten","to rent","A2"),("verkaufen","to sell","A2"),
    ("verdienen","to earn","A2"),("sparen","to save (money)","A2"),("ausgeben","to spend (money)","A2"),
]

VERBS_B1 = [
    ("beantragen","to apply for","B1"),("vereinbaren","to arrange/agree","B1"),
    ("stattfinden","to take place","B1"),("teilnehmen","to participate","B1"),
    ("sich bewerben","to apply for a job","B1"),("verursachen","to cause","B1"),
    ("vermeiden","to avoid","B1"),("überzeugen","to convince","B1"),
    ("herstellen","to produce","B1"),("verbessern","to improve","B1"),
    ("vergleichen","to compare","B1"),("entscheiden","to decide","B1"),
    ("vorschlagen","to suggest","B1"),("ablehnen","to reject","B1"),
    ("zustimmen","to agree","B1"),("widersprechen","to contradict","B1"),
    ("beschreiben","to describe","B1"),("berichten","to report","B1"),
    ("mitteilen","to inform/notify","B1"),("ankündigen","to announce","B1"),
    ("warnen","to warn","B1"),("raten","to advise","B1"),("empfehlen","to recommend","B1"),
    ("übernehmen","to take over","B1"),("abgeben","to hand in/submit","B1"),
    ("ausfüllen","to fill in","B1"),("unterschreiben","to sign","B1"),
    ("berechnen","to calculate","B1"),("überweisen","to transfer (money)","B1"),
    ("einstellen","to hire/employ","B1"),("entlassen","to dismiss/fire","B1"),
    ("kündigen","to resign/terminate","B1"),("sich beschweren","to complain","B1"),
    ("lösen","to solve","B1"),("scheitern","to fail","B1"),("gelingen","to succeed","B1"),
    ("aufgeben","to give up","B1"),("weitermachen","to continue","B1"),
    ("vorbereiten","to prepare","B1"),("organisieren","to organise","B1"),
    ("planen","to plan","B1"),("durchführen","to carry out","B1"),
    ("überprüfen","to check/verify","B1"),("auswählen","to select","B1"),
    ("aufnehmen","to record/absorb","B1"),("veröffentlichen","to publish","B1"),
    ("entwickeln","to develop","B1"),("gestalten","to design/shape","B1"),
    ("fördern","to promote/support","B1"),("unterstützen","to support","B1"),
    # Nachrichten verbs B1
    ("protestieren","to protest","B1"),("demonstrieren","to demonstrate","B1"),
    ("wählen","to vote/elect","B1"),("regieren","to govern","B1"),
    ("verhandeln","to negotiate","B1"),("zustimmen","to consent","B1"),
    ("beschließen","to decide/resolve","B1"),("umsetzen","to implement","B1"),
]

VERBS_B2 = [
    ("gewährleisten","to guarantee/ensure","B2"),("nachvollziehen","to comprehend","B2"),
    ("sich auseinandersetzen","to deal with/engage with","B2"),
    ("erläutern","to elucidate","B2"),("vernachlässigen","to neglect","B2"),
    ("befürworten","to advocate/support","B2"),("verdrängen","to suppress/displace","B2"),
    ("sich auswirken","to have an effect on","B2"),("beschleunigen","to accelerate","B2"),
    ("verbergen","to conceal","B2"),("verfügen","to have at disposal","B2"),
    ("sich weigern","to refuse","B2"),("behaupten","to claim/assert","B2"),
    ("bedrohen","to threaten","B2"),("einschränken","to restrict","B2"),
    ("ermöglichen","to enable","B2"),("erzwingen","to force","B2"),
    ("aufrechterhalten","to maintain","B2"),("widerspiegeln","to reflect","B2"),
    ("beeinflussen","to influence","B2"),("steuern","to control/steer","B2"),
    ("regulieren","to regulate","B2"),("ausschließen","to exclude","B2"),
    ("einbeziehen","to include","B2"),("berücksichtigen","to consider/take into account","B2"),
    ("vorhersagen","to predict","B2"),("schätzen","to estimate/appreciate","B2"),
    ("auswerten","to evaluate/analyse","B2"),("darstellen","to represent","B2"),
    ("nachweisen","to prove/demonstrate","B2"),("belegen","to document/prove","B2"),
    ("widerlegen","to refute","B2"),("kritisieren","to criticise","B2"),
    ("analysieren","to analyse","B2"),("interpretieren","to interpret","B2"),
    # Nachrichten B2
    ("eskalieren","to escalate","B2"),("sanktionieren","to sanction","B2"),
    ("intervenieren","to intervene","B2"),("kooperieren","to cooperate","B2"),
    ("integrieren","to integrate","B2"),("migrieren","to migrate","B2"),
    ("investieren","to invest","B2"),("exportieren","to export","B2"),
    ("importieren","to import","B2"),("privatisieren","to privatise","B2"),
    ("reformieren","to reform","B2"),("modernisieren","to modernise","B2"),
    ("digitalisieren","to digitise","B2"),("automatisieren","to automate","B2"),
    ("finanzieren","to finance","B2"),("subventionieren","to subsidise","B2"),
    ("ratifizieren","to ratify","B2"),("verabschieden","to pass (a law)","B2"),
    ("abschieben","to deport","B2"),("aufnehmen","to take in (refugees)","B2"),
]

VERBS_C1 = [
    ("fungieren","to function as/act as","C1"),("sich entpuppen","to turn out to be","C1"),
    ("implizieren","to imply","C1"),("bagatellisieren","to trivialise","C1"),
    ("revidieren","to revise","C1"),("suggerieren","to suggest/insinuate","C1"),
    ("gewichten","to weigh/prioritise","C1"),("korrelieren","to correlate","C1"),
    ("manifestieren","to manifest","C1"),("legitimieren","to legitimise","C1"),
    ("relativieren","to put into perspective","C1"),("subsumieren","to subsume","C1"),
    ("konstatieren","to state/note","C1"),("postulieren","to postulate","C1"),
    ("deduzieren","to deduce","C1"),("induzieren","to induce","C1"),
    ("differenzieren","to differentiate","C1"),("präzisieren","to specify/clarify","C1"),
    ("konkretisieren","to make concrete","C1"),("abstrahieren","to abstract","C1"),
    ("konzeptualisieren","to conceptualise","C1"),("operationalisieren","to operationalise","C1"),
    ("thematisieren","to address a topic","C1"),("problematisieren","to problematise","C1"),
    ("veranschaulichen","to illustrate","C1"),("exemplifizieren","to exemplify","C1"),
    # Nachrichten C1
    ("deeskalieren","to de-escalate","C1"),("mediieren","to mediate","C1"),
    ("konsolidieren","to consolidate","C1"),("restrukturieren","to restructure","C1"),
    ("priorisieren","to prioritise","C1"),("implementieren","to implement","C1"),
    ("evaluieren","to evaluate","C1"),("generieren","to generate","C1"),
    ("optimieren","to optimise","C1"),("maximieren","to maximise","C1"),
    ("minimieren","to minimise","C1"),("kompensieren","to compensate","C1"),
    ("akkumulieren","to accumulate","C1"),("diversifizieren","to diversify","C1"),
    ("harmonisieren","to harmonise","C1"),("liberalisieren","to liberalise","C1"),
    ("monopolisieren","to monopolise","C1"),("marginalisieren","to marginalise","C1"),
    ("stigmatisieren","to stigmatise","C1"),("diskriminieren","to discriminate","C1"),
    ("emanzipieren","to emancipate","C1"),("demokratisieren","to democratise","C1"),
    ("radikalisieren","to radicalise","C1"),("polarisieren","to polarise","C1"),
    ("destabilisieren","to destabilise","C1"),("stagnieren","to stagnate","C1"),
]

ALL_VERBS = VERBS_A1 + VERBS_A2 + VERBS_B1 + VERBS_B2 + VERBS_C1

print(f"Loading data.json ({len(ALL_VERBS)} verbs to inject)...")
with open('data.json','r',encoding='utf-8') as f:
    data = json.load(f)

existing = {d['word'].lower() for d in data}
added = 0

for word, meaning, level in ALL_VERBS:
    if word.lower() not in existing:
        data.append({
            "id": f"verb_{level}_{word.replace(' ','_')}",
            "word_raw": word,
            "word": word,
            "article": "",
            "plural": "",
            "pos": "Verb",
            "meanings": [meaning],
            "synonyms": [],
            "examples": [],
            "level": level,
            "tags": [level, "Verb"]
        })
        existing.add(word.lower())
        added += 1

print(f"Injected {added} new verbs.")

# Show stats
from collections import Counter
verb_levels = Counter(d['level'] for d in data if d.get('pos') == 'Verb')
print("Verbs per level:", dict(sorted(verb_levels.items())))

with open('data.json','w',encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
print("Saved data.json")
