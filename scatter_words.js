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
Anak Domba ; Lamb`,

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
Kiwano ; Horned Melon`,
};
