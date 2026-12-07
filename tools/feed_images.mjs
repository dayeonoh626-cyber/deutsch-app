// 피드(SNS) 그림 미리 만들기 — Pollinations 무료 FLUX (키 없음, 1장/45초 제한이라 천천히 받아요)
// node tools/feed_images.mjs        → feed/img/<key>.jpg 중 없는 것만 받아요
import fs from "node:fs";
import path from "node:path";

// v2: 더 쨍하고 재밌는 느낌 (node tools/feed_images.mjs --redo → v2로 다시 그린 적 없는 그림을 전부 새로 받아요)
const STYLE = "vibrant playful editorial photo, rich saturated colors, dreamy golden hour glow, whimsical fun composition, shallow depth of field, trending instagram aesthetic, ultra detailed, no text, no watermark, no logos";
const REDO = process.argv.includes("--redo");
const V2 = path.resolve("feed/img/v2.txt");
const v2done = new Set(fs.existsSync(V2) ? fs.readFileSync(V2, "utf8").split(" ").filter(Boolean) : []);
export const IMAGES = {
  // 여행·장소
  berlin_street: "Berlin Kreuzberg street with graffiti, bikes and late summer evening light",
  berlin_wall_art: "colorful street art mural on an old concrete wall in Berlin",
  munich_beergarden: "busy Bavarian beer garden under chestnut trees, big beer mugs on wooden tables",
  hamburg_harbor: "Hamburg harbor with red brick warehouses at blue hour",
  neuschwanstein_fog: "fairytale castle on a hill in morning fog, Bavarian Alps",
  christmas_market: "German Christmas market at night, wooden stalls, fairy lights, mulled wine mugs",
  black_forest: "misty dark pine forest with a small wooden cabin, Black Forest",
  paris_rooftops: "Paris zinc rooftops and chimneys at sunset, view from a balcony",
  paris_cafe_terrace: "Parisian cafe terrace with small round tables, espresso and croissant",
  paris_metro: "Paris metro station with tiled walls and a train arriving, motion blur",
  provence_lavender: "lavender fields in Provence with an old stone farmhouse",
  nice_beach: "pebble beach in Nice with turquoise water and blue chairs",
  mont_saint_michel: "Mont Saint Michel abbey island at low tide, dramatic clouds",
  budapest_parliament: "Budapest parliament building lit at night reflected in the Danube",
  budapest_ruin_bar: "eclectic ruin bar in Budapest courtyard with mismatched furniture and plants",
  thermal_bath: "steaming outdoor thermal bath with yellow neo-baroque building, winter",
  lake_balaton: "Lake Balaton summer, wooden pier, sailboats, golden hour",
  paprika_market: "market hall stall with strings of red dried paprika and spices",
  chain_bridge: "old suspension bridge with stone lions over a wide river at dusk",
  vineyard_hills: "vineyard rolling hills in autumn with small cellar houses",
  alps_hiking: "hiker on an alpine trail with mountain lake below",
  train_window: "view from a European train window, countryside rushing by, coffee cup on table",
  airport_gate: "empty airport gate at dawn with plane outside the window",
  old_town_rain: "cobblestone old town street in the rain with reflections and umbrellas",
  sunset_beach: "warm sunset on a quiet beach with footprints in the sand",
  // 음식
  pretzel_beer: "soft pretzel, sausages and beer on a wooden table",
  doner: "doner kebab wrap close up at a late night snack bar",
  croissant_coffee: "flaky croissant and cafe creme on a marble table, morning light",
  cheese_platter: "French cheese platter with grapes, baguette and wine",
  picnic_baguette: "picnic blanket by a river with baguette, cheese and rose wine",
  langos: "Hungarian langos fried flatbread with sour cream and cheese at a beach kiosk",
  goulash: "steaming bowl of goulash soup with bread in a cozy tavern",
  chimney_cake: "chimney cake pastry rolled in cinnamon sugar, steam rising, street stall",
  street_food_night: "street food market at night with neon signs and smoke",
  late_night_ramen: "bowl of ramen at 2am in a small noodle bar",
  supermarket_aisle: "colorful European supermarket aisle with shopping basket",
  messy_cooking: "messy home kitchen during cooking, flour everywhere, laughing hands",
  cake_slice: "slice of layered chocolate cake on a plate with fork",
  // 아이돌·음악
  concert_lightsticks: "huge concert crowd holding glowing light sticks, stage lasers, kpop concert vibe",
  stage_lights: "empty concert stage with dramatic spotlights and smoke",
  dance_practice: "dance practice room with mirror wall, sneakers, blurred dancers",
  music_festival: "summer music festival crowd at sunset with confetti",
  vinyl_records: "record store crate digging, vinyl records",
  karaoke_night: "karaoke room with neon lights and microphone",
  headphones_subway: "person with headphones on a subway, city lights, moody",
  fan_merch: "fan merchandise table with photocards, posters and keyrings",
  // 가십·셀럽
  red_carpet: "red carpet event with paparazzi camera flashes, blurred silhouettes",
  tabloid_magazines: "stack of glossy tabloid magazines on a kiosk, no readable text",
  phone_drama: "close up of hand holding a phone at night with notifications glowing",
  champagne_party: "glamorous rooftop party with champagne glasses and city lights",
  wedding_flowers: "luxury wedding table with white flowers and candles",
  sunglasses_car: "person in sunglasses in the back of a black car, flash photography",
  // 연애
  couple_hands: "two hands touching over coffee cups in a cafe",
  dating_app: "hand holding a phone with a blurry dating app profile, cozy evening",
  rainy_window: "two mugs by a rainy window, cozy blanket",
  love_letter: "handwritten love letter with dried flower, vintage",
  breakup_icecream: "tub of ice cream with spoon on a couch with tissues, sad cozy evening",
  first_date: "candlelit table for two in a small restaurant",
  // 일·직장
  office_desk: "modern office desk with laptop, notes and coffee",
  zoom_call: "home office video call setup with plant and laptop",
  burnout_night: "office at night, one desk lamp on, tired person silhouette",
  coworking: "bright coworking space with plants and big windows",
  monday_alarm: "alarm clock at 6am on a bedside table, dim morning light",
  job_interview: "two chairs and a table in a glass meeting room",
  // 심리·동기부여
  brain_neon: "neon light sculpture of a human brain on a dark wall",
  morning_journal: "open journal with pen and coffee at sunrise",
  running_sunrise: "runner on a city bridge at sunrise",
  gym_mirror: "gym with dumbbells and mirror, early morning",
  mountain_summit: "hiker standing on a mountain summit above the clouds",
  messy_room: "messy bedroom with clothes on chair, procrastination vibes",
  therapy_couch: "calm therapy room with couch, plant and soft light",
  books_stack: "stack of books with reading glasses by a window",
  hourglass: "hourglass with sand running on a desk, dramatic light",
  meditation: "person meditating on a yoga mat in a sunny room",
  // 넷플릭스·드라마
  tv_dark_room: "living room lit only by a TV screen at night",
  popcorn_couch: "popcorn bowl and remote on a couch, movie night",
  crime_tape: "moody night street with police tape and blue lights, cinematic",
  period_castle: "candlelit castle hall like a period drama, cinematic",
  neon_city: "futuristic neon city street in the rain, cyberpunk",
  cozy_binge: "blanket, tea and laptop showing a series in bed",
  // 쓸데없는 상식·동물·자연
  octopus: "octopus in an aquarium tank, blue light",
  cat_window: "cat sitting on a windowsill looking at the street",
  dog_park: "happy dog running in a park with a ball",
  owl_night: "owl on a branch at night with big eyes",
  galaxy: "milky way night sky over a dark field",
  old_map: "antique world map with compass and magnifying glass",
  honey_bees: "bees on a honeycomb close up",
  crow_city: "crow sitting on a city railing, clever look",
  pigeons_square: "pigeons in a European square with old buildings",
  deep_sea: "strange glowing deep sea creature in darkness",
  clouds_sky: "dramatic clouds from an airplane window",
  banana: "bunch of bananas on a pastel background, minimal",
  // 일상·라이프스타일
  thrift_store: "vintage thrift store with clothing racks",
  sneakers: "fresh sneakers on a city sidewalk",
  plants_apartment: "small apartment full of houseplants and sunlight",
  laundry_day: "laundromat with round washing machines",
  student_dorm: "student desk with books, instant noodles and laptop at night",
  city_bike: "bicycle leaning against a canal railing",
  rooftop_friends: "friends silhouettes on a rooftop at sunset with drinks",
  sauna: "wooden sauna interior with steam",
  // ── 2차 (더 다양하게) ──
  vienna_cafe: "grand old Viennese coffee house with marble tables and chandeliers",
  zurich_lake: "Zurich lake promenade with swans and old town towers",
  rhine_castle: "castle above the Rhine river with vineyards and a boat",
  dresden_skyline: "baroque city skyline across a river at sunset",
  bike_lane_city: "people cycling on a busy city bike lane in Europe",
  flea_market: "Sunday flea market with vintage cameras and records",
  bakery_window: "bakery window full of bread and pastries in the morning",
  wine_bar: "cozy natural wine bar with candles and small plates",
  rooftop_paris: "friends drinking wine on a Paris rooftop at golden hour",
  seine_picnic: "young people picnicking along the Seine river at sunset",
  louvre_rain: "glass pyramid museum courtyard in the rain with umbrellas",
  marseille_port: "old Mediterranean harbor with colorful boats",
  ski_chalet: "snowy ski chalet with skis leaning on a wooden wall",
  danube_cruise: "river cruise boat on the Danube at night with city lights",
  budapest_tram: "yellow tram on a riverside line in an old European city",
  szechenyi_chess: "old men playing chess in a steaming thermal pool",
  hungarian_kitchen: "grandmother cooking stew in a rustic kitchen with paprika",
  wine_cellar: "old wine cellar with barrels and candlelight",
  bookstore_cozy: "cozy bookstore with a cat sleeping on the books",
  library_old: "grand old library with wooden shelves and ladders",
  exam_stress: "student surrounded by notes and coffee cups late at night",
  graduation_caps: "graduation caps thrown in the air, blue sky",
  first_apartment: "empty new apartment with moving boxes and sunlight",
  ikea_chaos: "unassembled furniture pieces and tools on a living room floor",
  houseplant_shelf: "shelf full of houseplants and fairy lights",
  morning_coffee_bed: "coffee cup on a bed with white sheets, slow morning",
  night_walk_city: "empty city street at night after rain with neon reflections",
  phone_notifications: "phone screen glowing with many notifications in the dark",
  laptop_cafe: "laptop and latte in a minimalist cafe, remote work",
  sunrise_window: "sunrise light through a bedroom window",
  festival_tent: "colorful tents at a summer music festival campsite",
  techno_club: "dark techno club with red lights and crowd silhouettes",
  street_musician: "street musician playing guitar in an old square",
  theater_red_seats: "empty theater with red velvet seats",
  cinema_seats: "cinema hall with a bright screen and silhouettes",
  gaming_setup: "gaming setup with RGB lights and headset",
  anime_style_city: "dreamy pastel city sky at sunset, cinematic",
  makeup_table: "makeup table with mirror lights and cosmetics",
  skincare_shelf: "aesthetic bathroom shelf with skincare bottles",
  fashion_street: "stylish outfit street style photo on a European street",
  vintage_jacket: "vintage denim jacket on a hanger in sunlight",
  jewelry_box: "open jewelry box with rings and necklaces",
  puppy_sleeping: "puppy sleeping on a blanket",
  cat_box: "cat sitting inside a cardboard box",
  fox_snow: "red fox in snow",
  hedgehog: "tiny hedgehog in autumn leaves",
  horse_field: "horse in a misty field at dawn",
  storks_nest: "stork nest on a village chimney",
  aurora: "northern lights over a snowy landscape",
  thunderstorm: "lightning storm over a city skyline",
  autumn_park: "autumn park with orange leaves and a bench",
  spring_blossom: "cherry blossom street in spring",
  snowy_village: "snowy village with warm lit windows at night",
  ancient_ruins: "ancient stone ruins at sunset",
  medieval_town: "medieval walled town on a hill",
  museum_statue: "marble statue in a quiet museum hall",
  money_coins: "euro coins and banknotes on a wooden table",
  piggy_bank: "piggy bank with coins, minimal pastel background",
  calendar_planner: "open planner with colorful notes and pens",
  wedding_dance: "first dance at a wedding with fairy lights, blurred",
};

// 다른 스크립트가 IMAGES만 가져다 쓸 때는 받지 않아요
if (/feed_images.mjs$/.test(process.argv[1] || "")) {
const OUT = path.resolve("feed/img");
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let i = 0;
for (const [key, desc] of Object.entries(IMAGES)) {
  i++;
  const file = path.join(OUT, key + ".jpg");
  if (REDO ? v2done.has(key) : fs.existsSync(file)) continue;
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(desc + ", " + STYLE)}?width=640&height=640&seed=${(i * 7919 + (REDO ? 31 : 0)) % 100000}&model=flux&nologo=true`;
  for (let tries = 0; tries < 6; tries++) {
    const res = await fetch(url).catch(() => null);
    if (res && res.ok && /image/.test(res.headers.get("content-type") || "")) {
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      fs.appendFileSync(V2, key + " ");
      console.log(`${i} ${key} ok`);
      break;
    }
    const body = res ? await res.text().catch(() => "") : "net";
    const wait = Number((body.match(/Retry after (\d+)s/) || [])[1] || 45) + 3;
    console.log(`${i} ${key} wait ${wait}s (${res ? res.status : "net"})`);
    await sleep(wait * 1000);
  }
  await sleep(47000);
}
console.log("done");

}
