'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';
const RESOURCES = {
  "assets/AssetManifest.json": "fe03701f1370e364eada93c46b82d15c",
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
"assets/images/french.png": "fa71a573a261c6a9345f68fcd55b31be",
"assets/images/home.jpg": "7906d11f0dd398df2c0b611d531e839d",
"assets/images/home_background.jpg": "4cc3a1e93097778ee7f9f30bb9d752b7",
"assets/images/home_old.jpg": "c689c8e8563c53d49380f1396aa1353d",
"assets/images/home_png.png": "f5125463b79a023ef59ea261ee50c909",
"assets/images/koy.jpg": "77aa6f97bc6e5acaa9b83bd0dba6c12b",
"assets/images/programme.png": "c7fe9185ce563900127892d186e7ab7c",
"assets/images/retro.jpg": "945291027d9205bbf7f350b6a786e218",
"assets/images/small1.png": "dffdb00b0d95041e76ba740e284e28db",
"assets/images/small2.png": "aacecede78f8ec5904ee1d03d29728f7",
"assets/images/small3.png": "bc1fab16b8df08c07a45ee66a1128712",
"assets/images/small4.png": "6c0c1a4770692476a82a19f26efe254d",
"assets/images/train.png": "c9dd92cefd5d9578ed6ea40493d691b0",
"assets/NOTICES": "f533503a64db7d7f7ddd57a2a2f59ec7",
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
"index.html": "1f55e6293efcb3e200c3fd99459e11bd",
"/": "1f55e6293efcb3e200c3fd99459e11bd",
"main.dart.js": "3efd008051e1352ad2ef8a05922990ed",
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
