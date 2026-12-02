// BhootVaani story graph. Validated by scripts/validate-story.js (Kiro hook).
// Every node: bilingual narration, choices with voice keywords, state effects.
window.BHOOTVAANI_STORY = {
  start: "static",
  nodes: {
    static: {
      speaker: "radio",
      en: "…krrsh… thirteen… thirteen… if you can hear this frequency, the station is listening back. Tell me your name, caller.",
      hi: "…krrsh… terah… terah… agar aap ye frequency sun sakte hain, to station aapko bhi sun raha hai. Apna naam bataiye, caller.",
      choices: [
        { id: "give_name", en: "Tell the radio your name", hi: "Radio ko apna naam batao", keywords: ["name", "naam", "mera naam", "i am", "main"], goto: "named", effect: { trust: 10 } },
        { id: "stay_silent", en: "Stay silent and listen", hi: "Chup raho aur suno", keywords: ["silent", "listen", "chup", "suno"], goto: "silence", effect: { haunting: 10 } },
        { id: "ask_who", en: "Ask who is speaking", hi: "Poochho kaun bol raha hai", keywords: ["who", "kaun", "speaking", "bol"], goto: "who", effect: { trust: 5 } }
      ]
    },
    named: {
      speaker: "ghost",
      en: "Ah. A name. Names are doors, caller. I am Meera — I hosted the midnight show on this station in 1962. The show never ended. It only lost its listeners.",
      hi: "Ah. Ek naam. Naam darwaze hote hain, caller. Main Meera hoon — 1962 me is station par midnight show karti thi. Show kabhi khatm nahi hua. Uske sunne wale kho gaye.",
      choices: [
        { id: "ask_station", en: "Ask what happened to the station", hi: "Poochho station ko kya hua", keywords: ["station", "happened", "kya hua"], goto: "station", effect: { trust: 10 } },
        { id: "take_photo", en: "Pick up the torn photo by the radio", hi: "Radio ke paas padi phati photo uthao", keywords: ["photo", "pick", "uthao"], goto: "photo", effect: { haunting: 5, item: "torn_photo" } }
      ]
    },
    silence: {
      speaker: "ghost",
      en: "Silence. Good. The dead prefer it. But your breathing is on air now, caller. Everyone still tuned in can hear you.",
      hi: "Khamoshi. Achha. Murdon ko yahi pasand hai. Lekin aapki saans ab on air hai, caller. Jo bhi abhi tuned hai, wo aapko sun sakta hai.",
      choices: [
        { id: "speak_now", en: "Speak before it gets worse", hi: "Bura hone se pehle bolo", keywords: ["speak", "bolo", "hello"], goto: "named", effect: { trust: 5 } },
        { id: "tune_away", en: "Try to tune away", hi: "Frequency badalne ki koshish karo", keywords: ["tune", "away", "badlo"], goto: "tune_away", effect: { haunting: 15 } }
      ]
    },
    who: {
      speaker: "ghost",
      en: "Who? Meera. Midnight host, All India Radio, 1962. My last broadcast ended mid-sentence. You are the first caller in sixty years to answer.",
      hi: "Kaun? Meera. Midnight host, All India Radio, 1962. Mera aakhri broadcast aadhe vaakya me ruk gaya tha. Saath saal me aap pehle caller hain jisne jawaab diya.",
      choices: [
        { id: "believe", en: "Say you believe her", hi: "Kaho ki tumhe yakeen hai", keywords: ["believe", "yakeen", "yes", "haan"], goto: "station", effect: { trust: 15 } },
        { id: "doubt", en: "Say this must be a recording", hi: "Kaho ye recording hogi", keywords: ["recording", "fake", "jhooth"], goto: "recording", effect: { haunting: 10 } }
      ]
    },
    station: {
      speaker: "ghost",
      en: "On the last night, a caller read out numbers from a notebook — frequencies of the dead. At thirteen-thirteen, every radio in the city answered at once. The station burned. The frequency did not.",
      hi: "Aakhri raat, ek caller ne ek notebook se number padhe — murdon ki frequencies. Terah-terah par, sheher ke har radio ne ek saath jawaab diya. Station jal gaya. Frequency nahi jali.",
      choices: [
        { id: "notebook", en: "Ask about the notebook", hi: "Notebook ke baare me poochho", keywords: ["notebook", "numbers", "number"], goto: "notebook", effect: { trust: 5 } },
        { id: "take_key", en: "Take the brass key under the radio", hi: "Radio ke neeche padi peetal ki chaabi lo", keywords: ["key", "chaabi", "brass"], goto: "key", effect: { item: "brass_key", haunting: 5 } }
      ]
    },
    photo: {
      speaker: "radio",
      en: "The photo shows the 1962 studio. Meera at the microphone. Behind her, a man with no reflection in the studio glass. Someone has scratched out his face — recently.",
      hi: "Photo me 1962 ka studio hai. Meera microphone ke saamne. Uske peeche ek aadmi, jiska studio ke sheeshe me aks nahi hai. Kisi ne uska chehra khurcha hai — haal hi me.",
      choices: [
        { id: "photo_ask", en: "Ask Meera about the man", hi: "Meera se us aadmi ke baare me poochho", keywords: ["man", "aadmi", "photo"], goto: "notebook", effect: { trust: 5 } },
        { id: "photo_keep", en: "Keep the photo and stay quiet", hi: "Photo rakho aur chup raho", keywords: ["keep", "rakho", "quiet"], goto: "studio_door", effect: { haunting: 5 } }
      ]
    },
    tune_away: {
      speaker: "radio",
      en: "The dial moves. The voice does not. Every station now plays the same midnight show — and on each one, Meera is saying your name a little slower.",
      hi: "Dial ghoomta hai. Awaaz nahi. Har station par ab wahi midnight show chal raha hai — aur har ek par Meera aapka naam thoda aur dheere bol rahi hai.",
      choices: [
        { id: "back", en: "Tune back to thirteen-thirteen", hi: "Wapas terah-terah par aao", keywords: ["back", "wapas", "thirteen"], goto: "station", effect: { haunting: 5 } },
        { id: "unplug", en: "Unplug the radio", hi: "Radio ka plug nikaal do", keywords: ["unplug", "plug", "off", "band"], goto: "unplug", effect: { haunting: 20 } }
      ]
    },
    recording: {
      speaker: "ghost",
      en: "A recording? Then explain this, caller: recordings do not know what you are holding. Put the photo down. Slowly.",
      hi: "Recording? To ye samjhaiye, caller: recording ko nahi pata hota ki aapne kya pakda hai. Photo neeche rakh dijiye. Dheere se.",
      choices: [
        { id: "apologize", en: "Apologize and listen", hi: "Maafi maango aur suno", keywords: ["sorry", "maafi", "listen"], goto: "station", effect: { trust: 10 } },
        { id: "challenge", en: "Challenge her to prove it", hi: "Use sabit karne ko kaho", keywords: ["prove", "sabit", "challenge"], goto: "proof", effect: { haunting: 15 } }
      ]
    },
    notebook: {
      speaker: "ghost",
      en: "The notebook man called himself the Listener. He collected frequencies the way others collect stamps. He is still collecting, caller. Tonight he needs one more voice for his set. Yours would complete it.",
      hi: "Notebook wala aadmi khud ko Listener kehta tha. Wo frequencies aise jama karta tha jaise log stamp jama karte hain. Wo ab bhi jama kar raha hai, caller. Aaj raat use apne set ke liye ek aur awaaz chahiye. Aapki awaaz se set pura ho jayega.",
      choices: [
        { id: "help_meera", en: "Promise to help Meera end the show", hi: "Meera ki madad ka vaada karo", keywords: ["help", "madad", "promise", "vaada"], goto: "studio_door", effect: { trust: 15 } },
        { id: "ask_listener", en: "Ask how to stop the Listener", hi: "Poochho Listener ko kaise roken", keywords: ["stop", "roko", "listener", "kaise"], goto: "listener_plan", effect: { trust: 10 } }
      ]
    },
    key: {
      speaker: "ghost",
      en: "You took the studio key. Careful, caller — some things you pick up, pick you up in return. The studio door is behind you now. It was not there a minute ago.",
      hi: "Aapne studio ki chaabi le li. Sambhal ke, caller — kuch cheezen aap uthate hain, aur wo aapko utha leti hain. Studio ka darwaza ab aapke peeche hai. Ek minute pehle wo wahan nahi tha.",
      choices: [
        { id: "open_door", en: "Unlock the studio door", hi: "Studio ka darwaza kholo", keywords: ["open", "unlock", "kholo", "darwaza"], goto: "inside_studio", effect: { haunting: 10 }, requires: "brass_key" },
        { id: "wait_door", en: "Do not touch the door yet", hi: "Abhi darwaze ko mat chhuo", keywords: ["wait", "ruko", "nahi"], goto: "studio_door", effect: { trust: 5 } }
      ]
    },
    unplug: {
      speaker: "radio",
      en: "The plug is out. The radio plays on. A voice from inside the speaker grille, very close now: “Caller, the show does not need electricity. It needs an audience.”",
      hi: "Plug bahar hai. Radio phir bhi chal raha hai. Speaker ke andar se ek awaaz, ab bahut paas: “Caller, show ko bijli nahi chahiye. Use sunne wale chahiye.”",
      choices: [
        { id: "answer_unplug", en: "Answer her anyway", hi: "Phir bhi jawaab do", keywords: ["answer", "jawaab", "yes"], goto: "station", effect: { trust: 5, haunting: 5 } },
        { id: "smash", en: "Smash the radio", hi: "Radio tod do", keywords: ["smash", "break", "tod"], goto: "ending_host", effect: { haunting: 30 } }
      ]
    },
    proof: {
      speaker: "radio",
      en: "The static forms words. Your street. Your house number. The colour of the door you locked tonight. Then, politely: “Shall I continue, caller?”",
      hi: "Static shabdon me badal jata hai. Aapki gali. Aapka ghar number. Us darwaze ka rang jo aapne aaj raat band kiya tha. Phir, bade tameez se: “Aage badhun, caller?”",
      choices: [
        { id: "proof_listen", en: "Say no — and listen to Meera", hi: "Mana karo — aur Meera ko suno", keywords: ["no", "nahi", "listen"], goto: "station", effect: { trust: 10 } },
        { id: "proof_yes", en: "Say yes", hi: "Haan kaho", keywords: ["yes", "haan", "continue"], goto: "ending_host", effect: { haunting: 25 } }
      ]
    },
    listener_plan: {
      speaker: "ghost",
      en: "The Listener can only collect a voice that finishes his sentence. My last broadcast ended mid-sentence — that is why I am still here. Finish my sentence for me, caller, and the frequency closes. Or finish his, and join the collection.",
      hi: "Listener sirf usi awaaz ko le sakta hai jo uska vaakya pura kare. Mera aakhri broadcast aadhe vaakya me ruka tha — isiliye main ab bhi yahan hoon. Mera vaakya pura kar dijiye, caller, aur frequency band ho jayegi. Ya uska pura kijiye, aur collection me shamil ho jaiye.",
      choices: [
        { id: "plan_door", en: "Go to the studio door with her", hi: "Uske saath studio ke darwaze tak jao", keywords: ["door", "darwaza", "go", "chalo"], goto: "studio_door", effect: { trust: 10 } }
      ]
    },
    studio_door: {
      speaker: "radio",
      en: "The studio door breathes with the static. Through its glass: a 1962 studio, a microphone, and an empty host's chair that is slowly turning toward you.",
      hi: "Studio ka darwaza static ke saath saans leta hai. Uske sheeshe se: 1962 ka studio, ek microphone, aur host ki khaali kursi jo dheere-dheere aapki taraf ghoom rahi hai.",
      choices: [
        { id: "enter_key", en: "Enter with the brass key", hi: "Peetal ki chaabi se andar jao", keywords: ["enter", "key", "andar"], goto: "inside_studio", effect: { haunting: 5 }, requires: "brass_key" },
        { id: "enter_knock", en: "Knock and ask Meera to open it", hi: "Khatkhatao aur Meera se khulwao", keywords: ["knock", "khatkhat", "open"], goto: "inside_studio", effect: { trust: 10 } },
        { id: "leave_door", en: "Walk away from the door", hi: "Darwaze se door chale jao", keywords: ["leave", "walk", "door chale", "away"], goto: "ending_trapped", effect: { haunting: 20 } }
      ]
    },
    inside_studio: {
      speaker: "ghost",
      en: "You are in my studio. The ON AIR sign is lit. My unfinished sentence is on the script page: “Goodnight, listeners. The frequency is—” Finish it, caller. Choose the ending. Choose carefully.",
      hi: "Aap mere studio me hain. ON AIR ki batti jal rahi hai. Mera adhoora vaakya script ke panne par hai: “Goodnight, listeners. The frequency is—” Ise pura kijiye, caller. Ant chuniye. Sambhal ke chuniye.",
      choices: [
        { id: "finish_closed", en: "“…closed. Goodnight.”", hi: "“…band hai. Goodnight.”", keywords: ["closed", "band", "goodnight"], goto: "ending_dawn", effect: { trust: 20 } },
        { id: "finish_yours", en: "“…yours. Speak.”", hi: "“…tumhari hai. Bolo.”", keywords: ["yours", "tumhari", "speak"], goto: "ending_host", effect: { haunting: 30 } },
        { id: "finish_photo", en: "Show the torn photo to the microphone", hi: "Phate photo ko microphone ko dikhao", keywords: ["photo", "show", "dikhao"], goto: "ending_dawn", effect: { trust: 15 }, requires: "torn_photo" }
      ]
    },
    ending_dawn: {
      speaker: "radio", ending: true, endingId: "dawn",
      en: "The static exhales. Somewhere a real station plays the morning news. Meera's last words arrive like a sign-off sixty years late: “This is Meera, closing the midnight show. Goodnight, caller. Thank you for listening.” The dial is just a dial again.",
      hi: "Static saans chhodta hai. Kahin ek asli station subah ki khabren baja raha hai. Meera ke aakhri shabd saath saal der se aaye sign-off jaise hain: “Ye Meera hai, midnight show band karte hue. Goodnight, caller. Sunne ke liye dhanyavaad.” Dial ab sirf ek dial hai.",
      choices: []
    },
    ending_host: {
      speaker: "radio", ending: true, endingId: "host",
      en: "The ON AIR sign brightens. Your voice, when it comes, is warm and professional and not entirely yours: “Good evening, listeners. This is your new host.” Somewhere, a notebook closes. The collection is complete — for now.",
      hi: "ON AIR ki batti tez ho jati hai. Aapki awaaz, jab aati hai, garam aur professional hai — aur poori tarah aapki nahi: “Good evening, listeners. Ye aapke naye host hain.” Kahin ek notebook band hoti hai. Collection pura ho gaya — filhaal.",
      choices: []
    },
    ending_trapped: {
      speaker: "radio", ending: true, endingId: "trapped",
      en: "You walk away. The corridor is a frequency now — every door a station, every station the same show. Behind you, patient as static, Meera repeats your name. The show needs an audience, caller. It has one.",
      hi: "Aap door chale jate hain. Galiyara ab ek frequency hai — har darwaza ek station, har station wahi show. Aapke peeche, static ki tarah sabr se, Meera aapka naam dohra rahi hai. Show ko sunne wale chahiye, caller. Use mil gaya hai.",
      choices: []
    }
  }
};
