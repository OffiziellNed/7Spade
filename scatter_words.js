/* Daftar kata Scattergories (Seven Scop). Satu entri = satu jawaban; nama lain/bahasa Inggris dipisah "|".
 * Pencocokan mengabaikan huruf besar-kecil, spasi, tanda hubung & tanda baca. */
'use strict';
const SCAT_WORDS = {
  negara: `Afganistan|Afghanistan
Afrika Selatan|South Africa
Albania
Aljazair|Algeria
Amerika Serikat|Amerika|USA|US|AS|United States|America
Andorra
Angola
Antigua dan Barbuda|Antigua and Barbuda|Antigua
Arab Saudi|Saudi Arabia|Saudi
Argentina
Armenia
Australia
Austria
Azerbaijan
Bahama|Bahamas
Bahrain
Bangladesh
Barbados
Belanda|Netherlands|Holland|Nederland
Belarus|Belarusia|Belarussia
Belgia|Belgium
Belize
Benin
Bhutan
Bolivia
Bosnia dan Herzegovina|Bosnia|Bosnia Herzegovina|Bosnia and Herzegovina
Botswana
Brasil|Brazil
Britania Raya|Inggris Raya|United Kingdom|UK|Great Britain
Inggris|England
Skotlandia|Scotland
Wales
Brunei Darussalam|Brunei
Bulgaria
Burkina Faso
Burundi
Ceko|Republik Ceko|Czech|Czechia|Czech Republic
Chad
Chili|Chile
Denmark
Djibouti|Jibuti
Dominika|Dominica
Ekuador|Ecuador
El Salvador
Eritrea
Estonia
Eswatini|Swaziland
Etiopia|Ethiopia
Fiji
Filipina|Philippines|Pilipina
Finlandia|Finland
Gabon
Gambia
Georgia
Ghana
Grenada
Guatemala
Guinea
Guinea Bissau|Guinea-Bissau
Guinea Khatulistiwa|Equatorial Guinea
Guyana
Haiti
Honduras
Hongaria|Hungaria|Hungary
India
Indonesia
Irak|Iraq
Iran
Irlandia|Ireland
Islandia|Iceland
Israel
Italia|Italy
Jamaika|Jamaica
Jepang|Japan
Jerman|Germany
Yordania|Jordania|Jordan
Kamboja|Cambodia
Kamerun|Cameroon
Kanada|Canada
Kazakhstan|Kazakstan
Kenya
Kirgizstan|Kyrgyzstan|Kirgistan
Kiribati
Kolombia|Colombia
Komoro|Comoros
Kongo|Republik Kongo|Congo
Republik Demokratik Kongo|Kongo Kinshasa|DR Congo|DRC
Korea Selatan|Korsel|South Korea|Korea
Korea Utara|Korut|North Korea
Kosta Rika|Costa Rica
Kroasia|Croatia
Kuba|Cuba
Kuwait
Laos
Latvia
Lebanon|Libanon
Lesotho
Liberia
Libya
Liechtenstein
Lituania|Lithuania
Luksemburg|Luxembourg
Madagaskar|Madagascar
Makedonia Utara|Makedonia|North Macedonia|Macedonia
Maladewa|Maldives
Malawi
Malaysia
Mali
Malta
Maroko|Morocco
Marshall|Kepulauan Marshall|Marshall Islands
Mauritania
Mauritius
Meksiko|Mexico
Mesir|Egypt
Mikronesia|Micronesia
Moldova
Monako|Monaco
Mongolia
Montenegro
Mozambik|Mozambique
Myanmar|Burma
Namibia
Nauru
Nepal
Niger
Nigeria
Nikaragua|Nicaragua
Norwegia|Norway
Oman
Pakistan
Palau
Palestina|Palestine
Panama
Pantai Gading|Ivory Coast|Cote d'Ivoire
Papua Nugini|Papua New Guinea|PNG
Paraguay
Peru
Polandia|Poland
Portugal
Prancis|Perancis|France
Qatar
Republik Afrika Tengah|Afrika Tengah|Central African Republic
Republik Dominika|Dominican Republic
Rumania|Romania
Rusia|Russia
Rwanda|Ruanda
Saint Kitts dan Nevis|Saint Kitts and Nevis|Saint Kitts
Saint Lucia
Saint Vincent dan Grenadine|Saint Vincent and the Grenadines|Saint Vincent
Samoa
San Marino
Sao Tome dan Principe|Sao Tome and Principe|Sao Tome
Selandia Baru|New Zealand
Senegal
Serbia
Seychelles
Sierra Leone
Singapura|Singapore
Siprus|Cyprus
Slowakia|Slovakia
Slovenia
Solomon|Kepulauan Solomon|Solomon Islands
Somalia
Spanyol|Spain
Sri Lanka|Srilanka
Sudan
Sudan Selatan|South Sudan
Suriah|Syria
Suriname
Swedia|Sweden
Swiss|Swis|Switzerland|Swiss Confederation
Taiwan
Tajikistan|Tadjikistan
Tanjung Verde|Cape Verde|Cabo Verde
Tanzania
Thailand|Muangthai|Siam
Timor Leste|Timor-Leste|East Timor
Togo
Tonga
Trinidad dan Tobago|Trinidad and Tobago|Trinidad
Tunisia
Turki|Turkey|Turkiye
Turkmenistan
Tuvalu
Uganda
Ukraina|Ukraine
Uni Emirat Arab|UEA|United Arab Emirates|UAE|Emirat Arab
Uruguay
Uzbekistan
Vanuatu
Vatikan|Vatican|Vatican City
Venezuela
Vietnam|Viet Nam
Yaman|Yemen
Yunani|Greece
Zambia
Zimbabwe
Tiongkok|China|Cina|Tiongkok RRT|RRC
Hong Kong|Hongkong
Puerto Riko|Puerto Rico
Greenland`,

  hewan: `Anjing|Dog
Kucing|Cat
Ayam|Chicken
Bebek|Itik|Duck
Angsa|Swan
Soang|Goose
Sapi|Cow
Kerbau|Buffalo
Kambing|Goat
Domba|Biri-biri|Sheep
Kuda|Horse
Keledai|Donkey
Babi|Pig
Kelinci|Rabbit|Bunny
Tikus|Mouse|Rat
Hamster
Marmut|Guinea Pig
Tupai|Bajing|Squirrel
Landak|Hedgehog|Porcupine
Gajah|Elephant
Singa|Lion
Harimau|Macan|Tiger
Macan Tutul|Leopard
Cheetah|Citah
Jaguar
Puma|Cougar
Serigala|Wolf
Rubah|Fox
Beruang|Bear
Panda
Beruang Kutub|Polar Bear
Koala
Kanguru|Kangaroo
Wombat
Platipus|Platypus
Monyet|Kera|Monkey
Gorila|Gorilla
Simpanse|Chimpanzee
Orangutan|Orang Utan
Owa|Siamang|Gibbon
Bekantan|Proboscis Monkey
Lutung
Tarsius
Kukang|Loris
Jerapah|Giraffe
Zebra
Kuda Nil|Hippo|Hippopotamus
Badak|Rhino|Rhinoceros
Unta|Onta|Camel
Llama
Alpaka|Alpaca
Rusa|Deer
Kijang
Kancil|Pelanduk
Anoa
Banteng
Babirusa
Tapir
Trenggiling|Pangolin
Armadillo
Kelelawar|Kalong|Bat
Musang|Luwak|Civet
Berang-berang|Otter|Berang Berang
Beaver
Sigung|Skunk
Rakun|Raccoon
Hyena|Hiena
Antelop|Antelope
Gazel|Gazelle
Bison
Yak
Moose
Rusa Kutub|Reindeer
Kuskus|Cuscus
Dingo
Lemur
Meerkat
Komodo
Biawak|Monitor Lizard
Buaya|Crocodile
Aligator|Alligator
Kadal|Lizard
Cicak|Gecko
Tokek|Tokay
Bunglon|Chameleon
Iguana
Ular|Snake
Ular Kobra|Kobra|Cobra
Ular Piton|Piton|Python|Sanca
Anakonda|Anaconda
Kura-kura|Kura Kura|Tortoise
Penyu|Turtle|Sea Turtle
Katak|Kodok|Frog|Toad
Salamander
Ikan|Fish
Hiu|Shark
Paus|Whale
Lumba-lumba|Lumba Lumba|Dolphin
Pesut
Duyung|Dugong
Anjing Laut|Seal
Singa Laut|Sea Lion
Walrus
Gurita|Octopus
Cumi-cumi|Cumi Cumi|Cumi|Squid
Sotong|Cuttlefish
Ubur-ubur|Ubur Ubur|Jellyfish
Bintang Laut|Starfish
Kuda Laut|Seahorse
Kepiting|Crab
Rajungan
Udang|Shrimp|Prawn
Lobster
Kerang|Clam|Shell
Tiram|Oyster
Siput|Keong|Snail
Bekicot
Pari|Ikan Pari|Stingray|Ray
Lele|Catfish
Gurame|Gurami
Mujair
Nila|Tilapia
Mas|Ikan Mas|Goldfish
Koi
Bandeng|Milkfish
Tongkol
Tuna
Cakalang
Kakap|Snapper
Kerapu|Grouper
Salmon
Sarden|Sardine|Sardin
Teri|Anchovy
Belut|Eel
Sidat
Arwana|Arowana
Cupang|Betta
Patin
Gabus
Lemuru
Hiu Paus|Whale Shark
Burung|Bird
Elang|Eagle
Rajawali
Garuda
Alap-alap|Falcon
Burung Hantu|Owl
Merpati|Dove|Pigeon
Perkutut
Tekukur
Gagak|Crow|Raven
Pipit|Sparrow
Kenari|Canary
Beo|Myna
Kakatua|Cockatoo
Nuri|Parrot
Betet|Parakeet
Lovebird
Jalak|Starling
Murai|Murai Batu
Cucak Rawa
Kutilang
Prenjak
Kolibri|Hummingbird
Pelatuk|Woodpecker
Rangkong|Enggang|Hornbill
Merak|Peacock
Kalkun|Turkey
Burung Unta|Ostrich
Emu
Kasuari|Cassowary
Cendrawasih|Bird of Paradise
Bangau|Stork
Kuntul|Egret
Pelikan|Pelican
Flamingo
Camar|Seagull|Gull
Penguin
Walet|Swallow|Swift
Puyuh|Quail
Kutu|Louse|Lice
Semut|Ant
Lebah|Bee
Tawon|Wasp
Lalat|Fly
Nyamuk|Mosquito
Kupu-kupu|Kupu Kupu|Butterfly
Ngengat|Moth
Capung|Dragonfly
Belalang|Grasshopper
Belalang Sembah|Mantis
Jangkrik|Cricket
Kecoa|Kecoak|Cockroach
Kumbang|Beetle
Kepik|Ladybug
Rayap|Termite
Laba-laba|Laba Laba|Spider
Kalajengking|Scorpion
Kelabang|Lipan|Centipede
Kaki Seribu|Luing|Millipede
Cacing|Worm
Lintah|Leech
Ulat|Caterpillar
Kunang-kunang|Kunang Kunang|Firefly
Tonggeret|Garengpung|Cicada
Walang Sangit
Undur-undur|Undur Undur
Kutu Busuk|Bedbug
Tarantula
Kelomang|Hermit Crab
Teripang|Sea Cucumber
Bulu Babi|Sea Urchin
Karang|Coral
Anemon|Anemone`,

  buah: `Apel|Apple
Pisang|Banana
Jeruk|Orange
Jeruk Nipis|Lime
Lemon
Jeruk Bali|Pomelo
Mangga|Mango
Anggur|Grape
Semangka|Watermelon
Melon
Blewah|Cantaloupe
Pepaya|Papaya
Nanas|Nenas|Pineapple
Durian
Rambutan
Duku
Langsat
Kokosan
Manggis|Mangosteen
Salak|Snake Fruit
Sawo|Sapodilla
Jambu|Jambu Biji|Guava
Jambu Air|Water Apple
Jambu Bol
Jambu Mete|Mete|Cashew
Sirsak|Soursop
Srikaya|Sugar Apple
Nangka|Jackfruit
Cempedak
Belimbing|Star Fruit|Starfruit
Belimbing Wuluh
Kelengkeng|Lengkeng|Longan
Leci|Lychee|Litchi
Markisa|Passion Fruit
Alpukat|Avocado|Advokat
Kelapa|Coconut
Kurma|Date|Dates
Delima|Pomegranate
Stroberi|Strawberry|Arbei
Blueberry|Bluberi
Raspberry|Rasberi
Blackberry
Cranberry
Ceri|Cherry|Kersen|Talok
Kiwi
Pir|Pear
Persik|Peach
Plum|Prem
Aprikot|Apricot
Buah Naga|Naga|Dragon Fruit|Pitaya
Matoa
Kedondong
Kesemek|Persimmon
Ciplukan|Ceplukan
Kawista
Bisbul
Gandaria|Ramania
Kecapi|Sentul
Mundu
Menteng
Buah Merah
Mengkudu|Pace|Noni
Asam|Asem|Tamarind|Asam Jawa
Ara|Tin|Fig
Zaitun|Olive
Tomat|Tomato
Timun|Mentimun|Ketimun|Cucumber
Labu|Pumpkin
Terong Belanda|Tamarillo
Lobi-lobi|Lobi Lobi
Juwet|Jamblang|Duwet
Kenitu|Sawo Duren
Bacang|Embacang
Kweni|Kuweni
Kemang
Rukem
Namnam
Buni
Cermai|Ceremai
Sukun|Breadfruit
Kluwih
Jeruk Mandarin|Mandarin|Tangerine
Jeruk Purut|Kaffir Lime
Jeruk Sunkist|Sunkist
Jeruk Keprok
Grapefruit|Jeruk Grapefruit
Kismis|Raisin
Gooseberry
Nektarin|Nectarine
Quince
Lontar|Siwalan|Palmyra
Aren|Kolang-kaling|Kolang Kaling
Pala|Nutmeg
Mulberry|Murbei|Besaran
Kepel
Langsep
Durian Belanda
Nona
Carica`,
};
