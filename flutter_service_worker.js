'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';
const RESOURCES = {
  "version.json": "b999363efd0907aefb56cdad221b8c95",
"canvaskit/profiling/canvaskit.wasm": "371bc4e204443b0d5e774d64a046eb99",
"canvaskit/profiling/canvaskit.js": "c21852696bc1cc82e8894d851c01921a",
"canvaskit/canvaskit.wasm": "3de12d898ec208a5f31362cc00f09b9e",
"canvaskit/canvaskit.js": "97937cb4c2c2073c968525a3e08c86a3",
"index.html": "8b549aca66f3021e56cd315e7cc0771e",
"/": "8b549aca66f3021e56cd315e7cc0771e",
"flutter.js": "a85fcf6324d3c4d3ae3be1ae4931e9c5",
"main.dart.js": "25ad12356b9f113e22d0a56387959ab1",
"assets/assets/map/map_style.json": "d3eeead2b2c8837e0965ea26d5c611d3",
"assets/assets/map/fontaineTemp.json": "179e98a00890e73ec5ae4a346e5b430b",
"assets/assets/font/Jaldi-Regular.ttf": "806145c83b30cbc8d0e1c3f051799bd6",
"assets/assets/font/Jaldi-Bold.ttf": "a107cd8dbac3b5af29a9032fbea3f3c6",
"assets/assets/font/IBMPlexMono-Bold.ttf": "8d845e99f40a0312b2fa5456ec2715f4",
"assets/assets/font/IBMPlexMono-Regular.ttf": "ad8e1092caf681575136f0af4d864927",
"assets/assets/font/OpenSans-Bold.ttf": "8ff9b5735ccb338267f0034d83fe8214",
"assets/assets/font/OpenSans-Regular.ttf": "22ab03a6b890f2f142a137a38bf1d4ae",
"assets/assets/images/playstoreLogo.png": "bbe57399ccb0ab8f7ea5c88eca24dd92",
"assets/assets/images/NoWifiLarge.png": "c5fa55de7a60ad821aa57e774ac6ab5a",
"assets/assets/images/placeBlue.png": "733a09fdbccc708b05e033b7e816f287",
"assets/assets/images/NoWifi.png": "affa683e9ab00c3ec167c312783b414a",
"assets/assets/images/geoloc.png": "7c6cc7fccbdacc4fcad0673caf4b0931",
"assets/assets/images/logoMini.png": "97b53f2f85cab62a850bdd5201279efd",
"assets/assets/images/clusters/c66.png": "c8fd471c48a0569f345a13d01a9224c1",
"assets/assets/images/clusters/c29.png": "38b89c625f80cdb2ea90d51a77aceb08",
"assets/assets/images/clusters/c84.png": "63ad582d94ae5e0901e8c10236e5bc3e",
"assets/assets/images/clusters/c7.png": "21ff5a2e08bd18e81a45723c85b390e8",
"assets/assets/images/clusters/c94.png": "bd6191b9aeb38edf7978edbdc186524b",
"assets/assets/images/clusters/c72.png": "8e78c6e252c8ae124736f975379991c5",
"assets/assets/images/clusters/c60.png": "4160041798b9845401492bae9231a1c1",
"assets/assets/images/clusters/c79.png": "a76ae42f1fc4ddc16ac1e5f32fe1553b",
"assets/assets/images/clusters/c61.png": "c6986fc426762e625f9152c135ea25a5",
"assets/assets/images/clusters/c65.png": "dbc24f7913b7e0e0be522edd7d2cdcd0",
"assets/assets/images/clusters/c59.png": "c68efdc40886de942dda3632fb25562e",
"assets/assets/images/clusters/c37.png": "af6e373923919160cb2a014f51847797",
"assets/assets/images/clusters/c21.png": "163a2814b2845ef07fff8c3173c33dc0",
"assets/assets/images/clusters/c52.png": "e704f25bf31b851b088f3f756115590f",
"assets/assets/images/clusters/c96.png": "a3b3b95c1afd3c3c6810bf33f5f2764f",
"assets/assets/images/clusters/c95.png": "44dbcae7b900f73faa6d5a498885f25b",
"assets/assets/images/clusters/c76.png": "cae0f92704d62d76af295648c1376078",
"assets/assets/images/clusters/c63.png": "e49ea5ad777a320ba8cc05d021abbe35",
"assets/assets/images/clusters/c80.png": "e62b0c5709be46fb21b97870ec53d860",
"assets/assets/images/clusters/c18.png": "6b4f7d2006f168bf39503cc5d0e84837",
"assets/assets/images/clusters/c4.png": "06dfcfce1424f837aa8b20fcee14fb0e",
"assets/assets/images/clusters/c34.png": "ef29ac803c890f0031a8dc07f9459f14",
"assets/assets/images/clusters/c23.png": "7dd9c22c6123d993f1282209e0e0f52b",
"assets/assets/images/clusters/c43.png": "5c5355041af7a4b22db499bbbd08c880",
"assets/assets/images/clusters/c12.png": "ccaf055e7fe6009c7ea06a5331e3e333",
"assets/assets/images/clusters/c62.png": "38e15f396bf854daf376409a691759b9",
"assets/assets/images/clusters/c28.png": "fb4c5fc29dc8b72e4e7b64de85ecb10e",
"assets/assets/images/clusters/c50.png": "f011f1420159174230ac04dea2c36883",
"assets/assets/images/clusters/c20.png": "c04b7d4166b786179ae78442b845ecf4",
"assets/assets/images/clusters/c41.png": "5c2ee8ac8f5d161a3204974c9a715464",
"assets/assets/images/clusters/c16.png": "e3eec0eb08beb27fcd3ab825d98129b1",
"assets/assets/images/clusters/c74.png": "497d2d4ed9d57bb7e7e1ec2d9def24b8",
"assets/assets/images/clusters/c30.png": "2d5401e30658f3ea9383d661ce8e375e",
"assets/assets/images/clusters/c10.png": "1d5fe1661fc1f1e0c35e411ab0b6c434",
"assets/assets/images/clusters/c100more.png": "ca5d3318bbb2adae1a64c87df6aa57f4",
"assets/assets/images/clusters/c42.png": "c55fe2d9659c2b2df4645bb70814c7ef",
"assets/assets/images/clusters/c25.png": "5928c6cc1ab938ae9e222c0cf4a37344",
"assets/assets/images/clusters/c90.png": "3714af75e8a915b41bc3148c23df3683",
"assets/assets/images/clusters/c85.png": "7ecc62f074e8c22fb8e973a75bd1788c",
"assets/assets/images/clusters/c99.png": "20b281483acecc3747dce07381fa3013",
"assets/assets/images/clusters/c38.png": "35efb8eac75f90709d26fbfd0a01aabf",
"assets/assets/images/clusters/c6.png": "e9f8c27218a1356ff98e1e4ea8dc4a99",
"assets/assets/images/clusters/c69.png": "ebe23f79e40f0c923da431483990e54b",
"assets/assets/images/clusters/c56.png": "b85b13f0e9208bf03d94a74814857003",
"assets/assets/images/clusters/c86.png": "35e0bd0a6df6671aaca4773138e3e169",
"assets/assets/images/clusters/c39.png": "67f1efd5b06afac2ddea8292c74dd840",
"assets/assets/images/clusters/c40.png": "cfe1529b2dfc384a40fe6ae4bc9b69de",
"assets/assets/images/clusters/c51.png": "c6b9ac326cc18628839a4585dcadfb26",
"assets/assets/images/clusters/c88.png": "60b62d482d5dafcde488fcb461c69660",
"assets/assets/images/clusters/c15.png": "07ae5469c73256ceba1ceaf35fa7f6b9",
"assets/assets/images/clusters/c19.png": "21c4830888790a46afc50c5ff3dda335",
"assets/assets/images/clusters/c91.png": "6c618897d614c3c0d0161958e94a444b",
"assets/assets/images/clusters/c47.png": "ec46351a23bf86909707eb9d7572b332",
"assets/assets/images/clusters/c71.png": "ac349f7b0db179fff85f813987684330",
"assets/assets/images/clusters/c50more.png": "e471ffda03fcbe0e421b7ce4fe2ee12c",
"assets/assets/images/clusters/c36.png": "41f5300513742df224b37fe4caf56afe",
"assets/assets/images/clusters/c24.png": "a20507086b589de4050dee6556793e17",
"assets/assets/images/clusters/c68.png": "300149d5c2feb10977b33a7fc0158509",
"assets/assets/images/clusters/c81.png": "c026e0bf2bf8a036c4286b3c9e91332c",
"assets/assets/images/clusters/c31.png": "f6d1920e7cae15dbde2383f95acb2c71",
"assets/assets/images/clusters/c54.png": "dfb87e760111e65bea4e0b79f388d9d4",
"assets/assets/images/clusters/c97.png": "f2ff5d2383987f20b7c25f5a2c9054ee",
"assets/assets/images/clusters/c64.png": "1e3e3c824e251fcbd465c049bb3df319",
"assets/assets/images/clusters/c46.png": "d3922b0efb45add3936226a1ef830cb8",
"assets/assets/images/clusters/c75.png": "46d504b10de679dd7ed4a1b4cec2b889",
"assets/assets/images/clusters/c98.png": "b142caa18a29db800988e6a17978b34b",
"assets/assets/images/clusters/c73.png": "b050faa2992b2fde323a6edd7eb4133f",
"assets/assets/images/clusters/c8.png": "b59b149e30f74583c91afabc0e052e8c",
"assets/assets/images/clusters/c53.png": "230561e9e901190c16bc1ee16e793166",
"assets/assets/images/clusters/c17.png": "6c4995e035ae05ded722f5b69b389b43",
"assets/assets/images/clusters/c11.png": "1bc55b9a81659d823ce9cbcbe265a8a8",
"assets/assets/images/clusters/c9.png": "16b1ffad5878f5a0ae4fc19d652996f9",
"assets/assets/images/clusters/c83.png": "775d7dcd381466a5773c773aa122b3a6",
"assets/assets/images/clusters/c48.png": "22eb0765578fd43c58809211cac2952b",
"assets/assets/images/clusters/c5.png": "d35e59269ac477958ce4ddc0a48fc6bd",
"assets/assets/images/clusters/c3.png": "dde09f3cf35f2c57e7f65a81bf87f413",
"assets/assets/images/clusters/c32.png": "708b0bcac04f344f681fdf21822be261",
"assets/assets/images/clusters/c33.png": "cb8a55a891d8a45ab90578c564d1fc10",
"assets/assets/images/clusters/c87.png": "9a1706497c3689598ae7c2d63e4639a6",
"assets/assets/images/clusters/c45.png": "c05c3d0a79178617c8264843b11cf84d",
"assets/assets/images/clusters/c13.png": "08691df184ecd2e7f4f84af2ec2f338b",
"assets/assets/images/clusters/c55.png": "81a1957441fc6fc7c47e00be268d2a0b",
"assets/assets/images/clusters/c78.png": "99c98ed8021df9a6c68ab939c7596175",
"assets/assets/images/clusters/c2.png": "cbc1fc076c40dfb9c4b48d7f65dfdec8",
"assets/assets/images/clusters/c82.png": "0585ec8794a0251fb9fdb22c95497f78",
"assets/assets/images/clusters/c89.png": "6cb0ad3830cc96cff1e97ed991071e1f",
"assets/assets/images/clusters/c92.png": "c95d4ca071fa326c991e7fabea62005a",
"assets/assets/images/clusters/c27.png": "b9844a7cebc3d87df5a5c489cef6b2b5",
"assets/assets/images/clusters/c49.png": "ee87f89aabdabcd6894985e63ee4df16",
"assets/assets/images/clusters/c44.png": "3e7ac8ff1f63cab20bc068a7b8c7f9c0",
"assets/assets/images/clusters/c26.png": "ae796857d8591efb8906063d6256e4f6",
"assets/assets/images/clusters/c57.png": "c166b1f8faad4624e564b46380031089",
"assets/assets/images/clusters/c22.png": "ae76d7b468e0e27292bbd8881c9f5d2c",
"assets/assets/images/clusters/c58.png": "4ffd633e593e002750558811cd651cbc",
"assets/assets/images/clusters/c77.png": "fe653bf711898ef7b089983739c02350",
"assets/assets/images/clusters/c93.png": "004754c8c77fa48de4c03fa4a8d25efb",
"assets/assets/images/clusters/c67.png": "35643f3f21b82e8fa4887050c877efd4",
"assets/assets/images/clusters/c70.png": "173ec09869b99c7c72afe021810793b0",
"assets/assets/images/clusters/c14.png": "abacd1e60f92d39c62303b097d98c330",
"assets/assets/images/clusters/c35.png": "6761a1886227442599d18d4703de426e",
"assets/assets/images/placeGreen.png": "25ab5463a93a8a9f0a01df8e8764e731",
"assets/assets/images/placeRed.png": "0623987daa5f578771f6f239fe082187",
"assets/assets/images/placeYellow.png": "5c62adc270cd9e2d01eacb016350f8bf",
"assets/assets/images/GooglePlayLogo.png": "af99013c44c2d227a61366d63a5c096a",
"assets/assets/images/logo.png": "a6ca7548907c99e68c0f9ea26b14ea04",
"assets/assets/translations/fr.json": "640c1c6044b8b1886e46ad7fb5f6f7e8",
"assets/assets/translations/en.json": "40c786ecfee35f6746e0f4fc8e567c87",
"assets/packages/flutter_icons/fonts/MaterialCommunityIcons.ttf": "3c851d60ad5ef3f2fe43ebd263490d78",
"assets/packages/flutter_icons/fonts/FontAwesome5_Solid.ttf": "b70cea0339374107969eb53e5b1f603f",
"assets/packages/flutter_icons/fonts/FontAwesome5_Regular.ttf": "f6c6f6c8cb7784254ad00056f6fbd74e",
"assets/packages/flutter_icons/fonts/MaterialIcons.ttf": "a37b0c01c0baf1888ca812cc0508f6e2",
"assets/packages/flutter_icons/fonts/weathericons.ttf": "4618f0de2a818e7ad3fe880e0b74d04a",
"assets/packages/flutter_icons/fonts/SimpleLineIcons.ttf": "d2285965fe34b05465047401b8595dd0",
"assets/packages/flutter_icons/fonts/EvilIcons.ttf": "140c53a7643ea949007aa9a282153849",
"assets/packages/flutter_icons/fonts/Feather.ttf": "6beba7e6834963f7f171d3bdd075c915",
"assets/packages/flutter_icons/fonts/Zocial.ttf": "5cdf883b18a5651a29a4d1ef276d2457",
"assets/packages/flutter_icons/fonts/AntDesign.ttf": "3a2ba31570920eeb9b1d217cabe58315",
"assets/packages/flutter_icons/fonts/Ionicons.ttf": "b2e0fc821c6886fb3940f85a3320003e",
"assets/packages/flutter_icons/fonts/Octicons.ttf": "73b8cff012825060b308d2162f31dbb2",
"assets/packages/flutter_icons/fonts/FontAwesome.ttf": "b06871f281fee6b241d60582ae9369b9",
"assets/packages/flutter_icons/fonts/Entypo.ttf": "744ce60078c17d86006dd0edabcd59a7",
"assets/packages/flutter_icons/fonts/FontAwesome5_Brands.ttf": "c39278f7abfc798a241551194f55e29f",
"assets/packages/flutter_icons/fonts/Foundation.ttf": "e20945d7c929279ef7a6f1db184a4470",
"assets/packages/wakelock_web/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/packages/easy_localization/i18n/en.json": "5f5fda8715e8bf5116f77f469c5cf493",
"assets/packages/easy_localization/i18n/ar-DZ.json": "acc0a8eebb2fcee312764600f7cc41ec",
"assets/packages/easy_localization/i18n/en-US.json": "5f5fda8715e8bf5116f77f469c5cf493",
"assets/packages/easy_localization/i18n/ar.json": "acc0a8eebb2fcee312764600f7cc41ec",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Script-Regular.ttf": "55d2dcd4778875a53ff09320a85a5296",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Bold.ttf": "9eef86c1f9efa78ab93d41a0551948f7",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Fraktur-Bold.ttf": "46b41c4de7a936d099575185a94855c4",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size3-Regular.ttf": "e87212c26bb86c21eb028aba2ac53ec3",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Italic.ttf": "ac3b1882325add4f148f05db8cafd401",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Math-BoldItalic.ttf": "946a26954ab7fbd7ea78df07795a6cbc",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Caligraphic-Bold.ttf": "a9c8e437146ef63fcd6fae7cf65ca859",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_AMS-Regular.ttf": "657a5353a553777e270827bd1630e467",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size1-Regular.ttf": "1e6a3368d660edc3a2fbbe72edfeaa85",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Typewriter-Regular.ttf": "87f56927f1ba726ce0591955c8b3b42d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size4-Regular.ttf": "85554307b465da7eb785fd3ce52ad282",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Math-Italic.ttf": "a7732ecb5840a15be39e1eda377bc21d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Caligraphic-Regular.ttf": "7ec92adfa4fe03eb8e9bfb60813df1fa",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Italic.ttf": "d89b80e7bdd57d238eeaa80ed9a1013a",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Regular.ttf": "b5f967ed9e4933f1c3165a12fe3436df",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-BoldItalic.ttf": "e3c361ea8d1c215805439ce0941a1c8d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size2-Regular.ttf": "959972785387fe35f7d47dbfb0385bc4",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Fraktur-Regular.ttf": "dede6f2c7dad4402fa205644391b3a94",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Regular.ttf": "5a5766c715ee765aa1398997643f1589",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Bold.ttf": "ad0a28f28f736cf4c121bcb0e719b88a",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "6d342eb68f170c97609e9da345464e5e",
"assets/AssetManifest.json": "89b517226f21f9190c1c1206d35c3f9f",
"assets/FontManifest.json": "e3c6e4a2c308d19d7bc6391e7acb932f",
"assets/NOTICES": "029b382a5238d008b745b41872e62170",
"assets/fonts/MaterialIcons-Regular.otf": "e7069dfd19b331be16bed984668fe080",
"favicon.png": "0cef635c5be5b9fd31c3765ee651e83a",
"icons/Icon-192.png": "4bb66470f4acfa5f8715b7b8138fd4c2",
"icons/Icon-maskable-512.png": "467ae57a98484e04a20e254855102370",
"icons/Icon-maskable-192.png": "4bb66470f4acfa5f8715b7b8138fd4c2",
"icons/Icon-512.png": "467ae57a98484e04a20e254855102370",
"manifest.json": "d35ef29670cd3c52afbd5fe42e25b835"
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
