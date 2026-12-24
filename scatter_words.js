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
  merk: `100Plus|100 Plus
3M
3Second|3 Second
7-Eleven|7 Eleven|Seven Eleven
7Up|Seven Up
Abarth
ABB
Abbott
ABC
ABC Battery|Baterai ABC
ABC News
ABC Sarden
Abercrombie & Fitch|Abercrombie
Absolut
Accenture
Accor
Ace Hardware|Ace
Acer
Achilles
Activia
Activision
Acura
Adem Sari
Ades
Adidas
Adobe
Advan
Aeon|AEON Mall
Aero
Aeropostale
After Eight
Agoda
Agung Podomoro|Podomoro
AIA
Aice
Aion
AirAsia
Airbnb
Airbus
Air France
Airland
Air Mancur
AirPods
Ajaib
Ajinomoto
Aki Amaron|Amaron
Akulaku
Alam Sutera
Aldi
Alexander McQueen
Alexandre Christie
Alfamart
Alfamidi
Alfa Romeo
Alibaba
Alienware
AliExpress
Al Jazeera
Allianz
Alpenliebe
Always
Aman
Amaris
Amazfit
Amazon
AMD
American Airlines
American Eagle
American Express|Amex
American Standard
Amway
ANA|All Nippon Airways
Anastasia Beverly Hills
Ancol
Android
Anker
Anker Beer
Anlene
Antam
Antangin
Anteraja
Anthropic
ANTV
Anytime Fitness
Apple
Apple Music
Apple TV
Apple Watch
Aprilia
Aqua
Aquafina
Aqua Japan
Aquaproof
Arashi
Arc'teryx|Arcteryx
Ardiles
Arena
Ariel
Arizona
ARM
Armaggeddon
Armani|Giorgio Armani|Emporio Armani
Asahi
ASDP
Asia Tile
Asics
Aspira
ASRock
Aston
Aston Martin
Astor
Astra
AstraZeneca
Asus
Atari
Atria
Attack
AT&T|ATT
Auchan
Audemars Piguet
Audi
Audio-Technica|Audio Technica
Autan
Avene|Avène
Avian
Avon
Avoskin
A&W
AXA
Axe|Lynx
Axioo
Axis
Ayam Brand
Ayataka
Azarine
Babolat
Bacardi
Baidu
Baileys
Bain
Bajaj
Bakmi GM
Balenciaga
Balmain
Bamboe
Banana Republic
Bandai Namco|Bandai
Bang & Olufsen|B&O
Bank BCA|BCA
Bank Jago|Jago
Bank Mandiri|Mandiri
Bank of America
Banyan Tree
Bape|A Bathing Ape
Barbie
Barclays
Bareksa
Barenbliss
Baseus
Baskin-Robbins|Baskin Robbins
Bata
Bath & Body Works|Bath and Body Works
Batik Air
Bayclin
Bayer
Baygon
BBC
BCG|Boston Consulting Group
Bear Brand|Susu Beruang
Beats|Beats by Dre
Bebelac
Beck's|Becks
Becom-Zet
Beefeater
Belfoods
Bendera|Frisian Flag
Benefit
Benelli
Benetton|United Colors of Benetton
Beng-Beng|Beng Beng
Ben & Jerry's|Ben and Jerry's|Ben & Jerrys
Bentley
Bentoel
Bernardi
Bershka
Best Foods
Best Western
Betadine
Better
Bianchi
Bibit
Bic
Bic Pen
Big Babol
Bigboss
Billabong
Bimoli
Bing
Bintang
Bintaro Jaya
Bioderma
Biofarma|Bio Farma
Biokul
Biore
Birkenstock
Biskuat
Biznet
Black & Decker|Black and Decker
Blibli
Blizzard
Bloomberg
Blu|blu by BCA
Blue Band
Blue Bird|Bluebird
Blue Origin
BMW
BNI|Bank BNI
BNP Paribas
Bobbi Brown
Bodrex
Bodrexin
Boeing
Bogasari
Bombardier
Bombay Sapphire
Booking.com|Booking
Boots
Bosch
Bose
Botan
Bottega Veneta
Bounty
Bourbon
BP
Bread Life
Breadtalk
Breitling
BRI|Bank BRI
Bridgestone
Brioni
British Airways
Broadcom
Broco
Brodo
Brompton
Brooks
Brut
BSI|Bank Syariah Indonesia
BTN|Bank BTN
Buavita
Budweiser
Bugatti
Buick
Bukalapak
Bukit Asam
Bulgari|Bvlgari
Burberry
Burger King
Butterfinger
BYD
by.U|byU
Cadbury
Cadbury Dairy Milk|Dairy Milk
Cadillac
Calbee
Callaway
Calpico|Calpis
Caltex
Calvin Klein
Camel
Campbell's|Campbells
Campina
Campus
Canada Goose
Cannondale
Canon
Canva
Capcom
Captain Morgan
Cardinal
Cargill
Carhartt
Carlsberg
Carl's Jr|Carls Jr
Carrefour
Cartier
Casio
Castrol
Caterpillar
Cathay Pacific|Cathay
Catrice
CBS
Cedea
Celebrations
Celebrity Fitness
Celine
Central Park
Century|Apotek Century
Cerave
Cervelo|Cervélo
Cetaphil
CGV
Cha Cha
Chamisul
Champ
Chanel
Chang
Changan
Changhong
Charlotte Tilbury
Charm
Charoen Pokphand
ChatGPT
Chatime
Cheetos
Chery
Chevrolet|Chevy
Chevron
Chicco
Chiki
Chil Kid|Chilkid
Chipotle
Chips Ahoy
Chitato
Chitose
Chivas Regal|Chivas
Chloe|Chloé
Chocolatos
Choki-Choki|Choki Choki
Chopard
Chrome
Chrysler
Chupa Chups
Cigna
CIMB Niaga|CIMB
Cimory
Cinema XXI|XXI|Cinema 21
Cinepolis
Ciptadent
Ciputra
Circle K
Cisco
Citibank|Citi
Citilink
Citizen
Citra
Citroen|Citroën
Claris
Clarks
Claude
Clear
Cleo
Clinique
Close Up|Closeup
Club
Club Med
CNBC
CNN
Coach
Coca-Cola|Coca Cola|Coke
CoCo Ichibanya|Coco Ichi
Coffee Joy
Colgate
Collon
Columbia
Columbia Pictures
Combantrin
Comfort
Comforta
Compass|Sepatu Compass
Conch
Consina
Continental
Converse
Coocaa
Cooler Master
Coors
Copilot
Cornetto
Corona
Coros
Corsa
Corsair
Cosmos
Cosrx
Costa Coffee|Costa
Costco
Cote d'Or
Cotton On
Counterpain
Courts
Courtyard
CoverGirl
Crayola
Crocs
Crowne Plaza
Cupra
Cussons
Daia
Daihatsu
Daikin
Daiso
Damn I Love Indonesia|DMN
DAMRI
Dana
Danamon
Dancow
Daniel Wellington
Dapur Cokelat
Dasani
Datsun
Days Inn
DBS
DC|DC Comics
Dear Me Beauty
Debenhams
Decathlon
Decolgen
Deezer
Delfi
Dell
Deloitte
Delta
Denpoo
Depo Bangunan
Detik|Detikcom
Dettol
Deutsche Bank
DeWalt
DFSK
DHL
Diadora
Diamond
Diapet
Dickies
Didi
Diesel
Digimap
Dilmah
Dior|Christian Dior
Discord
Discovery
Disney+|Disney Plus|Disney
Disneyland
Djarum
DJI
Dji Sam Soe
Dodge
Dolce & Gabbana|Dolce Gabbana|D&G
Domestos
Domino's|Dominos|Domino's Pizza
Dom Perignon
Doritos
Doublemint
Dove|Dove Chocolate
Downy
Dr. Brown's|Dr Browns
DreamWorks
Dr. Martens|Doc Martens|Dr Martens
Dropbox
Dr Pepper|Dr. Pepper
DS
Dua Kelinci
Ducati
Dufan
Dulux
Dunhill
Dunkin|Dunkin Donuts|Dunkin'
Dunlop
Duracell
Durex
Dyson
Eastpak
EasyJet
eBay
Ecco
Echo|Alexa
Edge
Eiger
Electrolux
Electronic Arts
Electronic City
e.l.f.|ELF
Elizabeth
Ellips
Embraer
Emeron
Emina
Emirates
Energizer
Enervon-C|Enervon
Enfagrow|Enfamil
Ensure
Entrostop
Enzim
Epic Games
Erafone
Erajaya
Erha
Erigo
Ermenegildo Zegna|Zegna
Esemka
Esprit
Esqa
Esse
Essence
Estee Lauder|Estée Lauder
Es Teh Indonesia
Eterna
Etihad
Etsy
Etude House|Etude
Eucerin
Evercoss
Eveready
Everlast
Evian
Excelso
Executive
Expedia
Express Taxi
Exsport
Extra
Extra Joss
ExxonMobil|Exxon|Mobil
EY|Ernst & Young
F45
Faber-Castell|Faber Castell
Facebook
Fairmont
FamilyMart|Family Mart
Fanta
Fantech
Farmers Market
Fave Hotel|Favehotel
FDR
Federal
FedEx
Fendi
Fenty Beauty|Fenty
Ferrari
Ferrero
Fiat
Fiesta
Fiesta Condom
Figma
Fiji Water|Fiji
Fila
Filma
Firefox|Mozilla
First Media
Fisher-Price|Fisher Price
Fitbit
Fitness First
Five Guys
Flash Coffee
Flip
Flipkart
Florence
Florida's Natural
Floridina
F&N
Folgers
Foodhall
Foot Locker
Forbes
Ford
Fore Coffee|Fore
Forever 21
Formula
Fortune
Fossil
Four Seasons
Fox's|Fox
Frank & Co|Frank and Co
Fred Perry
Freeport
French's|Frenchs
Freshcare
Freshtea
Frestea
Fruit Tea
Fry's
Fujifilm|Fuji
Fullo
Funko
Fun World
Fuso
Fuze Tea
Gaga 100
Galaxy
Galaxy Mall
Galaxy Tab
Gandaria City
Gap
Garena
Garmin
Garnier
Garnier Fructis
Gartner
Garuda|Garudafood
Garuda Indonesia
Gatorade
Gatsby
Geely
Geliga
Gemini
Generali
General Mills
Genesis
Genki Sushi
Gery
Gesits
Ghirardelli
Giant
Gigabyte
Gillette
Giordano
Giv
Givenchy
Glad2Glow
Glade
Glenfiddich
Glico
Glico Pretz|Pretz
Gmail
GMC
Godiva
Gojek
Gokana
Goldman Sachs
Gold's Gym|Golds Gym
Gong Cha
Good Day
Goodyear
Google
Google Maps
Goon
Gopay
GoPro
Gordon's|Gordons
GP Batteries
Grab
Grand Hyatt
Grand Indonesia
Grand Lucky
Grand Mercure
Great Wall|GWM
Gree
Greenfields
Greenlight
Grey Goose
Grohe
Grundfos
GS Astra
G-Shock|G Shock
GSK|GlaxoSmithKline
G-Star|G-Star Raw
GT Radial
GTV
GU
Guardian
Gucci
Gudang Garam
Guess
Guhdo
Guinness
Gulaku
Guylian
Gym Master|Gymmaster
Haagen-Dazs|Häagen-Dazs|Haagen Dazs
Haan
Hada Labo
Haier
Halls
Hanamasa
Hanasui
Hankook
Hannochs
Hansaplast
Happydent
Haribo
Harley-Davidson|Harley Davidson|Harley
Harman Kardon
Harpic
Harris
Harrods
Hasbro
Hatari
Haus!|Haus
Havaianas
Haval
HBO|HBO Max|Max
Head
Head & Shoulders|Head and Shoulders
Heavenly Blush
Heineken
Heinz
Hellmann's|Hellmanns
Hello Kitty
Hello Panda
Hemaviton
Hennessy
Herbal Essences
Herbalife
Herman Miller
Hermes|Hermès
Hero
Heroes
Hero MotoCorp
Herschel
Hershey's|Hershey
Hershey's Kisses
Hilo
Hilton
Hino
Hisense
Hit
Hitachi
H&M|Hennes & Mauritz
HNI|HPAI
Hoegaarden
Hoka|Hoka One One
Hokben|Hoka Hoka Bento
Holcim|Dynamix
Holiday Inn
Holisticare
Holland Bakery
Hollister
Home Depot
Honda
Honeywell
Honor
Horlicks
Hormel
Hot Wheels
HP|Hewlett-Packard|Hewlett Packard
HSBC
Huawei
Hubba Bubba
Hublot
Huda Beauty
Huggies
Hugo Boss|Boss
Hulu
Hush Puppies
Husqvarna
Hyatt
Hypermart
HyperX
Hyundai
Ibis
IBM
iBox
Ichi Ocha
Ikea
Illy
IMAX
Imboost
Imperion
Implora
Inaco
Inalum
Incoe
IndiHome
Indocafe
Indofarma
Indofood
Indomaret
Indomie
Indomilk
Indosat|IM3
Indosiar
Indovision
InDrive|inDriver
Infiniti
Infinix
Informa
Informa Furniture
INKA
Innisfree
In-N-Out|In N Out
Insta360
Instagram
Insto
Intel
Intercontinental
iOS
iPad
iPhone
Ipsos
iQIYI|iQiyi
IRC
Isuzu
Itel
IWC
Jack Daniel's|Jack Daniels
Jack 'n Jill|Jack n Jill
Jägermeister|Jagermeister
Jaguar
Jameson
Jamu Jago
Janji Jiwa|Kopi Janji Jiwa
JanSport
Japan Airlines|JAL
Japfa
JBL
JCB
J.Co|JCo
JD.id|JD
JD Sports
Jeep
Jenius
Jetour
Jetstar
Jetz
Jif
Jim Beam
JNE
Jobb
John Deere
Johnnie Walker
Johnson's|Johnson & Johnson
Jollibee
Jolly Time
Joox
Jose Cuervo
Jotun
Joyko
JPMorgan|JP Morgan|Chase
J&T|J&T Express|JNT
JW Marriott
K-24|Apotek K24
Kacang Garuda
Kahf
Kahlua
KAI|Kereta Api Indonesia
Kakao
Kalbe|Kalbe Farma
Kalibre
Kalpanax
Kantar
Kanzler
Kao
Kappa
Kate Spade
Kawasaki
KCIC|Whoosh
Kecap Bango|Bango
Kelapa Roma
Kellogg's|Kelloggs
Kempinski
Kenko
Kenzo
Kettler
Kewpie
KFC|Kentucky Fried Chicken
Khong Guan
Kia
Kidzania
Kiehl's|Kiehls
Kikkoman
Kiky
Kimbo
Kimia Farma
Kinder
Kinder Joy
Kindle
King Koil
Kingston
Kino
Kipling
Kiranti
Kirin
Kispray
Kith
Kit Kat|KitKat
KLM
Klook
Knorr
Koenigsegg
Kohler
Koikeya
Koi|Koi The
Kokita
Komatsu
Komix
Kompas
Kompas TV
Konami
Konidin
Kopi Kapal Api|Kapal Api
Kopi Kenangan
Kopiko
Kopi Tuku|Tuku
Korean Air
Kota Kasablanka|Kokas
Kotex
KPMG
Kracie
Kraft
Kraft Singles
Krakatau Steel
Krating Daeng
Kredivo
Krisbow
Krispy Kreme
Kroger
KTM
Kubota
Kuku Bima|Kuku Bima Ener-G
Kunci Biru
Kusuka
Kymco
Lacoste
Lactogen
Ladang Lima
Lamborghini
Lancia
Lancome|Lancôme
Land Rover|Range Rover
Laneige
Lanvin
La Roche-Posay|La Roche Posay
Larutan Cap Kaki Tiga|Cap Kaki Tiga
Laurier
Lavazza
Lawson
Layrite
Lay's|Lays
Lazada
League
Le Coq Sportif
Lee
Lee Kum Kee
Leffe
Lego
Legoland
Legrand
Leica
Le Meridien|Le Méridien
Le Minerale
Lemonilo
Lenovo
Leonidas
Levi's|Levis|Levi Strauss
Lexus
LG
Li Auto
Lidl
Lifebuoy
Lincoln
Lindt
Line
Li-Ning|Li Ning
LinkAja
LinkedIn
Linux
Lion Air
Lion|Lion Bar
Lion Parcel
Lionsgate
Lion Spring
Lion Star
Lippo
Lippo Mall
Lipton
Liputan6
Listerine
Living Plaza
Living World
Lockheed Martin
Lock & Lock|Lock and Lock|LocknLock
Loewe
Logitech
Longchamp
Longines
L'Oreal|Loreal|L'Oréal
Lotte Choco Pie|Choco Pie
Lotte Mart|Lotte
Lotto
Lotus
Lotus Biscoff|Biscoff
Louis Vuitton
Lowe's|Lowes
Lucid
Lucky Strike
Lufthansa
Lulu|Lulu Hypermarket
Luwak White Koffie|Luwak
Lux
Luxcrime
Luxottica
Lyft
M-150|M150
Macallan
MacBook
MAC|M.A.C
Macy's|Macys
Maersk
Maestro
Maggi
Magnum
Mahindra
Maicih
Makarizo
Make Over
Makita
Makuku
Malaysia Airlines
Maleo
Malibu
Malkist
Mall Taman Anggrek|Taman Anggrek
Maltesers
Mama Lemon
Mama Lime
Mamasuka
Mamy Poko|MamyPoko
Mandarin Oriental
Mango
Manulife
Marc Jacobs
Marie Regal|Regal
Marina
Marlboro
Marriott
Mars
Marshall
Martell
Martha Tilaar
Marugame|Marugame Udon
Maruti Suzuki|Maruti
Marvel
Mary Kay
Masako
Maserati
Maspion
Massimo Dutti
Mastercard
Matahari|Matahari Department Store
Mattel
Max Factor
Maxim
Maxwell House
Maxx Coffee
Maybach
Maybank
Maybelline
Mayora
Mazda
McCormick
McDonald's|McDonalds|McD
McKinsey
McLaren
MediaTek
Mega|Bank Mega
Meiji
Melts
Mentos
Mercedes-Benz|Mercedes|Mercy
Merck
Mercure
Merrell
Merries
Messenger
Meta
Metro|Metro Department Store
Metro TV
MG|Morris Garages
Michael Kors
Michelin
Microsoft
Midea
Mie Gacoan|Gacoan
Mie Gaga|Gaga
Mie Sedaap|Sedaap
Mikasa
Milka
Milkita
Milky Way
Miller
Milo
Milwaukee
Mini
Miniso
Minute Maid
Minyak Kayu Putih Cap Lang|Cap Lang
Mitra10|Mitra 10
Mitsubishi
Mitsubishi Motors
Miu Miu
Mixagrip
Mixue
Miyako
Mizone
Mizuno
M&M's|M&M|MnM
MNCTV
MNC Vision
Modena
Moderna
Moet & Chandon|Moët|Moet
Mogu Mogu
Mojang
Molten
Molto
Moncler
Monde
Mondelez
Monopoly
Monsanto
Monster|Monster Energy
Moonton
Morgan Stanley
Morinaga
Morinaga Hi-Chew|Hi-Chew
Mortein
Moschino
Motel 6
Moto Guzzi
Motorola
Motul
Mountain Dew
Mowilex
Mr DIY|Mr. DIY
MRT
MS Glow
MSI
Muji
Mulia
Mulia Hotel
Mustika
Mustika Ratu
MV Agusta
My Baby
Mylanta
Nabati
NARS
NASA
Nata de Coco Wong Coco|Wong Coco
National Geographic|Nat Geo
Natur
Naver
NBC
Neozep
Nerf
Nescafe|Nescafé
Nespresso
Nesquik
Nestea
Nestle Crunch|Crunch
Nestle|Nestlé
Nestle Pure Life
Neta
NetEase
Netflix
Neuhaus
Neutrogena
Nevada
New Balance
Nextar
Nice
Nielsen
Nike
Nikon
Ninja Xpress|Ninja Van
Nintendo
Nio
Nippon Paint
Nissan
Nissin
Nissin Cup Noodles|Cup Noodles
Nivea
No Drop
Nokia
Nordstrom
Notion
Novartis
Novotel
Nu Green Tea|Nu
Nu Skin
Nutella
Nutrilon
Nuvo
Nvidia
Nyonya Meneer
NYX
Oakley
Oakwood
OBH Combi|OBH
OCBC
Ocean Spray
Off-White|Off White
Oishi
Okky Jelly Drink|Okky
Ola
Olay
Old Navy
Old Spice
Olympic
Olympus
Omega
OnePlus
On Running
Opel
OpenAI
Opera
Oppo
Ora
Oracle
Oral-B|Oral B
Orange
Orang Tua
Orbit
Oreo
Oriflame
Orion
Oronamin C
Ortuseight
Oscar Mayer
Ovaltine
OVO
Oxone
OYO
Pacific
Pacific Place
Paddle Pop
Pagani
Pakuwon
PAL
Palace
Palmia
Pampers
Panadol
Panasonic
Pandora
Panin|Panin Bank
Pan Pacific
Pantene
Papa John's|Papa Johns
Paperone|PaperOne
Paragon
Paramex
Paramount
Paris Baguette
Paris Van Java|PVJ
Paseo
Patagonia
Patek Philippe
Patron
Paypal
PDAM
Pediasure
Pegipegi
Pejoy
Pelita Air
Pelni
Peloton
Peninsula
Penn
Pepe Jeans
Pepero
Pepper Lunch
Pepsi
Pepsodent
Permata|Bank Permata
Perodua
Perrier
Persil
Persol
Pertamax
Pertamina
Petronas
Peugeot
Pfizer
Philips
Philips Avent|Avent
Photoshop
Piero
Pigeon
Pilot
Pinarello
Ping
Pinterest
Pirelli
Pixar
Pixel
Pixy
Pizza Hut
Planet Fitness
Planet Sports
Platinum
Playmobil
PlayStation
Plaza Indonesia
PLN
Pluang
Pocari Sweat|Pocari
Pocky
Poco
Point Coffee
Pokemon|Pokémon
Polar
Polestar
Polygon
Polytron
Polytron Speaker
Pomade Murray's|Murray's
Pondan
Pondok Indah Mall|PIM
Pond's|Ponds
Popeyes
Pop Hotel
Pop Mie
Porsche
Pos Indonesia
Potabee
Powerade
Prada
Prenagen
Primark
Prime Video|Amazon Prime
Prince
Pringles
Prochiz
Proclin
Procold
Procter & Gamble|P&G|Procter and Gamble
Promag
Pronas
Propan
Proton
Prudential
PT DI|Dirgantara Indonesia
PT Pindad|Pindad
Pull & Bear|Pull and Bear
Pullman
Puma
Purbasari
Pure Life
PwC|PricewaterhouseCoopers
Qantas
Qatar Airways|Qatar
Qtela
Quaker
Qualcomm
Quality Street
Quiksilver
Raa Cha
Radisson
Raffles
Raid
Rakuten
Ralph Lauren|Polo Ralph Lauren
Ram
Ramada
Ramayana
Ranch Market
Rare Beauty
Rawlings
Ray-Ban|Rayban
Razer
RCTI
Realme
Red Bull
Reddit
RedDoorz
Redmi
Redoxon
Reebok
Reese's|Reeses
Rejoice
Relaxa
Remy Martin|Rémy Martin
Renault
Repsol
Reuters
Revlon
Rexona
Rexus
Richard Mille
Richeese
Richeese Factory
Rimmel
Rimowa
Rinso
Riot Games|Riot
Rip Curl
Ritter Sport
Ritz
Ritz-Carlton|Ritz Carlton
Rivian
Roblox
Robot
Roche
Rocher|Ferrero Rocher
Rockstar
Rockstar Games
Rohto
Rolex
Rolls-Royce|Rolls Royce
Rolo
Roma
Roman
Ron 88
Rose All Day
Rose Brand
Rosewood
Roti Boy
Roti O|Rotio
Roughneck
Rown Division
Roxy
Royal Enfield
Royce
Royco
Rubik
Ruffles
Ryanair
Ryobi
Saab
Safari
Sainsbury's|Sainsburys
Saint Laurent|Yves Saint Laurent|YSL
Sajiku
Salesforce
Salim
Salomon
Salonpas
Sampoerna
Samsonite
Samsung
Samsung Galaxy
Samyang
SanDisk
Sangobion
Sania
Sanken
San Miguel
Sanofi
San Pellegrino
Sanrio
Santander
Santika
Sanyo
SAP
Sapporo
Sariayu
Sari Gandum
Sarimi
Sari Roti
Sariwangi
Sasa
Saucony
Saudia
Saus Del Monte|Del Monte
Scania
Scarlett
Schick
Schneider|Schneider Electric
Schweppes
Scoot
Scott
SCTV
Seabank
Seagate
Seat
Sea World
See U
Sega
Segitiga Biru
Seibu
Seiko
Selamat
Semen Gresik
Semen Padang
Semen Tiga Roda|Tiga Roda
Senayan City
Senka
Sennheiser
Sensodyne
Sephora
Serta
SGM
Shake Shack
Shangri-La|Shangri La
Sharp
Sharp Aquos
Shazam
Shein
Shell
Sheraton
Shihlin
Shimano
Shimizu
Shin Ramyun|Nongshim
Shinzui
Shiseido
Shopee
ShopeePay
Siantar Top
SiCepat
Sido Muncul
Siemens
Signal
Siladex
Silverqueen|Silver Queen
Simmons
Sinar Dunia|SiDU
Sinar Mas Agro
Sinarmas|Sinar Mas
Singapore Airlines
Singha
Singtel
Skechers
SK-II|SK2
Skintific
Skippy
Skittles
Skoda|Škoda
Skullcandy
Skype
Skyworth
Slack
Smart
Smartfren
Smarties
SmartWater|Smartwater
Smirnoff
Smithfield
Smucker's|Smuckers
Snapchat
Snapdragon
Snapple
Snickers
Snowman
Sociolla
Soffell
Sofitel
Softex
Sogo
So Good
Soju Jinro|Jinro
So Klin|Soklin
Solaria
Some By Mi
Somethinc
So Nice
Sony
Sophie Martin|Sophie Paris
Sorella
SoundCloud
Sour Sally
Southwest
Sozzis
SpaceX
Spalding
Spam
Specialized
Specs
Speedo
Sports Direct
Sport Station
Spotify
Spring Air
Sprite
Square Enix
Sriracha|Huy Fong
Sriwijaya Air
Stabilo
Staedtler
Standard Chartered
Standard|Pulpen Standard
Stanley
Starbucks
Starlink
Steam|Valve
Steelcase
Stella
Stella Artois
Stella McCartney
Stockbit
Stone Island
Stradivarius
St. Regis|St Regis
Stripe
Studio Ghibli|Ghibli
Stussy|Stüssy
Suavecito
Subaru
Subway
Sugar Group
Sugus
Sukiya
Sulwhasoo
Summarecon
Summarecon Mall
SunCo
Sunkist
Sunlight
Sunny Gold
Sunsilk
Super Air Jet
Superco
Superdry
Superindo|Super Indo
Supermi
Super Pell|Superpell
Superstar
Supreme
Surf
Surface
Sushi Tei
Sutra
Suunto
Suzuki
Swarovski
Swatch
Sweety
Swiss Army|Victorinox
Swiss-Belhotel|Swissbel
SYM
Syngenta
Tabasco
Taco Bell
Tag Heuer
Taman Safari
Tamiya
Tango
Tango Wafer
Tank
Tanqueray
Taobao
Tao Kae Noi
Target
Taro
Tata
TaylorMade|Taylor Made
TCL
Tebs
Technogym
Tecno
Teh Botol|Teh Botol Sosro|Sosro
Teh Gelas
Teh Javana|Javana
Teh Kotak
Teh Pucuk|Teh Pucuk Harum
Teh Tjap Botol|Tjap Botol
Tekiro
Telegram
Telkomsel
Telkomsigma
Telkom|Telkom Indonesia
Tempo
Temu
Tencent
Tesco
Tesla
Tessa
Texas Chicken|Church's
Thai Airways
Thanksinsomnia
The Body Shop|Body Shop
The Guardian
The New York Times|New York Times|NYT
The North Face|North Face
The Ordinary
ThinkPad
Threads
Tianshi|Tiens
Tic Tac
Tidal
Tide
Tiffany|Tiffany & Co
Tiger
Tiger Sugar
Tiket.com|Tiket
TIKI
TikTok
Timberland
Time
Timezone
Tim Hortons
Timor
Tim Tam
Tipp-Ex|Tipp Ex
Tissot
Titleist
Tmall
T-Mobile|T Mobile
TNT
Toblerone
Toei|Toei Animation
Tohato
Tokopedia
Tolak Angin
Tom Ford
Tomica
Tommee Tippee
Tommy Hilfiger
Tomoro|Tomoro Coffee
Tong Tji
Too Faced
Top
Top Coffee
Topshop
Torabika
Tory Burch
Toshiba
Tostitos
Total|TotalEnergies
Toto
Tous Les Jours
Toyota
Trans7|Trans 7
Transjakarta
Transmart
TransNusa
Trans Studio
Trans TV
Transvision
Traveloka
Trek
Tresemme|TRESemmé
Tribun|Tribunnews
Trident
Tri|Three
Triumph
Trivago
Tropical
Tropicana
True Religion
Tsingtao
Tudor
Tumi
Tune Hotel
Tunjungan Plaza
Tupperware
Turkish Airlines
TVOne|TV One
TVS
Twinings
Twister
Twitter
Twix
Tyson
Uber
Ubisoft
UBS
Ubuntu
Uchida
UD Trucks
Ugreen
Ultrajaya
Ultra Milk|Ultra
Umbro
Under Armour
Uni Charm
Unilever
UnionPay
Uniqlo
United Airlines
United Bike|United
Universal
Universal Studios
Uno
UOB
Uppercut Deluxe|Uppercut
UPS
Urban Decay
Uticon
Valentino
Valvoline
Van Cleef & Arpels|Van Cleef
Van Houten
Vans
Vape
Vaseline
Vauxhall
Venmo
Ventela
Verizon
Versace
Vespa|Piaggio
Veuve Clicquot
Viar
Vicks
Victor
Victoria's Secret|Victorias Secret
Vidio
Vinfast|VinFast
Visa
Visine
Vit
Vitaminwater|Vitamin Water
Viu
Viva
Vivan
Vivo
Vivo Energy
Vixal
Vodafone
Vogue
Volkswagen|VW
Volta
Volvic
Volvo
Wacoal
Wahana
Walls|Wall's
Walmart
Want Want
Wardah
Warner Bros|Warner Brothers
Washington Post
Watsons
Waze
WeChat
Welch's|Welchs
Wells Fargo
Wendy's|Wendys
Werther's|Werthers
Western Digital
Western Union
Westin
Wet n Wild
WeTV
WhatsApp
Whirlpool
Whisper
Whitelab
Whiz
Whole Foods
W Hotels
Wikipedia
Wilmar
Wilson
Wimcycle
Windows
Wings Air
Wings Food|Wings
Wings Glico
Wingstop
Wipol
Wismilak
Wispa
Wonokoyo
Woods
Wrangler
Wrigley's|Wrigley
Wuling
Wyndham
Xbox
Xiaomi
Xing Fu Tang
XL|XL Axiata
Xpeng
Yahoo
Yakult
Yamaha
Yandex
Yan Yan
Yeo's|Yeos
Yokohama
Yomart
Yonex
Yongki Komaladi
Yoshinoya
YouTube
Y.O.U|YOU Beauty
Yuasa
Yupi
Zalora
Zara
Zest
Zinc
Zoom
Zotac
Zwitsal
`,
};
