/* Service worker — Animations Physique-Chimie
   Pour publier une mise à jour : modifiez la galerie, puis augmentez VERSION ci-dessous. */
const VERSION = 'v2';
const CACHE = 'animations-pc-' + VERSION;
const PRECACHE = [
"./",
"index.html",
"manifest.webmanifest",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/maskable-512.png",
"icons/apple-touch-icon.png",
"icons/favicon-32.png",
"thumbs/05f0763a-110a-4ca4-82e1-3e1a5a67fb6d.webp",
"thumbs/0f82928b-421c-406b-a45f-f5801c7d60b9.webp",
"thumbs/146f0f19-9695-4c51-b2dd-cc491ebabfcf.webp",
"thumbs/15e4bc03-9917-4b01-a95f-df64b5b7e61b.webp",
"thumbs/1QramHR3DPPRnpDRGqQGRY.webp",
"thumbs/1dT21WSdCJ6UTa2KwkWwAt.webp",
"thumbs/2273ca1c-dd3c-46da-858b-09e96ec53fb5.webp",
"thumbs/247afa11-51ea-4840-b665-7e1b6032e400.webp",
"thumbs/2LR6oTMMKYw634wB6uVdqu.webp",
"thumbs/2adcb346-3517-4315-9d74-5c7cca6297b0.webp",
"thumbs/312f30f2-ab19-46a1-98bf-d8b458e22f3e.webp",
"thumbs/3FQNFQENMVvf2ZvNbYKjiK.webp",
"thumbs/3Wm5uBvq1Tc8cNRnwqJoiy.webp",
"thumbs/3ba7adf5-b277-465d-9d41-e0dc25cb5d22.webp",
"thumbs/3e7b3f46-6eb7-4b42-8124-a8cf3022948b.webp",
"thumbs/3whb3KqsL7HD9bBHNnsLTy.webp",
"thumbs/411847f3-cd96-456d-a72e-5deb20d9980f.webp",
"thumbs/4XHxSCmmVSnCqtjDXBkAmE.webp",
"thumbs/4c55khidNVBjmXHsx2N2TH.webp",
"thumbs/4q7CDgCEWcaoUhktefbQ6m.webp",
"thumbs/55f7be87-f458-4d72-aee5-22b9d36ea250.webp",
"thumbs/571BAPj9wXPQDpsNj4ebUA.webp",
"thumbs/5T1v9kPZrSbFKAoUKBkVW7.webp",
"thumbs/5WSV4LTbtrXLoRLVfdcXh3.webp",
"thumbs/5a96qVUSCyHdQUxxKK7vau.webp",
"thumbs/65b826c3-79d1-45e8-9a24-a39308126dcd.webp",
"thumbs/6Uk9fJDhNYaEso6uCsUjok.webp",
"thumbs/6brRWQjRdRKY9HYJy7Jvi2.webp",
"thumbs/6dc6e1df-937f-4a34-af5d-1bd1f670ce47.webp",
"thumbs/6f80ca3c-7fd2-4838-b194-477d7f308811.webp",
"thumbs/6npkvWfYTDPEuy2xuTTCdc.webp",
"thumbs/6qyPTmNpqvCf5pCZ7UTPHZ.webp",
"thumbs/7162e93d-6066-4fe8-bc71-1c2f782774b3.webp",
"thumbs/783c462c-b4b9-4730-bd39-53dd3b7533dc.webp",
"thumbs/7ZpPsfJyMzfHC57qYUsNnD.webp",
"thumbs/7a2ff654-13f2-477e-8d93-341500a19406.webp",
"thumbs/7b0446da-d642-464d-a51b-5b7d5f787ca0.webp",
"thumbs/7bssBGcHuSwE3GgTZJytoE.webp",
"thumbs/7dd5000a-ae70-4067-aa03-5a0e774a8e29.webp",
"thumbs/80c4528c-5968-423f-b8ee-1993face9440.webp",
"thumbs/81b2b36f-cf94-4bfa-9220-b052d07dcdfc.webp",
"thumbs/84RbM36n1AvbYKChh4CmfN.webp",
"thumbs/85afca54-b3dd-48ee-8960-d6f17bfe3a7a.webp",
"thumbs/8MHnBHsvcEMaVMhma3qoxn.webp",
"thumbs/8WVPu2N974hUhQ3PAQ8Enz.webp",
"thumbs/8aAC3VWSgSf337215RD8Z6.webp",
"thumbs/8d675f72-651a-4e86-8faa-2c33c29752e2.webp",
"thumbs/9009c795-3cae-4c38-a130-481b29451d31.webp",
"thumbs/92jx54Km47QLsRoZhmy35k.webp",
"thumbs/9gdVQexmkyGFFyu5ZwSYKq.webp",
"thumbs/APRYf3HdV33v5GM9cXVBHA.webp",
"thumbs/AbctWTNf8EG4A7UtaKvVXw.webp",
"thumbs/Azgjsd3QMoW48m58PodvM1.webp",
"thumbs/BdAbxEauF8xkeHKPdKxhZX.webp",
"thumbs/Bo3kCBbzQA8roZ75NdK6xT.webp",
"thumbs/Bsha6SvK4pBQBMr3J5bJ3z.webp",
"thumbs/C4sTdsovTt5uJ7xEPDMsop.webp",
"thumbs/CRLNVgPDrvN1rPVAQEtPST.webp",
"thumbs/CYEKA84VPHKTpKWBEYAtDL.webp",
"thumbs/CpaTV32q95WLjqeT7gASKd.webp",
"thumbs/DkdFPMBFXdt99L7vDXb6vJ.webp",
"thumbs/ED17MxZ17hy4FPzkPaLZZk.webp",
"thumbs/ENwyymYyhsuo6bDochjyjn.webp",
"thumbs/EauYtxcVPkHGyBf2pQXcq6.webp",
"thumbs/FvDuYm5k8RCjTpXSLgPLbu.webp",
"thumbs/Grb8CyT6QECas8BrWtZQt9.webp",
"thumbs/H8DRBcmZdBqPpdDkvomqqU.webp",
"thumbs/J5dYGMb6HTPXMawav3b34J.webp",
"thumbs/JEzmqVHvWu2n2CsExDmhMT.webp",
"thumbs/JQMwEti6uuDZWC2jmwVvRD.webp",
"thumbs/JbYoVJX5Dp3HAdS98XHffP.webp",
"thumbs/K96x1BqL7JKgBBoBwyf8HL.webp",
"thumbs/LXmTkGq78ctsHiw7Cc2a7k.webp",
"thumbs/LZe49AVW4v3wu3o6PnP8zi.webp",
"thumbs/LjFEXWPX8yPNT6d7HCf3hj.webp",
"thumbs/LuceWATtUurumTZMX4EEa5.webp",
"thumbs/MbqFRSHrA89S9df1DfZJJm.webp",
"thumbs/N271Gev16sYLV33ssxyDPy.webp",
"thumbs/NsNFL87ZiECnBGgy8f6SUF.webp",
"thumbs/P1sN4whf2eeRECnrg8tyE1.webp",
"thumbs/QCuNWMS2s6yPHfSs3RHEnZ.webp",
"thumbs/Qerak3htDJxuXbX6iQyW6f.webp",
"thumbs/QnPvpWViS1eGehowmcGSA5.webp",
"thumbs/RYhsTUoMbQvoxbWL3v6jvH.webp",
"thumbs/ResimatBpfMWVEaD4YB3jc.webp",
"thumbs/RpzNw1E7SyqGKXja8N1fz8.webp",
"thumbs/SApVuHhqNVF7UMhN7Xu6K3.webp",
"thumbs/SN1PXuaV64UNTQgmpj2vJb.webp",
"thumbs/SdfGtSYm88yYWWRpqHpf7W.webp",
"thumbs/SgYqGBQdjVLLLZgwfo3gSP.webp",
"thumbs/T5Mp7ZXkZPhotfjW1Jws4T.webp",
"thumbs/TEeBYRs367rNKnVS5nfZqs.webp",
"thumbs/TzXr8fzxMy4eDSAkXtNTM7.webp",
"thumbs/UBSCCjQTgjbM5NN74p4VsG.webp",
"thumbs/UnW8uXSjsTsxu9GbxumMTd.webp",
"thumbs/UyiRy2tdrJ3k1u8Bff8mnX.webp",
"thumbs/VVgEWC4MmFm4yknRpRcaYj.webp",
"thumbs/VkgG2JekqsTNUSosVzHTXo.webp",
"thumbs/Vs6KExUWX8gGmuEDSz7RWr.webp",
"thumbs/WJoktArBbFxjWqZNM6SGDf.webp",
"thumbs/WU8GZjYi1xirXanX9STJqr.webp",
"thumbs/WjmU5wKx2gDm2v16AFgXbg.webp",
"thumbs/X1XQMCNnDcFnSfLiATLY2N.webp",
"thumbs/X5kqk5N3omBbSMdZ4KKDsT.webp",
"thumbs/XCDotLqRwkKFJwbYVKLpuu.webp",
"thumbs/XFpWrag4TktL86Ue2txYPq.webp",
"thumbs/YAQ8G3MiAiNmco6CEMJmuh.webp",
"thumbs/a11d6163-54ae-4d86-b910-c1113dc64468.webp",
"thumbs/a2ab17db-293b-42a4-b11c-821c56b08993.webp",
"thumbs/a63ab7c2-aaf8-4c30-adad-3fc8751cafc1.webp",
"thumbs/a8bc3a8c-dd04-4284-898a-22b91ea1d777.webp",
"thumbs/a9691b0a-d09b-422c-b343-b2acc8a125d3.webp",
"thumbs/c339a3db-060c-4680-8805-cbff37b9909a.webp",
"thumbs/c4f84c43-039c-48bf-96d8-17ac7f741873.webp",
"thumbs/c4f9ea30-f121-405b-833b-b2c1707852e3.webp",
"thumbs/c6b1806c-5129-48fa-b5ac-cae6d62b6d55.webp",
"thumbs/c7c4284e-3c70-46c3-8bf5-c36eafbe413e.webp",
"thumbs/c8a1fe09-82f2-4717-97b7-9bd1dd068bba.webp",
"thumbs/cd1b8c7b-0108-4bbb-9f27-655a8f71019a.webp",
"thumbs/d599ea86-8ce5-4e5f-bfd4-1283ee09800f.webp",
"thumbs/d6eb916f-3107-4e08-9fff-22498ad833d6.webp",
"thumbs/d94000e9-4c6a-41e4-8414-d924c0929de4.webp",
"thumbs/ef31be81-71d9-471a-9893-ce41cb94de67.webp",
"thumbs/f355c378-18b5-42f3-999f-61687a32498c.webp",
"thumbs/fedb899d-9502-493b-a279-2597714fa6f5.webp"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('animations-pc-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Page : réseau d'abord (pour avoir la dernière version), cache si hors ligne
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  // Polices Google : servies depuis le cache, rafraîchies en arrière-plan
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  // Fichiers du site (vignettes, icônes) : cache d'abord
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
  }
});
