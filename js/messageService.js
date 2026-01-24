const messages = [
    "i'd fly across the atlantic for you!",
    "in my dreams, we're birdwatching together.",
    "one bird a day keeps the worries away.",
    "you're pretty tweeting awesome...",
    "you're as sweet as a chickadee!",
    "i love you like a sparrow loves to sing!",
    "stop thief! you're robin my heart!",
    "all i can think about is you... and birds.",
    "i want to wander around the woods with you.",
    "imagine we're two birds soaring together in thermal winds.",
    "i want to experience zuhgunrue with you before this migratory season",
    "like an arctic tern, i'd take 3 round trips to the moon over my lifetime just to be with you.",
    "i've been birding all day and i finally found the bird i've been looking for: you!",
    "my navigation system always points me back to you.",
    "my heart cracks like a bird's egg when i'm with you.",
    "i'd wait for you to come to my nest every day.",
    "i'm not a bird photographer, but i can definitely picture us together.",
    "i've been surveying you for a while like a hawk, and i think you're pretty cool",
    "i want to build a nest with you.",
    "i'm not a bird, but if i were, i'd want you to be my mate.",
    "i'd leave my nest early if it meant being with you",
    "if you were a tropical resident, and i was a temperate resident, i'd still migrate to be with you.",
    "like an albatross, my love for you is endless",
    "your courtship dance impressed me quite a bit, will u be mine?",
    "my head rotates like an owl when i see you!",
    "i want to peck your cute face like a woodpecker!",
    "you make my heart flutter like a hummingbird's wings.",
    "i love the sound of your birdsong.",
    "will you come to my birdhouse?",
    "we're just 2 lovebirds!",
]

export function getDailyMessage() { 
    const today = new Date().toISOString().split("T")[0];

    // turn date into a number
    const seed = parseInt(today.replaceAll("-", ""), 10);

    const index = seed % messages.length;
    
    return messages[index];
}