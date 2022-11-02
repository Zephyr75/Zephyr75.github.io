'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';
const RESOURCES = {
  "assets/AssetManifest.json": "fbcdd99c4a3bff2dd898d46f689209e5",
"assets/FontManifest.json": "7aaf3996738086bbd796613e14ef9e45",
"assets/fonts/MaterialIcons-Regular.otf": "95db9098c58fd6db106f1116bae85a0b",
"assets/images/affiche.jpg": "e8bf296fb74aaaa9c91e6e1177cebb1c",
"assets/images/arrow.png": "ae0319c74a5f20cf4e65c5f7f757e7bf",
"assets/images/english.png": "51eb82df7e9c39d317cf1643c4d58806",
"assets/images/epfl.jpeg": "90f1432181fc1ec8099bfbcfcb6893b3",
"assets/images/flipclock/0_0.png": "26ad767944781f2713816118a5615494",
"assets/images/flipclock/0_1.png": "2a8e857d066d40f8df4c141830503d58",
"assets/images/flipclock/0_2.png": "6e131a80bcbf150d2a0aaf70e62f4586",
"assets/images/flipclock/0_3.png": "5c81bbfbcb9bc0e517065de394aa8822",
"assets/images/flipclock/0_4.png": "0ca2718eb85b4d75c71562174ee74bac",
"assets/images/flipclock/0_5.png": "e3c10eb45935658cbe1efea96e95df70",
"assets/images/flipclock/0_6.png": "721b23a6e3c04229b7b7cb66bd2ed498",
"assets/images/flipclock/0_7.png": "038c88719abf1581f150c07413531cc1",
"assets/images/flipclock/0_8.png": "246f1a946b1420f7f96322a3c568bcd5",
"assets/images/flipclock/0_9.png": "8e8283b3f2a17a537c27367ad8f66247",
"assets/images/flipclock/1_0.png": "363b379a9a84f45de479941ca4093bff",
"assets/images/flipclock/1_1.png": "e520ee616048db4d3700315d70d5fb04",
"assets/images/flipclock/1_2.png": "df99205e315f0325f117b972925c826f",
"assets/images/flipclock/1_3.png": "9452f95f0b279d2e40689ac9d53982e9",
"assets/images/flipclock/1_4.png": "c0a0e2e3ada621c605de01c7e4cc3434",
"assets/images/flipclock/1_5.png": "56dd7a8870e4317ab1b1927e9fc5b45e",
"assets/images/flipclock/1_6.png": "cb3bc68963892317409f71f80cc16430",
"assets/images/flipclock/1_7.png": "f2bce265b458a02c657c4e2d0be9f0c0",
"assets/images/flipclock/1_8.png": "30deb8a6a13195436b85c9d7c505bcef",
"assets/images/flipclock/1_9.png": "ecc8a3eb91bee367ffef4ce8e9307693",
"assets/images/flipclock/2_0.png": "817e9e36e24c296373df4d76293282d1",
"assets/images/flipclock/2_1.png": "6678d4a1dec82f64ec4d46ef1f3da707",
"assets/images/flipclock/2_2.png": "d51bf51bab61975ddb03c509e33ec474",
"assets/images/flipclock/2_3.png": "102f77d12efd9c965e8ab21b59205c54",
"assets/images/flipclock/2_4.png": "d80ac46c6b2ce1ef5c0725201abe640a",
"assets/images/flipclock/2_5.png": "05b44f804ee7496bff7a017af1c9272a",
"assets/images/flipclock/2_6.png": "9ad95e98dd0773c66004d6db72d6c8af",
"assets/images/flipclock/2_7.png": "5be9de2c9f9e655a9ec2cd4e9f301a64",
"assets/images/flipclock/2_8.png": "5d84a7968e4cae0f70f3f30ec3b21d2a",
"assets/images/flipclock/2_9.png": "1beaf9af6c98ed18d6bda365c82cee5c",
"assets/images/flipclock/3_0.png": "54d03a2ee0be2fa8056fb6c58b2d36aa",
"assets/images/flipclock/3_1.png": "0baf7b4b068a376d6b8d2b78e2065ee2",
"assets/images/flipclock/3_2.png": "8c32f0e2b37852bc6126ba94d507a24e",
"assets/images/flipclock/3_3.png": "802750a35a4decd75aff1e0ea5f3d50a",
"assets/images/flipclock/3_4.png": "21f72ee53c52ec779a0049aee9867853",
"assets/images/flipclock/3_5.png": "22446f928dbccf750aec0a102523c697",
"assets/images/flipclock/3_6.png": "9e0a36f97c757a9a347964b563e50194",
"assets/images/flipclock/3_7.png": "bddf3ff0730595729fa0c467efb96e69",
"assets/images/flipclock/3_8.png": "a4eceee2bfeaea660be2f3be3db8493a",
"assets/images/flipclock/3_9.png": "d90712d4df8ab5bb5c703e3db4eb0292",
"assets/images/flipclock/4_0.png": "432205725a7e531f3b48fa57a1c9e891",
"assets/images/flipclock/4_1.png": "76998cb524cbd8181a37bc592b769d76",
"assets/images/flipclock/4_2.png": "b44ddad0650ce0d2a5fd462c9f2ac022",
"assets/images/flipclock/4_3.png": "07b2e75d4ac38e02c861fdfa225bdaf6",
"assets/images/flipclock/4_4.png": "d7c0d74af24839df58df2eb472eeae5d",
"assets/images/flipclock/4_5.png": "4b4c834b22dc847edf44c580e3778f0f",
"assets/images/flipclock/4_6.png": "5f564686f07013a14e0e3da5c02bf727",
"assets/images/flipclock/4_7.png": "c83ee3d153c885ce01d9d53af179168f",
"assets/images/flipclock/4_8.png": "b07b0fdf801d3b523f619ce1c04d80da",
"assets/images/flipclock/4_9.png": "c0ed852fb0f76b873e25e5859c4d9437",
"assets/images/flipclock/5_0.png": "2eeef5cddae1ba159994c63dc97e12f8",
"assets/images/flipclock/5_1.png": "d11a439f67b587f6c1d49293bc9c0f4b",
"assets/images/flipclock/5_2.png": "14d7f4fe2f67b0de2e170f321c6b21da",
"assets/images/flipclock/5_3.png": "74161d0b161e8d91f02b21d8dc49884d",
"assets/images/flipclock/5_4.png": "afdd13d69db91607618984c793c7a97e",
"assets/images/flipclock/5_5.png": "e5185e35816d01717f53b2cc2a7f194b",
"assets/images/flipclock/5_6.png": "55b0cf2eb7adcc1483a5b7cb3303af75",
"assets/images/flipclock/5_7.png": "124b35f839dbea4a84c5d21bb38c873d",
"assets/images/flipclock/5_8.png": "4ba803da0826d75a6e011ca86a1184d5",
"assets/images/flipclock/5_9.png": "ab81693e616ff279dc4107ef11779f56",
"assets/images/flipclock/6_0.png": "06fdf6f046075c0411d8dd8baadf9d4c",
"assets/images/flipclock/6_1.png": "a06af40acf1afd47aa05f2c18d3a6a40",
"assets/images/flipclock/6_2.png": "3ae1f68719d78018b1029b51be04ac3d",
"assets/images/flipclock/6_3.png": "56b5160d397352ba747b47c719f6865a",
"assets/images/flipclock/6_4.png": "a9de30edf5601a3c858d1710d8dabee5",
"assets/images/flipclock/6_5.png": "dc8e383d2d09414c905eadb403157492",
"assets/images/flipclock/6_6.png": "0d0e2f05be090a669ce2e2db8c0fb044",
"assets/images/flipclock/6_7.png": "1e0d0285173f66e0217f569c7bb7e650",
"assets/images/flipclock/6_8.png": "143c4a576207c4f76abe5c8ca3b51ed1",
"assets/images/flipclock/6_9.png": "b2e82a0753c054b20d6636cd6108cebf",
"assets/images/flipclock/7_0.png": "b7deca60b3d9a7e1cefe6f7c08d3797b",
"assets/images/flipclock/7_1.png": "92adacaf4c680a3285771fc023adb446",
"assets/images/flipclock/7_2.png": "c525ae71ca080e12ff09b6c01aa135b2",
"assets/images/flipclock/7_3.png": "e306d5d15790c0038af86798844b9d7b",
"assets/images/flipclock/7_4.png": "b148d38f920067fa0617f47ddedd0d0b",
"assets/images/flipclock/7_5.png": "fdef717d3eae651cdde2d036084c756a",
"assets/images/flipclock/7_6.png": "fb8e20a1229fc726d2b43e4986baf36f",
"assets/images/flipclock/7_7.png": "57ec5f48c2984cbb03a79837dea7d9ba",
"assets/images/flipclock/7_8.png": "0c503a9c08c12ba0082eadb1c255e4df",
"assets/images/flipclock/7_9.png": "815dffe8f5fcbecaff4464203d1273f9",
"assets/images/flipclock/8_0.png": "7b208eefdda5bf056007d3926d4c2344",
"assets/images/flipclock/8_1.png": "34112fc2ae58399ed9d9a487f8218ee2",
"assets/images/flipclock/8_2.png": "56046d1ffea71088f2cc35cb143db3a6",
"assets/images/flipclock/8_3.png": "ff81a565bbe33e1dc24ba68931f9f7e3",
"assets/images/flipclock/8_4.png": "28e0ea39534d74b3bf767a59506165ff",
"assets/images/flipclock/8_5.png": "76e140f1fed3b97e6a91a79f92322219",
"assets/images/flipclock/8_6.png": "268a0dcc56130c14fe7a7352740291ae",
"assets/images/flipclock/8_7.png": "c4fffc5fa00a5964740f16dbab22f1a6",
"assets/images/flipclock/8_8.png": "948ee2ae0c5deed4a1476bcd2f92eea3",
"assets/images/flipclock/8_9.png": "e70d99514d027ad48878c709ab2083f1",
"assets/images/flipclock/9_0.png": "d2a5d2209877f113df2a7d2e66840e97",
"assets/images/flipclock/9_1.png": "47579d9adec97a44f3a0441d5d6975cf",
"assets/images/flipclock/9_2.png": "6c7dc67fea41605bdb71f9d15286ee81",
"assets/images/flipclock/9_3.png": "3422f93c54683f004d796ce22e078499",
"assets/images/flipclock/9_4.png": "d955e597acfac942e233c5d5586cda43",
"assets/images/flipclock/9_5.png": "9c064b6455c6ec552ae4ddee21496f94",
"assets/images/flipclock/9_6.png": "2ab357fac8ea73f53bdd1d07ecad9c60",
"assets/images/flipclock/9_7.png": "2236ed88196af7fc4f188fc3dd8d7c14",
"assets/images/flipclock/9_8.png": "65ae06c6d663b9b2580c10c22d34ccbb",
"assets/images/flipclock/9_9.png": "5ee192555eb75d77ef7f8ff156bc8901",
"assets/images/flipclock/empty.png": "722237f69e19dd6d555644edb3bf2d44",
"assets/images/flipclock/result_0.png": "2dd21414adb3b7b9be5a2effbaeb85ef",
"assets/images/flipclock/result_1.png": "eed964aa9d30f1ecda9c7d8214bf7a29",
"assets/images/flipclock/result_10.png": "4681e2cebf4b772b96576566ba919a88",
"assets/images/flipclock/result_100.png": "ef3da7dad087a428afe05fbe79a491f9",
"assets/images/flipclock/result_101.png": "6d9f9bee81d70f75867aca83c7c67d20",
"assets/images/flipclock/result_102.png": "0991a8930b9fd16034ea9f85a950a050",
"assets/images/flipclock/result_103.png": "ffa5854215ca7be8245416b05248b9f4",
"assets/images/flipclock/result_104.png": "9a1c14cde19587834434fff8b6d8771a",
"assets/images/flipclock/result_105.png": "23cb3e617508724d3ac10b5c455d2111",
"assets/images/flipclock/result_106.png": "a453730cde651c465a664b6d662117dd",
"assets/images/flipclock/result_107.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_108.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_109.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_11.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_110.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_111.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_112.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_113.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_114.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_115.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_116.png": "940b384c166a4b56975c56b4f64a511d",
"assets/images/flipclock/result_117.png": "e485e9b47cca6db198a8a310ad2a7384",
"assets/images/flipclock/result_118.png": "8bf17f89524323d936c5a0ce9a98f7b8",
"assets/images/flipclock/result_119.png": "9ea4028d7921f9da9dd0f426d247cde1",
"assets/images/flipclock/result_12.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_120.png": "fa20dfedc48b5000051dc461929473e4",
"assets/images/flipclock/result_121.png": "d9b4675d68900874e7dd8d0f469194e4",
"assets/images/flipclock/result_122.png": "b354bb4c9dc803461454402d48381671",
"assets/images/flipclock/result_123.png": "4353b5c250bd41437b5584cb6d8c2740",
"assets/images/flipclock/result_124.png": "13e5ec12f1095f98a60d177be925fcc7",
"assets/images/flipclock/result_125.png": "235ee47097f45f8f9c62e63e52e07057",
"assets/images/flipclock/result_126.png": "eeabefb59788f27dbc5ecc0c6c0f0fd3",
"assets/images/flipclock/result_127.png": "859282c08c2ebc2380dd20dcf64cd376",
"assets/images/flipclock/result_128.png": "20123c698318a1abbe7e9de037015058",
"assets/images/flipclock/result_129.png": "681766499df68f4d6957314490d9ee69",
"assets/images/flipclock/result_13.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_130.png": "515088b7d21fcd89a8f3038c7311ac20",
"assets/images/flipclock/result_131.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_132.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_133.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_134.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_135.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_136.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_137.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_138.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_139.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_14.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_140.png": "17c952ea010d616411903fe979d59594",
"assets/images/flipclock/result_141.png": "490d9a4a99a562b461b31d9dafb3da38",
"assets/images/flipclock/result_142.png": "8b31eea626743052f53fc6b5c4604265",
"assets/images/flipclock/result_143.png": "0e94c914c38f122a83154000a71f941c",
"assets/images/flipclock/result_144.png": "988f5893d4029d4399d2d1d2f25c983d",
"assets/images/flipclock/result_145.png": "0eced716c9284ab53a5238867144c7b6",
"assets/images/flipclock/result_146.png": "0cdde7c20c22e0d4d0168ecfc881fcba",
"assets/images/flipclock/result_147.png": "23983511cc8e636d91652a364c295266",
"assets/images/flipclock/result_148.png": "515552bf43538c5504af19bb2af4299d",
"assets/images/flipclock/result_149.png": "20614b3ba6e1e516f6d26750d0e2c991",
"assets/images/flipclock/result_15.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_150.png": "15d4256c9b97b51afed384d1941d739f",
"assets/images/flipclock/result_151.png": "7073d4fa096f5d940288527d65398df7",
"assets/images/flipclock/result_152.png": "466d70625366355139f3dff5922165b2",
"assets/images/flipclock/result_153.png": "c8e12f185881f526f152290dd67a00d4",
"assets/images/flipclock/result_154.png": "66c65e286f1072ab995a87cb17113836",
"assets/images/flipclock/result_155.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_156.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_157.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_158.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_159.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_16.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_160.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_161.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_162.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_163.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_164.png": "8bfb524b4fd71640eaef4f64725c81f5",
"assets/images/flipclock/result_165.png": "8880f67a761700a760d8d46f724bddfb",
"assets/images/flipclock/result_166.png": "35e7860179c02b94eca537c50442040b",
"assets/images/flipclock/result_167.png": "b46ad16bd1167283efe63f799602af45",
"assets/images/flipclock/result_168.png": "69311a160272ce22ae089264f4651ab3",
"assets/images/flipclock/result_169.png": "9ac33977115471a54d60ec914a8bbd8b",
"assets/images/flipclock/result_17.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_170.png": "e6786bf7d7e3623e5bc01a96cf378c14",
"assets/images/flipclock/result_171.png": "0d34948c24a4011acbe86257f790f00d",
"assets/images/flipclock/result_172.png": "b706f7ed49ef5aead5eebcf054f7e202",
"assets/images/flipclock/result_173.png": "8e138895efd44dcd26f9903b7a0e24e4",
"assets/images/flipclock/result_174.png": "92c73a6ec4f7e914288479477c398b0f",
"assets/images/flipclock/result_175.png": "93db3627f38e3b8e6cebc9f2cc5960e1",
"assets/images/flipclock/result_176.png": "d32e768c0343d41da6a2e312b3c95ecc",
"assets/images/flipclock/result_177.png": "15aaa43a144eb2bccec2fadb5e3f6972",
"assets/images/flipclock/result_178.png": "f68f3806e833f0cd73e6291750aba974",
"assets/images/flipclock/result_179.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_18.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_180.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_181.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_182.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_183.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_184.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_185.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_186.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_187.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_188.png": "1ea2536e67ccc5a1c46e9bc1a8ab2f5b",
"assets/images/flipclock/result_189.png": "29294080731a1f1836a4d2e06a568d45",
"assets/images/flipclock/result_19.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_190.png": "8c871c5ee26d205e7a4d9d1aecb8e066",
"assets/images/flipclock/result_191.png": "1b4e51e86a756144fab97c400a42a57b",
"assets/images/flipclock/result_192.png": "35a18f66b55b9c14087028efba3122bb",
"assets/images/flipclock/result_193.png": "a2ab1d66797e8582049ffe0aa9130341",
"assets/images/flipclock/result_194.png": "fe6a54928896eb339211d4dbecb1cec9",
"assets/images/flipclock/result_195.png": "7cc320a8dbabc0edaa245adc051af155",
"assets/images/flipclock/result_196.png": "4b26d6cf2aee7a9ca7c8a5495e2478cc",
"assets/images/flipclock/result_197.png": "6d66b8956f295a6b7f3583669e595ab6",
"assets/images/flipclock/result_198.png": "2a7af344bb758837628bba1de00fada9",
"assets/images/flipclock/result_199.png": "7b3d32a9f3fdf9ac4b8f4d7268b9c06b",
"assets/images/flipclock/result_2.png": "e763109fc42c6da112733e513999c359",
"assets/images/flipclock/result_20.png": "4590977386adc8f8d6dacb81006e3d96",
"assets/images/flipclock/result_200.png": "687ba536a9e08fc959a84b5bc0dba277",
"assets/images/flipclock/result_201.png": "c86388de93e4ecf6b706a80fe691dc26",
"assets/images/flipclock/result_202.png": "d437b5a7e0031a8780ec31fa4459870d",
"assets/images/flipclock/result_203.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_204.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_205.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_206.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_207.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_208.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_209.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_21.png": "204e6123d611320e6ba8ba092e763b68",
"assets/images/flipclock/result_210.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_211.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_212.png": "704bbc21cc56f6d70f2cb2a5b96e81b1",
"assets/images/flipclock/result_213.png": "1e75b95e82a6844dbd9937d560673ed9",
"assets/images/flipclock/result_214.png": "16d721cad28f918696780fe8d25cf631",
"assets/images/flipclock/result_215.png": "aab72d36ef1cd1c94d874e01a8aa9731",
"assets/images/flipclock/result_216.png": "159d86dd0e1e3424ce5c4a2d2eb1a6dd",
"assets/images/flipclock/result_217.png": "9045d8536b4d9ed9d38dc65ac2673ea0",
"assets/images/flipclock/result_218.png": "84e2434c46b3d7b1b11f9e8a396a8549",
"assets/images/flipclock/result_219.png": "a2b6d548c4bd09d881aa507ddc56b8d3",
"assets/images/flipclock/result_22.png": "af29c082047c646974b3ac1fad63ad49",
"assets/images/flipclock/result_220.png": "328fea9c6776eb3c1a116169df69ebfd",
"assets/images/flipclock/result_221.png": "8f4cf493c7fab59fb62c7729a8566efd",
"assets/images/flipclock/result_222.png": "22d0f5779b71066eb2cfb798a03e4bc8",
"assets/images/flipclock/result_223.png": "8c86eb16d6e26b0bc17426cf0bcad30a",
"assets/images/flipclock/result_224.png": "3bbb94e964d0a139d32a62f528af0ca5",
"assets/images/flipclock/result_225.png": "a4277da3b6e01dbc86ab233c6005aaa5",
"assets/images/flipclock/result_226.png": "acbd60158274da140942d7d2196f552f",
"assets/images/flipclock/result_227.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_228.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_229.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_23.png": "77b04da9eebe32627f21316520992425",
"assets/images/flipclock/result_230.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_231.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_232.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_233.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_234.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_235.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_236.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_237.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_238.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_239.png": "4c8a42bd44a9470f7228caa4e8378582",
"assets/images/flipclock/result_24.png": "ae9e7b52b7023a51871d582346d94115",
"assets/images/flipclock/result_25.png": "81f8ca784045506dd269c681836fc30a",
"assets/images/flipclock/result_26.png": "2034a9594cacd228caf96fd4cf4e4750",
"assets/images/flipclock/result_27.png": "4e102b167c2a1c0f50c67778b1266175",
"assets/images/flipclock/result_28.png": "56aa071606d6d7fc180e0905aba40d04",
"assets/images/flipclock/result_29.png": "e47f3158cc5737321d5cd69ad5414cae",
"assets/images/flipclock/result_3.png": "3106097b8fdc56deca53fceacf7a7f95",
"assets/images/flipclock/result_30.png": "962de290dab2eef8a843e662b54adcd2",
"assets/images/flipclock/result_31.png": "c6bb45bd0ae8b17c46bd3d12b9097a61",
"assets/images/flipclock/result_32.png": "be3cee672e82cf883e25d7c6a465275b",
"assets/images/flipclock/result_33.png": "6f63c76a43e4e9eda0e0cc323ec60806",
"assets/images/flipclock/result_34.png": "9fa8000e43d403a0e1c82e327a603c3c",
"assets/images/flipclock/result_35.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_36.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_37.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_38.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_39.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_4.png": "f27c1f89602dc6755a19ee866e0a9a2b",
"assets/images/flipclock/result_40.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_41.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_42.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_43.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_44.png": "a674789217187baf3c24bd91a9ffe711",
"assets/images/flipclock/result_45.png": "653c3498045be873707e3b810b3359fa",
"assets/images/flipclock/result_46.png": "cdb3d70c2f50f363837ef3321ace8a13",
"assets/images/flipclock/result_47.png": "70517385170af0383613c600433d7ab6",
"assets/images/flipclock/result_48.png": "95796bf30a86db84c5a26c44f783d2dd",
"assets/images/flipclock/result_49.png": "2129218222d14e978f7391e07fb5f932",
"assets/images/flipclock/result_5.png": "e7fe4a0588525965b98eefce9353a366",
"assets/images/flipclock/result_50.png": "c9569e16fbab2ab914e3dccff414efaa",
"assets/images/flipclock/result_51.png": "453014bd0f97c549c67d5c7612f7118c",
"assets/images/flipclock/result_52.png": "a9916a55cce0b039ce1ab5e9df8a5fd0",
"assets/images/flipclock/result_53.png": "631477898d2a51c7c3fa7a024a28e76d",
"assets/images/flipclock/result_54.png": "6557e54b45c48a106125d3f35da36a08",
"assets/images/flipclock/result_55.png": "b500bab0139d4334e0803ea3da2a616a",
"assets/images/flipclock/result_56.png": "f8735319a707761ab6bee5d5dde4da23",
"assets/images/flipclock/result_57.png": "882bf40ee26c4161ff4130ca611678e9",
"assets/images/flipclock/result_58.png": "628997cdf0b7a17c5ab7db1ed6b3e816",
"assets/images/flipclock/result_59.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_6.png": "d9c2efc346edc5525a29d371dfcdb1e8",
"assets/images/flipclock/result_60.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_61.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_62.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_63.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_64.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_65.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_66.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_67.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_68.png": "cea5bbf5a790f229c95fecf08d9bb1c1",
"assets/images/flipclock/result_69.png": "d3a2a386a1b0c2466f922378329e9f40",
"assets/images/flipclock/result_7.png": "59d17a54b234cb9fb0ebd27cf53cf52e",
"assets/images/flipclock/result_70.png": "b3a0e83ced73b7c637257678a982c141",
"assets/images/flipclock/result_71.png": "42c61bbc6ffbcfbc31fc2a0d58a5f76b",
"assets/images/flipclock/result_72.png": "ccfb97960c510eaa8582a122520badc9",
"assets/images/flipclock/result_73.png": "6043dcda372b45d34037df1009831212",
"assets/images/flipclock/result_74.png": "c36858fcde47184b856c463b4e97de4c",
"assets/images/flipclock/result_75.png": "3717d996e8a2b29ddfdd6f8259b522cc",
"assets/images/flipclock/result_76.png": "cd47e14762f0b63c7ebc166543962cef",
"assets/images/flipclock/result_77.png": "e74f3f51865614f89fa0b0d04848378b",
"assets/images/flipclock/result_78.png": "abb6106ea3cdd03e2ab48ae9292607d5",
"assets/images/flipclock/result_79.png": "5129f58086d948d72edd5084cf9e22d3",
"assets/images/flipclock/result_8.png": "b91cda30eb888d050869067c58fe6263",
"assets/images/flipclock/result_80.png": "1bab07e30307d4c7c68ba30d453abc52",
"assets/images/flipclock/result_81.png": "09102b107477708ed51602ca74333cf3",
"assets/images/flipclock/result_82.png": "f06fd0f7c6bfbc4c15a64469e87b2447",
"assets/images/flipclock/result_83.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_84.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_85.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_86.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_87.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_88.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_89.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_9.png": "c811d4897e34e798b963cc5d7f24ba59",
"assets/images/flipclock/result_90.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_91.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_92.png": "556e7f3abd5b13a18026774ae1831028",
"assets/images/flipclock/result_93.png": "f8f8124301cdf3f50fffe78c43564998",
"assets/images/flipclock/result_94.png": "9c566207c36962f234c8ce0a74b6aa83",
"assets/images/flipclock/result_95.png": "993276aae1e5d94b0ead88244bb6aa85",
"assets/images/flipclock/result_96.png": "34f8053f3ba4b588fb29d0c0a3dfe6a8",
"assets/images/flipclock/result_97.png": "b13b9a9f001eaaf872db94ddf9f9eda9",
"assets/images/flipclock/result_98.png": "263598517c58bd47b781bb4543017d7f",
"assets/images/flipclock/result_99.png": "2f4849e567bac99dc611a8ea86de81ef",
"assets/images/french.png": "fa71a573a261c6a9345f68fcd55b31be",
"assets/images/home.jpg": "c689c8e8563c53d49380f1396aa1353d",
"assets/images/home_background.jpg": "4cc3a1e93097778ee7f9f30bb9d752b7",
"assets/images/home_png.png": "f5125463b79a023ef59ea261ee50c909",
"assets/images/koy.jpg": "77aa6f97bc6e5acaa9b83bd0dba6c12b",
"assets/images/programme.png": "c7fe9185ce563900127892d186e7ab7c",
"assets/images/retro.jpg": "945291027d9205bbf7f350b6a786e218",
"assets/images/small1.png": "dffdb00b0d95041e76ba740e284e28db",
"assets/images/small2.png": "aacecede78f8ec5904ee1d03d29728f7",
"assets/images/small3.png": "bc1fab16b8df08c07a45ee66a1128712",
"assets/images/small4.png": "6c0c1a4770692476a82a19f26efe254d",
"assets/images/train.png": "c9dd92cefd5d9578ed6ea40493d691b0",
"assets/NOTICES": "74e96ba682b20df266a374d544d4da27",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "6d342eb68f170c97609e9da345464e5e",
"assets/packages/flutter_icons/fonts/AntDesign.ttf": "3a2ba31570920eeb9b1d217cabe58315",
"assets/packages/flutter_icons/fonts/Entypo.ttf": "744ce60078c17d86006dd0edabcd59a7",
"assets/packages/flutter_icons/fonts/EvilIcons.ttf": "140c53a7643ea949007aa9a282153849",
"assets/packages/flutter_icons/fonts/Feather.ttf": "6beba7e6834963f7f171d3bdd075c915",
"assets/packages/flutter_icons/fonts/FontAwesome.ttf": "b06871f281fee6b241d60582ae9369b9",
"assets/packages/flutter_icons/fonts/FontAwesome5_Brands.ttf": "c39278f7abfc798a241551194f55e29f",
"assets/packages/flutter_icons/fonts/FontAwesome5_Regular.ttf": "f6c6f6c8cb7784254ad00056f6fbd74e",
"assets/packages/flutter_icons/fonts/FontAwesome5_Solid.ttf": "b70cea0339374107969eb53e5b1f603f",
"assets/packages/flutter_icons/fonts/Foundation.ttf": "e20945d7c929279ef7a6f1db184a4470",
"assets/packages/flutter_icons/fonts/Ionicons.ttf": "b2e0fc821c6886fb3940f85a3320003e",
"assets/packages/flutter_icons/fonts/MaterialCommunityIcons.ttf": "3c851d60ad5ef3f2fe43ebd263490d78",
"assets/packages/flutter_icons/fonts/MaterialIcons.ttf": "a37b0c01c0baf1888ca812cc0508f6e2",
"assets/packages/flutter_icons/fonts/Octicons.ttf": "73b8cff012825060b308d2162f31dbb2",
"assets/packages/flutter_icons/fonts/SimpleLineIcons.ttf": "d2285965fe34b05465047401b8595dd0",
"assets/packages/flutter_icons/fonts/weathericons.ttf": "4618f0de2a818e7ad3fe880e0b74d04a",
"assets/packages/flutter_icons/fonts/Zocial.ttf": "5cdf883b18a5651a29a4d1ef276d2457",
"assets/packages/timezone/data/latest_all.tzf": "016df80452fa51f0f61403cd259f2366",
"assets/packages/youtube_player_iframe/assets/player.html": "3e1f3fad6eb85b36d87c8cf245306e0e",
"assets/shaders/ink_sparkle.frag": "6333b551ea27fd9d8e1271e92def26a9",
"canvaskit/canvaskit.js": "2bc454a691c631b07a9307ac4ca47797",
"canvaskit/canvaskit.wasm": "bf50631470eb967688cca13ee181af62",
"canvaskit/profiling/canvaskit.js": "38164e5a72bdad0faa4ce740c9b8e564",
"canvaskit/profiling/canvaskit.wasm": "95a45378b69e77af5ed2bc72b2209b94",
"favicon.png": "14d5372ae8b8c38f24d78c92657b1c05",
"favicon_2.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "f85e6fb278b0fd20c349186fb46ae36d",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "360d99822cba96dd47684fe730777aa1",
"/": "360d99822cba96dd47684fe730777aa1",
"main.dart.js": "383dc91b0c9caf8d0c9de1caee16c90c",
"manifest.json": "daa37f09f530bd4ba36b288ec61f6170",
"version.json": "445802ec1192a27dc8c53f6355e92713"
};

// The application shell files that are downloaded before a service worker can
// start.
const CORE = [
  "main.dart.js",
"index.html",
"assets/AssetManifest.json",
"assets/FontManifest.json"];
// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});

// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});

// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});

self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});

// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}

// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
