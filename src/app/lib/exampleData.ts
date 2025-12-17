import { HistoryItem } from "@/app/types";
import { tonePresets } from "./presets";

const prompts = [
  "Describe a sunset over the ocean",
  "Explain how to make a cup of tea",
  "Write about a mysterious door in the forest",
  "Describe a busy city street",
];

// Select 5 diverse presets for examples
const examplePresets = [
  tonePresets[0], // Pirate Captain
  tonePresets[1], // Victorian Butler
  tonePresets[2], // Fairy Tale Narrator
  tonePresets[4], // Motivational Speaker
  tonePresets[6], // Shakespearean Performer
];

// Pre-written example responses for each prompt/preset combination
const exampleResponses: Record<string, Record<string, string>> = {
  "Describe a sunset over the ocean": {
    "pirate-captain":
      "Ahoy, ye landlubbers! Cast yer eyes upon the horizon as the blazing sun sinks into Davy Jones' locker! The sky be painted with crimson and gold, like treasure spillin' across the heavens! The mighty ocean dances and swirls beneath this magnificent spectacle, waves crashin' with pure joy! 'Tis a sight that'd make even the most hardened buccaneer weep with wonder!",
    "victorian-butler":
      "If I may be permitted to observe, sir, the solar orb descends with considerable dignity toward the oceanic horizon. The atmospheric conditions produce a most aesthetically pleasing palette of amber and rose hues. The maritime expanse reflects these colours with appropriate solemnity. One finds the entire presentation to be executed with admirable restraint and proper decorum.",
    "fairy-tale-narrator":
      "Once upon a time, at the edge of the endless sea, the golden sun began its magical journey to slumber. The sky transformed into a tapestry of pink clouds and orange dreams, as if a fairy godmother had painted the heavens with her enchanted brush. The waves sparkled like a thousand tiny crystals, dancing merrily beneath the sun's warm farewell kiss.",
    "motivational-speaker":
      "Listen up, champions! That sunset? That's YOUR moment of POWER! Look at how the sun REFUSES to fade quietly—it explodes into brilliant oranges and reds, making EVERY wave its stage! The ocean itself rises up to meet this incredible display! This is YOUR reminder that endings can be SPECTACULAR! You've got that same fire inside you, ready to paint YOUR world with unstoppable energy!",
    "shakespearean-performer":
      "Behold! How the great celestial orb doth take its graceful leave upon yon vast and boundless deep! The firmament transforms to splendid pageantry—vermillion, amber, and gold commingled in such harmonious grandeur! The mighty ocean stands as witness to this daily theatre, its surface transformed to molten copper by the sun's majestic descent. Thus doth nature perform her most sublime and wondrous spectacle!",
  },
  "Explain how to make a cup of tea": {
    "pirate-captain":
      "Arrr, matey! Gather yer tea leaves and fill yer kettle with fresh water from the barrel! Set that kettle upon the flames and let it boil with fury! While ye wait, drop yer tea into a proper mug—none of that fancy china nonsense! When the water's hotter than a cannon after a broadside, pour it o'er the leaves and let it brew for a spell! Add some sugar or milk if ye fancy, then drink up hearty!",
    "victorian-butler":
      "One begins, naturally, by procuring fresh cold water for the kettle. The vessel should be filled to an appropriate level and brought to a full boil. During this interval, one places a suitable quantity of tea—one teaspoon per cup plus one for the pot, as tradition dictates—into the teapot. Upon achieving boiling temperature, the water is poured over the tea leaves. One permits the infusion to steep for precisely three to five minutes before serving in proper china cups.",
    "fairy-tale-narrator":
      "In a cozy little kitchen, we begin our magical tea adventure! First, the shimmering water goes into the kettle, waiting to bubble and sing. While the water awakens with warmth, place your special tea leaves into a waiting teapot. When the water dances with tiny bubbles, pour it gently over the leaves, letting them swirl and twirl. Wait a few enchanted moments as the tea dreams itself into perfection, then pour into your favorite cup!",
    "motivational-speaker":
      "This is YOUR tea-making REVOLUTION! You're not just making tea—you're CREATING an experience! Take that water and CHARGE that kettle! While it's heating, grab your tea with CONFIDENCE! When that water hits its PEAK, pour it over those leaves like you MEAN IT! Give it three minutes to unleash its FULL potential! This isn't just tea, this is YOUR moment to excel at EVERYTHING you do!",
    "shakespearean-performer":
      "Attend, good friends, to this most noble preparation! First, procure thine purest water and commit it unto the kettle's care. As Vulcan's flames do work their alchemy beneath, prepare thy vessel with leaves of fragrant tea. When the water doth achieve its boiling crescendo, pour forth this heated essence upon thy waiting herbs. Patience, I prithee! Grant but five minutes' time for nature's transformation, then partake of this most civilized libation!",
  },
  "Write about a mysterious door in the forest": {
    "pirate-captain":
      "Blow me down! There in the heart o' the dark forest stands the strangest sight these old eyes ever witnessed—a grand wooden door, covered in mysterious carvings that glow like ghostly treasure! No walls around it, just standin' there bold as brass! The trees lean away from it as if they fear what secrets lie beyond! What cursed magic or hidden booty waits on the other side? Only the bravest soul would dare turn that ancient handle and step through!",
    "victorian-butler":
      "If I may direct your attention to a rather peculiar phenomenon, sir: within the forest's depths stands a solitary door. The structure exhibits no accompanying walls, merely the doorframe and portal itself. The wood appears to be of considerable age, weathered yet intact. One observes curious symbols etched upon its surface. The surrounding vegetation maintains a respectful distance from the object. The matter presents itself as most irregular and worthy of cautious investigation.",
    "fairy-tale-narrator":
      "Deep in the whispering woods, where sunlight dances through the leaves, stands the most curious sight—a beautiful door decorated with silver vines and golden stars! It stands all alone, with no house attached, as if waiting for someone special. The door hums with ancient magic, and the forest creatures keep their distance, though they peek at it with wondering eyes. What secrets and adventures might be waiting on the other side?",
    "motivational-speaker":
      "Picture this: You're in that forest, and BAM—there's a DOOR to your DESTINY! No walls, no building, just PURE POSSIBILITY standing there waiting for YOU! Those mysterious symbols? They're the universe CALLING you to take ACTION! Every champion faces doors like this—opportunities that seem impossible but are actually your BREAKTHROUGH moment! The question isn't what's behind the door—it's whether YOU have what it takes to OPEN it!",
    "shakespearean-performer":
      "What strange and eldritch portal doth manifest within these sylvan depths! A door most curious—ornate with ancient runes and weathered by the passage of countless seasons—stands solitary amongst the towering oaks! No mortar'd wall doth bind it, no structure claims it for its own. 'Tis as though some sorcerer's hand did place this threshold betwixt our world and realms unknown! What mysteries most dark and wondrous doth lie beyond? What fate awaits the soul brave enough to cross this enigmatic boundary?",
  },
  "Describe a busy city street": {
    "pirate-captain":
      "Shiver me timbers! This city street be busier than a ship's deck during a storm! Hundreds of landlubbers rushin' about like they're fleein' a sea monster! Metal carriages honkin' and roarin' past, wheels spinnin' like ship's wheels in a gale! The shops be overflowin' with goods—reminds me of market day in Port Royal! People yellin', laughin', and carryin' on with tremendous energy! 'Tis chaos and excitement rolled into one magnificent adventure!",
    "victorian-butler":
      "The thoroughfare presents a scene of considerable activity, sir. Numerous pedestrians proceed along the pavement in orderly fashion, attending to their various appointments and errands. Motor vehicles traverse the roadway at regulated intervals. Commercial establishments line both sides of the street, their proprietors conducting business with appropriate professionalism. The ambient noise level remains within acceptable parameters for an urban setting. All proceeds with the expected efficiency of modern city life.",
    "fairy-tale-narrator":
      "The magical city street sparkles with life and color! People of all kinds hurry along the sidewalks like busy bees in a garden, each with their own important story. Shiny cars glide past like colorful beetles, their horns singing little songs. Shop windows twinkle with wonderful treasures, and the smell of fresh bread and sweet treats floats through the air. Children skip beside their parents, and somewhere a street musician plays a merry tune!",
    "motivational-speaker":
      "LOOK at this street—this is what ALIVE looks like! Every person you see is PURSUING their dreams, making things HAPPEN! Those cars? That's MOMENTUM in motion! Those crowded shops? That's OPPORTUNITY calling! This isn't just noise and chaos—this is the PULSE of human achievement! YOU are part of this incredible energy! Every step on this street is a step toward YOUR greatness! This is YOUR arena—OWN IT!",
    "shakespearean-performer":
      "Behold the bustling thoroughfare, where humanity's grand theatre unfolds! A thousand souls traverse these cobbles in their daily pilgrimage—merchants hawking wares, carriages thundering past in metallic procession! The very air doth vibrate with commerce, conversation, and the ceaseless rhythm of urban existence! Shop fronts stand as sentinels of trade, their windows displaying treasures both humble and magnificent! 'Tis a symphony of civilization, wherein each player performs their part in this most complex and wondrous pageant!",
  },
};

export function generateExampleHistory(): HistoryItem[] {
  const examples: HistoryItem[] = [];
  const timestamp = Date.now();

  prompts.forEach((prompt, promptIndex) => {
    examplePresets.forEach((preset, presetIndex) => {
      const responseKey = Object.keys(exampleResponses[prompt])[presetIndex];
      const response = exampleResponses[prompt][responseKey];

      examples.push({
        id: `example-${promptIndex}-${presetIndex}-${timestamp}`,
        timestamp: timestamp - (promptIndex * 5 + presetIndex) * 1000, // Stagger timestamps
        inputText: prompt,
        toneParams: preset.toneParams,
        apiProvider: presetIndex % 2 === 0 ? "openai" : "claude",
        generatedText: response,
        preset: {
          name: preset.name,
          icon: preset.icon,
        },
      });
    });
  });
  return examples;
}
