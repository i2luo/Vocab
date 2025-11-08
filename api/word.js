export default function handler(req, res) {
  const words = {
    advanced: [
        { word: "Ephemeral", def: "Lasting for a very short time; transitory" },
        { word: "Obfuscate", def: "To make something unclear or difficult to understand" },
        { word: "Perspicacity", def: "The quality of having keen insight or discernment" },
        { word: "Sycophant", def: "A person who acts obsequiously to gain advantage" },
        { word: "Quixotic", def: "Exceedingly idealistic; unrealistic and impractical" },
        { word: "Vicissitude", def: "A change of circumstances, typically unwelcome" },
        { word: "Obsequious", def: "Obedient or attentive to an excessive degree" },
        { word: "Perfidious", def: "Deceitful and untrustworthy; treacherous" },
        { word: "Munificent", def: "Characterized by great generosity" },
        { word: "Recalcitrant", def: "Having an obstinately uncooperative attitude" },

        { word: "Abstruse", def: "Difficult to understand; obscure" },
        { word: "Acrimonious", def: "Bitter and angry in tone or language" },
        { word: "Alacrity", def: "Brisk and cheerful readiness" },
        { word: "Anachronism", def: "Something belonging to another time period" },
        { word: "Anathema", def: "Something or someone intensely disliked" },
        { word: "Apathy", def: "Lack of interest, enthusiasm, or concern" },
        { word: "Apocryphal", def: "Of doubtful authenticity" },
        { word: "Assiduous", def: "Showing great care and perseverance" },
        { word: "Avarice", def: "Extreme greed for wealth or material gain" },
        { word: "Banal", def: "Lacking originality; boring" },

        { word: "Bellicose", def: "Demonstrating aggression or willingness to fight" },
        { word: "Benevolent", def: "Well-meaning and kindly" },
        { word: "Bombastic", def: "High-sounding but with little meaning" },
        { word: "Bucolic", def: "Relating to the pleasant aspects of the countryside" },
        { word: "Cacophony", def: "A harsh, discordant mixture of sounds" },
        { word: "Capricious", def: "Given to sudden and unaccountable changes of mood" },
        { word: "Caustic", def: "Sarcastic in a scathing and bitter way" },
        { word: "Chicanery", def: "The use of trickery to achieve a purpose" },
        { word: "Circumspect", def: "Wary and unwilling to take risks" },
        { word: "Cogent", def: "Clear, logical, and convincing" },

        { word: "Complacent", def: "Showing smug satisfaction with oneself" },
        { word: "Conflagration", def: "A large destructive fire" },
        { word: "Conundrum", def: "A confusing and difficult problem or question" },
        { word: "Copious", def: "Abundant in supply or quantity" },
        { word: "Cursory", def: "Hasty and not thorough" },
        { word: "Deleterious", def: "Causing harm or damage" },
        { word: "Demagogue", def: "A political leader who appeals to emotions and desires" },
        { word: "Deride", def: "To mock or ridicule" },
        { word: "Didactic", def: "Intended to teach, often with a moral lesson" },
        { word: "Disparate", def: "Essentially different in kind" },

        { word: "Dogmatic", def: "Inclined to lay down principles as undeniably true" },
        { word: "Ebullient", def: "Cheerful and full of energy" },
        { word: "Egregious", def: "Outstandingly bad or shocking" },
        { word: "Enigmatic", def: "Difficult to interpret or understand" },
        { word: "Ennui", def: "A feeling of listlessness from lack of excitement" },
        { word: "Equanimity", def: "Mental calmness, especially under stress" },
        { word: "Erudite", def: "Having or showing great knowledge" },
        { word: "Esoteric", def: "Intended for or understood by only a small group" },
        { word: "Euphemism", def: "A mild word substituted for one considered harsh" },
        { word: "Exacerbate", def: "To make a problem worse" },

        { word: "Fastidious", def: "Very attentive to detail and accuracy" },
        { word: "Fortuitous", def: "Happening by chance, often lucky" },
        { word: "Garrulous", def: "Excessively talkative" },
        { word: "Gregarious", def: "Fond of company; sociable" },
        { word: "Hackneyed", def: "Overused and unoriginal" },
        { word: "Iconoclast", def: "A person who attacks established beliefs or institutions" },
        { word: "Idiosyncrasy", def: "A peculiar feature or habit" },
        { word: "Impetuous", def: "Acting quickly without thought" },
        { word: "Incredulous", def: "Unwilling or unable to believe something" },
        { word: "Indefatigable", def: "Persisting tirelessly" },

        { word: "Ineffable", def: "Too great to be expressed in words" },
        { word: "Inimical", def: "Hostile or harmful" },
        { word: "Insidious", def: "Proceeding gradually but harmfully" },
        { word: "Intransigent", def: "Unwilling to change one’s views" },
        { word: "Inveterate", def: "Having a long-established habit" },
        { word: "Judicious", def: "Having or showing good judgment" },
        { word: "Laconic", def: "Using very few words" },
        { word: "Lethargic", def: "Sluggish and lacking energy" },
        { word: "Magnanimous", def: "Very generous or forgiving" },
        { word: "Malevolent", def: "Having or showing a wish to do evil" },

        { word: "Mendacious", def: "Not telling the truth; lying" },
        { word: "Munition", def: "Military weapons, ammunition, or supplies" },
        { word: "Nebulous", def: "Unclear, vague, or ill-defined" },
        { word: "Neophyte", def: "A person who is new to a subject or activity" },
        { word: "Obdurate", def: "Stubbornly refusing to change opinion" },
        { word: "Ostentatious", def: "Characterized by vulgar or showy display" },
        { word: "Paragon", def: "A perfect example of a quality or virtue" },
        { word: "Pernicious", def: "Having a harmful effect, especially in a subtle way" },
        { word: "Phlegmatic", def: "Having an unemotional and calm disposition" },
        { word: "Plethora", def: "A large or excessive amount of something" },

        { word: "Proclivity", def: "A natural tendency toward something" },
        { word: "Prosaic", def: "Lacking poetic beauty; dull" },
        { word: "Pulchritudinous", def: "Beautiful or physically attractive" },
        { word: "Quintessential", def: "Representing the most perfect example" },
        { word: "Rancor", def: "Bitter resentment or ill will" },
        { word: "Recalcitrant", def: "Resisting authority or control" },
        { word: "Recondite", def: "Little known; difficult to understand" },
        { word: "Sagacious", def: "Having or showing good judgment; wise" },
        { word: "Salient", def: "Most noticeable or important" },
        { word: "Sanguine", def: "Optimistic or positive, especially in bad situations" },

        { word: "Scurrilous", def: "Making scandalous claims about someone" },
        { word: "Spurious", def: "Not genuine or authentic" },
        { word: "Supercilious", def: "Behaving as if one is superior to others" },
        { word: "Surreptitious", def: "Kept secret, especially because it would not be approved of" },
        { word: "Tenacious", def: "Tending to keep a firm hold; persistent" },
        { word: "Truculent", def: "Eager to argue or fight; aggressive" },
        { word: "Ubiquitous", def: "Present or found everywhere" },
        { word: "Umbrage", def: "Offense or annoyance" },
        { word: "Venerable", def: "Accorded great respect because of age or wisdom" },
        { word: "Vociferous", def: "Expressing opinions loudly and forcefully" }
    ],
  };

  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const rand = Math.sin(seed) * 10000;
  const idx = Math.floor((rand - Math.floor(rand)) * words.advanced.length);

  const wordData = words.advanced[idx];

  res.status(200).json({
    word: wordData.word,
    definition: wordData.def
  });
}
