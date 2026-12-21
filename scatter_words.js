/* Daftar kata Scattergories (Seven Scop).
 * Satu baris = satu jawaban:  "nama Indonesia | nama lain ; English name | other name"
 * - Tanpa ";" berarti namanya sama di kedua bahasa (mis. "Malaysia", "Durian").
 * - Bagian kosong sebelum/sesudah ";" berarti tidak ada nama di bahasa itu (tidak dipakai di mode tsb).
 * Pencocokan mengabaikan huruf besar-kecil, spasi, tanda hubung & tanda baca. */
'use strict';
const SCAT_WORDS = {
  negara: `Afganistan ; Afghanistan
Afrika Selatan ; South Africa
Albania
Aljazair ; Algeria
Amerika Serikat|Amerika|AS ; United States|USA|US|America|United States of America
Andorra
Angola
Antigua dan Barbuda|Antigua ; Antigua and Barbuda|Antigua
Arab Saudi ; Saudi Arabia
Argentina
Armenia
Australia
Austria
Azerbaijan
Bahama ; Bahamas|The Bahamas
Bahrain
Bangladesh
Barbados
Belanda ; Netherlands|Holland
Belarus|Belarusia ; Belarus
Belgia ; Belgium
Belize
Benin
Bhutan
Bolivia
Bosnia dan Herzegovina|Bosnia ; Bosnia and Herzegovina|Bosnia
Botswana
Brasil ; Brazil
Britania Raya|Inggris Raya ; United Kingdom|UK|Great Britain|Britain
Inggris ; England
Skotlandia ; Scotland
Wales
Brunei Darussalam|Brunei ; Brunei
Bulgaria
Burkina Faso
Burundi
Ceko|Republik Ceko ; Czechia|Czech Republic
Chad
Chili ; Chile
Denmark
Djibouti|Jibuti ; Djibouti
Dominika ; Dominica
Ekuador ; Ecuador
El Salvador
Eritrea
Estonia
Eswatini|Swaziland
Etiopia ; Ethiopia
Fiji
Filipina ; Philippines
Finlandia ; Finland
Gabon
Gambia
Georgia
Ghana
Grenada
Guatemala
Guinea
Guinea Bissau|Guinea-Bissau
Guinea Khatulistiwa ; Equatorial Guinea
Guyana
Haiti
Honduras
Hongaria ; Hungary
India
Indonesia
Irak ; Iraq
Iran
Irlandia ; Ireland
Islandia ; Iceland
Israel
Italia ; Italy
Jamaika ; Jamaica
Jepang ; Japan
Jerman ; Germany
Yordania ; Jordan
Kamboja ; Cambodia
Kamerun ; Cameroon
Kanada ; Canada
Kazakhstan
Kirgizstan ; Kyrgyzstan
Kiribati
Kolombia ; Colombia
Komoro ; Comoros
Kongo|Republik Kongo ; Congo|Republic of the Congo
Republik Demokratik Kongo ; DR Congo|Democratic Republic of the Congo|DRC
Korea Selatan|Korsel ; South Korea
Korea Utara|Korut ; North Korea
Kosta Rika ; Costa Rica
Kroasia ; Croatia
Kuba ; Cuba
Kuwait
Laos
Latvia
Lebanon|Libanon ; Lebanon
Lesotho
Liberia
Libya
Liechtenstein
Lituania ; Lithuania
Luksemburg ; Luxembourg
Madagaskar ; Madagascar
Makedonia Utara|Makedonia ; North Macedonia|Macedonia
Maladewa ; Maldives
Malawi
Malaysia
Mali
Malta
Maroko ; Morocco
Kepulauan Marshall ; Marshall Islands
Mauritania
Mauritius
Meksiko ; Mexico
Mesir ; Egypt
Mikronesia ; Micronesia
Moldova
Monako ; Monaco
Mongolia
Montenegro
Mozambik ; Mozambique
Myanmar ; Myanmar|Burma
Namibia
Nauru
Nepal
Niger
Nigeria
Nikaragua ; Nicaragua
Norwegia ; Norway
Oman
Pakistan
Palau
Palestina ; Palestine
Panama
Pantai Gading ; Ivory Coast|Cote d'Ivoire
Papua Nugini ; Papua New Guinea
Paraguay
Peru
Polandia ; Poland
Portugal
Prancis|Perancis ; France
Qatar
Republik Afrika Tengah|Afrika Tengah ; Central African Republic
Republik Dominika ; Dominican Republic
Rumania ; Romania
Rusia ; Russia
Rwanda
Saint Kitts dan Nevis ; Saint Kitts and Nevis
Saint Lucia
Saint Vincent dan Grenadine ; Saint Vincent and the Grenadines
Samoa
San Marino
Sao Tome dan Principe ; Sao Tome and Principe
Selandia Baru ; New Zealand
Senegal
Serbia
Seychelles
Sierra Leone
Singapura ; Singapore
Siprus ; Cyprus
Slowakia ; Slovakia
Slovenia
Kepulauan Solomon|Solomon ; Solomon Islands
Somalia
Spanyol ; Spain
Sri Lanka
Sudan
Sudan Selatan ; South Sudan
Suriah ; Syria
Suriname
Swedia ; Sweden
Swiss ; Switzerland
Taiwan
Tajikistan
Tanjung Verde ; Cape Verde|Cabo Verde
Tanzania
Thailand
Timor Leste ; Timor-Leste|East Timor
Togo
Tonga
Trinidad dan Tobago ; Trinidad and Tobago
Tunisia
Turki ; Turkey|Turkiye
Turkmenistan
Tuvalu
Uganda
Ukraina ; Ukraine
Uni Emirat Arab|UEA ; United Arab Emirates|UAE
Uruguay
Uzbekistan
Vanuatu
Vatikan ; Vatican|Vatican City
Venezuela
Vietnam
Yaman ; Yemen
Yunani ; Greece
Zambia
Zimbabwe
Tiongkok|Cina|China ; China
Hong Kong
Puerto Riko ; Puerto Rico
Greenland`,

  hewan: `Anjing ; Dog
Kucing ; Cat
Ayam ; Chicken|Hen|Rooster
Bebek|Itik ; Duck
Angsa ; Swan
Soang ; Goose
Sapi ; Cow|Cattle
Kerbau ; Buffalo|Water Buffalo
Kambing ; Goat
Domba|Biri-biri ; Sheep
Kuda ; Horse
Keledai ; Donkey
Babi ; Pig
Kelinci ; Rabbit|Bunny
Tikus ; Mouse|Rat
Hamster
Marmut ; Guinea Pig
Tupai|Bajing ; Squirrel
Landak ; Porcupine|Hedgehog
Gajah ; Elephant
Singa ; Lion
Harimau|Macan ; Tiger
Macan Tutul ; Leopard
Cheetah|Citah ; Cheetah
Jaguar
Puma ; Puma|Cougar
Serigala ; Wolf
Rubah ; Fox
Beruang ; Bear
Panda
Beruang Kutub ; Polar Bear
Koala
Kanguru ; Kangaroo
Wombat
Platipus ; Platypus
Monyet|Kera ; Monkey
Gorila ; Gorilla
Simpanse ; Chimpanzee
Orangutan|Orang Utan ; Orangutan
Owa|Siamang ; Gibbon
Bekantan ; Proboscis Monkey
Lutung ; Langur
Tarsius ; Tarsier
Kukang ; Slow Loris|Loris
Jerapah ; Giraffe
Zebra
Kuda Nil ; Hippo|Hippopotamus
Badak ; Rhino|Rhinoceros
Unta|Onta ; Camel
Llama
Alpaka ; Alpaca
Rusa ; Deer
Kijang ; Muntjac
Kancil ; Mouse Deer
Anoa
Banteng
Babirusa
Tapir
Trenggiling ; Pangolin
Armadillo
Kelelawar|Kalong ; Bat
Musang|Luwak ; Civet
Berang-berang ; Otter
Beaver
Sigung ; Skunk
Rakun ; Raccoon
Hyena|Hiena ; Hyena
Antelop ; Antelope
Gazel ; Gazelle
Bison
Yak
Moose
Rusa Kutub ; Reindeer
Kuskus ; Cuscus
Dingo
Lemur
Meerkat
Komodo ; Komodo Dragon|Komodo
Biawak ; Monitor Lizard
Buaya ; Crocodile
Aligator ; Alligator
Kadal ; Lizard
Cicak ; Gecko
Tokek ; Tokay Gecko|Tokay
Bunglon ; Chameleon
Iguana
Ular ; Snake
Kobra|Ular Kobra ; Cobra
Piton|Sanca ; Python
Anakonda ; Anaconda
Ular Derik ; Rattlesnake
Ular Laut ; Sea Snake
Kura-kura ; Tortoise
Penyu ; Turtle|Sea Turtle
Katak|Kodok ; Frog|Toad
Kodok Pohon ; Tree Frog
Salamander
Ikan ; Fish
Hiu ; Shark
Hiu Martil ; Hammerhead|Hammerhead Shark
Hiu Paus ; Whale Shark
Paus ; Whale
Paus Pembunuh|Orca ; Orca|Killer Whale
Narwal ; Narwhal
Lumba-lumba ; Dolphin
Pesut ; Irrawaddy Dolphin
Duyung ; Dugong|Manatee
Anjing Laut ; Seal
Singa Laut ; Sea Lion
Walrus
Gurita ; Octopus
Cumi-cumi|Cumi ; Squid
Sotong ; Cuttlefish
Ubur-ubur ; Jellyfish
Bintang Laut ; Starfish
Kuda Laut ; Seahorse
Kepiting ; Crab
Rajungan ; Blue Crab
Udang ; Shrimp|Prawn
Udang Karang ; Crayfish|Crawfish
Lobster
Kerang ; Clam|Mussel
Tiram ; Oyster
Siput|Keong ; Snail
Bekicot ; Land Snail
Siput Laut ; Sea Slug|Nudibranch
Kelomang ; Hermit Crab
Teripang ; Sea Cucumber
Bulu Babi ; Sea Urchin
Anemon ; Anemone|Sea Anemone
Pari ; Stingray|Ray
Lele ; Catfish
Gurame ; Gourami
Mujair ; Mozambique Tilapia
Nila ; Tilapia
Ikan Mas ; Goldfish|Carp
Koi
Bandeng ; Milkfish
Tongkol ; Mackerel Tuna
Tuna
Cakalang ; Skipjack
Kakap ; Snapper
Kerapu ; Grouper
Salmon
Sarden ; Sardine
Teri ; Anchovy
Belut ; Eel
Belut Listrik ; Electric Eel
Arwana ; Arowana
Cupang ; Betta|Betta Fish
Patin ; Pangasius
Gabus ; Snakehead
Ikan Pedang ; Swordfish
Ikan Badut ; Clownfish
Ikan Buntal ; Pufferfish|Blowfish
Ikan Terbang ; Flying Fish
Burung ; Bird
Elang|Rajawali ; Eagle|Hawk
Alap-alap ; Falcon
Burung Hantu ; Owl
Merpati ; Pigeon|Dove
Perkutut ; Zebra Dove
Tekukur ; Turtle Dove
Gagak ; Crow|Raven
Pipit|Burung Gereja ; Sparrow
Kenari ; Canary
Beo ; Myna|Mynah
Jalak Bali ; Bali Myna
Kakatua ; Cockatoo
Makau ; Macaw
Nuri ; Parrot
Betet ; Parakeet
Lovebird
Jalak ; Starling
Murai ; Magpie Robin
Kutilang ; Bulbul
Kolibri ; Hummingbird
Burung Madu ; Sunbird
Pelatuk ; Woodpecker
Rangkong|Enggang ; Hornbill
Merak ; Peacock
Kalkun ; Turkey
Burung Unta ; Ostrich
Emu
Kasuari ; Cassowary
Cendrawasih ; Bird of Paradise
Bangau ; Stork
Kuntul ; Egret|Heron
Pelikan ; Pelican
Albatros ; Albatross
Flamingo
Camar ; Seagull|Gull
Penguin
Walet ; Swiftlet|Swift|Swallow
Puyuh ; Quail
Ayam Hutan ; Junglefowl
Kutu ; Louse|Flea
Semut ; Ant
Lebah ; Bee
Tawon ; Wasp|Hornet
Lalat ; Fly
Nyamuk ; Mosquito
Kupu-kupu ; Butterfly
Ngengat ; Moth
Capung ; Dragonfly
Belalang ; Grasshopper
Belalang Sembah ; Mantis|Praying Mantis
Jangkrik ; Cricket
Kecoa|Kecoak ; Cockroach
Kumbang ; Beetle
Kumbang Badak ; Rhinoceros Beetle
Kepik ; Ladybug
Rayap ; Termite
Laba-laba ; Spider
Tarantula
Kalajengking ; Scorpion
Kelabang|Lipan ; Centipede
Kaki Seribu ; Millipede
Cacing ; Worm
Lintah ; Leech
Ulat ; Caterpillar
Kunang-kunang ; Firefly
Tonggeret ; Cicada
Kutu Busuk ; Bedbug
Kuda Poni ; Pony
Cerpelai ; Weasel|Ferret
Garangan ; Mongoose
Kambing Gunung ; Ibex
Babi Hutan ; Boar|Wild Boar
Jakal ; Jackal
Kucing Hutan ; Wildcat|Lynx
Macan Kumbang ; Black Panther|Panther
Beruang Madu ; Sun Bear
Grizzly ; Grizzly|Grizzly Bear
Okapi
Zebu
Gaur
Jerboa
Kelinci Liar ; Hare
Anak Ayam ; Chick
Anak Kucing ; Kitten
Anak Anjing ; Puppy
Anak Sapi ; Calf
Anak Kuda ; Foal
Anak Domba ; Lamb
Jago ; Cockerel
Babon ; 
Pudel ; Poodle
Bulldog ; Bulldog
Dalmatian ; Dalmatian
Chihuahua ; Chihuahua
Husky ; Husky
Golden Retriever ; Golden Retriever
Labrador ; Labrador
Herder|Anjing Gembala ; Shepherd Dog|German Shepherd
Beagle ; Beagle
Pug ; Pug
Corgi ; Corgi
Rottweiler ; Rottweiler
Doberman ; Doberman
Shih Tzu ; Shih Tzu
Pomeranian ; Pomeranian
Kucing Bakau ; Fishing Cat
Macan Dahan ; Clouded Leopard
Macan Salju ; Snow Leopard
Beruang Cokelat ; Brown Bear
Panda Merah ; Red Panda
Rubah Arktik ; Arctic Fox
Koyote ; Coyote
Rakun Anjing ; Raccoon Dog
Monyet Babon ; Baboon
Mandril ; Mandrill
Yaki ; Celebes Crested Macaque
Bonobo ; Bonobo
Kelelawar Buah ; Fruit Bat|Flying Fox
Kelelawar Vampir ; Vampire Bat
Tikus Putih ; White Mouse|Lab Rat
Celurut ; Shrew
Tikus Tanah ; Mole
Gerbil ; Gerbil
Chinchilla ; Chinchilla
Kapibara ; Capybara
Tupai Terbang ; Flying Squirrel
Marmot ; Marmot|Groundhog
Berang-berang Laut ; Sea Otter
Musang Madu ; Honey Badger
Luak|Teledu ; Badger
Musang Ekor Panjang ; Stoat|Ermine
Wolverin ; Wolverine
Trenggiling Semut|Pemakan Semut ; Anteater
Kungkang ; Sloth
Opossum ; Opossum
Walabi ; Wallaby
Tasmanian Devil|Setan Tasmania ; Tasmanian Devil
Ekidna ; Echidna
Kuda Liar ; Mustang|Wild Horse
Bagal ; Mule
Elk ; Elk|Wapiti
Impala ; Impala
Kudu ; Kudu
Gnu|Wildebeest ; Wildebeest|Gnu
Oryx ; Oryx
Springbok ; Springbok
Domba Gunung ; Bighorn Sheep
Unta Arab ; Dromedary
Vikuna ; Vicuna
Babi Kutil ; Warthog
Paus Biru ; Blue Whale
Paus Bungkuk ; Humpback Whale
Paus Sperma ; Sperm Whale
Beluga ; Beluga
Anjing Laut Gajah ; Elephant Seal
Hiu Putih ; Great White Shark|White Shark
Hiu Macan ; Tiger Shark
Manta ; Manta Ray|Manta
Lou Han|Louhan ; Flowerhorn
Guppy|Gupi ; Guppy
Molly ; Molly
Tawes ; Silver Barb
Nilem ; Hard-lipped Barb
Bawal ; Pomfret
Tenggiri ; Spanish Mackerel|King Mackerel
Kembung ; Mackerel|Indian Mackerel
Layang ; Scad
Selar ; Trevally
Baronang ; Rabbitfish
Belanak ; Mullet
Kuwe ; Giant Trevally
Lemadang ; Mahi-mahi|Dorado
Marlin|Marlin ; Marlin
Todak ; Needlefish|Garfish
Cod ; Cod
Haring|Haring ; Herring
Trout|Trout ; Trout
Mas Koki ; Goldfish Ryukin
Gurami Soang ; Giant Gourami
Belida ; Clown Knifefish
Toman ; Giant Snakehead
Sepat ; Three-spot Gourami
Betok ; Climbing Perch
Wader ; Rasbora
Tilapia Merah ; Red Tilapia
Piranha|Piranha ; Piranha
Arapaima|Arapaima ; Arapaima
Sidat Jepang ; Japanese Eel
Mola ; Sunfish|Ocean Sunfish
Kerang Darah ; Blood Clam|Cockle
Kerang Simping ; Scallop
Remis ; Mussel Small
Abalon ; Abalone
Keong Racun ; Cone Snail
Nautilus ; Nautilus
Kepiting Kelapa|Ketam Kenari ; Coconut Crab
Kepiting Laba-laba ; Spider Crab
Kepiting Hantu ; Ghost Crab
Belangkas|Mimi ; Horseshoe Crab
Udang Windu ; Tiger Prawn
Spons Laut ; Sea Sponge
Karang Laut|Terumbu Karang ; Coral Reef
Bintang Mengular ; Brittle Star
Lili Laut ; Sea Lily|Crinoid
Cacing Tanah ; Earthworm
Cacing Pita ; Tapeworm
Planaria ; Planaria
Amuba ; Amoeba
Caplak ; Tick
Tungau ; Mite
Lalat Buah ; Fruit Fly
Agas ; Gnat|Midge
Semut Api ; Fire Ant
Lebah Madu ; Honeybee|Honey Bee
Tawon Vespa|Tawon Ndas ; Giant Hornet
Atlas ; Atlas Moth
Ulat Sutra ; Silkworm
Kumbang Tanduk ; Stag Beetle
Kumbang Kotoran|Kumbang Tinja ; Dung Beetle
Kepik Hijau ; Stink Bug|Green Stink Bug
Wereng ; Planthopper|Leafhopper
Kutu Daun ; Aphid
Belalang Kayu ; Stick Insect
Belalang Daun ; Leaf Insect
Gangsir ; Mole Cricket
Orong-orong ; Field Cricket
Anai-anai ; Termite Queen
Laron ; Flying Termite|Alate
Laba-laba Janda Hitam ; Black Widow
Laba-laba Serigala ; Wolf Spider
Ketonggeng ; Whip Scorpion
Ular Sendok ; Spitting Cobra
King Kobra|Ular Raja ; King Cobra
Boa ; Boa|Boa Constrictor
Mamba ; Mamba|Black Mamba
Taipan ; Taipan
Kadal Terbang ; Flying Lizard|Flying Dragon
Kadal Gila ; Gila Monster
Soa-soa ; Sailfin Lizard
Kura-kura Brazil ; Red-eared Slider
Kura-kura Galapagos ; Galapagos Tortoise
Penyu Belimbing ; Leatherback|Leatherback Turtle
Penyu Sisik ; Hawksbill|Hawksbill Turtle
Labi-labi|Bulus ; Softshell Turtle
Buaya Muara ; Saltwater Crocodile
Senyulong ; False Gharial
Gavial|Gharial ; Gharial
Kaiman|Caiman ; Caiman
Katak Panah Beracun ; Poison Dart Frog
Bangkong|Kodok Buduk ; Common Toad
Kecebong|Berudu ; Tadpole
Axolotl|Aksolotl ; Axolotl
Sesilia ; Caecilian
Elang Botak ; Bald Eagle
Elang Laut ; Sea Eagle|Osprey
Nasar|Hering ; Vulture
Kondor|Kondor ; Condor
Hantu Celepuk ; Scops Owl
Hantu Serak ; Barn Owl
Gereja Erasia ; Eurasian Tree Sparrow
Pleci ; White-eye
Kacer ; Oriental Magpie-robin
Cucak Rawa ; Straw-headed Bulbul
Kepodang ; Black-naped Oriole|Oriole
Cendet ; Shrike
Prenjak ; Tailorbird|Prinia
Ciblek ; Bar-winged Prinia
Sriti ; House Swift
Layang-layang ; Barn Swallow
Blekok ; Pond Heron
Raja Udang|Cekakak ; Kingfisher
Parkit|Parkit ; Budgie|Budgerigar
Falk|Falk ; Peregrine Falcon
Maleo|Maleo ; Maleo
Mambruk|Mambruk ; Crowned Pigeon
Cucak Hijau ; Leafbird
Robin ; Robin
Gelatik ; Java Sparrow
Bondol ; Munia
Manyar ; Weaver Bird|Weaverbird
Tiung ; Hill Myna
Belibis ; Whistling Duck Lesser
Kormoran|Pecuk ; Cormorant
Cangak ; Grey Heron
Ibis|Ibis ; Ibis
Undan ; Great Pelican
Puffin|Puffin ; Puffin
Kiwi ; Kiwi Bird
Dodo|Dodo ; Dodo
Kakapo|Kakapo ; Kakapo
Tukan|Tukan ; Toucan
Finch|Finch ; Finch
Bulbul ; Nightingale
Rhea|Rhea ; Rhea
Pegar ; Pheasant
Jenjang ; Sandhill Crane
Kedidi ; Sandpiper
Trinil ; Plover
Mandar ; Moorhen|Coot
Ayam-ayaman ; Watercock
Kakaktua Raja ; Palm Cockatoo
Kuau ; Argus Pheasant
Bubut ; Coucal
Kedasih ; Cuckoo
Takur ; Barbet
Paruh Kodok ; Frogmouth
Cabak ; Nightjar
Sikatan ; Flycatcher
Kipasan ; Fantail
Srigunting ; Drongo
Kancilan ; Whistler
Opior ; Mountain White-eye
`,

  buah: `Apel ; Apple
Apel Hijau ; Green Apple
Pisang ; Banana
Pisang Raja ; Plantain
Jeruk ; Orange
Jeruk Nipis ; Lime
Lemon
Jeruk Bali ; Pomelo
Grapefruit
Jeruk Mandarin|Mandarin ; Mandarin|Tangerine
Jeruk Keprok ; Clementine
Jeruk Purut ; Kaffir Lime
Jeruk Kasturi|Lemon Cui ; Calamansi|Kumquat
Mangga ; Mango
Anggur ; Grape
Kismis ; Raisin
Semangka ; Watermelon
Melon
Melon Madu ; Honeydew|Honeydew Melon
Blewah ; Cantaloupe
Pepaya ; Papaya
Nanas|Nenas ; Pineapple
Durian
Rambutan
Kapulasan ; Pulasan
Duku|Langsat ; Langsat|Duku
Manggis ; Mangosteen
Salak ; Snake Fruit|Salak
Sawo ; Sapodilla
Jambu Biji|Jambu ; Guava
Jambu Air ; Water Apple|Rose Apple
Jambu Mete|Mete ; Cashew|Cashew Apple
Sirsak ; Soursop|Guanabana
Srikaya ; Sugar Apple|Custard Apple
Nona ; Bullock's Heart
Nangka ; Jackfruit
Cempedak
Belimbing ; Star Fruit|Starfruit|Carambola
Belimbing Wuluh ; Bilimbi
Kelengkeng|Lengkeng ; Longan
Leci ; Lychee|Litchi
Markisa ; Passion Fruit
Alpukat|Advokat ; Avocado
Kelapa ; Coconut
Kurma ; Date|Dates
Bidara ; Jujube
Delima ; Pomegranate
Stroberi|Arbei ; Strawberry
Bluberi ; Blueberry
Rasberi ; Raspberry
Beri Hitam ; Blackberry
Kranberi ; Cranberry
Gooseberi ; Gooseberry
Ceri ; Cherry
Kersen|Talok ; Jamaican Cherry
Murbei ; Mulberry
Kiwi
Pir ; Pear
Persik ; Peach
Nektarin ; Nectarine
Plum|Prem ; Plum
Aprikot ; Apricot
Buah Naga ; Dragon Fruit|Pitaya
Matoa
Kedondong ; Ambarella
Kesemek ; Persimmon
Ciplukan ; Ground Cherry|Physalis
Kawista
Bisbul ; Velvet Apple
Gandaria ; Marian Plum
Kecapi|Sentul ; Santol
Menteng
Mengkudu|Pace ; Noni
Asam Jawa|Asam ; Tamarind
Ara|Tin ; Fig
Zaitun ; Olive
Tomat ; Tomato
Timun|Mentimun ; Cucumber
Labu ; Pumpkin|Squash
Labu Siam ; Chayote
Pare ; Bitter Melon|Bitter Gourd
Terong Belanda ; Tamarillo
Lobi-lobi ; Governor's Plum
Juwet|Jamblang ; Java Plum|Jambolan
Kweni ; Kuini
Rukem
Buni
Rambai
Mundu
Cermai ; Star Gooseberry
Sukun ; Breadfruit
Lontar|Siwalan ; Palmyra Fruit
Kolang-kaling ; Sugar Palm Fruit
Pala ; Nutmeg
Kepel
Buah Merah
Kiwano ; Horned Melon
Kelapa Muda ; Young Coconut
Kurma Ajwa ; Ajwa Dates
Zuriat|Zuriat ; Doum Palm Fruit
Bit|Bit ; Beetroot|Beet
Kemiri|Kemiri ; Candlenut
Pinang|Pinang ; Areca Nut|Betel Nut
Kenari ; Canarium Nut|Java Almond
Kacang Mete ; Cashew Nut
Almon|Almond ; Almond
Kenari Walnut|Walnut ; Walnut
Pistachio|Pistasio ; Pistachio
Hazelnut ; Hazelnut
Kastanye|Kastanya ; Chestnut
Kakao|Kakao ; Cacao|Cocoa Pod
Kopi|Ceri Kopi ; Coffee Cherry
Vanili ; Vanilla Pod
Labu Air ; Bottle Gourd|Calabash
Gambas|Oyong ; Luffa|Sponge Gourd
Terong ; Eggplant|Aubergine
Paprika ; Bell Pepper|Paprika
Cabai|Cabe ; Chili|Chilli|Chili Pepper
Okra ; Okra
Zukini|Zucchini ; Zucchini|Courgette
Jagung ; Corn|Maize
Kacang Panjang ; Long Bean|Yardlong Bean
Buncis ; Green Bean
Kapri ; Snow Pea
Petai|Pete ; Stink Bean|Petai
Jengkol ; Dogfruit|Jengkol
Kluwek|Kepayang ; Pangium
Melinjo|Belinjo ; Melinjo|Gnetum
Nipah|Nipah ; Nipa Palm Fruit
Kawis ; Wood Apple
Maja|Maja ; Bael|Bael Fruit
Mentega|Bisbul Mentega ; Mabolo
Sawo Kecik|Sawo Kecik ; Manilkara Kauki
Lai|Lai ; Durio Kutejensis
Tampoi|Tampoi ; Tampoi
Kandis ; Garcinia
Gelugur ; Asam Gelugur
Kemunting|Kemunting ; Rose Myrtle
Karamunting|Karamunting ; Downy Myrtle
Duwet Putih ; White Java Plum
Arbei Hutan ; Wild Strawberry
Murbei Hitam ; Black Mulberry
Elderberry|Elderberry ; Elderberry
Gooji|Goji ; Goji Berry|Wolfberry
Acai|Acai ; Acai Berry|Acai
Cempedak Air ; Breadnut
Pulasan Liar ; Wild Pulasan
Bergamot ; Bergamot
Yuzu ; Yuzu
Jeruk Darah ; Blood Orange
Pomelo Merah ; Red Pomelo
Kiwi Emas ; Golden Kiwi
Persimon Jepang ; Japanese Persimmon
Lici Kalengan ; Canned Lychee
Tomat Cherry|Tomat Ceri ; Cherry Tomato
Nam-nam|Namnam ; Cynometra
Ceremai Belanda ; Otaheite Gooseberry
Merah Papua ; Pandanus Fruit
Pandan ; Screwpine Fruit
`,

  benda: `Meja ; Table|Desk
Kursi ; Chair
Sofa ; Sofa|Couch
Lemari ; Cupboard|Wardrobe|Closet
Rak ; Shelf|Rack
Kasur ; Mattress
Ranjang|Tempat Tidur ; Bed
Bantal ; Pillow
Guling ; Bolster
Selimut ; Blanket
Sprei|Seprai ; Bedsheet|Sheet
Tikar ; Mat
Karpet ; Carpet|Rug
Keset ; Doormat
Tirai|Gorden ; Curtain
Jendela ; Window
Pintu ; Door
Kunci ; Key|Lock
Gembok ; Padlock
Jam ; Clock|Watch
Jam Tangan ; Wristwatch
Cermin|Kaca ; Mirror
Lampu ; Lamp|Light
Bohlam ; Light Bulb|Bulb
Senter ; Flashlight|Torch
Lilin ; Candle
Korek|Korek Api ; Lighter|Matches|Match
Kipas ; Fan
AC|Pendingin Ruangan ; Air Conditioner|AC
Televisi|TV ; Television|TV
Radio
Remot ; Remote|Remote Control
Kulkas ; Fridge|Refrigerator
Kompor ; Stove
Oven
Microwave|Microwave Oven ; Microwave
Blender
Mixer
Rice Cooker|Penanak Nasi ; Rice Cooker
Dispenser
Setrika ; Iron
Mesin Cuci ; Washing Machine
Vakum|Penyedot Debu ; Vacuum|Vacuum Cleaner
Sapu ; Broom
Pel|Alat Pel ; Mop
Pengki ; Dustpan
Ember ; Bucket|Pail
Gayung ; Water Dipper|Dipper
Bak Mandi ; Bathtub|Tub
Wastafel ; Sink|Washbasin
Keran ; Faucet|Tap
Toilet|Kloset ; Toilet
Handuk ; Towel
Sabun ; Soap
Sampo ; Shampoo
Sikat Gigi ; Toothbrush
Pasta Gigi|Odol ; Toothpaste
Sisir ; Comb
Sikat ; Brush
Gunting ; Scissors
Pisau ; Knife
Garpu ; Fork
Sendok ; Spoon
Sumpit ; Chopsticks
Piring ; Plate
Mangkuk|Mangkok ; Bowl
Gelas ; Glass
Cangkir ; Cup
Mug
Teko|Ceret ; Kettle|Teapot
Termos ; Thermos|Flask
Botol ; Bottle
Toples ; Jar
Panci ; Pot|Saucepan
Wajan|Penggorengan ; Wok|Frying Pan|Pan
Spatula|Sutil ; Spatula
Talenan ; Cutting Board|Chopping Board
Saringan ; Strainer|Sieve
Parutan ; Grater
Ulekan|Cobek ; Mortar|Pestle
Nampan ; Tray
Serbet|Lap ; Napkin|Rag|Cloth
Celemek ; Apron
Tempat Sampah ; Trash Can|Bin|Garbage Can
Kantong Plastik|Kresek ; Plastic Bag
Tas ; Bag
Ransel ; Backpack
Koper ; Suitcase
Dompet ; Wallet|Purse
Payung ; Umbrella
Topi ; Hat|Cap
Helm ; Helmet
Kacamata ; Glasses|Spectacles
Sepatu ; Shoe|Shoes
Sandal ; Sandal|Sandals
Kaus Kaki ; Socks|Sock
Sarung Tangan ; Glove|Gloves
Baju ; Shirt|Clothes
Kemeja ; Dress Shirt|Button Shirt
Kaos ; T-Shirt|Tshirt
Celana ; Pants|Trousers
Rok ; Skirt
Jaket ; Jacket
Mantel ; Coat
Sweter ; Sweater
Dasi ; Tie|Necktie
Ikat Pinggang|Sabuk ; Belt
Syal ; Scarf
Kalung ; Necklace
Gelang ; Bracelet
Cincin ; Ring
Anting ; Earring|Earrings
Jepit Rambut ; Hairpin|Hair Clip
Pensil ; Pencil
Pulpen|Bolpoin ; Pen|Ballpoint
Spidol ; Marker
Penghapus ; Eraser|Rubber
Rautan ; Sharpener|Pencil Sharpener
Penggaris ; Ruler
Buku ; Book
Buku Tulis ; Notebook
Kertas ; Paper
Amplop ; Envelope
Map ; Folder
Lem ; Glue
Selotip|Lakban ; Tape|Sellotape|Duct Tape
Stapler|Hekter ; Stapler
Klip|Penjepit Kertas ; Paper Clip|Clip
Kalkulator ; Calculator
Papan Tulis ; Whiteboard|Blackboard
Kapur ; Chalk
Tinta ; Ink
Kuas ; Paintbrush
Cat ; Paint
Krayon ; Crayon
Kalender ; Calendar
Peta ; Map
Globe|Bola Dunia ; Globe
Kamus ; Dictionary
Majalah ; Magazine
Koran ; Newspaper
Laptop
Komputer ; Computer
Keyboard|Papan Ketik ; Keyboard
Mouse|Tetikus ; Mouse
Monitor
Printer
Kamera ; Camera
Ponsel|HP|Handphone ; Phone|Mobile Phone|Cellphone|Smartphone
Tablet
Charger|Pengisi Daya ; Charger
Kabel ; Cable|Wire
Baterai ; Battery
Headset|Earphone ; Headphones|Earphones|Headset
Speaker|Pengeras Suara ; Speaker|Loudspeaker
Mikrofon ; Microphone
Flashdisk ; Flash Drive|USB
Stopkontak ; Socket|Outlet
Colokan ; Plug
Palu ; Hammer
Paku ; Nail
Obeng ; Screwdriver
Sekrup ; Screw
Baut ; Bolt
Kunci Inggris ; Wrench|Spanner
Tang ; Pliers
Gergaji ; Saw
Bor ; Drill
Meteran ; Tape Measure
Tangga ; Ladder|Stairs
Tali ; Rope|String
Rantai ; Chain
Jarum ; Needle
Benang ; Thread
Kancing ; Button
Resleting ; Zipper|Zip
Peniti ; Safety Pin|Pin
Sekop ; Shovel|Spade
Cangkul ; Hoe
Selang ; Hose
Pot ; Flowerpot|Plant Pot
Vas ; Vase
Bingkai ; Frame|Picture Frame
Lukisan ; Painting
Foto ; Photo|Photograph
Boneka ; Doll
Bola ; Ball
Layang-layang ; Kite
Kelereng ; Marble|Marbles
Gasing ; Spinning Top|Top
Dadu ; Dice|Die
Kartu ; Card|Cards
Catur ; Chess
Raket ; Racket
Gitar ; Guitar
Piano
Drum
Seruling|Suling ; Flute
Biola ; Violin
Terompet ; Trumpet
Gendang|Kendang ; Hand Drum|Bongo
Peluit ; Whistle
Sepeda ; Bicycle|Bike
Mobil ; Car
Motor ; Motorcycle|Motorbike
Kereta ; Train
Pesawat ; Airplane|Plane
Kapal ; Ship|Boat
Perahu ; Canoe|Rowboat
Bus
Truk ; Truck
Ban ; Tire|Tyre
Setir ; Steering Wheel
Spion ; Side Mirror
Jangkar ; Anchor
Dayung ; Paddle|Oar
Tenda ; Tent
Kompas ; Compass
Teropong ; Binoculars|Telescope
Kaca Pembesar ; Magnifying Glass
Timbangan ; Scale|Scales
Termometer ; Thermometer
Obat ; Medicine|Pill
Plester ; Bandage|Plaster
Perban ; Gauze
Masker ; Mask
Suntikan|Jarum Suntik ; Syringe
Kursi Roda ; Wheelchair
Tongkat ; Stick|Cane
Kipas Angin ; Electric Fan
Bel ; Bell
Lonceng ; Chime|Wind Chime
Kotak ; Box
Kardus ; Cardboard Box|Carton
Peti ; Chest|Crate
Keranjang ; Basket
Karung ; Sack
Gentong ; Barrel
Celengan ; Piggy Bank
Uang ; Money
Koin ; Coin
Uang Kertas ; Banknote|Bill
Kartu Kredit ; Credit Card
Tiket ; Ticket
Prangko ; Stamp
Stempel ; Rubber Stamp
Bendera ; Flag
Balon ; Balloon
Kado ; Gift|Present
Pita ; Ribbon
Mahkota ; Crown
Pedang ; Sword
Tameng|Perisai ; Shield
Panah ; Arrow
Busur ; Bow
Tombak ; Spear
Cangkir Teh ; Teacup
Sedotan ; Straw
Tisu ; Tissue
Popok ; Diaper|Nappy
Dot ; Pacifier
Kereta Bayi ; Stroller|Pram
Ayunan ; Swing
Jemuran ; Clothesline|Drying Rack
Hanger|Gantungan Baju ; Hanger|Coat Hanger
Pengharum Ruangan ; Air Freshener
Parfum ; Perfume
Lipstik ; Lipstick
Bedak ; Powder
Pisau Cukur ; Razor
Gunting Kuku ; Nail Clipper
Kain ; Fabric|Textile
Sarung ; Sarong
Kerudung|Jilbab ; Headscarf|Hijab
Peci ; Skullcap|Songkok
Tas Belanja ; Shopping Bag
Troli ; Trolley|Cart
Kursi Plastik ; Plastic Chair
Kursi Lipat ; Folding Chair
Kursi Goyang ; Rocking Chair
Bangku ; Bench|Stool
Dingklik ; Footstool
Meja Makan ; Dining Table
Meja Belajar ; Study Desk
Meja Rias ; Dressing Table|Vanity
Meja Lipat ; Folding Table
Nakas ; Nightstand|Bedside Table
Laci ; Drawer
Lemari Es ; Icebox
Lemari Buku ; Bookcase|Bookshelf
Rak Sepatu ; Shoe Rack
Rak Piring ; Dish Rack
Gantungan Kunci ; Keychain|Key Ring
Tempat Lilin ; Candlestick|Candle Holder
Lampu Tidur ; Night Light
Lampu Meja ; Desk Lamp
Lampu Gantung ; Chandelier|Pendant Lamp
Lampion ; Lantern
Lentera ; Oil Lamp
Obor ; Fire Torch
Saklar ; Light Switch|Switch
Sekring ; Fuse
Genset ; Generator
Kabel Roll|Terminal ; Extension Cord|Power Strip
Bel Pintu ; Doorbell
Gagang Pintu ; Doorknob|Door Handle
Engsel ; Hinge
Kait ; Hook
Gerendel|Grendel ; Latch|Bolt Lock
Pagar ; Fence|Gate
Kotak Surat ; Mailbox|Letterbox
Kanopi ; Canopy
Genteng ; Roof Tile
Batu Bata ; Brick
Semen ; Cement
Pasir ; Sand
Keramik|Ubin ; Tile
Kaca Jendela ; Windowpane
Teralis ; Window Grille
Ventilasi ; Vent
Cerobong ; Chimney
Talang ; Gutter
Pipa ; Pipe
Kran Air ; Water Tap
Toren|Tandon ; Water Tank
Pompa ; Pump
Pompa Air ; Water Pump
Shower|Pancuran ; Shower
Gayung Mandi ; Bath Dipper
Sabun Cuci ; Detergent
Deterjen ; Laundry Detergent
Pewangi ; Fabric Softener
Pemutih ; Bleach
Sikat WC ; Toilet Brush
Sikat Baju ; Clothes Brush
Spons ; Sponge
Kemoceng|Bulu Ayam ; Feather Duster|Duster
Kain Pel ; Mop Cloth
Sarung Bantal ; Pillowcase
Bed Cover ; Bedspread|Comforter
Kelambu ; Mosquito Net
Obat Nyamuk ; Mosquito Coil|Mosquito Repellent
Raket Nyamuk ; Bug Zapper
Perangkap Tikus ; Mousetrap
Kotak P3K ; First Aid Kit
Kotak Perhiasan ; Jewelry Box
Kotak Pensil ; Pencil Case
Kotak Makan ; Lunch Box
Kotak Tisu ; Tissue Box
Kotak Musik ; Music Box
Rantang ; Food Carrier|Tiffin
Termos Nasi ; Food Flask
Baskom ; Basin
Loyang ; Baking Pan|Baking Tray
Cetakan Kue ; Cake Mold|Cookie Cutter
Kukusan|Dandang ; Steamer
Penggiling ; Grinder
Penggiling Daging ; Meat Grinder
Pengocok Telur ; Whisk|Egg Beater
Sendok Sayur|Sendok Kuah ; Ladle
Sendok Teh ; Teaspoon
Sendok Makan ; Tablespoon
Centong ; Rice Paddle
Penjepit ; Tongs
Pembuka Botol ; Bottle Opener
Pembuka Kaleng ; Can Opener
Pemanggang ; Grill|Toaster
Toaster|Pemanggang Roti ; 
Coffee Maker|Mesin Kopi ; Coffee Machine|Coffee Maker
Juicer|Mesin Jus ; Juicer
Air Fryer ; Air Fryer
Kompor Gas ; Gas Stove
Tabung Gas ; Gas Cylinder|Gas Tank
Korek Gas ; Gas Lighter
Cangkir Kopi ; Coffee Cup
Gelas Plastik ; Plastic Cup
Piring Kertas ; Paper Plate
Tusuk Gigi ; Toothpick
Tusuk Sate ; Skewer
Kaleng ; Can|Tin
Plastik Wrap ; Plastic Wrap|Cling Film
Aluminium Foil ; Aluminum Foil|Foil
Tempat Bumbu ; Spice Rack
Tempat Garam ; Salt Shaker
Tudung Saji ; Food Cover
Gelas Ukur ; Measuring Cup
Cawan ; Saucer
Sendok Garpu ; Cutlery
Pisau Dapur ; Kitchen Knife
Golok ; Machete
Kapak ; Axe
Arit|Celurit ; Sickle
Parang ; Cleaver
Linggis ; Crowbar
Tatah|Pahat ; Chisel
Amplas ; Sandpaper
Kikir ; File|Rasp
Ketam|Serut ; Wood Plane
Penggaris Siku ; Set Square|Try Square
Waterpass ; Spirit Level|Level
Kuas Cat ; 
Rol Cat ; Paint Roller
Dempul ; Putty
Lem Tembak ; Glue Gun
Solder ; Soldering Iron
Kunci Pas ; Open-End Wrench
Kunci L ; Allen Key|Hex Key
Dongkrak ; Jack|Car Jack
Kompresor ; Compressor
Mesin Jahit ; Sewing Machine
Benang Wol ; Yarn|Wool
Jarum Rajut ; Knitting Needle
Bidal ; Thimble
Meteran Jahit ; Measuring Tape
Kapur Jahit ; Tailor's Chalk
Manekin ; Mannequin
Gantungan ; Hook Hanger
Jepitan Jemuran ; Clothespin|Clothes Peg
Keranjang Cucian ; Laundry Basket|Hamper
Kotak Sampah ; Dustbin
Tong Sampah ; Garbage Bin|Wheelie Bin
Gerobak ; Wheelbarrow
Garu ; Rake
Gunting Rumput ; Hedge Trimmer|Shears
Mesin Potong Rumput ; Lawn Mower
Penyiram Tanaman ; Watering Can
Pupuk ; Fertilizer
Bibit ; Seedling
Polybag ; Grow Bag
Pot Bunga ; 
Pagar Kayu ; Wooden Fence
Ayunan Bayi ; Cradle
Boks Bayi ; Crib|Cot
Botol Susu ; Baby Bottle|Feeding Bottle
Empeng ; Teether
Mainan ; Toy
Robot ; Robot
Mobil-mobilan ; Toy Car
Kereta-keretaan ; Toy Train
Lego ; Lego|Building Blocks
Puzzle|Teka-teki ; Puzzle|Jigsaw
Yoyo ; Yo-yo
Ketapel ; Slingshot
Pistol Air ; Water Gun
Gelembung Sabun ; Bubble Blower
Kuda-kudaan ; Rocking Horse
Perosotan ; Slide
Jungkat-jungkit ; Seesaw
Trampolin ; Trampoline
Skateboard|Papan Luncur ; Skateboard
Sepatu Roda ; Roller Skates
Otoped|Skuter ; Scooter
Rubik ; Rubik's Cube
Domino ; Dominoes
Ular Tangga ; Snakes and Ladders
Monopoli ; Monopoly
Halma ; Chinese Checkers
Congklak|Dakon ; Congkak|Mancala
Bola Basket ; Basketball
Bola Voli ; Volleyball
Bola Sepak ; Soccer Ball|Football
Kok|Shuttlecock ; Shuttlecock
Net ; Net
Jaring ; Fishing Net
Pancing|Joran ; Fishing Rod
Kail ; Fishhook
Umpan ; Bait
Tongkat Golf ; Golf Club
Stik Hoki ; Hockey Stick
Pemukul ; Bat
Sarung Tinju ; Boxing Gloves
Barbel ; Barbell
Dumbel ; Dumbbell
Matras ; Exercise Mat|Yoga Mat
Tali Skipping ; Jump Rope|Skipping Rope
Pelampung ; Buoy|Float|Life Ring
Kacamata Renang ; Goggles|Swimming Goggles
Snorkel ; Snorkel
Papan Selancar ; Surfboard
Pelana ; Saddle
Tapal Kuda ; Horseshoe
Kandang ; Cage
Akuarium ; Aquarium|Fish Tank
Tempat Makan Kucing ; Pet Bowl
Kalung Anjing ; Dog Collar
Tali Anjing ; Leash
Sangkar ; Birdcage
Teleskop ; 
Mikroskop ; Microscope
Kalkulator Ilmiah ; Scientific Calculator
Tabung Reaksi ; Test Tube
Gelas Kimia ; Beaker
Pipet ; Pipette|Dropper
Magnet ; Magnet
Busur Derajat ; Protractor
Jangka ; Pair of Compasses|Compasses
Penggaris Segitiga ; Triangle Ruler
Pensil Warna ; Colored Pencil|Colour Pencil
Cat Air ; Watercolor
Kanvas ; Canvas
Palet ; Palette
Kuda-kuda Lukis ; Easel
Stabilo ; Highlighter
Tip-Ex|Correction Pen ; Correction Pen|Whiteout
Pembolong Kertas ; Hole Punch
Isi Staples ; Staples
Binder ; Binder|Ring Binder
Kertas HVS ; Printer Paper
Kertas Karton ; Cardboard|Card Stock
Kertas Kado ; Wrapping Paper|Gift Wrap
Sticky Notes|Kertas Tempel ; Sticky Notes|Post-it
Buku Harian ; Diary|Journal
Agenda ; Planner|Organizer
Album ; Album|Photo Album
Brosur ; Brochure
Poster ; Poster
Spanduk ; Banner
Kartu Nama ; Business Card
Kartu Pos ; Postcard
Undangan ; Invitation
Sertifikat ; Certificate
Ijazah ; Diploma
Piala ; Trophy
Medali ; Medal
Lencana ; Badge
Papan Nama ; Name Plate|Signboard
Papan Pengumuman ; Bulletin Board|Notice Board
Proyektor ; Projector
Layar ; Screen
Router ; Router
Modem ; Modem
Antena ; Antenna|Aerial
Parabola ; Satellite Dish
Harddisk ; Hard Drive|Hard Disk
Memori|Kartu Memori ; Memory Card|SD Card
Webcam ; Webcam
Joystick|Stik Game ; Joystick|Game Controller|Controller
Konsol Game ; Game Console|Console
Powerbank ; Power Bank
Tripod ; Tripod
Drone ; Drone
Jam Dinding ; Wall Clock
Jam Weker|Weker ; Alarm Clock
Jam Pasir ; Hourglass
Stopwatch ; Stopwatch
Kalkulator Saku ; Pocket Calculator
Mesin Ketik ; Typewriter
Mesin Fotokopi ; Photocopier|Copier
Mesin ATM|ATM ; ATM|Cash Machine
Mesin Kasir ; Cash Register
Brankas ; Safe|Vault
Gembok Angka ; Combination Lock
Kartu ATM ; Debit Card|ATM Card
KTP ; ID Card|Identity Card
Paspor ; Passport
SIM ; Driver's License|Driving Licence
Kuitansi|Struk ; Receipt
Nota ; Invoice
Karet Gelang|Gelang Karet ; Rubber Band|Elastic Band
Kacamata Hitam ; Sunglasses
Lensa Kontak ; Contact Lens
Alat Bantu Dengar ; Hearing Aid
Kruk ; Crutch|Crutches
Stetoskop ; Stethoscope
Tensimeter ; Blood Pressure Monitor
Kapsul ; Capsule
Tablet Obat ; Tablet Pill
Sirup ; Syrup
Salep ; Ointment
Minyak Angin ; Medicated Oil
Koyok ; Medicated Patch
Kompres ; Compress|Ice Pack
Kasa ; Gauze Pad
Infus ; IV Drip
Tandu ; Stretcher
Kotak Obat ; Medicine Box|Medicine Cabinet
Sikat Rambut ; Hairbrush
Catok ; Hair Straightener|Flat Iron
Pengering Rambut|Hair Dryer ; Hair Dryer|Blow Dryer
Roll Rambut ; Hair Roller|Curler
Ikat Rambut|Kuncir ; Hair Tie|Scrunchie
Bando ; Headband
Bros ; Brooch
Liontin ; Pendant|Locket
Arloji ; Pocket Watch
Kosmetik ; Cosmetics|Makeup
Maskara ; Mascara
Eyeliner ; Eyeliner
Kutek|Cat Kuku ; Nail Polish
Krim ; Cream
Losion ; Lotion
Tabir Surya ; Sunscreen
Deodoran ; Deodorant
Kapas ; Cotton|Cotton Ball
Cotton Bud ; Cotton Swab|Q-tip
Pembalut ; Sanitary Pad
Silet ; Razor Blade
Kaca Rias ; Vanity Mirror
Koper Kecil ; Carry-on
Tas Pinggang ; Waist Bag|Fanny Pack|Bum Bag
Tas Selempang ; Sling Bag|Shoulder Bag
Tas Tangan ; Handbag
Tas Laptop ; Laptop Bag
Kantong ; Pouch|Pocket
Kacamata Baca ; Reading Glasses
Jas Hujan ; Raincoat
Sepatu Bot ; Boots|Boot
Sepatu Hak Tinggi ; High Heels|Heels
Sandal Jepit ; Flip-flops|Flip-flop
Selop ; Slippers|Slipper
Sepatu Olahraga ; Sneakers|Trainers
Kaos Kaki Panjang ; Stockings
Piyama ; Pajamas|Pyjamas
Kebaya ; Kebaya
Batik ; Batik
Jas ; Suit|Blazer
Rompi ; Vest|Waistcoat
Celana Pendek ; Shorts
Celana Jeans|Jeans ; Jeans
Celana Dalam ; Underwear|Underpants
Kutang|BH ; Bra
Singlet ; Undershirt|Tank Top
Gaun ; Dress|Gown
Daster ; Housedress|Nightgown
Seragam ; Uniform
Kostum ; Costume
Topeng ; Face Mask
Wig|Rambut Palsu ; Wig
Kaus Tangan ; Mitten|Mittens
Penutup Telinga ; Earmuffs
Kupluk|Kopiah ; Beanie
Baret ; Beret
Blangkon ; 
Sorban ; Turban
Mukena ; 
Sajadah ; Prayer Mat|Prayer Rug
Tasbih ; Prayer Beads|Rosary
Kitab ; Holy Book|Scripture
Al-Quran|Quran ; Quran|Koran
Alkitab ; Bible
Beduk|Bedug ; 
Kentongan ; 
Gong ; Gong
Gamelan ; Gamelan
Angklung ; Angklung
Kecapi ; Zither
Sasando ; Sasando
Harmonika ; Harmonica
Ukulele ; Ukulele
Bass ; Bass Guitar
Keyboard Musik ; Synthesizer
Saksofon ; Saxophone
Klarinet ; Clarinet
Akordeon ; Accordion
Tamborin ; Tambourine
Marakas ; Maracas
Simbal ; Cymbal
Xilofon ; Xylophone
Harpa ; Harp
Selo ; Cello
Pianika ; Melodica
Metronom ; Metronome
Walkie Talkie|HT ; Walkie-talkie
Telepon ; Telephone
Faks|Mesin Faks ; Fax|Fax Machine
Pager ; Pager
Jam Pintar|Smartwatch ; Smartwatch
Kamera CCTV|CCTV ; CCTV|Security Camera
Alarm ; Alarm
Pemadam Api|APAR ; Fire Extinguisher
Selang Pemadam ; Fire Hose
Kotak Hidran|Hidran ; Fire Hydrant|Hydrant
Rambu ; Road Sign|Sign
Lampu Lalu Lintas ; Traffic Light
Kerucut Lalu Lintas|Cone ; Traffic Cone
Polisi Tidur ; Speed Bump
Tiang Listrik ; Utility Pole|Power Pole
Kabel Listrik ; Power Line
Tiang Bendera ; Flagpole
Bangku Taman ; Park Bench
Air Mancur ; Fountain
Patung ; Statue|Sculpture
Tugu ; Monument
Halte ; Bus Stop
Gerbang ; Gateway
Jembatan ; Bridge
Terowongan ; Tunnel
Menara ; Tower
Kincir Angin ; Windmill
Kincir Air ; Water Wheel
Mercusuar ; Lighthouse
Sumur ; Well
Kolam ; Pond|Pool
Kendi ; Clay Jug|Water Jug
Guci ; Urn|Ceramic Jar
Tempayan ; 
Bakul ; 
Tampah ; 
Lesung ; 
Alu ; 
Bajak ; Plow|Plough
Traktor ; Tractor
Gerobak Sapi ; Ox Cart
Delman|Andong ; Horse Carriage|Carriage
Becak ; Pedicab|Rickshaw
Bajaj ; Auto Rickshaw|Tuk-tuk
Angkot ; 
Taksi ; Taxi|Cab
Ambulans ; Ambulance
Mobil Pemadam ; Fire Truck|Fire Engine
Kereta Api ; Railway Train
Kereta Gantung ; Cable Car
Lift ; Elevator|Lift
Eskalator ; Escalator
Helikopter ; Helicopter
Balon Udara ; Hot Air Balloon
Parasut ; Parachute
Roket ; Rocket
Satelit ; Satellite
Kapal Selam ; Submarine
Kapal Pesiar ; Cruise Ship|Yacht
Rakit ; Raft
Sampan ; Small Boat|Dinghy
Pelampung Renang ; Swim Ring
Helm Sepeda ; Bike Helmet
Pompa Ban ; Tire Pump|Bike Pump
Bel Sepeda ; Bicycle Bell
Rem ; Brake
Pedal ; Pedal
Knalpot ; Exhaust|Muffler
Aki ; Car Battery
Klakson ; Horn|Car Horn
Wiper ; Windshield Wiper|Wiper
Sabuk Pengaman ; Seat Belt|Seatbelt
Kunci Mobil ; Car Key
Plat Nomor ; License Plate|Number Plate
Ban Serep ; Spare Tire|Spare Tyre
Jerigen ; Jerry Can
Bensin ; Gasoline|Petrol
Oli ; Motor Oil|Oil
Koper Besar ; Luggage
Kartu Remi ; Playing Cards
Kartu Ucapan ; Greeting Card
Amplop Merah|Angpau ; Red Envelope
Kembang Api ; Firework|Fireworks
Petasan ; Firecracker
Terompet Tahun Baru ; Party Horn
Topi Ulang Tahun ; Party Hat
Kue Ulang Tahun ; Birthday Cake
Lilin Ulang Tahun ; Birthday Candle
Hiasan ; Decoration|Ornament
Pohon Natal ; Christmas Tree
Ketupat ; 
Bunga Plastik ; Artificial Flower
Karangan Bunga ; Bouquet|Wreath
Pigura ; Photo Frame
Jam Kukuk ; Cuckoo Clock
Globe Salju ; Snow Globe
Kaleidoskop ; Kaleidoscope
Teka-teki Silang ; Crossword
Novel ; Novel
Komik ; Comic|Comic Book
Ensiklopedia ; Encyclopedia
Atlas ; Atlas
Buku Resep ; Cookbook
Buku Gambar ; Sketchbook|Drawing Book
Buku Mewarnai ; Coloring Book
Pembatas Buku ; Bookmark
Rak Majalah ; Magazine Rack
Tempat Payung ; Umbrella Stand
Cermin Besar ; Full-length Mirror
Kaca Spion ; Rearview Mirror
Asbak ; Ashtray
Rokok ; Cigarette
Cerutu ; Cigar
Pipa Rokok ; Tobacco Pipe
Korek Kayu ; Matchstick
Kayu Bakar ; Firewood
Arang ; Charcoal
Tungku ; Furnace|Hearth
Anglo ; Brazier
Panggangan Sate ; Barbecue Grill|BBQ
Tikar Pandan ; Woven Mat
Hammock|Tempat Tidur Gantung ; Hammock
Kantong Tidur ; Sleeping Bag
Ransel Gunung|Carrier ; Hiking Backpack
Tongkat Hiking ; Trekking Pole
Pisau Lipat ; Pocket Knife|Penknife
Peluit Darurat ; Emergency Whistle
Botol Minum|Tumbler ; Water Bottle|Tumbler
Gelas Kaca ; Drinking Glass
Gelas Anggur ; Wine Glass
Kendil ; 
Cobek Batu ; Stone Mortar
Gilingan ; Millstone
Cermin Cembung ; Convex Mirror
Lup ; Loupe
Prisma ; Prism
Senapan ; Rifle|Gun
Pistol ; Pistol|Handgun
Peluru ; Bullet
Granat ; Grenade
Meriam ; Cannon
Keris ; Kris|Keris
Kujang ; 
Belati ; Dagger
Rencong ; 
Bumerang ; Boomerang
Borgol ; Handcuffs
Rantai Kunci ; 
Gembok Sepeda ; Bike Lock
Tali Sepatu ; Shoelace|Shoelaces
Semir Sepatu ; Shoe Polish
Sendok Sepatu ; Shoehorn
Sikat Sepatu ; Shoe Brush
Kotak Sepatu ; Shoebox
`,
};
