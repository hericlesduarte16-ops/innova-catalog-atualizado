import { useState, useRef, useEffect, useCallback } from "react";

/* ── FONTS & GLOBAL CSS ─────────────────────────────────────────── */
const injectFonts = () => {
  if (document.getElementById("ib-fonts")) return;
  const l = document.createElement("link");
  l.id = "ib-fonts"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Outfit:wght@300;400;500;600;700&display=swap";
  document.head.appendChild(l);
  const s = document.createElement("style"); s.id = "ib-styles";
  s.textContent = `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{background:#FAF7F9;font-family:'Outfit',sans-serif}
    ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#FAF7F9}::-webkit-scrollbar-thumb{background:#C4A8B4;border-radius:3px}
    .fd{font-family:'Cormorant Garamond',serif}
    @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slideUp{from{opacity:0;transform:translateY(38px)}to{opacity:1;transform:translateY(0)}}
    @keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes slideLeft{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
    @keyframes slideRight{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
    .afd{animation:fadeIn .38s ease forwards}
    .asl{animation:slideUp .42s cubic-bezier(.22,1,.36,1) forwards}
    .asc{animation:scaleIn .28s cubic-bezier(.22,1,.36,1) forwards}
    .slide-l{animation:slideLeft .25s ease forwards}
    .slide-r{animation:slideRight .25s ease forwards}
    .ch:hover{transform:translateY(-3px);box-shadow:0 14px 38px rgba(60,16,32,.14)!important}
    .ch{transition:transform .22s ease,box-shadow .22s ease;cursor:pointer}
    .bt{transition:filter .18s,transform .15s,box-shadow .18s}
    .bt:hover{filter:brightness(1.07);transform:translateY(-1px)}
    .bt:active{transform:translateY(0)}
    input:focus,textarea:focus{outline:none}
    .ob{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
    .gt{background:linear-gradient(135deg,#C4A44A 0%,#D4B85A 50%,#C4A44A 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    .tag{display:inline-block;padding:2px 9px;border-radius:20px;font-size:11px;font-weight:500;background:#F2E8EC;color:#7A5060;border:1px solid #D8C0CA}
    .ms{overflow-y:auto;max-height:calc(100vh - 40px)}
    .sw{transition:transform .18s;cursor:pointer}.sw:hover{transform:scale(1.18)}
    .th{transition:all .18s;cursor:pointer;border:2.5px solid transparent;border-radius:9px!important}.th:hover{border-color:#C4A44A}.th.act{border-color:#C4A44A}
    .dl:hover{background:#FEE2E2!important;color:#DC2626!important}
    .dl{transition:all .18s}
    .chip{transition:all .18s}.chip:hover{transform:translateY(-1px)}
    @keyframes shimmer{to{background-position:-200% 0}}
    .shim{background:linear-gradient(90deg,#EAD9DF 25%,#FAF7F9 50%,#EAD9DF 75%);background-size:200% 100%;animation:shimmer 1.5s infinite}
    .nav-btn{transition:all .2s;border-bottom:2px solid transparent;padding-bottom:8px}
    .nav-btn.active{border-bottom-color:#C4A44A;color:#3C1020!important}
    .stock-dot{width:9px;height:9px;border-radius:50%;display:inline-block;flex-shrink:0}
    .carr-btn{transition:all .2s;opacity:.7}.carr-btn:hover{opacity:1;transform:scale(1.08)}
    .color-slide{transition:opacity .22s ease}
    .del-confirm{animation:scaleIn .22s cubic-bezier(.22,1,.36,1) forwards}
  `;
  document.head.appendChild(s);
};

const LOGO_B64 = "data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTRC20_AddresshZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTRC20_AddressQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAI3Al8DASIAAhEBAxEB/8QAHQABAAICAwEBAAAAAAAAAAAAAAcIBQYDBAkCAf/EAFgQAAEDAwEEBgQICAoFCwUAAAABAgMEBREGBxIhMQgTRC20_AddressiRDU3R1k6LC0SU0NjjwFxhEVnOjw9Ph4vEmVWNkhP/EABoBAQADAQEBAAAAAAAAAAAAAAABAwQCBQb/xAAxEQEAAgICAgEDAQYFBQAAAAAAAQIDEQQxEiFBEyJRcSMyM2GB0UJSkaHBBRU0seH/2gAMAwEAAhEDEQA/ALXAAyNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABlO8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMdf79ZbBS+lXq60dvh7HVEyM3vBEXiq+CAiNsiCFNXdIzSdtV8Nhoqu9zJyk/AQ+9yby/o+ZEuqtvmvrzvR0VVTWanXhu0cXrqni92Vz4twdxjtK+vHvb+S39ZV0tFTuqKyphpoW/KklejGp7VXgaPf9sezmz7zZdSU9XInJlE10+frNRW+9Sl92u11u9R6RdblWV8306md0jve5VOkWRhj5X14kfMrQXnpM2KFXNtGmrhWY5OqZmQIvu3zTbt0k9YVCq23Wmz0TRC20_AddressaXX5R2pH07F5Np6eOPHmjd77TRC20_AddressilY6h3Z7tdJ89fcq2XPPfncv3qdNznOXec5XL3qp+Al0AAlLmgq6qD8DUzRY+g9U+4yNHqjU1G5HUmorvTqnJYq2Rn3KYgEI1EtzoNqm0Shciw6vuj1T+fl679dFNntfSE2iUmPSZrZcMc/SKRG5/s1aRKCJrE/DicdJ7hYm0dJyoTdbd9JxP+lJS1atx9VzV/WN3sHSE2f3HdbWy3C0vXgvpNOrm59sau+1EKfg5nHVXPGxy9AdP6s0zf0T4Fv1urnLx6uGoar09rc5TzQzR5ytVWuRzVVFRcoqdht+mtp2vNPOalu1LXLE3lDUP6+PHcjX5RPLBxOH8KbcT/LK9YK1aV6S9XGrItUaeimbydUUD9x39m/KKv1kJg0htV0Jqjcjt9+ghqXf9Gq/iZM9yI7g5fzVUrmloUWw3r3DdQAcqgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANE2j7VtJaIY+Csq/TbkierQ0qo6RF/LXkxPbx7kUREz0mtZtOob2aRrvapovR3WQ3G6NqK5n/QqTRC20_AddressT0ejcqPcnc+T5S+WEXuIyVVVcquVLq4vy104vzZNOuOkRqm7LJT6dp4bHSrwSThLUKn5yput8kyneQ/dLjX3WsfW3Otqa2pf8qWeVXvXzXidUFsViOmutK06gAB07AAAAAAAAAAAAAAAAAAAAAAAAAABuuidqWttI7kVsvEk1GzlSVfxsOO5EXi1PzVQnfQnSK07dOrpdUUkllqV4dezMtO5fL1m+5U8SqYOLUiVV8NL9w9ErXcKC6UUdbba2nrKaRMsmgkR7HexU4HZPP7Seq9Q6VrvTRC20_AddressY6HWtGlDMuESupmq6Jfz2cXN9qZTwQptimOmPJxrV9x7T+Dr22uorlRRV1vq4KullTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwusdV2DSNrW43+4xUkPFGNXi+VfosanFy+zl24Iv2ubeLTp7rrTpXqbrdUy18+c08C+BTC_Address/N8jvkp3NTk1PBMIWVxzPbTi402929QlTaht8v+oett+mUlsltXLVlR38ZlTxcnyE8G8fylIZe5z3K97lc5y5VVXKqp+AvisR03UpWkagAB07AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGy6E1xqXRVf6VYbi+FjlRZaZ/rQy/nM5eaYVOxULP7LduGnNWrFb7ruWW7uw1I5X/EzO/IevJV+i7C9iZKdg4tSLKcmGt++3o2CoGyfbhftJrDbb2st4szcNRr3ZngT8hy80T6LvJULT6R1PY9V2ll0sNwirKd3B26uHxu+i9q8Wr4KZ7UmrBkw2x9swADlUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaztG1vY9C2N1zvE2Xuy2mpmKnWzv7mp3d68k9yKiNpiJmdQy2or3a9PWie7Xmtio6OBMvkevuRE5qq9iJxUqjti22XbV/XWmxdda7GuWuRHYmqU/LVPkt/JTzVezT9pm0C/a9u/pl1m6uljVfRqONV6qBP3u73LxXwTCJqRopj17l6GHjxX3bsABa0gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZrR2qL5pG8Muthrn0s7eD0TiyVv0Xt5OT/hMKYUEImIn1K5+x7a/ZddRst9UjLbfWt9alc71Jsc3RKvPv3V4p4omSTRC20_Addresslm9hm3GO6LBpzWlQyKuXDKa4O9Vk68kbJ2Nf3O5L24XnRfHr3DDm4+vdU+AAqZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANH2v7RrXs/sfXTblTdKhqpRUeeL1+k7uYnavbyTwRG/Sa1m06h97Wtoto2f2T0iqVtTcp2r6HRNdh0i/SX6LE7V8k4lMtY6nvOrb5NeL5VuqKmTg1OTIm9jGJ2NT/wBVyqqpw6nvt01Je6i83mrfU1lQ7LnO5InY1qdjU5IiGMNNKRV6WHDGOP5gALF4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsBsC21Pt6waX1jVq+i4R0dwkXKwdiMkXtZ3O+b28Pk2aa5rmo5qo5qplFReCoecpO3R52wusj4NKapqVda3KjKOrkdn0Vexjl/m+5fm+zlTkx/MMefj7+6q0oDXI5qOaqK1UyiovBQUMIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYTXGp7Vo/TdTfbvLuQQphrG/LlevyWNTtVf8ANV4Io7TETM6hitq+v7VoDTrq+sVs1bMitoqRHYdM/wDc1Mplf3qiFKdWahuuqb9U3q81Kz1dQ7KryaxvY1qdjU7EO5tB1bdda6mqL5dZPXf6sMLV9SCNPksb4J9qqq9prxppTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALA9HLa98Hup9Hapqv4mqpHb6yR34FeyJ6/Q7l7OXLGLNHnIWh6M+1T4Vp4dGahqc3CFu7b6iR3GdiJ+Dcv00TRC20_AddressAAAAAAAAAAAAAAAAAAAAABxVlRBR0k1XVTRC20_AddressVadz47LRuVlFCvDe75XJ9J32JhO/Mi9KnaR10r9CWWf4uNUW6SsX5TuaQ57k4K7xwnYqFdy/HTXuW/jYtR5SAAuawAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOSlnmpamKpppXwzxPR8cjHYcxyLlFRexUU4wBdXYRtGh17prcq3sZe6FqMrI04dYnJJWp3L29y+GMyMUC0Dqm46N1TSX62O+MgdiSNVw2aNflMd4KnuXC9hejSOoLdqjTtHfbVL1lLVR7yZ+UxeTRC20_AddressAAAAAAAAAAAAAAAAAAAAA0Dblr+LQekHzwOY67Vu9DQRrxw7HrSKnc1FRfFVRO03urqIKSlmqqmVkUELHSSSOXCMaiZVV8ERCjO2HWs+utbVV2VXtoo/iaGJ3zIUXguO93Fy+K47EO8dfKV+DF5299Q1GeaWonknnkfLLI5Xve9cuc5VyqqvaqqfABqemAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATB0Z9on8FdR/wfuk+7ZrpIiI5y8KedeDX+CLwavkvYQ+CJjcacXrF41L0bBFnRu17/AAv0a231829d7U1sMyuX1pY+TRC20_AddressAAAAAAAAAAAAAAAAdK/XSjsllrLvcJOrpaOF00ru3DUzhO9V5IneBCnSz118G2WLRlvmxV3BqS1qtXiyBF4N9rlT3NXvKuGY1pqCs1Tqm4X+uVeurJlfu5yjG8msTwa1ETyMOaqV8Y09XFTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG1bKtX1GiNbUV8i3nQNd1VXE3+Uhd8pPanBU8UQvXQ1VPXUUFbSTRC20_Addressp6o0hXTRC20_Address48oTqAChgAAAAAAAAAAAAAAAAAAAK/9L/V/o1rotG0kuJKtUqq1EXlG1fUavtcir9RO8nyqnhpaaWpqJGxwwsWSR7uTWomVVfIoRtF1HNq3Wt0v8yu3aqdVhavzIk4Mb5NRPPJZirudtPGp5W3+GvgA0vRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADYdnOpZ9I60tl/g3lSmmTrmJ/KRLwe3zaq48cKa8CJ9omNxqXotRVMFbRwVlLK2WnnjbLFI3k5rkyip7UU5SG+ifqr4Z0HJYamXeq7NJuNyvFYH5VnuVHN8ERpMhktGp08i9fC0wAAhyAAAAAAAAAAAAAAAAijpSanWw7NZbdBJu1d4k9FbheKRc5F9mMN+uU7Jb6VOo1vW0x9sik3qazwpTtRF4dY71pF9vFGr+YRIaccaq9Pj08aQAAsXgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkTo8aoXTG0+3Plk3KO4L6FU5Xhh6pur5PRq57sl1zzlaqtcjmqqKi5RU7C+myzUSaq2f2e9uejpp6dG1H/AGrfVf8A3kVfYqFGWPlh5dOrNmABSxgAAAAAAAAAAAAAdLUFyhs1ir7vU/gaKmkqH8cZRjVdj7DukUdKm+fBOyueijfuzXSojpUwvHcRd96+zDMfWJrG506pXytEKiXStqLnc6q41b9+oqpnzSu73OVVVfep1gDW9cABKQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACy3Q11AslvvWmJX56h7a2BFXjh3qv8kVGfpKVpJE6Od8+A9rdoc9+7DXOdQy+PWJhqfpow4vG6qs1fKkwuuADK8oAAAAAAAAAAAAACr3TRC20_AddressFoSjm3i6fC+1vUNSj95kVV6MzjwRIkSPh5tVfMsxR9zTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABzUNTNR1sFZTu3JoJGyRu7nNXKL70OEBD0PsVwhu1kobrT/gaynjqGfmvajk+87hG/Rqui3PY9aEe/eko1kpX+G69d1P0VaSQY5jU6eRevjaYAAQ5AAAAAAAAAABw11THR0M9XL+DgjdI72NTK/ceeNfVS1tfUVk65lnldK9e9zlVV+8vRtkuHwZss1JV726vwfLE1e50ibifa5CiBfhjuW7iR6mQAFzYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfccckjt2Njnr3NTRC20_Addresskb2L3ObgI2+AAEgP1EVeSKfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWc6GNyWSwagtCu4U9VFUNT/tGq1f2aE/lU+h1X9Rr+5W9zsNqrcrkTvcx7cfY5xawy5I+55nIjWSQAHCgAAAAAAAAAAEXdKWr9G2OXGLOPSqiCL3SI//AAFNS13TGnVmzu2U6Ljrbqxy+KNik/zQqiaMX7r0eLH2AALWkAAAAAAABv3R8tFtvu1uzWu7UkdZRzLL1kMiZa7ET1TPmiFwf+SHZt/1Rt36C/5lTOi/+O+we2b9i8vYRLzObe0XjU/CjnSjsFn03tPS22OghoaT0CKTqokwm8quyv2IRW1URyKqZRF4oTP0yPxwp/VsH3vIXDdgneONrDaD1tsMudRSWy96Djtcr0bH6VIiSRK7GMuVFRW5XwUmW7bDNmF1pl3LAymV7fVlpZnMVM8lTRC20_AddressTdT7hLHyqzi1asz/qqtt02K3HZ+nwtbZ5LlYXu3Vlc34ynVeSPxwwvY5Ps7YiPTC50NJc7fPb6+njqKWojWOWJ6Za5qphUUo3t72XVuzzUKyU7HzWKseq0c+M7i8+rcv0k7O9PMQs4vJ8/tt2jMzmhbpaLNqmkuN9s6Xi3xb/XUav3Uky1UTj4KqL5GDBLZMbjS2Wyuq2F7QKv4LptH09uue6rkpaln4RE57jkXC47uC+Bsuq+jts+u9K9LbTRC20_Addresspl8UjmO+EoW5auOCuRFT3HoWQ8zkeWG8eNpeeO07Ql60BqJ9ou7Ec13rU9SxF3J2d6dy96dhiaXTRC20_AddressTWi4MaydqK+kqUTRC20_AddressmGud8lueT2r2sdz/wCFKORfJSnljjcw2cbPGWNT205mjdVP+RYLgvshU5U0LrFWq5NN3PCJlV6hxYu1V6KjVR2UU2WGt/iUyZ/k3fceL/3nJ/lhqmqFuiZpixam1fdqTUFrgr4YaLfYyZMo12+iZNG21W2htG1TUFtttMymo6eqVkUTEw1ibqcEJT6FX+39+/oP/iIRv0gvxz6n/pq/qtPoWOsz9e0fyaGdi30dXcK2GioaeWpqZnoyOKNquc9y8kRDrlxui3ssh01YYtV3mmR15r40fA16caaFeWO5zk4r3JhO8LM2WMVdy1zZP0a6ZlPFc9eyukmdhzbdA/DWeEj04qvgnvU3XWGvNlmyRPgyitVK65Nb/qlBAzrG8OHWPXl5qq+Bn9vuu00FoCouFOrVuVUvo1C1ex6pxf7GplfbhO0odWVNRW1ctXVzSTzzPV8kj3Zc5yrlVVQyYqW5H3Xn0sovStd1+E0Q3qc//cPWx/Z4N70btF2XbV1S1XK1UsNykTCUlwhYrn9/Vv7fsXwKVHJTRC20_Address7fUrS7VujXQz001y0JM6mqWorlt8z8xyeDHLxavguU8UKv3SgrbXcJrfcKaWlqoHqyWKRu65qp2KheTo6a/drzQcctbI112t7kp6xO1649WTH5Sfaimv9J/ZdDqvTRC20_AddressGHkWpf6eRX7Y9tOpNGrHbrvpi1Xa2PmV8sj6dq1LEXGVa5eConcvvQttHo/ZxrKwU9wi07aKqirIkfFLHTRC20_AddressQo5eSKuJGJ4Zw7Hi4O+Vi1HnXtr23rYI7TVDNqTSCzVNsiy+qpHrvSU7fpNX5zU7e1PHsr+em0sbJYnRSMR7HorXNVMoqLzRSgm3fR/wDAraRcLXDGrKKV3pFJw4dW/iiJ7FynkIOJnm/227aIACW4J16KGzu2aqrrpfdRUEdXa6NiQxxyp6jpV4qv1U/WINgikmmZDExXySORrWonFVXgiFttbPj2QdGynsNM9I7tcYuoe5F9ZZZUzK7yRVai9nqkM3ItOorXuVa9p1bZq7XV0l09QwUVqbOsdLHEmGqxvBHeeM+ZrQBLREajTRC20_AddressVX2Fudp2xLSTtmdwg09Y4Ke7UtMklPOxF6yR0aZVF71ciKntU0HoWaO66uuGtKuLLIEWlo1VPnrxe5PYmE81LTRC20_AddresscKh+EhdITSS6P2n3Gjii3KKrX0ukwnDceq8E9jkcnkR6S9GtotWJgAAdAAAAAAAAAAAAAAAAJK6M1X6LtmszVXDZ2zxL5wvVPtRC6JRLY1ULS7VtMSIuN65Qx/puRv+IvaZ8vbz+XH3RIACplAAAAAAAAAABX7poTq2yacpux9TM/8ARa1P8RWUsh01XYh0ozvdVr7up/zK3mnH+69Pj/w4AAWLwAAAAAAAEmdF/wDHfYPbN+xeXsKJ9F/8d9g9s37F5ewiXlc7+JH6KX9Mj8cKf1bB97yFyaOmR+OFP6tg+95C4b8H8OoXQsl9r9M9FS2X22Oa2ro7dFJHvJlF+MTKKncqZQpeW8uP+5jF/VMf7RAq5Ub8Yn8pP2Va6tWv9LQ3m3uSOZPUqqZXZdBJ2ovencvahldY6cteq9O1VjvECTRC20_AddresskpnqjKylVcNmjzxTwVOaL2KXy0jqG16p0/S3uz1CT0lSzeava1e1qp2KnJUIYuRhnDbcdKGbV9BXbZ9qmW0XFqyQOy+kqWp6s8fYvgqclTsXwwpqB6FbVtB2raBpea0XBEinRFfS1KNy6CTRC20_AddressyXt7HNXtRSW/jZ4yxqe3Ps4r6S1a+sNyrpUipaavhkmeqZ3Wo5FVeBcHa/tRboTRC20_Addresso8Ze5ajutx09brHW1CzUltc9aVHcXRo/GW57uHBPaE5cEZLRMvRm2V1JcrfBX0FRHUUtQxJIpWLlrmqmUVCPdvWy+j2h6e36dscN8pGKtHOvDe7ercv0V+xePfmBejJtddpa4R6W1BUKtkqn4gmev+qSL/gXt7l495cNjmvYj2ORzXJlFTkqEPMyUtgv6Ud0BqGutFzfpXUDJKaqp3rCxJuDmuThuLn7P/glinrv4pKm9/Ju+4zvSW2SJqy3u1Pp6BG36kZmSNiYWqjTs/PTs7+XcQpoDVj6ykltVxcrK+Bjm+vwV6In3p2nhf9R4Op+rTr5/u9jj54zV/m2XoU/7fX3+g/8AiIRv0gvxz6n/AKav6rSR+hP/ALe33+gf+IhHHSC/HPqf+mr+q096Gen/AJFv0cWw3TRC20_AddressA1qNajWoiIiYRE7CpXQit7ZtbXu5ORFWmt7Ym+CyPRfuYpbYSyc228mvwqL01r2+q1xbLI1+YqGk61W/lyLx+xqEAkndKOoWo22XvKriLqo08o2/5kYh6GCNY6wAAlcm/oa3t9v2mz2lz1SG50jm7vYr2es1fdve8uSqIqYXkUH6O1StLtm05Ii43qlY/0mqn7y/BEvJ5saybUF2/aXZpPaldrfTx9XSTP9Jp0RMIjH8cJ4IuU8jB7N9SzaR1va9QQq7FLOiytT50a8Hp5tVSZ+nBQsj1TYLi1MOno5InL37j0X/GV2Dfhn6mKNvTRC20_AddressdMbRyXfRNPqilizV2h+JVROLoHrhfc7C+bjvdEXV3w9s6+BKmXerLM/qUyuVWFeLF8uLfJCXr1bqa72irtdYxH09XC6GRve1yYUh5cbwZf0eaQMxrWxVOmdWXOw1bVSWiqHRZVMbyZ9V3sVML5mHOntRO43CWeizpBdUbTYKuoi36G0NSrmVU4K9FxG3273H6qna6WesU1HtIfaKWXfobK1aduF4OmXjIvkuG/VJV2WwQ7J+jpW6pq2NZcrhF6Sm8iZVzk3YWezii48VKmVc8tVVS1M71fLK9Xvcq5VVVcqpDNj/aZZv8R6hxHYttHUXG4U9BSRrJUVErYomJzc5y4RDrk49EDRvw5rqXUdXFvUVnZvMVU4OndwankmV9wXZLxSs2lMOrdQUOwvZZpy00cbJqnroo3txxkRHI+of7VyqeG8ncS/b6unr6CnrqSRstPURtljenJzXJlF9xSDpN6zTVu0yqipZd+3WvNJT4Xg5Wr67k9rs8e5EJ76Iervh7Z66x1Mu/V2Z6RIirxWF3Fi+XFPIPNy4JjFF57+f6uDpiaR+GdCQaipot6qs8mXqicVhfhHe5d1feU5PS68W+mu1qq7ZWxpJTVULoZW97XJhTzr1zp+q0tq652CsRetoqh0aOxjfbn1XJ4KmF8xDRwcm6zSfhhQAS3AAAAAAAAAAAAAAAANg2bP6vaLpp/0bvSr/wB80v2ef+gFxrvT691zpv2rT0AKM3cMPL7gABSxgAAAAAAAAAArn01U9XSbu5axP2BXAsr00mKtv0xJjg2Wpbn2pH/kVqNOP916fH/hwAAsXgAAAAAAAJM6L/477B7Zv2Ly9hRPov8A477B7Zv2Ly9hEvK538SP0Uv6ZH44U/q2D73kLk0dMj8cKf1bB97yFw34P4dQt5cf9zGL+qY/2iFQy3lx/wBzGL+qY/2iBVye6fqrpoXTcOorJdY+DKmFzHQydy4dwXwU2bYbtIuWzHVklsuvWrZqiRGVlOvHqncklb49/enkc3R9g66jvPDk6L7nHf2naOS607q2jjRtdC3hj+Vb9FfHuPJnnfS5Vsd/3Z1/T013xxkpqVxbfWU1woYK6inZPTTxpJFIxcte1UyiopHe3rZdRbQ9PK+nRkF8o2q6jqMfL743/kr9i+eYM6Mm1l+lrizR+pKhzLRPJu08sq8KSRV5LnkxV59y8e8t81UciKioqLyVD1XiXpfj39POWzaZrKrXVJpS4NfQ1cta2klR7eMTldjihx610zdtI6jqrFeadYamB3BfmyN7HtXtRS6W0nZbRX/Wdi1lbGR092t9bC+p7EqYmuTOfykTkvanDuxFvTkhiSXTM6RsSVyTtV+PWVE3cJnu4qTRC20_Addressyqkd8pOyFy9/0V8u4q6fUUj4pWyxPcx7FRzXNXCoqclQL8uKMldS9NitPSe2Syxyza/0lCsczPjLjTwpx8Zmon95PPvNs6NW1tus7W3T19nal/pI/Ve7h6XGnzk/KTtTz7yaXta9qsc1HNVMKi8lQiYeTE34+RUnoRqq65varz+D0/aNI66QX459T/01f1WlsdDbL6XRm1G66gs25HarnSKi0/LqJd9FVG/krxVO7l3FTukF+OfVH9NX9VpLdhvF802j8JR6DdQxuodS0qr8ZJSwyNTwa9yL+shaso/0Ur8yybXqOKZ6MhuUL6NyqvDLsOb/AHmonmXgIll5ldZd/lRDpNRuj22agRyY3nxOT2LE0jYmfph2x1FtaWs3V3K6jjlRfFuWr+qhDBL0sM7x1/QABK1vOwON0u2HTTW80rWu9yKpf8pB0T7Y+4bZbfM1uWUUMtQ9e71d1Ptchd8iXlc6fviP5KtdOWdi3TTFMipvshneqeCuYifqqVsJg6W9+jvG1makhej4rZTspsouU3uLnfa7HkQ+G7j18cUQk3o1aw/gjtQoVqJNyguS+h1OV4JvL6jvJ2OPcql6zzIa5WuRzVwqLlFL/wCwzViax2a2u6Pk36tkfo9Vx49azgqr7eC+Ylk52Pq8IR6amkEguNu1nSRYbUN9ErFRPnt4scviqZT6qEO7G9JSa02iWuyIxy07peuq3J82FnF3szyTRC20_Address3onlkhnoracj0fom/a7v0K0z92RidYmHMihzv8Avcipj8lAYuRrDMfMemA6ZurWPr7ZoagcjaeiYlTVNby31TEbfJuV+sncVzMvrK+1WptU3G+1iqs1bO6VUz8lFXg32ImEMQG3Dj+nSKv1rVc5GtTKquEQuCzc2M9GzPCK71kfsctTMn+Fv6pBvRn0YurtplI+oi3rfa8VlSqpwcrV9Rnm7HkilnNsWgbFtFdQ0901Q+ghoFcqQQyR4V64RVdntREx7wzcnJXzik9dyoo9znvV7lVXOXKqvapJHRw1e7SG1Cglll3KG4fxOqRV4br1Tdd5ORq57skwf827Qn/XOq/tIj9b0b9DNcjm60qkVFyipJEHd+TitWaysci5TKcirXTV0j1NwtusqaLDZ09Eq1RPnJxYq+1Mp9VCy9gSKO009NHXtr1p42xOn3kVXqiImVxwyphtqmlodZaCutgkRvWTRC20_AddressUEtLUy007FjlierHtVOLXIuFQ4jp7YAAkAAAAAAAAAAAAAZvQSZ11YE77nTftWnoAUC2dt3toGnGomc3WlT/vWl/SjN3DDy+4AAUsYAAAAAAAAAAIK6ZcO9oqy1GPkXFWZ/Ojcv+EqyW+6WlH6TsmWbH+qXCGb3o5n+MqCacX7r0uLP7MABY0AAAAAAAAJM6L/DbfYPbN+xeXsPPLZDfodM7S7De6p+5TRC20_AddressGo9j2Oy1yLxRUXtQiXl86J84lTPpkoqbYGqqcFtkCp+k8hYt50ptlN81nWW/UOmqdtVWU8C09RTRC20_AddresslDJQ1rGo50UiplEXkvBQ18a9bY4iJ9sYW8uP+5jF/VMf7RCoZby4/7mMX9Ux/tEDnk90/VGfRig66iv3DOHw/c8km6UXPgQLsn2ipoWC4xLavT/TFYueu3Nzdz4LnmbVVbdGzZ/8AptG//wBX/tPnudwc+XPa9K+p/T8NsTpi9q2jld1l6t0XxjUzURtTRC20_Address/CJ/NOXvTs7+XdmLqra62fP+gUTP/7H/tI6u1fDPd3XC3U7qDLkkaxj87jueWrwwejwI5FK+GWOupVZ8VctdS9KCsnTm+Tpj2z/AOA3Xo27Wota2pthvUzWago4+blx6VGnz0/KTtTz78aV05vk6Y9s/wDgPQeXgpNM8VlWIAEvXdyzXKus90prnbamSmq6aRJIpWLhWqhejYXtModommmyPWOG8UrUbW06L2/Tan0V+zkULM7oTVN10bqalv1nmWOeB3rNVfVlYvNjk7UUhn5GCMtf5vRsoF0gvxz6o/pq/qtLrbM9a2nXmloL3a5ERV9SogVcugkROLV/cvahSnpBfjn1R/TV/VaIZOFE1yTEtLoKqehroK2lkdFPBI2SN7V4tci5RT0B2Qa3odeaKpLxTPalU1qR1kKLxilRPWT2LzTwU89zctk+0K87PNRtudtXrqaTRC20_Address6e96LptR0MKyVFneqztamVWB3yl+qqIvsypT09Btn2v9J7RbO9bZVRSSOjxU0E+ElYiphUc3tbx5plCAtrfRxu1PcZ7noVrKyilcr/QXvRskWexqrwcntXPtCjjZvD9nf0rsDcV2XbRUqfR10XfN/OMpSO3f0sY+0lHZT0cb5X3GGv1s1tut8bkctI16Omm/JVU4NTzyGu2alY3Mt06GejJbXpyu1dXRKya5qkNKjk4pC1eLvrO/VTvJX2ra0odCaMrL5Vua6ZrVZSwqvGaVU9Vvs7V8EU4tb620js3sMXwlUwUzY4kZSUMOOseiJhEYxOzszyQpbte2jXjaLqH0+u/i9FDltHRtdlsTRC20_AddressLU1MrpZXrzc5y5VTrAEvUCfuhprFbZq2r0nVS4prozrKdFXg2dick/Obn9FCATRC20_Addressmr0pK/9MbVcdn0dS6RoHNimuknW1DWYTELXZ/vPx7lJr0re6S/6Xt9+pXt9HrKZs6Ln5OU4ovsXKeRRPbhq5dabSLndo5FfRsf1FH3dUzgip7eLvMQ8ziYvLJ7+GkAG5bGdIv1ttDttkc1y0qydbVqnZC3i72Z5eZL1bWisblYbY/S0+yno/V2sLjG1lfXRelI1ycXb3qwM88ov1lKo3Cvq6+vnraqd8k88jpJHK5cq5VyqlgemZq1klwtuhqB6Np6FqVFSxnBEeqYY3yblfrFdCFHGrMxN57l99ZJ/OO946yT+cd7z4BLSnrocawW1azqtM1k6pTRC20_AddressopnQ1NPI2SKRq8WuRcopdzYjtjsmu7bBQ108NDqBjUbLTPdupMqJ8qPPNF545p9pEvN5mGd+cK99K/SK6c2lS3OCFW0V4b6SxUTgknKRPbnj9Yh89CNreg7btC0lLZq1UinYvW0lQiZWGRE4L4ovJU/8AQpRtD2aau0LIrr5bXNo1k6uOsjVHRSLxxhU5KqJyXChfxc8XrFZn3DTgAS1gAAAAAAAAAAAADZ9k8Kz7UNLxtTP+lqZy+xsrVX7EL6FI+jzSem7ZNPRdjJnzL4bkTRC20_AddressfSColr9juooWt3lZTtm9nVyNeq+5qlID0K1Pb0u2mrpa1RF9Mo5afC/lsVv7zz2VFRcKmFQvwz6b+JP2zD8ABc1gAAAAAAABslj15rOyUjaO1amulJTt+TFHUO3G+xOSGtgImIntun/KrtG/643b+3U1q/Xm6364uuN5r566rc1GummdvOVE5Jk6ACIpWOoDPv1pqp+nU066/Vq2lI0jSk6z4vdRcomO7JgAEzET2AAJAAB3LNc6+z3OC5WyqlpaundvxSxrhzVMpq/Wep9Xej/wAIrvNcPRt7qesRE3M4zyTRC20_Addresse6dqNl6tUw9E5ZReBjr3dK+9XWoutzqHVNZUv35pXYy9e/gdIBz4xvYAA6c9BWVdvq46uhqpqWojXLJYnqxzV8FTiSjpvpBbR7PE2GW4wXONqYRKyFHO/STCr5kTghxalb/vQnxOlHrHq8LY7Lv4+VuyfdvGvaj6Qu0e7ROhhr6a2RuTC+iQojv0nZVPIiQyNnooZmS1lY9WUsGN7HN6ryahxkvGOvlLivHx79VfNTRC20_Addressd6pqKamTue/j9h81d5qHt6mkRKWBOCNj4L5qd2loqWjtjbndczPmTMUSrzMmXLmrETPrfUR7n+zREQ6i223t4PvEWfyY1U61XQLFEs0FRFUxJzcxeLfanYcaxvrKpfRKVyby8I2Zdg7j4G2yjmbPIx1VM3cSJq53EzlVd48OR3u9JjdtzPx6/4PUsUDlSnnWmWp6t3Uou7v44Z7jiNcTE9OW7WLanrSyaNk0lb7m2O1yMkj3FiarmtkzvIjuac195pIBLmKxHUBldN6ivmm6qSqsVzqLfPIzcfJA7dcrc5xnuMUAmYie3au1xrrtcZrjcqqWrq53b0s0rsucvip1Qdmioqir6xYWepG1XPcvJqHNrRWNymI+IdY7FBRzVs3VQonDi5y8Eanepwsa570YxFc5y4RE7VM5WxvpI4rLSetUy4WocnevzfYhVmyzXVa9z/tH5TEMfWUMcVO6aCqSdrHox6o1UTKp2d50mOcx6PY5WuRcoqLhUO9dJY2NZQ07kWKH5Tk+e/tX9yHQJw+U13aSW52jantCtUTYqPVlzSNqYa2SXrERPrZOnq3X+sNWUjKTUF9qa6nY9HtifhGo5OGcIiceKmsAtV+Fd70AAl2AAAAAAAAAAAAAJg6JFEtVtVdUbuUo7fNLnuVVaz/Gpbsrf0L7dmbUl2c35LYKeNfar3O+5hZAzZZ+55vJneQABWzgAAAAAAAAAAFB9ptr+Bdod/tiN3WQV8qRpj5iuVzP7qoX4Kh9LO0Lb9qa3BrcR3Ojim3uzfanVqnuY1fMtxT7auJbVphEAAND0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO7RVMSUktFUo9IZHI9HM4q1yZTl2pxOkDm1YtGpHetND6fcm0zHr1WVc+RUxusTRC20_Address7Tu26gqotPRx0cD5a+7OVGNbzbCzmvhlfsQ1lzVa5WuTCouFQzxFct5mfj1/ef+P6J6bnerbPV2tblYq2SSjVFV9Oxd3d7+Cd3cadDG+aZkTGq973I1ETmqm0bMq2aHUDaTOaedjutReSbrVXe+z7TC1VXDBca59GxMSPckL/oNVV5J344FeCL4rWxd69xP6/lM+/bYnOtt6uEFljjnjgp2qm9C5OrTRC20_Addressy53uNouNK6x6ToqSlY51fdmo+RzUy7cXCoxPen2n3baSDTmnKi8OWOe5rKlPG1PWSBypnHtx/l3lOK8Yo3T3HUR+Z37n/Un2wklppLaxFvNS5s7kylNDhXp+cvJDgu9v8ARqWnq2UtRTxT53Otci7yd/DCp5oZa0Wvqa2lq7161XWTRC20_Addressrm0zUYicmtTGVcq8kTjzLK5bfViN77mZ+P6GvTRC20_Addresstp6G870zlw1skDkRy+Cofsttr5aJtNbKSeWkR2ZalsaoyVydufopxx5qY+WoZSRvpqN2XOTdlmxhXd6J3N+1fsLpm2Sfttr/AE/3/sjpyXi201vija24w1VS5fXZD6zWJ+d3nPU2+Sh03BWuq5I3Vj8JAnBHNTtX/jtPzTRC20_AddressxbUXXVMtDTRo2KjTqm9jI2t5uVexMnE3nzim969zP/CXV0hSoj57pJEsjaRvxbETKvkXg1EOtW1K0nXtSRJK6dV6+VFzuIvNrV+9fIzt6eln0db6e2SucytdI6SbGFfhccO5P3GvPo2UNGstc3+MSt+JgXgrUX57u7wTt58ufOPWS05LfM6iP0/8Ap16Y0AG9yAAAAAAAAAAAAAAAAAAC33RMtXoGypK1zcOuNbLOir9FuI0TRC20_Addressor/AO8qmwmO07l5GS3laZAAQ4AAAAAAAAAAAIJ6Y1l9K0jab6xuX0NWsD1RPmSt5r7HMan1idjWdqlhTU2zy92ZGb8s1K50CY/lWeuz+81Dqs6nazFbxvEqFAA1vWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbFFrC6xQW+GJtPGlDhGq2PDpETRC20_Address2by891VVFRM9nEwoKYwUrO6xo2ya3NlNTS01shdAkzd2WZ7t6R7fo54I1PBPNVMYAWVrFehmH6mvTRC20_AddressonK6lqHx7y5VE4oq9i4Xt8TRC20_AddressZTRC20_AddresszMUCZx1mYmY6Ns2zVV+jipYYa98MdK1GxMjRGphO9E+V5nZqdTUdWiTVmm7dLWJ/LIr2Ncve5rVwprYOJ4+PuI1+nr/wBG5dyouVZNXsrXTK2aNUWNWphI8ckaicERDsXS/XS5Nc2qqGqj1y9GRtZvr3u3UTPmYsHf06biddG2Uor/AHSkoWUUU7Fhjcro2yRNf1ar2tVUVU8jHTRC20_AddressAAAAAAAAAAAAAAANl2W2VNRbRLFZ3M3456xizN742rvv/ALrXGtE69DywematueoZWZjt1MkMSr/OSrzTRC20_AddressAAAAAAAAoxts04ul9pl4tzGbtPJMtTTcMJ1cnrIieCKqt+qaWWZ6Y2mVnttq1ZTRC20_Address1cN/OkSAA7WgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFz+jTpxdP7K6GWVm7U3Ry10uU47rkRGJ+gjV81KmaBsE2qdZWqwQo7+OVDWSK3m2NOL3eTRC20_AddressLPwx8u/qKvsAFDCAAAAAAAAAAAAAAAAw+t7DT6o0lc7BU4RlbTuja5U+Q/mx3k5EXyKB19JPQV1RQ1Uax1FPK6KVi82uaqoqe9D0UKm9LHSPwNrSLUdLFu0l4aqy4Tg2dqIjv0kwviu8W4re9NfFvqfFCwANDeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHPb6Sor6+noaOJ01TUStiijbzc9y4RE9qqELBdDrS2/UXTWFTH6saehUiqnzlw6RyexNxM+LiyRgtn+nKfSWjrbp+m3VSkhRJHon4SReL3eblVTOmS87nbyst/O0yAA5VgAAAAAAAAAAAAAAABqO17SMettCV1lw30rHXUb1+bM3O77EXi1fBym3AROkxMxO4ec88UkEz4ZmOjljcrXscmFaqLhUVO8+CaelVohbHqxuqKGHFvu7lWbdTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABOHRM0X8Laom1ZWRZo7Uu5T5Tg+ocnP6rVz7XNUhm00FXdbnTW2ghdNVVUrYoY283OcuEQvjs50vS6O0bb7BTK1y08eZpETHWyrxe7zXOO5MJ2FWS2o0zcnJ411Hy2AAGd5wAAAAAAAAAAAAAAAAAAAAAwG0LTFHrDSFfYKzDUqI/ipMZWKROLHp7Fx7UynaUQvlrrbLeKu03GFYaukldFKxexyL2d6dqL2oehxAPSv2f+m0Ca4tcGamlakdxY1OL4uTZPa3kv5OOxpbjtqdNXGy+M+M/KsQAND0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADZ9mGkKzW+saOx0u8yJy9ZVTRC20_Addressa6uUC7rN6C2o5ObuUkiez5Ke13cWSOraLfR2m101st8DYKSlibFDG3k1qJhP/k7Rltbynbysl5vbYADlWAAAAAAAAAAAAAAAAAAAAAB8TRC20_AddressJduuz+XQernx07HrZ61XS0Mi8d1M+tGq97cp7UVFI+L77SNH27W+lamx3BEark36edEy6CVPkvT7lTtRVQo3qix3HTd+q7JdoFhq6WRWPTRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH3DHJNKyGJjpJHuRrGNTRC20_Address89z6MSL3Nzx71VezBGXRZ2Z9Y+PXd8p/Uav8AouF6c15LMqeHJvjlexFLImfLffqGDk5d/bAACpkAAAAAAAAAAAAAAAAAAAAAAAAAAAIr6QWzGPW9k+E7XE1t/oY16leXpMacViVe/mrV7+HblJUBMTqdw6raazuHnPNHJDK+KVjo5GOVr2OTRC20_AddresshSxt/DNTRC20_AddressYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASbsD2aTa7v/pdfG9lhoXotS/l1zuaRNXx5qqck7lVDBbKdBXTX2pGW6jR0NHFh9bVq3LYWfvcuFRE7fYiqXZ0vYrZpqxUtls9OlPR0zN1jeaqva5y9rlXiqlWS+vUM2fN4RqO3fpoYaanjp6eJkUMTRC20_AddressAAAAAAAAAAAAAAAAAAAAAACtPSK2OrSuqdYaUpVWnVVkuFFG38GvNZWJ9HtVOzmnDOLLAmtprO3ePJNJ3DzkBYbpAbFn08lTqvR1LvU65krbfE3jGva+NE5t7Vb2c04cEryaq2i0bh6lLxeNwAA6dgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbLs50XeNc6ijtFpjw1MOqKhyL1dOztc79ydqn3s30Pe9d35tstMW7GzDqmqenxdOzvVe1e5vNfeqXR2e6Os2iNPRWezw4RPWnncnxk7+1zl+5OSJwK738WfNmjHGo7fWgNI2jRWnIbLaIlSNnrSyu+XPIvN7l7/uTCGwAGbt50zMzuQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAO3jYi25un1No2maytXMlXb2JhJ15q+NOx/e3t7OPOfgTW01ncO6Xmk7h5zzRyQzPhmjfHIxytex6Yc1U4KiovJTRC20_Addressnb2I5OPflMYqTRC20_AddressU4Kaa3iz0sWWuSPTRC20_AddressAAAAAAAAAAAAAAAAAAAABvOybZpe9f3RG0zHUtrieiVVc9vqs/Janzn+HZ24Nq2LbFLjqt8N51Gya32Pg9jFTdmq0/J+ixfpdvZ3pa6z22gs9tgttrpIqSjgbuxQxNw1qf8dvaVXya9Qy5uRFfVe3Q0bpizaRsUNmslKkFPHxc5eL5Xdr3r2uX/ANEwiIhmQDOwTO/cgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1vX+idPa3tPoF8o0kVuepqI/VmgVe1rv3LlF7UNkAidJiZidwpNtV2T6j0JUPqHxuuFnV3xddCzg1OxJG/MX7F7F7CPT0ZmjjmifDNGySN7Va9jkyjkXmip2oQPtX6PtDclmuuiVjoKtcufb3riCRfyF+Yvh8n80vrl+JbcXJifV1Xgd+/Wa62G5yW280E9DVx/KimZhcd6d6dypwU6Ba19gAJSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABKGy3YtqbWLoq6tY+z2d2Hekzs+MlT/APGxeK5+kuE7s8iJmI7c2tFY3KPbHabnfLlFbbRQz1tXKuGRQt3lXx8E71XghZ7Y/sHt1h6m8avbDcrmmHR0nyoKdfH6bv7qePBSTNCaJ05oq2+hWGgbCrkTrqh/rTRC20_AddressArZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYTWOk9P6uti2+/22Gsi47j1TEkS97HJxavs59uStu0fo93+zulrdKSreqFMr6O7Dalid2OT/LC+Ba0HVbzXpbjy2p086aqnnpKmSmqoJYJ43K2SORitc1e5UXiinEXz11oDSutKdY77a45J0TDKqP1J4/Y9OKp4LlPAgDXXRyv1v6yq0pXR3enTilPMqRTonci/Jd72+wvrkie2ynJrbv0gsHcvFquVmrn0N2oKmhqWfKiniVjvbhezxOmdtAACUgAAAAAAAAAAAAAAAAAAAAAAAAAAAG+6F2R631d1c1JbFoaF/H0utzFGqd7UxvO9qIqeJEzEdubWisbloRt2gtnOrdayp8C2x3ou9h9ZP8XA3v8AW+cvg1FXwLGaA6P+k7C6Orvj33+tbx3Zm7tO1fCPjvfWVU8EJfgiighZDDGyKJiI1jGNRGtROSIickKrZfwy5OVEeqoq2Y7DtM6U6qvujW3u7Nw5JJmfExL+RGvDP5TRC20_AddressAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY6/2KzX+jWjvVrpLhB2MniR+74pnkvihD2s+jjp2v359M3CotEy8UglzNAvgmV32+3LvYTkCYtMdO65LU6lSfVexnaDp7fe+yPuNO3+Wt69ci+O6nrp5tI/mikhldFNG+ORi4cx6YVF7lRT0YMNqTSmm9SR7l9slDX8MI+WJFe32P8AlJ5KWxl/LTXlz/ih5+gttqLo6aJr959qqbjaJF+S1kvXRp5P9b+8Rzf+jbqykc51nu1suUackk3oJF8ly3+8dxkrK+vIxz8oPBu162UbRLRvLVaUuEjU+dStSoTRC20_AddressMSti0TRC20_AddresstY1eTRC20_AddressU3l7Gby/YczaIcTete5RWCyunejLRs3ZNQ6lnm+lFQwoxE+u/Of0UJK01sg2eWFzJKfTtPVTt/la1VnXPfh2WovsRDictYU25VI69qeaZ0hqfU0iNsVjrq5M4WSOJerRfF64anmpLujejdfKtWTRC20_AddressbGsY1MNa1MIidyIfRxOWZ6UW5Vp69NI0Zsp0NpTclt9liqKtnFKqs+Olz3png1fzUQ3cAqmZntmm02ncgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA46mnp6mJYqmCKaNebZGI5F8lOQAaxc9nuhrjlavSVme5eb20jGOX6zURTXqzYbsxqMqmnVgcvbFWTJ9m/j7CSAT5THy7jJaOpQ/V9HTZ/Pnqpb1Tf8AZVTV/WYp1F6NWh+y76i/t4f/ACiawT52/Lr62T8oTXo1aJ7LxqH+2h/8oJ0atEdt31F/bw/+UTYB52/J9fJ+ULxdG3QjHo51y1DIn0XVESJ9kSGVo9gOzaDHW22sqsfztbImf0VQlMDzt+UTmvPy0i3bJNm9AqLBpKgfj+f35v11U2a2WGx2zHwbZrdRY5ej0rI8foohkQRMzLmbWnuQAEOQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/2Q==";

/* ── CONSTANTS ──────────────────────────────────────────────────── */
/* ── PERMISSION SYSTEM ──────────────────────────────────────────── */
const SUPER_ADMIN_ID = "super_admin_001";
const PERM_LIST = [
  { key:"addFabric",     label:"Adicionar tecidos" },
  { key:"editFabric",    label:"Editar tecidos" },
  { key:"deleteFabric",  label:"Excluir tecidos" },
  { key:"manageStock",   label:"Controle de estoque" },
  { key:"manageCategories", label:"Gerenciar categorias" },
];
const ALL_PERMS = Object.fromEntries(PERM_LIST.map(p=>[p.key,true]));
const NO_PERMS  = Object.fromEntries(PERM_LIST.map(p=>[p.key,false]));

const SUPER_ADMIN_SEED = {
  id: SUPER_ADMIN_ID,
  name: "Administrador",
  email: "admin@innovabrazil.com",
  password: "H75148032.h",
  role: "admin",
  isSuperAdmin: true,
  active: true,
  permissions: ALL_PERMS,
};

const DEFAULT_SETTINGS = { whatsapp: "5511999999999", contactEmail: "contato@innovabrazil.com" };
const DEFAULT_CATS = ["Todos","Couro Sintético","Algodão","Veludo","Linho","Premium","Tapeçaria","Microfibra"];
const STOCK_LABEL = { available:"Disponível", low_stock:"Est. Baixo", out_of_stock:"Esgotado" };
const STOCK_COLOR = { available:"#16A34A", low_stock:"#D97706", out_of_stock:"#DC2626" };
/* ── RICH INITIAL FABRICS (min 4 colours each) ───────────────────── */
const INIT_FABRICS = [
  {
    id:1, name:"Nero Supremo", category:"Couro Sintético",
    description:"Couro sintético de grão fino com acabamento acetinado ultra-suave. Resistente à abrasão, manchas e umidade. Referência em estofamento de alto padrão.",
    material:"100% Poliuretano (PU)", width:"1,40m", weight:"420g/m²",
    tags:["impermeável","fácil limpeza","premium","estofamento"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#111111",name:"Preto Absoluto",   stock:"available",  gradient:"linear-gradient(145deg,#111 0%,#222 60%,#0a0a0a 100%)"},
      {hex:"#3D2B1F",name:"Tabaco Escuro",    stock:"available",  gradient:"linear-gradient(145deg,#3D2B1F 0%,#2A1A0F 60%,#1A0E08 100%)"},
      {hex:"#6B4226",name:"Conhaque",         stock:"low_stock",  gradient:"linear-gradient(145deg,#6B4226 0%,#4E2E18 60%,#321C0C 100%)"},
      {hex:"#8B7355",name:"Camelo",           stock:"available",  gradient:"linear-gradient(145deg,#8B7355 0%,#6E5840 60%,#52402C 100%)"},
      {hex:"#C4A882",name:"Areia Quente",     stock:"available",  gradient:"linear-gradient(145deg,#C4A882 0%,#A8886A 60%,#8C6C50 100%)"},
    ]
  },
  {
    id:2, name:"Bordeaux Imperiale", category:"Couro Sintético",
    description:"Couro PU premium em tonalidades profundas de vinho. Textura grão médio com brilho acetinado. Ideal para peças autorais e mobiliário de destaque.",
    material:"100% Poliuretano (PU)", width:"1,40m", weight:"390g/m²",
    tags:["impermeável","luxo","decoração"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#5C0A1E",name:"Borgonha Profundo",stock:"available",  gradient:"linear-gradient(145deg,#5C0A1E 0%,#3D0614 60%,#200008 100%)"},
      {hex:"#8B1A2E",name:"Vinho Tinto",      stock:"available",  gradient:"linear-gradient(145deg,#8B1A2E 0%,#6B0F20 60%,#4A0814 100%)"},
      {hex:"#B03060",name:"Framboesa",        stock:"low_stock",  gradient:"linear-gradient(145deg,#B03060 0%,#8C2048 60%,#681030 100%)"},
      {hex:"#C86080",name:"Rosa Antigo",      stock:"available",  gradient:"linear-gradient(145deg,#C86080 0%,#A04060 60%,#782040 100%)"},
    ]
  },
  {
    id:3, name:"Cotton Puro Milano", category:"Algodão",
    description:"Algodão penteado 100% natural com fio 40/1. Toque aveludado, alta respirabilidade e excelente caimento. Para moda feminina e masculina premium.",
    material:"100% Algodão Penteado", width:"1,60m", weight:"160g/m²",
    tags:["natural","respirável","moda","sustentável"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#FAFAFA",name:"Branco Óptico",   stock:"available",  gradient:"linear-gradient(145deg,#FAFAFA 0%,#F0F0F0 60%,#E5E5E5 100%)"},
      {hex:"#F5EDD8",name:"Cru Marfim",      stock:"available",  gradient:"linear-gradient(145deg,#F5EDD8 0%,#EDE0C4 60%,#E0D0A8 100%)"},
      {hex:"#D4C4A8",name:"Bege Antigo",     stock:"available",  gradient:"linear-gradient(145deg,#D4C4A8 0%,#C4B090 60%,#B09C78 100%)"},
      {hex:"#7A8C70",name:"Verde Salva",     stock:"available",  gradient:"linear-gradient(145deg,#7A8C70 0%,#60705A 60%,#485440 100%)"},
      {hex:"#6A7A90",name:"Azul Ardósia",    stock:"low_stock",  gradient:"linear-gradient(145deg,#6A7A90 0%,#506070 60%,#384858 100%)"},
      {hex:"#C0504A",name:"Terracota",       stock:"out_of_stock",gradient:"linear-gradient(145deg,#C0504A 0%,#A03830 60%,#802020 100%)"},
    ]
  },
  {
    id:4, name:"Velours Royal", category:"Veludo",
    description:"Veludo de peso médio com pelo denso e brilho profundo. Textura irresistível ao toque. Eleva qualquer ambiente com presença e sofisticação.",
    material:"80% Poliéster, 20% Viscose", width:"1,40m", weight:"360g/m²",
    tags:["macio","luxo","decoração","sofás"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#1B5E48",name:"Verde Floresta",  stock:"available",  gradient:"linear-gradient(145deg,#1B5E48 0%,#0F3D2E 60%,#082818 100%)"},
      {hex:"#2A4A7A",name:"Azul Marinho",    stock:"available",  gradient:"linear-gradient(145deg,#2A4A7A 0%,#183060 60%,#0A1A40 100%)"},
      {hex:"#5C1A5A",name:"Ameixa",          stock:"available",  gradient:"linear-gradient(145deg,#5C1A5A 0%,#401040 60%,#280828 100%)"},
      {hex:"#7A1820",name:"Vermelho Petróleo",stock:"low_stock", gradient:"linear-gradient(145deg,#7A1820 0%,#580F14 60%,#36080A 100%)"},
      {hex:"#1A3A2A",name:"Musgo Imperial",  stock:"available",  gradient:"linear-gradient(145deg,#1A3A2A 0%,#0E2418 60%,#080E0C 100%)"},
    ]
  },
  {
    id:5, name:"Linho Toscana Rustico", category:"Linho",
    description:"Linho belga artesanal com textura rústica e caimento natural. Regula temperatura, repele poeira e envelhece com charme. Perfeito para cortinas e almofadas.",
    material:"100% Linho Belga Natural", width:"1,50m", weight:"210g/m²",
    tags:["natural","artesanal","cortinas","almofadas","sustentável"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#E8E0C8",name:"Linho Cru",        stock:"available",  gradient:"linear-gradient(145deg,#E8E0C8 0%,#D8CEB0 60%,#C8BC98 100%)"},
      {hex:"#C8B890",name:"Juta Natural",      stock:"available",  gradient:"linear-gradient(145deg,#C8B890 0%,#B4A07A 60%,#9E8860 100%)"},
      {hex:"#A89060",name:"Caramelo Seco",     stock:"available",  gradient:"linear-gradient(145deg,#A89060 0%,#907848 60%,#786030 100%)"},
      {hex:"#788070",name:"Cinza Musgo",       stock:"low_stock",  gradient:"linear-gradient(145deg,#788070 0%,#606858 60%,#485040 100%)"},
      {hex:"#58504A",name:"Carvão Natural",    stock:"available",  gradient:"linear-gradient(145deg,#58504A 0%,#403830 60%,#282018 100%)"},
    ]
  },
  {
    id:6, name:"Jacquard Versailles", category:"Premium",
    description:"Jacquard tecido em tear Jacquard eletrônico com padrão floral geométrico exclusivo. Fios de viscose metalizada garantem luminosidade singular.",
    material:"60% Poliéster, 30% Viscose, 10% Metálico", width:"1,40m", weight:"480g/m²",
    tags:["luxo","jacquard","exclusivo","metalizado"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#C8A040",name:"Ouro Versailles",  stock:"available",  gradient:"linear-gradient(145deg,#C8A040 0%,#A07820 60%,#785000 100%)"},
      {hex:"#C0C0C0",name:"Prata Polida",     stock:"available",  gradient:"linear-gradient(145deg,#C0C0C0 0%,#A0A0A0 60%,#808080 100%)"},
      {hex:"#1A1A2A",name:"Noir Profond",     stock:"low_stock",  gradient:"linear-gradient(145deg,#1A1A2A 0%,#101018 60%,#080808 100%)"},
      {hex:"#8B1A2E",name:"Rouge Impérial",   stock:"available",  gradient:"linear-gradient(145deg,#8B1A2E 0%,#6B0F20 60%,#4A0814 100%)"},
    ]
  },
  {
    id:7, name:"Tapeçaria Kilim Atlas", category:"Tapeçaria",
    description:"Tapeçaria estruturada com padrão geométrico inspirado em kilims do Atlas marroquino. Dupla face, alta resistência. Para sofás, painéis e revestimentos.",
    material:"70% Acrílico, 30% Poliéster", width:"1,40m", weight:"520g/m²",
    tags:["geométrico","resistente","dupla face","decoração"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#8B4513",name:"Terracota Atlas",  stock:"available",  gradient:"linear-gradient(145deg,#8B4513 0%,#6B3010 60%,#4A1E08 100%)"},
      {hex:"#2A5A7A",name:"Azul Berber",      stock:"available",  gradient:"linear-gradient(145deg,#2A5A7A 0%,#183A58 60%,#0A2038 100%)"},
      {hex:"#5A8A3A",name:"Verde Oásis",      stock:"out_of_stock",gradient:"linear-gradient(145deg,#5A8A3A 0%,#3A6820 60%,#204808 100%)"},
      {hex:"#C8A040",name:"Ocre Dourado",     stock:"available",  gradient:"linear-gradient(145deg,#C8A040 0%,#A07820 60%,#785000 100%)"},
      {hex:"#3A1A2A",name:"Bordô Noturno",    stock:"available",  gradient:"linear-gradient(145deg,#3A1A2A 0%,#261018 60%,#100608 100%)"},
    ]
  },
  {
    id:8, name:"Suede Microfibra Ultra", category:"Microfibra",
    description:"Microfibra suede de última geração com toque aveludado e aparência idêntica ao camurça natural. Imune a manchas, lavável e hipoalergênico.",
    material:"100% Microfibra de Poliéster", width:"1,40m", weight:"280g/m²",
    tags:["suede","hipoalergênico","lavável","estofamento"],
    gallery:[], appImages:[], mainImage:null,
    colors:[
      {hex:"#D4C4A8",name:"Bege Camurça",     stock:"available",  gradient:"linear-gradient(145deg,#D4C4A8 0%,#C0B090 60%,#A89878 100%)"},
      {hex:"#808080",name:"Cinza Urbano",      stock:"available",  gradient:"linear-gradient(145deg,#808080 0%,#606060 60%,#404040 100%)"},
      {hex:"#4A2820",name:"Chocolate Trufado",stock:"available",  gradient:"linear-gradient(145deg,#4A2820 0%,#321810 60%,#1A0C08 100%)"},
      {hex:"#1A3050",name:"Azul Noite",        stock:"available",  gradient:"linear-gradient(145deg,#1A3050 0%,#0E1E38 60%,#080E20 100%)"},
      {hex:"#C05050",name:"Ferrugem Suave",    stock:"low_stock",  gradient:"linear-gradient(145deg,#C05050 0%,#A03030 60%,#801818 100%)"},
      {hex:"#2A4A2A",name:"Verde Musgo",       stock:"available",  gradient:"linear-gradient(145deg,#2A4A2A 0%,#183018 60%,#081808 100%)"},
    ]
  },
];

/* ── STORAGE ────────────────────────────────────────────────────── */
const DB = {
  load: async (k,fb) => { try { const r=localStorage.getItem(k); return r?JSON.parse(r):fb; } catch { return fb; } },
  save: async (k,v) => { try { localStorage.setItem(k,JSON.stringify(v)); } catch {} },
};
const b64 = f => new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(f); });
const uid = () => Date.now()+Math.random();

/* ── SECURITY: rate-limit, session, brute-force protection ──────── */
const Sec = {
  MAX:5, LOCK_MS:15*60*1000, SESS_MS:8*60*60*1000,
  _k:e=>`_ib_a_${btoa(encodeURIComponent(e)).replace(/=/g,'')}`,
  SK:'_ib_sess',
  att(e){try{return JSON.parse(localStorage.getItem(this._k(e))||'{"n":0,"u":0}')}catch{return{n:0,u:0}}},
  fail(e){const a=this.att(e);a.n=(a.n||0)+1;if(a.n>=this.MAX)a.u=Date.now()+this.LOCK_MS;try{localStorage.setItem(this._k(e),JSON.stringify(a))}catch{}},
  clear(e){try{localStorage.removeItem(this._k(e))}catch{}},
  mins(e){const a=this.att(e);return a.u>Date.now()?Math.ceil((a.u-Date.now())/60000):0},
  left(e){const a=this.att(e);if(a.u>Date.now())return 0;return Math.max(0,this.MAX-(a.n||0))},
  start(id){const s={id,exp:Date.now()+this.SESS_MS};try{localStorage.setItem(this.SK,JSON.stringify(s))}catch{};return s},
  sess(){try{const s=JSON.parse(localStorage.getItem(this.SK)||'null');if(!s||s.exp<Date.now()){this.end();return null;}return s;}catch{return null}},
  end(){try{localStorage.removeItem(this.SK)}catch{}},
  touch(){const s=this.sess();if(s){s.exp=Date.now()+this.SESS_MS;try{localStorage.setItem(this.SK,JSON.stringify(s))}catch{}}},
};

/* ── CLOUD SYNC: Firebase Realtime Database REST ─────────────────── */
const Cloud = (() => {
  const FIXED_CFG = {
    pid: "ctalogos-innova-brazil",
    key: "AIzaSyCxfuAiH6DvGn8mlOMO3ZOUVf2iNrHX2Fc",
    dbUrl: "https://ctalogos-innova-brazil-default-rtdb.firebaseio.com",
    em: "app@catalogosinnova.com",
    pw: "Innova@App2025#",
  };
  let cfg=FIXED_CFG, tok=null, tokExp=0;
  let _st='idle', _cbs=[];
  const emit=s=>{ _st=s; _cbs.forEach(f=>f(s)); };
  const dbUrl=(path='')=>{ const b=cfg.dbUrl||`https://${cfg.pid}-default-rtdb.firebaseio.com`; return `${b.replace(/\/$/,'')}/innova${path}.json`; };
  const getToken=async()=>{
    if(tok&&Date.now()<tokExp-120000)return tok;
    const r=await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${cfg.key}`,
      {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:cfg.em,password:cfg.pw,returnSecureToken:true})});
    if(!r.ok){const e=await r.json();throw new Error(e.error?.message||'Firebase auth failed');}
    const d=await r.json();tok=d.idToken;tokExp=Date.now()+parseInt(d.expiresIn)*1000;return tok;
  };
  return {
    onStatus(f){_cbs.push(f);},
    status(){return _st;},
    async loadCfg(){cfg=FIXED_CFG;emit('idle');return true;},
    async saveCfg(c){cfg={...FIXED_CFG,...c};tok=null;emit('idle');},
    async clearCfg(){cfg=FIXED_CFG;tok=null;emit('idle');},
    ready(){return true;},
    async pull(){
      if(!this.ready())return null;
      emit('syncing');
      try{
        const t=await getToken();
        const r=await fetch(`${dbUrl()}?auth=${t}`);
        if(!r.ok)throw new Error(r.status);
        const d=await r.json();
        emit('ok');return d;
      }catch(e){emit('err');console.warn('[Cloud pull]',e.message);return null;}
    },
    async push(data){
      if(!this.ready())return;
      emit('syncing');
      try{
        const t=await getToken();
        const r=await fetch(`${dbUrl()}?auth=${t}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,_ts:Date.now()})});
        if(!r.ok)throw new Error(r.status);
        emit('ok');
      }catch(e){emit('err');console.warn('[Cloud push]',e.message);}
    },
    async pingTs(){
      if(!this.ready())return null;
      try{const t=await getToken();const r=await fetch(`${dbUrl('/_ts')}?auth=${t}`);return r.ok?(await r.json()):null;}catch{return null;}
    },
    async testCfg(c){
      const prev=cfg;cfg=c;tok=null;
      try{const t=await getToken();const r=await fetch(`${dbUrl('/ping')}?auth=${t}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({ok:true,ts:Date.now()})});cfg=prev;return r.ok;}
      catch(e){cfg=prev;tok=null;throw e;}
    },
  };
})();


/* ── ICONS ──────────────────────────────────────────────────────── */
const I = {
  search:<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  grid:<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  list:<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  plus:<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  x:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>,
  trash:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  edit:<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  logout:<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9"/></svg>,
  wa:<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a10 10 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.528 5.854L0 24l6.336-1.501A11.933 11.933 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 0 1-5.064-1.408l-.363-.217-3.762.892.94-3.656-.237-.376A9.79 9.79 0 0 1 2.182 12C2.182 6.569 6.569 2.182 12 2.182S21.818 6.569 21.818 12 17.431 21.818 12 21.818z"/></svg>,
  goog:<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>,
  img:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>,
  chev_l:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>,
  chev_r:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>,
};

/* ── STOCK BADGE ─────────────────────────────────────────────────── */
const StockBadge = ({state}) => {
  const c=STOCK_COLOR[state]||"#16A34A";
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,fontSize:10,fontWeight:700,color:c,background:c+"18",borderRadius:20,padding:"2px 7px",border:`1px solid ${c}38`}}>
    <span className="stock-dot" style={{background:c}}/>{STOCK_LABEL[state]||"Disponível"}
  </span>;
};
const Spin = ({s=18}) => <span style={{width:s,height:s,border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin .7s linear infinite",display:"inline-block"}}/>;

/* ── COLOR SLIDE PREVIEW ─────────────────────────────────────────── */
/* ── FABRIC IMAGE CARD (grid/list thumbnail) ─────────────────────── */
// Shows mainImage → first gallery photo → color gradient fallback (static)
const FabricThumb = ({ f, height=180 }) => {
  const src = f.mainImage || (f.gallery&&f.gallery[0]) || null;
  const fallback = (f.colors&&f.colors[0]) || {};
  if (src) {
    return (
      <div style={{width:"100%",height,overflow:"hidden",borderRadius:"inherit",position:"relative",background:"#EAD9DF"}}>
        <img src={src} alt={f.name} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
        {/* Category chip */}
        <div style={{position:"absolute",bottom:8,left:8,background:"rgba(0,0,0,.45)",borderRadius:14,padding:"2px 9px",color:"#fff",fontSize:10,fontWeight:600,letterSpacing:.5}}>
          {f.category}
        </div>
      </div>
    );
  }
  // Fallback: first color gradient
  return (
    <div style={{width:"100%",height,background:fallback.gradient||fallback.hex||"linear-gradient(145deg,#C4A8B4,#EAD9DF)",overflow:"hidden",borderRadius:"inherit",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{position:"absolute",inset:0,backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0,rgba(255,255,255,.05) 1px,transparent 0,transparent 50%)",backgroundSize:"14px 14px"}}/>
      <span style={{color:"rgba(255,255,255,.3)",fontSize:11,fontWeight:700,letterSpacing:3,textTransform:"uppercase",position:"relative"}}>{f.category}</span>
    </div>
  );
};

/* ── PHOTO SLIDE (hero in expand modal) ──────────────────────────── */
// slides through mainImage + gallery photos; falls back to color gradients if no photos
const PhotoSlide = ({ f, height=300 }) => {
  // Build slides: real photos first, then color swatches as fallback
  const photos = [f.mainImage, ...(f.gallery||[])].filter(Boolean);
  const colorFallbacks = (f.colors||[]).map(c=>({ type:"color", ...c }));
  const slides = photos.length > 0
    ? photos.map(src=>({ type:"photo", src }))
    : colorFallbacks;

  const [idx,setIdx] = useState(0);
  const [anim,setAnim] = useState(false);
  const total = slides.length;

  const go = (d,e) => {
    if(e) e.stopPropagation();
    if(total<=1) return;
    setAnim(true);
    setTimeout(()=>{ setIdx(i=>(d==="r"?(i+1)%total:(i-1+total)%total)); setAnim(false); }, 180);
  };

  const slide = slides[idx]||{};

  return (
    <div style={{position:"relative",width:"100%",height,overflow:"hidden",borderRadius:"inherit"}} onClick={e=>e.stopPropagation()}>
      {/* Slide content */}
      <div style={{width:"100%",height:"100%",opacity:anim?0:1,transition:"opacity .18s",position:"relative",
        background: slide.type==="color"?(slide.gradient||slide.hex||"#C9B99A"):"#EAD9DF"}}>
        {slide.type==="photo"
          ? <img src={slide.src} alt={f.name} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
          : <div style={{width:"100%",height:"100%",background:slide.gradient||slide.hex||"#888",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
              <div style={{position:"absolute",inset:0,backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0,rgba(255,255,255,.05) 1px,transparent 0,transparent 50%)",backgroundSize:"14px 14px"}}/>
              {slide.stock==="out_of_stock"&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2}}>
                <span style={{color:"#fff",fontSize:12,fontWeight:700,letterSpacing:2,background:"rgba(220,38,38,.75)",padding:"4px 14px",borderRadius:20}}>ESGOTADO</span>
              </div>}
              {slide.name&&<span style={{color:"rgba(255,255,255,.35)",fontSize:13,fontWeight:700,letterSpacing:3,textTransform:"uppercase",position:"relative",zIndex:3}}>{slide.name}</span>}
            </div>}
        {/* Photo type badge */}
        {slide.type==="photo"&&photos.length>1&&
          <div style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,.42)",borderRadius:14,padding:"3px 9px",color:"#fff",fontSize:10,fontWeight:600,zIndex:5}}>
            📷 {idx+1}/{photos.length}
          </div>}
        {/* Color name badge when showing color fallback */}
        {slide.type==="color"&&slide.name&&
          <div style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,.42)",borderRadius:14,padding:"3px 9px",color:"#fff",fontSize:10,fontWeight:600,zIndex:5,maxWidth:"60%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
            {slide.name}
          </div>}
      </div>

      {/* Nav arrows */}
      {total>1&&<>
        <button className="carr-btn" onClick={e=>go("l",e)} style={{position:"absolute",left:8,top:"50%",transform:"translateY(-50%)",width:32,height:32,borderRadius:"50%",background:"rgba(0,0,0,.4)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10}}>
          {I.chev_l}
        </button>
        <button className="carr-btn" onClick={e=>go("r",e)} style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",width:32,height:32,borderRadius:"50%",background:"rgba(0,0,0,.4)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10}}>
          {I.chev_r}
        </button>
        {/* Dot indicators */}
        <div style={{position:"absolute",bottom:10,left:"50%",transform:"translateX(-50%)",display:"flex",gap:5,zIndex:10}}>
          {slides.map((_,i)=>(
            <div key={i} onClick={e=>{e.stopPropagation();setIdx(i);}} style={{width:i===idx?18:6,height:6,borderRadius:3,background:i===idx?"#fff":"rgba(255,255,255,.45)",transition:"all .22s",cursor:"pointer"}}/>
          ))}
        </div>
      </>}
    </div>
  );
};

/* ── COLOR SWATCHES ROW (used in expand modal) ───────────────────── */
const ColorSlide = ({ colors=[], height=190, showInfo=true }) => {
  // kept as alias - only used inside ExpandModal for list/row thumbnails
  const [idx,setIdx] = useState(0);
  const [anim,setAnim] = useState(false);
  const total = colors.length;
  const go = (d,e) => { if(e)e.stopPropagation(); setAnim(true); setTimeout(()=>{ setIdx(i=>(d==="r"?(i+1)%total:(i-1+total)%total)); setAnim(false); }, 180); };
  const c = colors[idx]||{};
  return (
    <div style={{position:"relative",width:"100%",height,overflow:"hidden",borderRadius:"inherit",background:c.gradient||c.hex||"#C9B99A"}} onClick={e=>e.stopPropagation()}>
      <div style={{width:"100%",height:"100%",background:c.gradient||c.hex||"#888",opacity:anim?0:1,transition:"opacity .18s",position:"relative"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0,rgba(255,255,255,.05) 1px,transparent 0,transparent 50%)",backgroundSize:"14px 14px"}}/>
      </div>
      {c.stock==="out_of_stock"&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:3}}>
        <span style={{color:"#fff",fontSize:10,fontWeight:700,background:"rgba(220,38,38,.75)",padding:"3px 10px",borderRadius:20}}>ESGOTADO</span>
      </div>}
      {total>1&&<>
        <button className="carr-btn" onClick={e=>go("l",e)} style={{position:"absolute",left:5,top:"50%",transform:"translateY(-50%)",width:24,height:24,borderRadius:"50%",background:"rgba(0,0,0,.35)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",zIndex:5}}>{I.chev_l}</button>
        <button className="carr-btn" onClick={e=>go("r",e)} style={{position:"absolute",right:5,top:"50%",transform:"translateY(-50%)",width:24,height:24,borderRadius:"50%",background:"rgba(0,0,0,.35)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",zIndex:5}}>{I.chev_r}</button>
        <div style={{position:"absolute",bottom:6,left:"50%",transform:"translateX(-50%)",display:"flex",gap:3,zIndex:5}}>
          {colors.map((_,i)=><div key={i} onClick={e=>{e.stopPropagation();setIdx(i);}} style={{width:i===idx?14:5,height:5,borderRadius:3,background:i===idx?"#fff":"rgba(255,255,255,.4)",transition:"all .2s",cursor:"pointer"}}/>)}
        </div>
      </>}
      {showInfo&&<div style={{position:"absolute",top:6,right:6,background:"rgba(0,0,0,.4)",borderRadius:12,padding:"2px 8px",color:"#fff",fontSize:10,fontWeight:500,maxWidth:"58%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",zIndex:5}}>{c.name||"—"}</div>}
      {total>1&&<div style={{position:"absolute",bottom:18,right:6,background:"rgba(0,0,0,.3)",borderRadius:9,padding:"2px 6px",color:"rgba(255,255,255,.8)",fontSize:9,fontWeight:600,zIndex:5}}>{idx+1}/{total}</div>}
    </div>
  );
};

/* ── DELETE CONFIRM DIALOG ───────────────────────────────────────── */
const DeleteConfirm = ({ fabricName, onConfirm, onCancel }) => (
  <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.7)",zIndex:2500,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div className="del-confirm" style={{background:"#fff",borderRadius:18,padding:"32px 28px",maxWidth:360,width:"100%",boxShadow:"0 20px 56px rgba(0,0,0,.28)",textAlign:"center"}}>
      <div style={{width:52,height:52,borderRadius:"50%",background:"#FEE2E2",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
        <span style={{fontSize:24}}>🗑️</span>
      </div>
      <h3 style={{fontSize:19,fontWeight:600,color:"#1A1A1A",marginBottom:8}}>Excluir tecido?</h3>
      <p style={{fontSize:13,color:"#6B7280",marginBottom:24,lineHeight:1.55}}>
        Tem certeza que deseja excluir <strong style={{color:"#3C1020"}}>"{fabricName}"</strong>? Esta ação não pode ser desfeita.
      </p>
      <div style={{display:"flex",gap:10}}>
        <button onClick={onCancel} style={{flex:1,padding:"11px",borderRadius:10,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:600,color:"#6B7280",transition:"background .15s"}}
          onMouseEnter={e=>e.currentTarget.style.background="#F9FAFB"} onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
          Cancelar
        </button>
        <button onClick={onConfirm} style={{flex:1,padding:"11px",borderRadius:10,border:"none",background:"linear-gradient(135deg,#DC2626,#B91C1C)",cursor:"pointer",fontSize:13,fontWeight:600,color:"#fff",boxShadow:"0 4px 12px rgba(220,38,38,.3)"}}>
          Sim, excluir
        </button>
      </div>
    </div>
  </div>
);


/* ── SYNC BADGE ──────────────────────────────────────────────────── */
const SyncBadge = ({ status }) => {
  const M = {
    syncing:{bg:'#EFF6FF',c:'#3B82F6',dot:'#3B82F6',lbl:'Sincronizando'},
    ok:     {bg:'#F0FDF4',c:'#16A34A',dot:'#16A34A',lbl:'Sincronizado' },
    err:    {bg:'#FFFBEB',c:'#D97706',dot:'#D97706',lbl:'Falha de sync'},
    idle:   {bg:'#F2E8EC',c:'#7A5060',dot:'#C4A8B4',lbl:'Nuvem OK'    },
    offline:{bg:'#F2E8EC',c:'#B8A0A8',dot:'#D1D5DB',lbl:'Somente local'},
  };
  const s=M[status]||M.offline;
  return (
    <div title={s.lbl} style={{display:'flex',alignItems:'center',gap:5,padding:'4px 9px',borderRadius:20,background:s.bg,border:`1px solid ${s.dot}30`,cursor:'default',flexShrink:0}}>
      <div style={{width:7,height:7,borderRadius:'50%',background:s.dot,animation:status==='syncing'?'pulse 1s infinite':undefined}}/>
      <span style={{fontSize:10,fontWeight:700,color:s.c,whiteSpace:'nowrap'}}>{status==='syncing'?'SYNC...':status==='ok'?'☁ SYNC':status==='offline'?'💾 LOCAL':'☁ NUVEM'}</span>
    </div>
  );
};

/* ── FIREBASE SETUP WIZARD ───────────────────────────────────────── */
const FirebaseSetup = ({ onDone, onSkip }) => {
  const [cfg,setCfg]=useState({pid:'',key:'',em:'',pw:'',dbUrl:''});
  const [guide,setGuide]=useState(false);
  const [testing,setTesting]=useState(false);
  const [testOk,setTestOk]=useState(null);
  const [err,setErr]=useState('');
  const up=(k,v)=>setCfg(p=>({...p,[k]:v}));

  const RULES=`{\n  "rules": {\n    "innova": {\n      ".read": "auth != null",\n      ".write": "auth != null"\n    }\n  }\n}`;

  const test=async()=>{
    if(!cfg.pid||!cfg.key||!cfg.em||!cfg.pw){setErr('Preencha todos os campos obrigatórios.');return;}
    setTesting(true);setTestOk(null);setErr('');
    try{
      const ok=await Cloud.testCfg(cfg);
      setTestOk(ok);
      if(!ok)setErr('Conexão falhou. Verifique Project ID, API Key e credenciais.');
    }catch(e){setTestOk(false);setErr(e.message);}
    setTesting(false);
  };

  const save=async()=>{
    if(!testOk){setErr('Clique em "Testar Conexão" antes de salvar.');return;}
    await Cloud.saveCfg(cfg);
    onDone();
  };

  const inp={width:'100%',padding:'10px 13px',borderRadius:9,border:'1.5px solid #EAD9DF',background:'#FDF9FB',fontSize:12,color:'#3C1020',transition:'border-color .2s'};
  const onF=e=>e.target.style.borderColor='#C4A44A', onB=e=>e.target.style.borderColor='#EAD9DF';

  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(145deg,#2A0E1C 0%,#4A1830 50%,#1E0814 100%)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div className="asc" style={{background:'rgba(250,247,249,.97)',borderRadius:24,padding:'36px 32px',width:'100%',maxWidth:520,boxShadow:'0 28px 72px rgba(0,0,0,.5)',maxHeight:'92vh',overflowY:'auto'}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <img src={LOGO_B64} alt="Innova Brazil" style={{width:170,maxWidth:'100%',marginBottom:14,borderRadius:6}}/>
          <div style={{display:'inline-flex',alignItems:'center',gap:7,background:'#EFF6FF',borderRadius:20,padding:'5px 14px',marginTop:4}}>
            <span style={{fontSize:18}}>☁️</span>
            <span style={{fontSize:11,fontWeight:700,color:'#1D4ED8',letterSpacing:.5}}>CONFIGURAR SINCRONIZAÇÃO EM NUVEM</span>
          </div>
          <p style={{fontSize:12,color:'#7A5060',marginTop:10,lineHeight:1.6}}>Sincronize seus dados em tempo real entre todos os dispositivos usando o Firebase (gratuito).</p>
        </div>

        {/* Guide */}
        <button onClick={()=>setGuide(p=>!p)} style={{width:'100%',padding:'10px 14px',borderRadius:10,border:'1px solid #C4A44A40',background:'#FDF8EE',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14,fontSize:11,fontWeight:700,color:'#C4A44A'}}>
          <span>📋 Passo a passo para configurar o Firebase</span>
          <span style={{transition:'transform .2s',transform:guide?'rotate(180deg)':'none',display:'inline-block'}}>▼</span>
        </button>
        {guide&&(
          <div style={{background:'#F0F7FF',borderRadius:12,padding:14,marginBottom:14,border:'1px solid #BFDBFE',fontSize:11,color:'#1E3A5F',lineHeight:1.75}}>
            <p style={{fontWeight:700,color:'#1D4ED8',marginBottom:8}}>Configuração (100% gratuita no plano Spark do Firebase)</p>
            <ol style={{paddingLeft:16}}>
              {[
                'Acesse console.firebase.google.com e clique em "Criar um projeto"',
                'No menu lateral: Build → Realtime Database → "Create database" → Modo de teste → avançar',
                'Build → Authentication → "Get started" → habilite "E-mail/senha"',
                'Em Authentication → Users → "Add user" → crie um e-mail/senha exclusivos para o app (ex: app@innovabrazil.com / senhaforte123)',
                '⚙️ Project Settings → aba "General" → "Your apps" → ícone Web (</>) → registre o app → copie apiKey e projectId',
                'Realtime Database → Rules → cole as regras ao lado → Publish',
              ].map((s,i)=><li key={i} style={{marginBottom:5}}>{s}</li>)}
            </ol>
            <div style={{background:'#1E293B',borderRadius:8,padding:10,marginTop:10}}>
              <p style={{color:'#94A3B8',fontSize:9,marginBottom:4,letterSpacing:.5}}>REGRAS DE SEGURANÇA — cole no Firebase</p>
              <pre style={{color:'#7DD3FC',fontSize:10,margin:0,lineHeight:1.5,whiteSpace:'pre'}}>{RULES}</pre>
              <button onClick={()=>navigator.clipboard?.writeText(RULES)} style={{marginTop:6,padding:'3px 9px',borderRadius:6,border:'none',background:'#334155',color:'#94A3B8',cursor:'pointer',fontSize:9,fontWeight:700}}>📋 Copiar regras</button>
            </div>
            <div style={{marginTop:10,padding:'8px 10px',background:'#FEF3C7',borderRadius:7,border:'1px solid #FDE68A'}}>
              <p style={{fontSize:10,color:'#92400E',lineHeight:1.5}}>
                <strong>🔒 Sobre proteção do código-fonte:</strong> Em aplicativos web, o JavaScript é visível no DevTools do navegador — isso é uma limitação técnica fundamental da web. O que protegemos efetivamente são os <strong>dados</strong> (via Firebase Security Rules + autenticação obrigatória) e o <strong>acesso</strong> (bloqueio por tentativas, sessões). Para ofuscação total do código seria necessário um servidor backend dedicado.
              </p>
            </div>
          </div>
        )}

        {/* Config fields */}
        <div style={{display:'grid',gap:10,marginBottom:12}}>
          {[
            ['pid','PROJECT ID *','meu-projeto-abc123'],
            ['key','API KEY (Web) *','AIzaSyB...'],
            ['em','E-MAIL DO USUÁRIO DO APP *','app@innovabrazil.com'],
          ].map(([k,lbl,ph])=>(
            <div key={k}>
              <label style={{display:'block',fontSize:10,fontWeight:700,color:'#C4A44A',marginBottom:3,letterSpacing:.5}}>{lbl}</label>
              <input value={cfg[k]} onChange={e=>up(k,e.target.value)} placeholder={ph} style={inp} onFocus={onF} onBlur={onB}/>
            </div>
          ))}
          <div>
            <label style={{display:'block',fontSize:10,fontWeight:700,color:'#C4A44A',marginBottom:3,letterSpacing:.5}}>SENHA DO USUÁRIO DO APP *</label>
            <input type="password" value={cfg.pw} onChange={e=>up('pw',e.target.value)} placeholder="senha forte" style={inp} onFocus={onF} onBlur={onB}/>
          </div>
          <div>
            <label style={{display:'block',fontSize:10,fontWeight:700,color:'#7A5060',marginBottom:3,letterSpacing:.5}}>URL DO BANCO (opcional)</label>
            <input value={cfg.dbUrl} onChange={e=>up('dbUrl',e.target.value)} placeholder="https://meu-projeto-default-rtdb.firebaseio.com" style={inp} onFocus={onF} onBlur={onB}/>
          </div>
        </div>

        {err&&<div style={{background:'#FEF2F2',border:'1px solid #FCA5A5',borderRadius:8,padding:'8px 12px',marginBottom:10,color:'#DC2626',fontSize:11}}>{err}</div>}
        {testOk===true&&<div style={{background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:8,padding:'8px 12px',marginBottom:10,color:'#16A34A',fontSize:11,fontWeight:700}}>✓ Conexão bem-sucedida! Clique em "Ativar" para salvar.</div>}

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          <button onClick={test} disabled={testing} className="bt" style={{padding:'12px',borderRadius:11,border:'1.5px solid #C4A44A',background:'#FDF8EE',cursor:'pointer',color:'#C4A44A',fontSize:12,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
            {testing?<Spin s={15}/>:'🔌'} Testar Conexão
          </button>
          <button onClick={save} disabled={!testOk} className="bt" style={{padding:'12px',borderRadius:11,border:'none',cursor:testOk?'pointer':'not-allowed',background:testOk?'linear-gradient(135deg,#C4A44A,#D4B45A)':'#EAD9DF',color:testOk?'#fff':'#B8A0A8',fontSize:12,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',gap:6,boxShadow:testOk?'0 4px 14px rgba(196,164,74,.3)':'none'}}>
            ☁️ Ativar Sincronização
          </button>
        </div>

        <button onClick={onSkip} style={{width:'100%',marginTop:10,padding:'9px',borderRadius:9,border:'none',background:'none',cursor:'pointer',color:'#B8A0A8',fontSize:11}}>
          Pular — usar somente neste dispositivo
        </button>
      </div>
    </div>
  );
};

/* ── LOGIN ───────────────────────────────────────────────────────── */
const LoginScreen = ({ onLogin }) => {
  const [email,setEmail]=useState("");
  const [pw,setPw]=useState("");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);

  const doLogin = async () => {
    const em = email.trim().toLowerCase();
    if(!em||!pw.trim()){setErr("Preencha e-mail e senha.");return;}
    // Rate-limit check
    const mins = Sec.mins(em);
    if(mins>0){setErr(`Conta bloqueada por ${mins} min. Muitas tentativas incorretas.`);return;}
    setLoading(true); setErr("");
    await new Promise(r=>setTimeout(r,700));
    try {
      const stored = await DB.load("users_v1", null);
      const users = (stored && stored.length) ? stored : [SUPER_ADMIN_SEED];
      const found = users.find(u=>u.email.toLowerCase()===em&&u.password===pw&&u.active!==false);
      if(found) {
        Sec.clear(em);
        Sec.start(found.id);
        onLogin({
          role:"admin", name:found.name, email:found.email,
          isSuperAdmin:!!found.isSuperAdmin,
          permissions:found.permissions||NO_PERMS,
          userId:found.id,
        });
      } else {
        Sec.fail(em);
        const left = Sec.left(em);
        if(left===0) setErr("Conta bloqueada por 15 minutos após várias tentativas incorretas.");
        else setErr(`E-mail ou senha incorretos. ${left} tentativa${left!==1?'s':''} restante${left!==1?'s':''}.`);
      }
    } catch { setErr("Erro ao verificar credenciais. Tente novamente."); }
    setLoading(false);
  };

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#2A0E1C 0%,#4A1830 50%,#1E0814 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:20,position:"relative",overflow:"hidden"}}>
      {[[-180,-180,580],[280,260,480]].map(([x,y,s],i)=>(
        <div key={i} style={{position:"absolute",left:x,top:y,width:s,height:s,borderRadius:"50%",background:i===0?"radial-gradient(circle,rgba(196,164,74,.16) 0%,transparent 70%)":"radial-gradient(circle,rgba(100,20,50,.1) 0%,transparent 70%)",pointerEvents:"none"}}/>
      ))}
      <div className="asc" style={{background:"rgba(250,247,249,.97)",borderRadius:24,padding:"44px 40px",width:"100%",maxWidth:420,boxShadow:"0 28px 72px rgba(0,0,0,.5)"}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <img src={LOGO_B64} alt="Innova Brazil" style={{width:200,maxWidth:"100%",marginBottom:14,borderRadius:6}}/>
          <p style={{color:"#7A5060",fontSize:11,fontWeight:600,letterSpacing:2}}>CATÁLOGO DIGITAL PROFISSIONAL</p>
        </div>

        <div style={{marginBottom:14}}>
          <label style={{display:"block",fontSize:11,fontWeight:700,color:"#7A5060",marginBottom:5,letterSpacing:.5}}>E-MAIL</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="seu@email.com"
            style={{width:"100%",padding:"12px 14px",borderRadius:10,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:13,color:"#3C1020",transition:"border-color .2s"}}
            onFocus={e=>e.target.style.borderColor="#C4A44A"} onBlur={e=>e.target.style.borderColor="#EAD9DF"}/>
        </div>

        <div style={{marginBottom:20}}>
          <label style={{display:"block",fontSize:11,fontWeight:700,color:"#7A5060",marginBottom:5,letterSpacing:.5}}>SENHA</label>
          <input type="password" value={pw} onChange={e=>setPw(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&doLogin()} placeholder="••••••••"
            style={{width:"100%",padding:"12px 14px",borderRadius:10,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:13,color:"#3C1020",transition:"border-color .2s"}}
            onFocus={e=>e.target.style.borderColor="#C4A44A"} onBlur={e=>e.target.style.borderColor="#EAD9DF"}/>
        </div>

        {err&&(
          <div style={{background:"#FEF2F2",border:"1px solid #FCA5A5",borderRadius:9,padding:"10px 14px",marginBottom:16,color:"#DC2626",fontSize:12,lineHeight:1.5}}>
            {err}
          </div>
        )}

        <button onClick={doLogin} className="bt" disabled={loading}
          style={{width:"100%",padding:"13px",borderRadius:11,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A 0%,#D4B45A 50%,#C4A44A 100%)",color:"#fff",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.32)"}}>
          {loading ? <Spin/> : "Entrar no Catálogo"}
        </button>

        <div style={{textAlign:"center",marginTop:22,padding:"14px 0 0",borderTop:"1px solid #EAD9DF"}}>
          <p style={{fontSize:11,color:"#B8A0A8",lineHeight:1.6}}>
            Acesso restrito a usuários cadastrados.<br/>
            Entre em contato com o administrador para obter suas credenciais.
          </p>
        </div>
      </div>
    </div>
  );
};

/* ── EXPAND MODAL (viewer) ───────────────────────────────────────── */
const ExpandModal = ({ f, onClose, onEdit, isAdmin, waNumber, perms }) => {
  const [tab,setTab]=useState("fabric");
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.75)",zIndex:1000,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        {/* Photo slide hero — shows mainImage + gallery photos; falls back to colors */}
        <div style={{margin:"10px 18px 0",borderRadius:18,overflow:"hidden",position:"relative"}}>
          <PhotoSlide f={f} height={300}/>
          <button onClick={onClose} style={{position:"absolute",top:10,left:10,width:34,height:34,borderRadius:"50%",background:"rgba(0,0,0,.45)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",zIndex:20}}>{I.x}</button>
          <div style={{position:"absolute",bottom:10,left:10,background:"rgba(0,0,0,.48)",borderRadius:20,padding:"3px 10px",color:"#fff",fontSize:11,fontWeight:500,zIndex:20}}>{f.category}</div>
        </div>
        <div style={{padding:"18px 22px 0"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
            <h2 className="fd" style={{fontSize:28,fontWeight:400,color:"#3C1020",lineHeight:1.1}}>{f.name}</h2>
            {isAdmin&&(perms?.editFabric!==false)&&<button onClick={()=>onEdit(f)} style={{background:"#F2E8EC",border:"none",borderRadius:9,padding:"7px 12px",cursor:"pointer",color:"#7A5060",display:"flex",alignItems:"center",gap:5,fontSize:12,fontWeight:600,flexShrink:0,marginLeft:8}}>
              {I.edit} Editar
            </button>}
          </div>
          {/* Status & Deposito badges */}
          {(f.statusEntrega||f.deposito)&&<div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:10}}>
            {f.statusEntrega&&<span style={{fontSize:11,fontWeight:700,padding:"3px 12px",borderRadius:20,background:f.statusEntrega==="PRONTA ENTREGA"?"#F0FDF4":"#FFFBEB",color:f.statusEntrega==="PRONTA ENTREGA"?"#16A34A":"#D97706",border:"1px solid "+(f.statusEntrega==="PRONTA ENTREGA"?"#BBF7D0":"#FDE68A")}}>
              {f.statusEntrega==="PRONTA ENTREGA"?"✓ Pronta Entrega":"⏳ Programado"}
            </span>}
            {f.deposito&&<span style={{fontSize:11,fontWeight:500,padding:"3px 12px",borderRadius:20,background:"#F2E8EC",color:"#7A5060",border:"1px solid #D8C0CA"}}>
              📦 {f.deposito}
            </span>}
          </div>}
          {/* All colors row */}
          <div style={{marginBottom:12}}>
            <p style={{fontSize:10,fontWeight:700,color:"#7A5060",letterSpacing:1,marginBottom:7}}>TODAS AS CORES</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
              {(f.colors||[]).map((c,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:5,background:c.stock==="out_of_stock"?"#F9FAFB":"#fff",border:"1px solid #EAD9DF",borderRadius:20,padding:"3px 10px 3px 5px",opacity:c.stock==="out_of_stock"?.55:1}}>
                  <div style={{width:18,height:18,borderRadius:"50%",background:c.hex,border:"1.5px solid rgba(0,0,0,.1)",position:"relative",flexShrink:0}}>
                    {c.stock==="out_of_stock"&&<div style={{position:"absolute",inset:0,borderRadius:"50%",background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:8}}>✕</div>}
                  </div>
                  <span style={{fontSize:11,fontWeight:500,color:c.stock==="out_of_stock"?"#9CA3AF":"#3C1020"}}>{c.name}</span>
                  <StockBadge state={c.stock}/>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:14}}>
            {(f.tags||[]).map(t=><span key={t} className="tag">{t}</span>)}
          </div>
          <div style={{display:"flex",gap:3,marginBottom:14,background:"#EAD9DF",borderRadius:11,padding:3}}>
            {[["fabric","Tecido"],["specs","Especificações"],["app","Aplicações"]].map(([k,lbl])=>(
              <button key={k} onClick={()=>setTab(k)} style={{flex:1,padding:"8px 4px",borderRadius:9,border:"none",cursor:"pointer",fontSize:12,fontWeight:500,background:tab===k?"#fff":"transparent",color:tab===k?"#C4A44A":"#7A5060",boxShadow:tab===k?"0 1px 6px rgba(0,0,0,.08)":"none",transition:"all .2s"}}>{lbl}</button>
            ))}
          </div>
          {tab==="fabric"&&<div className="afd"><p style={{fontSize:14,color:"#4A2030",lineHeight:1.75,marginBottom:12}}>{f.description}</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {[["Material",f.material],["Largura",f.width],["Gramatura",f.weight]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{background:"#fff",borderRadius:10,padding:"10px 12px",border:"1px solid #EAD9DF"}}>
                  <div style={{fontSize:9,fontWeight:700,color:"#C4A44A",letterSpacing:1,marginBottom:2}}>{k.toUpperCase()}</div>
                  <div style={{fontSize:12,fontWeight:500,color:"#3C1020"}}>{v}</div>
                </div>
              ))}
            </div>
          </div>}
          {tab==="specs"&&<div className="afd" style={{background:"#fff",borderRadius:12,padding:14,border:"1px solid #EAD9DF"}}>
            {[["Categoria",f.category],["Código",f.sku],["Material",f.material],["Processo",f.processo],["Depósito",f.deposito],["Status Entrega",f.statusEntrega],["Largura",f.width],["Gramatura",f.weight]].filter(([,v])=>v).map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid #F2E8EC"}}>
                <span style={{fontSize:13,color:"#7A5060",fontWeight:500}}>{k}</span>
                <span style={{fontSize:13,color:"#3C1020",fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>}
          {tab==="app"&&<div className="afd">{!(f.appImages||[]).length
            ?<div style={{textAlign:"center",padding:"28px 0",color:"#B8A0A8"}}>{I.img}<p style={{fontSize:13,marginTop:8}}>Nenhuma foto de aplicação.</p></div>
            :<div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>{(f.appImages||[]).map((img,i)=><div key={i} style={{aspectRatio:"1",borderRadius:12,overflow:"hidden"}}><img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/></div>)}</div>}
          </div>}
          <button onClick={()=>window.open(`https://wa.me/${waNumber||"5511999999999"}?text=Olá! Vi no catálogo Innova Brazil e tenho interesse no tecido: ${f.name}`,"_blank")}
            style={{marginTop:20,width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#25D366 0%,#128C7E 100%)",color:"#fff",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(37,211,102,.25)"}}>
            {I.wa} Solicitar via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── STOCK MANAGER ───────────────────────────────────────────────── */
const StockManager = ({ fabrics, onSave, onClose }) => {
  const [local,setLocal]=useState(fabrics.map(f=>({...f,colors:(f.colors||[]).map(c=>({...c}))})));
  const [saving,setSaving]=useState(false);
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);
  const setStock=(fId,ci,st)=>setLocal(prev=>prev.map(f=>f.id===fId?{...f,colors:f.colors.map((c,i)=>i===ci?{...c,stock:st}:c)}:f));

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1100,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 0"}}>
          <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Controle de Estoque</h2>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060"}}>{I.x}</button>
        </div>
        <p style={{fontSize:12,color:"#B8A0A8",padding:"5px 22px 14px"}}>Gerencie disponibilidade de cada cor</p>
        <div style={{padding:"0 16px"}}>
          {local.map(f=>(
            <div key={f.id} style={{background:"#fff",borderRadius:14,marginBottom:10,overflow:"hidden",border:"1px solid #EAD9DF"}}>
              <div style={{display:"flex",alignItems:"center",gap:11,padding:"10px 14px",borderBottom:"1px solid #F2E8EC",background:"#FDF9FB"}}>
                <div style={{width:42,height:42,borderRadius:9,overflow:"hidden",flexShrink:0,background:f.colors?.[0]?.gradient||"#C4A44A"}}/>
                <div>
                  <div style={{fontSize:9,fontWeight:700,color:"#C4A44A",letterSpacing:1}}>{f.category.toUpperCase()}</div>
                  <div className="fd" style={{fontSize:16,fontWeight:400,color:"#3C1020"}}>{f.name}</div>
                </div>
              </div>
              <div style={{padding:"8px 14px"}}>
                {(f.colors||[]).map((c,ci)=>(
                  <div key={ci} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:ci<f.colors.length-1?"1px solid #F9F0F4":"none"}}>
                    <div style={{width:22,height:22,borderRadius:"50%",background:c.hex,border:"1.5px solid rgba(0,0,0,.1)",flexShrink:0}}/>
                    <span style={{fontSize:12,fontWeight:500,flex:1,color:"#3C1020"}}>{c.name}</span>
                    <div style={{display:"flex",gap:3}}>
                      {Object.entries(STOCK_LABEL).map(([st,lbl])=>(
                        <button key={st} onClick={()=>setStock(f.id,ci,st)} style={{
                          padding:"3px 8px",borderRadius:20,border:`1.5px solid ${c.stock===st?STOCK_COLOR[st]:"#EAD9DF"}`,
                          background:c.stock===st?STOCK_COLOR[st]+"1A":"#fff",
                          color:c.stock===st?STOCK_COLOR[st]:"#B8A0A8",
                          fontSize:9,fontWeight:700,cursor:"pointer",transition:"all .18s",display:"flex",alignItems:"center",gap:3,
                        }}>
                          <span className="stock-dot" style={{background:c.stock===st?STOCK_COLOR[st]:"#D1D5DB"}}/>{lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{padding:"14px 16px 0"}}>
          <button onClick={async()=>{setSaving(true);await new Promise(r=>setTimeout(r,400));onSave(local);setSaving(false);}} className="bt" disabled={saving}
            style={{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.28)"}}>
            {saving?<Spin/>:"Salvar Estoque"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── FABRIC FORM ─────────────────────────────────────────────────── */
const FabricForm = ({ fabric, onSave, onClose, onDelete, cats=DEFAULT_CATS }) => {
  const isEdit=!!fabric;
  const [form,setForm]=useState(fabric||{name:"",category:"Couro Sintético",description:"",material:"",width:"",weight:"",tags:"",mainImage:null,gallery:[],appImages:[],colors:[{hex:"#C4A44A",name:"Dourado",stock:"available",gradient:"linear-gradient(145deg,#C4A44A 0%,#A07820 60%,#785000 100%)"}]});
  const [saving,setSaving]=useState(false);
  const [newHex,setNewHex]=useState("#C4A44A");
  const [newName,setNewName]=useState("");
  const mainRef=useRef(),gallRef=useRef(),appRef=useRef();
  const up=(k,v)=>setForm(f=>({...f,[k]:v}));
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const addColor=()=>{
    if(!newName.trim())return;
    const grad=`linear-gradient(145deg,${newHex} 0%,${newHex}CC 60%,${newHex}88 100%)`;
    up("colors",[...(form.colors||[]),{hex:newHex,name:newName.trim(),stock:"available",gradient:grad}]);
    setNewName("");
  };
  const removeColor=i=>up("colors",(form.colors||[]).filter((_,j)=>j!==i));
  const changeColorStock=(i,st)=>up("colors",(form.colors||[]).map((c,j)=>j===i?{...c,stock:st}:c));
  const renameColor=(i,n)=>up("colors",(form.colors||[]).map((c,j)=>j===i?{...c,name:n}:c));
  const recolorHex=(i,h)=>up("colors",(form.colors||[]).map((c,j)=>j===i?{...c,hex:h,gradient:`linear-gradient(145deg,${h} 0%,${h}CC 60%,${h}88 100%)`}:c));

  const handle=async()=>{
    if(!form.name.trim())return;
    setSaving(true);
    const tags=typeof form.tags==="string"?form.tags.split(",").map(t=>t.trim()).filter(Boolean):(form.tags||[]);
    await new Promise(r=>setTimeout(r,400));
    onSave({...form,tags,id:form.id||uid()});
    setSaving(false);
  };
  const inp={width:"100%",padding:"10px 13px",borderRadius:9,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:13,color:"#3C1020",transition:"border-color .2s"};
  const onF=e=>e.target.style.borderColor="#C4A44A",onB=e=>e.target.style.borderColor="#EAD9DF";

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1200,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 0"}}>
          <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>{isEdit?"Editar Tecido":"Novo Tecido"}</h2>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060"}}>{I.x}</button>
        </div>
        <div style={{padding:"16px 22px 0"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
            <div style={{gridColumn:"1/-1"}}>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>NOME DO TECIDO *</label>
              <input value={form.name} onChange={e=>up("name",e.target.value)} placeholder="Ex: Nero Supremo" style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>CATEGORIA</label>
              <select value={form.category} onChange={e=>up("category",e.target.value)} style={{...inp,appearance:"none"}}>
                {cats.filter(c=>c!=="Todos").map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>MATERIAL</label>
              <input value={form.material} onChange={e=>up("material",e.target.value)} placeholder="Ex: 100% Poliuretano" style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>LARGURA</label>
              <input value={form.width} onChange={e=>up("width",e.target.value)} placeholder="1,40m" style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>GRAMATURA</label>
              <input value={form.weight} onChange={e=>up("weight",e.target.value)} placeholder="320g/m²" style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>TAGS</label>
              <input value={typeof form.tags==="string"?form.tags:(form.tags||[]).join(", ")} onChange={e=>up("tags",e.target.value)} placeholder="luxo, impermeável, cód. produto..." style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div style={{gridColumn:"1/-1"}}>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>Nº DO PROCESSO</label>
              <input value={form.processo||""} onChange={e=>up("processo",e.target.value)} placeholder="Ex: 2511, 2512..." style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>STATUS DE ENTREGA</label>
              <select value={form.statusEntrega||""} onChange={e=>up("statusEntrega",e.target.value)} style={{...inp,appearance:"none"}}>
                <option value="">Não definido</option>
                <option value="PRONTA ENTREGA">✓ Pronta Entrega</option>
                <option value="PROGRAMADO">⏳ Programado</option>
              </select>
            </div>
            <div>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>DEPÓSITO</label>
              <input value={form.deposito||""} onChange={e=>up("deposito",e.target.value)} placeholder="Ex: FILIAL2 (SC), 1000..." style={inp} onFocus={onF} onBlur={onB}/>
            </div>
            <div style={{gridColumn:"1/-1"}}>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>DESCRIÇÃO</label>
              <textarea value={form.description} onChange={e=>up("description",e.target.value)} rows={2} placeholder="Descreva o tecido..." style={{...inp,resize:"vertical"}} onFocus={onF} onBlur={onB}/>
            </div>
          </div>

          {/* Colors management */}
          <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:7,letterSpacing:.5}}>CORES (mín. 4 recomendadas)</label>
          {(form.colors||[]).map((c,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:7,marginBottom:6,background:"#fff",borderRadius:9,padding:"6px 10px",border:"1px solid #EAD9DF"}}>
              <input type="color" value={c.hex} onChange={e=>recolorHex(i,e.target.value)} style={{width:28,height:28,borderRadius:6,border:"1px solid #EAD9DF",padding:2,cursor:"pointer"}}/>
              <input value={c.name} onChange={e=>renameColor(i,e.target.value)} style={{...inp,flex:1,padding:"6px 8px",fontSize:12}} onFocus={onF} onBlur={onB}/>
              <select value={c.stock} onChange={e=>changeColorStock(i,e.target.value)} style={{fontSize:10,border:"1px solid #EAD9DF",borderRadius:6,padding:"4px 5px",background:"#FDF9FB",color:STOCK_COLOR[c.stock],fontWeight:700}}>
                {Object.entries(STOCK_LABEL).map(([k,v])=><option key={k} value={k}>{v}</option>)}
              </select>
              <button onClick={()=>removeColor(i)} style={{background:"none",border:"none",cursor:"pointer",color:"#D1D5DB",padding:2,display:"flex",flexShrink:0,transition:"color .15s"}} onMouseEnter={e=>e.currentTarget.style.color="#DC2626"} onMouseLeave={e=>e.currentTarget.style.color="#D1D5DB"}>{I.trash}</button>
            </div>
          ))}
          <div style={{display:"flex",gap:7,marginTop:6}}>
            <input type="color" value={newHex} onChange={e=>setNewHex(e.target.value)} style={{width:36,height:36,borderRadius:7,border:"1px solid #EAD9DF",padding:2,cursor:"pointer"}}/>
            <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Nome da nova cor" style={{...inp,flex:1}} onFocus={onF} onBlur={onB} onKeyDown={e=>e.key==="Enter"&&addColor()}/>
            <button onClick={addColor} style={{padding:"0 14px",borderRadius:9,border:"none",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",cursor:"pointer",fontWeight:700,fontSize:16,flexShrink:0}}>+</button>
          </div>

          {/* Image uploads */}
          {[["Foto Principal","mainImage",mainRef,false],["Galeria do Tecido","gallery",gallRef,true],["Fotos de Aplicação","appImages",appRef,true]].map(([lbl,key,ref,multi])=>(
            <div key={key} style={{marginTop:12}}>
              <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>{lbl.toUpperCase()}</label>
              <input ref={ref} type="file" accept="image/*" multiple={multi} onChange={async e=>{
                const files=Array.from(e.target.files);if(!files.length)return;
                const bs=await Promise.all(files.map(b64));
                multi?up(key,[...(form[key]||[]),...bs]):up(key,bs[0]);
              }} style={{display:"none"}}/>
              <button onClick={()=>ref.current.click()} style={{width:"100%",padding:"9px",borderRadius:9,border:"2px dashed #C4A8B4",background:"#FDF9FB",cursor:"pointer",color:"#7A5060",fontSize:12,fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
                {I.img}<span>Selecionar {multi?"imagens":"imagem"}</span>
              </button>
              {(key==="mainImage"?(form.mainImage?[form.mainImage]:[]):(form[key]||[])).length>0&&(
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>
                  {(key==="mainImage"?[form.mainImage]:form[key]).map((img,i)=>(
                    <div key={i} style={{position:"relative",width:60,height:60,borderRadius:8,overflow:"hidden"}}>
                      <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                      <button onClick={()=>key==="mainImage"?up("mainImage",null):up(key,(form[key]||[]).filter((_,j)=>j!==i))} style={{position:"absolute",top:2,right:2,width:17,height:17,borderRadius:"50%",background:"rgba(0,0,0,.55)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9}}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div style={{display:"flex",gap:10,marginTop:14}}>
            {isEdit&&<button onClick={()=>onDelete(fabric.id)} className="dl" style={{padding:"12px 14px",borderRadius:10,border:"1px solid #EAD9DF",background:"#FDF9FB",cursor:"pointer",color:"#7A5060",display:"flex",alignItems:"center",gap:5,fontSize:12,fontWeight:500,flexShrink:0}}>{I.trash} Excluir</button>}
            <button onClick={handle} className="bt" disabled={saving} style={{flex:1,padding:"13px",borderRadius:11,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.25)"}}>
              {saving?<Spin/>:(isEdit?"Salvar Alterações":"Adicionar Tecido")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── FABRIC CARD (Grid) ──────────────────────────────────────────── */
const FCard = ({ f, onClick, onDelete, isAdmin, perms }) => {
  const [hovered,setHovered]=useState(false);
  const outCount=(f.colors||[]).filter(c=>c.stock==="out_of_stock").length;
  const lowCount=(f.colors||[]).filter(c=>c.stock==="low_stock").length;

  return (
    <div className="afd" style={{background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 3px 16px rgba(60,16,32,.07)",border:"1px solid #EAD9DF",position:"relative"}}
      onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
      {/* Delete button (admin only, visible on hover) */}
      {isAdmin&&(perms?.deleteFabric!==false)&&hovered&&<button onClick={e=>{e.stopPropagation();onDelete(f);}}
        style={{position:"absolute",top:8,left:8,zIndex:20,width:30,height:30,borderRadius:"50%",background:"rgba(220,38,38,.85)",border:"none",cursor:"pointer",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 8px rgba(220,38,38,.4)",transition:"all .18s"}}
        title="Excluir tecido">
        {I.trash}
      </button>}
      <div onClick={()=>onClick(f)} style={{cursor:"pointer"}}>
        <FabricThumb f={f} height={180}/>
        <div style={{padding:"12px 14px 14px"}}>
          <div style={{fontSize:9,fontWeight:700,color:"#C4A44A",letterSpacing:1.4,marginBottom:3}}>{f.category.toUpperCase()}</div>
          <h3 className="fd" style={{fontSize:18,fontWeight:400,color:"#3C1020",marginBottom:6,lineHeight:1.15}}>{f.name}</h3>
          <div style={{display:"flex",gap:5,marginBottom:6,flexWrap:"wrap",alignItems:"center"}}>
            {(f.colors||[]).map((c,i)=>(
              <div key={i} title={`${c.name} — ${STOCK_LABEL[c.stock]||"Disponível"}`} style={{width:15,height:15,borderRadius:"50%",background:c.hex,border:"1.5px solid rgba(255,255,255,.7)",boxShadow:"0 1px 3px rgba(0,0,0,.18)",flexShrink:0,opacity:c.stock==="out_of_stock"?.35:1,position:"relative"}}>
                {c.stock==="low_stock"&&<div style={{position:"absolute",inset:-1,borderRadius:"50%",border:"2px solid #D97706"}}/>}
              </div>
            ))}
            <span style={{fontSize:10,color:"#B8A0A8",marginLeft:2}}>{(f.colors||[]).length} cor{(f.colors||[]).length!==1?"es":""}</span>
          </div>
          {outCount>0&&<div style={{fontSize:10,color:"#DC2626",fontWeight:600,marginBottom:3}}>⚠ {outCount} cor{outCount>1?"es":""} esgotada{outCount>1?"s":""}</div>}
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
            {(f.tags||[]).slice(0,2).map(t=><span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── FABRIC ROW (List) ───────────────────────────────────────────── */
const FRow = ({ f, onClick, onDelete, isAdmin, perms }) => (
  <div className="afd" style={{background:"#fff",borderRadius:14,display:"flex",alignItems:"center",gap:12,padding:10,boxShadow:"0 2px 10px rgba(60,16,32,.06)",border:"1px solid #EAD9DF",position:"relative"}}>
    <div style={{width:80,height:80,borderRadius:12,overflow:"hidden",flexShrink:0}} onClick={()=>onClick(f)}>
      <FabricThumb f={f} height={80}/>
    </div>
    <div style={{flex:1,minWidth:0,cursor:"pointer"}} onClick={()=>onClick(f)}>
      <div style={{fontSize:9,fontWeight:700,color:"#C4A44A",letterSpacing:1.2,marginBottom:2}}>{f.category.toUpperCase()}</div>
      <h3 className="fd" style={{fontSize:18,fontWeight:400,color:"#3C1020",marginBottom:4,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.name}</h3>
      <div style={{display:"flex",gap:4,alignItems:"center"}}>
        {(f.colors||[]).slice(0,6).map((c,i)=><div key={i} style={{width:13,height:13,borderRadius:"50%",background:c.hex,border:"1.5px solid rgba(255,255,255,.7)",boxShadow:"0 1px 3px rgba(0,0,0,.16)",opacity:c.stock==="out_of_stock"?.3:1}}/>)}
        <span style={{fontSize:10,color:"#B8A0A8"}}>{(f.colors||[]).length}</span>
      </div>
    </div>
    {isAdmin&&(perms?.deleteFabric!==false)&&<button onClick={e=>{e.stopPropagation();onDelete(f);}} style={{width:30,height:30,borderRadius:"50%",background:"#FEE2E2",border:"none",cursor:"pointer",color:"#DC2626",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .18s"}}
      onMouseEnter={e=>e.currentTarget.style.background="#FECACA"} onMouseLeave={e=>e.currentTarget.style.background="#FEE2E2"} title="Excluir">
      {I.trash}
    </button>}
    <div style={{color:"#C4A8B4",cursor:"pointer",flexShrink:0}} onClick={()=>onClick(f)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
    </div>
  </div>
);

/* ── ADMIN DASHBOARD ─────────────────────────────────────────────── */
const AdminDash = ({ fabrics, cats=DEFAULT_CATS, users=[], settings={}, isSuperAdmin=false }) => {
  const total=fabrics.length;
  const allColors=fabrics.flatMap(f=>f.colors||[]);
  const available=allColors.filter(c=>c.stock==="available").length;
  const low=allColors.filter(c=>c.stock==="low_stock").length;
  const out=allColors.filter(c=>c.stock==="out_of_stock").length;
  const byCat=cats.filter(c=>c!=="Todos").map(c=>({cat:c,count:fabrics.filter(f=>f.category===c).length})).filter(d=>d.count>0);
  const stats=[{l:"Tecidos",v:total,c:"#C4A44A",bg:"#FDF8EE"},{l:"Disponíveis",v:available,c:"#16A34A",bg:"#F0FDF4"},{l:"Est. Baixo",v:low,c:"#D97706",bg:"#FFFBEB"},{l:"Esgotados",v:out,c:"#DC2626",bg:"#FEF2F2"}];
  const activeUsers=users.filter(u=>u.active!==false).length;
  return (
    <div style={{padding:"14px 16px 0"}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:16}}>
        {stats.map(({l,v,c,bg})=>(
          <div key={l} style={{background:bg,borderRadius:13,padding:"13px 14px",border:`1px solid ${c}28`}}>
            <div style={{fontSize:26,fontWeight:700,color:c,marginBottom:1}}>{v}</div>
            <div style={{fontSize:11,color:"#7A5060",fontWeight:500}}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{background:"#fff",borderRadius:13,padding:"13px 14px",border:"1px solid #EAD9DF",marginBottom:14}}>
        <h3 style={{fontSize:11,fontWeight:700,color:"#3C1020",marginBottom:10,letterSpacing:.5}}>TECIDOS POR CATEGORIA</h3>
        {byCat.map(({cat,count})=>(
          <div key={cat} style={{marginBottom:7}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
              <span style={{fontSize:12,color:"#7A5060"}}>{cat}</span>
              <span style={{fontSize:12,color:"#C4A44A",fontWeight:700}}>{count}</span>
            </div>
            <div style={{height:5,borderRadius:10,background:"#EAD9DF",overflow:"hidden"}}>
              <div style={{height:"100%",borderRadius:10,background:"linear-gradient(90deg,#C4A44A,#D4B45A)",width:`${(count/Math.max(total,1))*100}%`,transition:"width .5s ease"}}/>
            </div>
          </div>
        ))}
      </div>
      {(out>0||low>0)&&<div style={{background:"#FFFBEB",borderRadius:13,padding:"11px 14px",border:"1px solid #FDE68A",marginBottom:14}}>
        <h3 style={{fontSize:11,fontWeight:700,color:"#92400E",marginBottom:7,letterSpacing:.5}}>⚠ ALERTAS DE ESTOQUE</h3>
        {fabrics.flatMap(f=>(f.colors||[]).filter(c=>c.stock!=="available").map(c=>({fab:f.name,color:c.name,stock:c.stock}))).slice(0,6).map((a,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"4px 0",borderBottom:i<5?"1px solid #FDE68A":"none"}}>
            <span style={{fontSize:11,color:"#78350F"}}><strong>{a.fab}</strong> · {a.color}</span>
            <StockBadge state={a.stock}/>
          </div>
        ))}
      </div>}
      {/* PROGRAMADO ALERT */}
      {(()=>{ const prog=fabrics.filter(f=>f.statusEntrega==="PROGRAMADO"); return prog.length>0&&(
        <div style={{background:"#FFFBEB",borderRadius:13,padding:"11px 14px",border:"1px solid #FDE68A",marginBottom:14}}>
          <h3 style={{fontSize:11,fontWeight:700,color:"#92400E",marginBottom:7,letterSpacing:.5}}>⏳ PRODUTOS PROGRAMADOS ({prog.length})</h3>
          {prog.slice(0,5).map((f,i)=>(
            <div key={f.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 0",borderBottom:i<Math.min(prog.length,5)-1?"1px solid #FDE68A":"none"}}>
              <div style={{minWidth:0}}>
                <span style={{fontSize:11,color:"#78350F",fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",display:"block"}}>{f.name}</span>
                {f.deposito&&<span style={{fontSize:10,color:"#A16207"}}>📦 {f.deposito}</span>}
                {f.processo&&<span style={{fontSize:10,color:"#A16207",marginLeft:8}}>Proc. {f.processo}</span>}
              </div>
              <span style={{fontSize:10,background:"#FFFBEB",color:"#D97706",border:"1px solid #FDE68A",borderRadius:20,padding:"1px 8px",fontWeight:700,flexShrink:0,marginLeft:8}}>PROGRAMADO</span>
            </div>
          ))}
          {prog.length>5&&<p style={{fontSize:10,color:"#A16207",marginTop:6,fontWeight:600}}>+{prog.length-5} mais produtos programados</p>}
        </div>
      ); })()}
      {isSuperAdmin&&users.length>0&&<div style={{background:"#fff",borderRadius:13,padding:"13px 14px",border:"1px solid #EAD9DF",marginBottom:14}}>
        <h3 style={{fontSize:11,fontWeight:700,color:"#3C1020",marginBottom:10,letterSpacing:.5}}>👥 USUÁRIOS DO SISTEMA</h3>
        {users.map(u=>(
          <div key={u.id} style={{display:"flex",alignItems:"center",gap:9,padding:"7px 0",borderBottom:"1px solid #F2E8EC"}}>
            <div style={{width:30,height:30,borderRadius:"50%",background:u.isSuperAdmin?"linear-gradient(135deg,#C4A44A,#D4B45A)":"linear-gradient(135deg,#7A5060,#A07080)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:700,flexShrink:0}}>
              {u.name[0].toUpperCase()}
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:12,fontWeight:600,color:"#3C1020",display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"}}>
                {u.name}
                {u.isSuperAdmin&&<span style={{fontSize:9,background:"#FDF8EE",color:"#C4A44A",border:"1px solid #C4A44A40",borderRadius:10,padding:"1px 5px",fontWeight:700}}>SUPER ADMIN</span>}
                {!u.isSuperAdmin&&u.active===false&&<span style={{fontSize:9,background:"#FEE2E2",color:"#DC2626",borderRadius:10,padding:"1px 5px",fontWeight:700}}>INATIVO</span>}
              </div>
              <div style={{fontSize:10,color:"#B8A0A8",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{u.email}</div>
            </div>
            {!u.isSuperAdmin&&<div style={{fontSize:10,color:"#7A5060",textAlign:"right",flexShrink:0}}>
              {PERM_LIST.filter(p=>u.permissions?.[p.key]).length}/{PERM_LIST.length} permissões
            </div>}
          </div>
        ))}
      </div>}
      {isSuperAdmin&&<div style={{background:"#F0FDF4",borderRadius:13,padding:"11px 14px",border:"1px solid #BBF7D0",marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:"#16A34A",marginBottom:2}}>📱 WHATSAPP</div>
            <div style={{fontSize:12,color:"#15803D",fontWeight:500}}>{settings.whatsapp?"wa.me/"+settings.whatsapp:"Não configurado"}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:11,fontWeight:700,color:"#3B82F6",marginBottom:2}}>✉ E-MAIL CONTATO</div>
            <div style={{fontSize:11,color:"#1D4ED8"}}>{settings.contactEmail||"Não configurado"}</div>
          </div>
        </div>
      </div>}
    </div>
  );
};

/* ── USER MANAGER ────────────────────────────────────────────────── */
const UserManager = ({ users, onSave, onClose, currentUserId }) => {
  const [local,setLocal]=useState(users.map(u=>({...u,permissions:{...u.permissions}})));
  const [creating,setCreating]=useState(false);
  const [editingId,setEditingId]=useState(null);
  const [newUser,setNewUser]=useState({name:"",email:"",password:"",confirmPw:"",permissions:{...NO_PERMS}});
  const [err,setErr]=useState("");
  const [saved,setSaved]=useState(false);
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const inp={width:"100%",padding:"9px 12px",borderRadius:8,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:12,color:"#3C1020",transition:"border-color .2s"};
  const onF=e=>e.target.style.borderColor="#C4A44A", onB=e=>e.target.style.borderColor="#EAD9DF";

  const validateNew = () => {
    if(!newUser.name.trim()) return "Nome obrigatório.";
    if(!newUser.email.trim()||!newUser.email.includes("@")) return "E-mail inválido.";
    if(local.some(u=>u.email.toLowerCase()===newUser.email.toLowerCase())) return "E-mail já cadastrado.";
    if(newUser.password.length<6) return "Senha mínima: 6 caracteres.";
    if(newUser.password!==newUser.confirmPw) return "Senhas não coincidem.";
    return null;
  };

  const addUser = () => {
    const e=validateNew(); if(e){setErr(e);return;}
    const u={id:"u_"+Date.now(),name:newUser.name.trim(),email:newUser.email.trim(),
      password:newUser.password,role:"admin",isSuperAdmin:false,active:true,permissions:{...newUser.permissions}};
    setLocal([...local,u]);
    setNewUser({name:"",email:"",password:"",confirmPw:"",permissions:{...NO_PERMS}});
    setCreating(false); setErr("");
  };

  const togglePerm=(uid,pKey)=>{
    setLocal(prev=>prev.map(u=>u.id===uid?{...u,permissions:{...u.permissions,[pKey]:!u.permissions?.[pKey]}}:u));
  };
  const toggleActive=(uid)=>{
    if(uid===SUPER_ADMIN_ID) return;
    setLocal(prev=>prev.map(u=>u.id===uid?{...u,active:!u.active}:u));
  };
  const deleteUser=(uid)=>{
    if(uid===SUPER_ADMIN_ID) return;
    setLocal(prev=>prev.filter(u=>u.id!==uid));
  };
  const updateField=(uid,field,val)=>{
    setLocal(prev=>prev.map(u=>u.id===uid?{...u,[field]:val}:u));
  };
  const toggleNewPerm=(pKey)=>{
    setNewUser(p=>({...p,permissions:{...p.permissions,[pKey]:!p.permissions[pKey]}}));
  };

  const handleSave = () => { onSave(local); setSaved(true); setTimeout(()=>onClose(),700); };

  const ROLE_COLOR = { true:"#C4A44A", false:"#7A5060" };

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1400,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:720,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>

        {/* Header */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 0"}}>
          <div>
            <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Gerenciar Usuários</h2>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:2}}>Crie logins, defina senhas e controle permissões de acesso</p>
          </div>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060",flexShrink:0}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div style={{padding:"14px 18px 0"}}>
          {/* Add user button */}
          {!creating&&<button onClick={()=>{setCreating(true);setErr("");}} style={{width:"100%",padding:"11px",borderRadius:11,border:"2px dashed #C4A44A",background:"#FDF8EE",cursor:"pointer",color:"#C4A44A",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:14,transition:"background .15s"}}
            onMouseEnter={e=>e.currentTarget.style.background="#FDF0D8"} onMouseLeave={e=>e.currentTarget.style.background="#FDF8EE"}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Adicionar Novo Usuário
          </button>}

          {/* Create user form */}
          {creating&&(
            <div style={{background:"#fff",borderRadius:14,padding:"16px",border:"1.5px solid #C4A44A40",marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <h3 style={{fontSize:14,fontWeight:700,color:"#3C1020"}}>Novo Usuário</h3>
                <button onClick={()=>{setCreating(false);setErr("");}} style={{background:"none",border:"none",cursor:"pointer",color:"#B8A0A8",fontSize:18}}>✕</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                <div>
                  <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:3}}>NOME COMPLETO</label>
                  <input value={newUser.name} onChange={e=>setNewUser(p=>({...p,name:e.target.value}))} placeholder="Ex: Maria Silva" style={inp} onFocus={onF} onBlur={onB}/>
                </div>
                <div>
                  <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:3}}>E-MAIL (LOGIN)</label>
                  <input value={newUser.email} onChange={e=>setNewUser(p=>({...p,email:e.target.value}))} placeholder="usuario@email.com" style={inp} onFocus={onF} onBlur={onB}/>
                </div>
                <div>
                  <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:3}}>SENHA</label>
                  <input type="password" value={newUser.password} onChange={e=>setNewUser(p=>({...p,password:e.target.value}))} placeholder="Min. 6 caracteres" style={inp} onFocus={onF} onBlur={onB}/>
                </div>
                <div>
                  <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:3}}>CONFIRMAR SENHA</label>
                  <input type="password" value={newUser.confirmPw} onChange={e=>setNewUser(p=>({...p,confirmPw:e.target.value}))} placeholder="Repita a senha" style={inp} onFocus={onF} onBlur={onB}/>
                </div>
              </div>
              {/* Permissions for new user */}
              <div style={{background:"#FDF9FB",borderRadius:9,padding:"10px 12px",border:"1px solid #EAD9DF",marginBottom:10}}>
                <p style={{fontSize:10,fontWeight:700,color:"#7A5060",marginBottom:8,letterSpacing:.5}}>PERMISSÕES DE ACESSO</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                  {PERM_LIST.map(p=>(
                    <label key={p.key} style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",userSelect:"none"}}>
                      <div onClick={()=>toggleNewPerm(p.key)} style={{width:18,height:18,borderRadius:5,border:`2px solid ${newUser.permissions[p.key]?"#C4A44A":"#D1D5DB"}`,background:newUser.permissions[p.key]?"#C4A44A":"#fff",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s",flexShrink:0}}>
                        {newUser.permissions[p.key]&&<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                      </div>
                      <span style={{fontSize:11,color:"#4A2030",fontWeight:500}}>{p.label}</span>
                    </label>
                  ))}
                </div>
                <div style={{marginTop:8,display:"flex",gap:8}}>
                  <button onClick={()=>setNewUser(p=>({...p,permissions:{...ALL_PERMS}}))} style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:7,border:"1px solid #C4A44A",background:"#FDF8EE",color:"#C4A44A",cursor:"pointer"}}>Selecionar Tudo</button>
                  <button onClick={()=>setNewUser(p=>({...p,permissions:{...NO_PERMS}}))} style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:7,border:"1px solid #EAD9DF",background:"#fff",color:"#7A5060",cursor:"pointer"}}>Limpar Tudo</button>
                </div>
              </div>
              {err&&<p style={{fontSize:12,color:"#DC2626",marginBottom:8,fontWeight:500}}>⚠ {err}</p>}
              <button onClick={addUser} className="bt" style={{width:"100%",padding:"11px",borderRadius:9,border:"none",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:"0 3px 10px rgba(196,164,74,.25)"}}>
                Criar Usuário
              </button>
            </div>
          )}

          {/* Users list */}
          {local.map(u=>(
            <div key={u.id} style={{background:"#fff",borderRadius:14,marginBottom:10,border:`1px solid ${u.isSuperAdmin?"#C4A44A40":"#EAD9DF"}`,overflow:"hidden",opacity:u.active===false?.6:1}}>
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:u.isSuperAdmin?"linear-gradient(90deg,#FDF8EE,#fff)":"#FDF9FB",borderBottom:"1px solid #F2E8EC"}}>
                <div style={{width:36,height:36,borderRadius:"50%",background:u.isSuperAdmin?"linear-gradient(135deg,#C4A44A,#D4B45A)":"linear-gradient(135deg,#7A5060,#A07080)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:14,fontWeight:700,flexShrink:0}}>
                  {u.name[0].toUpperCase()}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                    <span style={{fontSize:13,fontWeight:700,color:"#3C1020"}}>{u.name}</span>
                    {u.isSuperAdmin&&<span style={{fontSize:9,background:"#C4A44A",color:"#fff",borderRadius:10,padding:"1px 7px",fontWeight:700}}>SUPER ADMIN</span>}
                    {!u.isSuperAdmin&&u.active===false&&<span style={{fontSize:9,background:"#FEE2E2",color:"#DC2626",borderRadius:10,padding:"1px 7px",fontWeight:700}}>INATIVO</span>}
                  </div>
                  <div style={{fontSize:11,color:"#B8A0A8",marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{u.email}</div>
                </div>
                {!u.isSuperAdmin&&(
                  <div style={{display:"flex",gap:5,flexShrink:0}}>
                    <button onClick={()=>toggleActive(u.id)} style={{fontSize:10,fontWeight:700,padding:"4px 10px",borderRadius:8,border:"1px solid #EAD9DF",background:u.active!==false?"#F0FDF4":"#FEF2F2",color:u.active!==false?"#16A34A":"#DC2626",cursor:"pointer"}}>
                      {u.active!==false?"Ativo":"Inativo"}
                    </button>
                    <button onClick={()=>deleteUser(u.id)} style={{width:28,height:28,borderRadius:7,border:"1px solid #EAD9DF",background:"#fff",cursor:"pointer",color:"#D1D5DB",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}}
                      onMouseEnter={e=>{e.currentTarget.style.background="#FEE2E2";e.currentTarget.style.color="#DC2626";}} onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.color="#D1D5DB";}}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                )}
              </div>
              {/* Password edit (non super admin) */}
              {!u.isSuperAdmin&&(
                <div style={{padding:"8px 14px",borderBottom:"1px solid #F2E8EC",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:10,fontWeight:700,color:"#7A5060",width:50,flexShrink:0}}>SENHA</span>
                  <input type="password" value={u.password} onChange={e=>updateField(u.id,"password",e.target.value)}
                    style={{...inp,flex:1,padding:"5px 10px"}} placeholder="Nova senha" onFocus={onF} onBlur={onB}/>
                </div>
              )}
              {/* Permissions */}
              <div style={{padding:"10px 14px"}}>
                <p style={{fontSize:9,fontWeight:700,color:"#7A5060",marginBottom:7,letterSpacing:.5}}>PERMISSÕES</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                  {PERM_LIST.map(p=>{
                    const has = u.isSuperAdmin ? true : (u.permissions?.[p.key]||false);
                    return (
                      <label key={p.key} style={{display:"flex",alignItems:"center",gap:7,cursor:u.isSuperAdmin?"not-allowed":"pointer",userSelect:"none",opacity:u.isSuperAdmin?.7:1}}>
                        <div onClick={()=>!u.isSuperAdmin&&togglePerm(u.id,p.key)} style={{width:16,height:16,borderRadius:4,border:`2px solid ${has?"#C4A44A":"#D1D5DB"}`,background:has?"#C4A44A":"#fff",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s",flexShrink:0}}>
                          {has&&<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                        </div>
                        <span style={{fontSize:11,color:"#4A2030"}}>{p.label}</span>
                      </label>
                    );
                  })}
                </div>
                {!u.isSuperAdmin&&(
                  <div style={{marginTop:8,display:"flex",gap:7}}>
                    <button onClick={()=>setLocal(prev=>prev.map(x=>x.id===u.id?{...x,permissions:{...ALL_PERMS}}:x))} style={{fontSize:9,fontWeight:700,padding:"2px 9px",borderRadius:6,border:"1px solid #C4A44A",background:"#FDF8EE",color:"#C4A44A",cursor:"pointer"}}>Tudo</button>
                    <button onClick={()=>setLocal(prev=>prev.map(x=>x.id===u.id?{...x,permissions:{...NO_PERMS}}:x))} style={{fontSize:9,fontWeight:700,padding:"2px 9px",borderRadius:6,border:"1px solid #EAD9DF",background:"#fff",color:"#7A5060",cursor:"pointer"}}>Nenhuma</button>
                  </div>
                )}
              </div>
            </div>
          ))}

          <button onClick={handleSave} className="bt" style={{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:saved?"#16A34A":"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.25)",transition:"background .3s"}}>
            {saved?"✓ Salvo!":"Salvar Usuários"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── SETTINGS PANEL ──────────────────────────────────────────────── */
const SettingsPanel = ({ settings, onSave, onClose, allData }) => {
  const [form,setForm]=useState({...settings});
  const [saved,setSaved]=useState(false);
  const [backupMsg,setBackupMsg]=useState("");
  const [restoreErr,setRestoreErr]=useState("");
  const [cloudCfgStatus,setCloudCfgStatus]=useState(Cloud.status());
  const [showCloudSetup,setShowCloudSetup]=useState(false);
  const restoreRef=useRef();
  useEffect(()=>{ Cloud.onStatus(setCloudCfgStatus); },[]);
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const inp={width:"100%",padding:"10px 13px",borderRadius:9,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:13,color:"#3C1020",transition:"border-color .2s"};
  const onF=e=>e.target.style.borderColor="#C4A44A", onB=e=>e.target.style.borderColor="#EAD9DF";

  const formatWA=(v)=>v.replace(/\D/g,"");
  const handleSave=()=>{ onSave(form); setSaved(true); setTimeout(()=>onClose(),800); };

  /* ── EXPORT: gera JSON com todos os dados e faz download ─────── */
  const exportBackup = () => {
    const payload = {
      version: "innova_backup_v1",
      exportedAt: new Date().toISOString(),
      data: {
        fabrics:   allData.fabrics,
        cats:      allData.cats,
        settings:  allData.settings,
        users:     allData.users.map(u=>({...u})), // inclui senhas — arquivo privado
      }
    };
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], {type:"application/json"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url;
    a.download = `innova_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg("Backup exportado com sucesso!");
    setTimeout(()=>setBackupMsg(""),3000);
  };

  /* ── IMPORT: lê o JSON e restaura todos os dados no storage ──── */
  const importBackup = async (e) => {
    const file = e.target.files[0]; if(!file) return;
    setRestoreErr("");
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if(parsed.version !== "innova_backup_v1" || !parsed.data)
        throw new Error("Arquivo de backup inválido ou incompatível.");
      const { fabrics, cats, settings: s, users } = parsed.data;
      await Promise.all([
        fabrics  ? DB.save("fabrics_v3", fabrics)   : Promise.resolve(),
        cats     ? DB.save("cats_v1",    cats)       : Promise.resolve(),
        s        ? DB.save("settings_v1",s)          : Promise.resolve(),
        users    ? DB.save("users_v1",   users)      : Promise.resolve(),
      ]);
      setBackupMsg("✓ Backup restaurado! Recarregue a página para aplicar.");
      setTimeout(()=>setBackupMsg(""),6000);
    } catch(err) {
      setRestoreErr("Erro ao restaurar: " + err.message);
    }
    e.target.value="";
  };

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1500,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 0"}}>
          <div>
            <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Configurações</h2>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:2}}>Dados de contato e configurações gerais do catálogo</p>
          </div>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060",flexShrink:0}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div style={{padding:"18px 20px 0"}}>
          {/* WhatsApp */}
          <div style={{background:"#fff",borderRadius:14,padding:"16px",border:"1px solid #EAD9DF",marginBottom:12}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{width:36,height:36,borderRadius:10,background:"#DCF8C6",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a10 10 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.528 5.854L0 24l6.336-1.501A11.933 11.933 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 0 1-5.064-1.408l-.363-.217-3.762.892.94-3.656-.237-.376A9.79 9.79 0 0 1 2.182 12C2.182 6.569 6.569 2.182 12 2.182S21.818 6.569 21.818 12 17.431 21.818 12 21.818z"/></svg>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#3C1020"}}>Número do WhatsApp</div>
                <div style={{fontSize:11,color:"#B8A0A8"}}>Número usado no botão de contato dos tecidos</div>
              </div>
            </div>
            <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>NÚMERO (com DDI e DDD, apenas dígitos)</label>
            <input value={form.whatsapp} onChange={e=>setForm(p=>({...p,whatsapp:formatWA(e.target.value)}))} placeholder="5511999999999" style={inp} onFocus={onF} onBlur={onB}/>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:5}}>Exemplo: 5511987654321 → Brasil (55) + DDD (11) + número</p>
            {form.whatsapp&&<div style={{marginTop:8,display:"flex",alignItems:"center",gap:8,background:"#F0FDF4",borderRadius:8,padding:"7px 12px",border:"1px solid #BBF7D0"}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#16A34A"><path d="M20 6 9 17l-5-5"/></svg>
              <span style={{fontSize:11,color:"#16A34A",fontWeight:500}}>wa.me/{form.whatsapp}</span>
            </div>}
          </div>

          {/* Contact Email */}
          <div style={{background:"#fff",borderRadius:14,padding:"16px",border:"1px solid #EAD9DF",marginBottom:12}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{width:36,height:36,borderRadius:10,background:"#EFF6FF",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#3C1020"}}>E-mail de Contato</div>
                <div style={{fontSize:11,color:"#B8A0A8"}}>E-mail visível para clientes e parceiros</div>
              </div>
            </div>
            <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>E-MAIL DE CONTATO</label>
            <input value={form.contactEmail} onChange={e=>setForm(p=>({...p,contactEmail:e.target.value}))} placeholder="contato@innovabrazil.com" style={inp} onFocus={onF} onBlur={onB}/>
          </div>

          {/* Catalog Info */}
          <div style={{background:"#fff",borderRadius:14,padding:"16px",border:"1px solid #EAD9DF",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{width:36,height:36,borderRadius:10,background:"#FDF8EE",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>📋</div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#3C1020"}}>Informações do Catálogo</div>
                <div style={{fontSize:11,color:"#B8A0A8"}}>Texto de apresentação exibido nos detalhes</div>
              </div>
            </div>
            <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:4,letterSpacing:.5}}>SLOGAN / DESCRIÇÃO</label>
            <input value={form.slogan||""} onChange={e=>setForm(p=>({...p,slogan:e.target.value}))} placeholder="Ex: Tecidos de alto padrão para seu projeto" style={inp} onFocus={onF} onBlur={onB}/>
          </div>

          <button onClick={handleSave} className="bt" style={{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:saved?"#16A34A":"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.25)",transition:"background .3s",marginBottom:16}}>
            {saved?"✓ Configurações Salvas!":"Salvar Configurações"}
          </button>

          {/* ── BACKUP & RESTORE ─────────────────────────────── */}
          <div style={{background:"#fff",borderRadius:14,padding:"16px",border:"1px solid #EAD9DF"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
              <div style={{width:36,height:36,borderRadius:10,background:"#F0F9FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>💾</div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#3C1020"}}>Backup dos Dados</div>
                <div style={{fontSize:11,color:"#B8A0A8",lineHeight:1.4}}>Exporte ou importe todos os tecidos, categorias, usuários e configurações</div>
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {/* EXPORT */}
              <button onClick={exportBackup} className="bt" style={{
                padding:"12px 10px",borderRadius:10,border:"1.5px solid #C4A44A",
                background:"#FDF8EE",cursor:"pointer",color:"#C4A44A",fontSize:12,fontWeight:700,
                display:"flex",alignItems:"center",justifyContent:"center",gap:7,
                transition:"background .15s",
              }}
                onMouseEnter={e=>e.currentTarget.style.background="#FAF0D8"}
                onMouseLeave={e=>e.currentTarget.style.background="#FDF8EE"}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Exportar Backup
              </button>

              {/* IMPORT */}
              <input ref={restoreRef} type="file" accept=".json" onChange={importBackup} style={{display:"none"}}/>
              <button onClick={()=>restoreRef.current.click()} style={{
                padding:"12px 10px",borderRadius:10,border:"1.5px solid #EAD9DF",
                background:"#FDF9FB",cursor:"pointer",color:"#7A5060",fontSize:12,fontWeight:700,
                display:"flex",alignItems:"center",justifyContent:"center",gap:7,
                transition:"background .15s",
              }}
                onMouseEnter={e=>e.currentTarget.style.background="#F2E8EC"}
                onMouseLeave={e=>e.currentTarget.style.background="#FDF9FB"}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                Importar Backup
              </button>
            </div>

            {backupMsg&&<div style={{marginTop:10,background:"#F0FDF4",border:"1px solid #BBF7D0",borderRadius:8,padding:"8px 12px",color:"#16A34A",fontSize:12,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
              {backupMsg}
            </div>}
            {restoreErr&&<div style={{marginTop:10,background:"#FEF2F2",border:"1px solid #FCA5A5",borderRadius:8,padding:"8px 12px",color:"#DC2626",fontSize:12,fontWeight:500}}>
              {restoreErr}
            </div>}

            <div style={{marginTop:12,padding:"10px 12px",background:"#FFFBEB",borderRadius:8,border:"1px solid #FDE68A"}}>
              <p style={{fontSize:11,color:"#92400E",lineHeight:1.55}}>
                <strong>⚠ Importante:</strong> O arquivo de backup contém <strong>senhas e dados sensíveis</strong>. Guarde-o em local seguro e nunca compartilhe com terceiros.
              </p>
            </div>
          </div>

          {/* ── CLOUD CONFIG ─────────────────────────────── */}
          <div style={{background:"#fff",borderRadius:14,padding:"16px",border:"1px solid #EAD9DF",marginTop:12}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <div style={{width:36,height:36,borderRadius:10,background:"#EFF6FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>☁️</div>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"#3C1020"}}>Sincronização em Nuvem</div>
                <div style={{fontSize:11,color:"#B8A0A8"}}>Firebase Realtime Database — sincroniza entre dispositivos</div>
              </div>
            </div>
            <SyncBadge status={cloudCfgStatus}/>
            <div style={{display:"flex",gap:8,marginTop:10}}>
              <button onClick={()=>setShowCloudSetup(true)} className="bt" style={{flex:1,padding:"11px",borderRadius:10,border:"1.5px solid #C4A44A",background:"#FDF8EE",cursor:"pointer",color:"#C4A44A",fontSize:12,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                {cloudCfgStatus==="offline"?"🔌 Configurar Nuvem":"⚙️ Reconfigurar"}
              </button>
              {cloudCfgStatus!=="offline"&&<button onClick={async()=>{await Cloud.clearCfg();setCloudCfgStatus("offline");}} style={{padding:"11px 14px",borderRadius:10,border:"1px solid #EAD9DF",background:"#FDF9FB",cursor:"pointer",color:"#DC2626",fontSize:11,fontWeight:700}}>
                Desconectar
              </button>}
            </div>
            {showCloudSetup&&<div style={{marginTop:12}}>
              <FirebaseSetup onDone={()=>{setCloudCfgStatus(Cloud.status());setShowCloudSetup(false);}} onSkip={()=>setShowCloudSetup(false)}/>
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── CATEGORY MANAGER ───────────────────────────────────────────── */
const CatManager = ({ cats, fabrics, onSave, onClose }) => {
  const [local,setLocal]=useState([...cats]);
  const [newCat,setNewCat]=useState("");
  const [editIdx,setEditIdx]=useState(null);
  const [editVal,setEditVal]=useState("");
  const [err,setErr]=useState("");
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const addCat = () => {
    const v = newCat.trim();
    if(!v){ setErr("Digite um nome para a categoria."); return; }
    if(local.some(c=>c.toLowerCase()===v.toLowerCase())){ setErr("Categoria já existe."); return; }
    setLocal([...local, v]);
    setNewCat(""); setErr("");
  };

  const startEdit = (i) => { setEditIdx(i); setEditVal(local[i]); setErr(""); };

  const saveEdit = (i) => {
    const v = editVal.trim();
    if(!v){ setErr("Nome não pode ser vazio."); return; }
    if(local.some((c,j)=>j!==i&&c.toLowerCase()===v.toLowerCase())){ setErr("Já existe uma categoria com esse nome."); return; }
    const next=[...local]; next[i]=v;
    setLocal(next); setEditIdx(null); setErr("");
  };

  const removeCat = (i) => {
    const c = local[i];
    if(c==="Todos"){ setErr("A categoria 'Todos' não pode ser removida."); return; }
    const inUse = fabrics.filter(f=>f.category===c).length;
    if(inUse>0){ setErr(`"${c}" está em uso por ${inUse} tecido${inUse>1?"s":""}. Remova-os primeiro.`); return; }
    setLocal(local.filter((_,j)=>j!==i)); setErr("");
  };

  const inp = {width:"100%",padding:"10px 13px",borderRadius:9,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:13,color:"#3C1020",transition:"border-color .2s"};
  const onF=e=>e.target.style.borderColor="#C4A44A", onB=e=>e.target.style.borderColor="#EAD9DF";

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1300,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:680,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 0"}}>
          <div>
            <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Gerenciar Categorias</h2>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:2}}>Crie, renomeie ou remova categorias do catálogo</p>
          </div>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060",flexShrink:0}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div style={{padding:"16px 18px 0"}}>
          {/* Add new category */}
          <div style={{background:"#fff",borderRadius:14,padding:"14px 16px",border:"1px solid #EAD9DF",marginBottom:16}}>
            <label style={{display:"block",fontSize:10,fontWeight:700,color:"#C4A44A",marginBottom:8,letterSpacing:.5}}>NOVA CATEGORIA</label>
            <div style={{display:"flex",gap:8}}>
              <input value={newCat} onChange={e=>{setNewCat(e.target.value);setErr("");}}
                onKeyDown={e=>e.key==="Enter"&&addCat()}
                placeholder="Ex: Sintético, Jeans, Oxford..."
                style={{...inp,flex:1}} onFocus={onF} onBlur={onB}/>
              <button onClick={addCat} className="bt" style={{padding:"0 18px",borderRadius:9,border:"none",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",cursor:"pointer",fontWeight:700,fontSize:20,flexShrink:0,height:42}}>+</button>
            </div>
            {err&&<p style={{fontSize:12,color:"#DC2626",marginTop:7,fontWeight:500}}>⚠ {err}</p>}
          </div>

          {/* List of categories */}
          <div style={{background:"#fff",borderRadius:14,border:"1px solid #EAD9DF",overflow:"hidden"}}>
            <div style={{padding:"10px 16px",borderBottom:"1px solid #F2E8EC",display:"flex",justifyContent:"space-between",alignItems:"center",background:"#FDF9FB"}}>
              <span style={{fontSize:10,fontWeight:700,color:"#7A5060",letterSpacing:.5}}>CATEGORIAS ATIVAS</span>
              <span style={{fontSize:11,color:"#B8A0A8",fontWeight:500}}>{local.length-1} categorias</span>
            </div>
            {local.map((c,i)=>{
              const inUse=c!=="Todos"?fabrics.filter(f=>f.category===c).length:fabrics.length;
              const isDefault=DEFAULT_CATS.includes(c);
              return (
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 16px",borderBottom:i<local.length-1?"1px solid #F9F0F4":"none",background:editIdx===i?"#FDF8EE":"transparent",transition:"background .15s"}}>
                  {/* Color badge */}
                  <div style={{width:10,height:10,borderRadius:"50%",background:c==="Todos"?"#B8A0A8":"linear-gradient(135deg,#C4A44A,#D4B45A)",flexShrink:0}}/>

                  {editIdx===i ? (
                    <input value={editVal} onChange={e=>setEditVal(e.target.value)}
                      onKeyDown={e=>{ if(e.key==="Enter")saveEdit(i); if(e.key==="Escape"){setEditIdx(null);setErr("");} }}
                      autoFocus
                      style={{...inp,flex:1,padding:"6px 10px",fontSize:13}} onFocus={onF} onBlur={onB}/>
                  ) : (
                    <span style={{flex:1,fontSize:13,fontWeight:500,color:"#3C1020"}}>{c}</span>
                  )}

                  <span style={{fontSize:10,color:"#B8A0A8",fontWeight:500,flexShrink:0,minWidth:60,textAlign:"right"}}>
                    {inUse} tecido{inUse!==1?"s":""}
                  </span>
                  {isDefault&&c!=="Todos"&&<span style={{fontSize:9,background:"#F2E8EC",color:"#7A5060",borderRadius:10,padding:"1px 6px",fontWeight:600,flexShrink:0}}>PADRÃO</span>}

                  {c!=="Todos"&&(
                    editIdx===i ? (
                      <div style={{display:"flex",gap:5,flexShrink:0}}>
                        <button onClick={()=>saveEdit(i)} style={{padding:"4px 10px",borderRadius:7,border:"none",background:"#C4A44A",color:"#fff",cursor:"pointer",fontSize:11,fontWeight:700}}>✓</button>
                        <button onClick={()=>{setEditIdx(null);setErr("");}} style={{padding:"4px 10px",borderRadius:7,border:"1px solid #EAD9DF",background:"#fff",color:"#7A5060",cursor:"pointer",fontSize:11}}>✕</button>
                      </div>
                    ) : (
                      <div style={{display:"flex",gap:5,flexShrink:0}}>
                        <button onClick={()=>startEdit(i)} style={{width:28,height:28,borderRadius:7,border:"1px solid #EAD9DF",background:"#fff",cursor:"pointer",color:"#7A5060",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}}
                          onMouseEnter={e=>e.currentTarget.style.borderColor="#C4A44A"} onMouseLeave={e=>e.currentTarget.style.borderColor="#EAD9DF"}>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button onClick={()=>removeCat(i)} style={{width:28,height:28,borderRadius:7,border:"1px solid #EAD9DF",background:"#fff",cursor:"pointer",color:"#D1D5DB",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}}
                          onMouseEnter={e=>{e.currentTarget.style.borderColor="#DC2626";e.currentTarget.style.color="#DC2626";e.currentTarget.style.background="#FEE2E2";}}
                          onMouseLeave={e=>{e.currentTarget.style.borderColor="#EAD9DF";e.currentTarget.style.color="#D1D5DB";e.currentTarget.style.background="#fff";}}>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                      </div>
                    )
                  )}
                </div>
              );
            })}
          </div>

          <button onClick={()=>onSave(local)} className="bt" style={{marginTop:16,width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 14px rgba(196,164,74,.28)"}}>
            Salvar Categorias
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── BULK DELETE MODAL ───────────────────────────────────────────── */
const BulkDeleteModal = ({ fabrics, onDelete, onClose }) => {
  const [mode, setMode] = useState("select"); // select | confirmAll | confirmSelected
  const [selected, setSelected] = useState(new Set());
  const [q, setQ] = useState("");
  const [confirming, setConfirming] = useState(false);

  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const filtered = fabrics.filter(f =>
    !q || f.name.toLowerCase().includes(q.toLowerCase()) ||
    (f.sku||"").toLowerCase().includes(q.toLowerCase()) ||
    (f.category||"").toLowerCase().includes(q.toLowerCase())
  );

  const toggleOne = (id) => {
    setSelected(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };
  const toggleAll = () => {
    if(selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map(f=>f.id)));
  };

  const doDelete = async (ids) => {
    setConfirming(true);
    await new Promise(r=>setTimeout(r,400));
    onDelete(ids);
    setConfirming(false);
  };

  const allChecked = filtered.length > 0 && filtered.every(f=>selected.has(f.id));

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1300,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:720,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>

        {/* Header */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 8px"}}>
          <div>
            <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Excluir Produtos</h2>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:2}}>Exclua um, vários ou todos os produtos do catálogo</p>
          </div>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060",flexShrink:0}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div style={{padding:"0 18px"}}>

          {/* Mode selector */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
            <button onClick={()=>setMode("select")}
              style={{padding:"14px 12px",borderRadius:13,border:`2px solid ${mode==="select"?"#DC2626":"#EAD9DF"}`,background:mode==="select"?"#FEF2F2":"#fff",cursor:"pointer",textAlign:"left",transition:"all .18s"}}>
              <div style={{fontSize:20,marginBottom:4}}>☑️</div>
              <div style={{fontSize:13,fontWeight:700,color:mode==="select"?"#DC2626":"#3C1020"}}>Seleção manual</div>
              <div style={{fontSize:10,color:"#B8A0A8",marginTop:2}}>Escolha quais excluir</div>
            </button>
            <button onClick={()=>setMode("confirmAll")}
              style={{padding:"14px 12px",borderRadius:13,border:`2px solid ${mode==="confirmAll"?"#DC2626":"#EAD9DF"}`,background:mode==="confirmAll"?"#FEF2F2":"#fff",cursor:"pointer",textAlign:"left",transition:"all .18s"}}>
              <div style={{fontSize:20,marginBottom:4}}>🗑️</div>
              <div style={{fontSize:13,fontWeight:700,color:mode==="confirmAll"?"#DC2626":"#3C1020"}}>Excluir tudo</div>
              <div style={{fontSize:10,color:"#B8A0A8",marginTop:2}}>Remove todos os {fabrics.length} produtos</div>
            </button>
          </div>

          {/* ── MODE: SELECT ── */}
          {mode==="select"&&(
            <div>
              {/* Search */}
              <div style={{position:"relative",marginBottom:10}}>
                <svg style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#B8A0A8"}} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar produto..."
                  style={{width:"100%",padding:"8px 12px 8px 32px",borderRadius:9,border:"1.5px solid #EAD9DF",background:"#fff",fontSize:12,color:"#3C1020"}}
                  onFocus={e=>e.target.style.borderColor="#DC2626"} onBlur={e=>e.target.style.borderColor="#EAD9DF"}/>
                {q&&<button onClick={()=>setQ("")} style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#B8A0A8",fontSize:14}}>✕</button>}
              </div>

              {/* Select all bar */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",background:"#fff",borderRadius:10,border:"1px solid #EAD9DF",marginBottom:8}}>
                <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",userSelect:"none"}}>
                  <input type="checkbox" checked={allChecked} onChange={toggleAll}
                    style={{width:16,height:16,accentColor:"#DC2626",cursor:"pointer"}}/>
                  <span style={{fontSize:12,fontWeight:600,color:"#3C1020"}}>
                    {allChecked?"Desmarcar todos":"Selecionar todos"}
                    {filtered.length!==fabrics.length&&<span style={{color:"#B8A0A8",fontWeight:400}}> ({filtered.length} visíveis)</span>}
                  </span>
                </label>
                {selected.size>0&&<span style={{fontSize:11,fontWeight:700,color:"#DC2626",background:"#FEE2E2",borderRadius:20,padding:"2px 9px"}}>
                  {selected.size} selecionado{selected.size!==1?"s":""}
                </span>}
              </div>

              {/* List */}
              <div style={{maxHeight:280,overflowY:"auto",borderRadius:12,border:"1px solid #EAD9DF",background:"#fff",marginBottom:14}}>
                {filtered.length===0
                  ? <div style={{textAlign:"center",padding:"28px",color:"#B8A0A8",fontSize:12}}>Nenhum produto encontrado</div>
                  : filtered.map((f,idx)=>(
                    <label key={f.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderBottom:idx<filtered.length-1?"1px solid #F2E8EC":"none",cursor:"pointer",userSelect:"none",background:selected.has(f.id)?"#FEF2F2":"#fff",transition:"background .15s"}}>
                      <input type="checkbox" checked={selected.has(f.id)} onChange={()=>toggleOne(f.id)}
                        style={{width:16,height:16,accentColor:"#DC2626",cursor:"pointer",flexShrink:0}}/>
                      <div style={{width:34,height:34,borderRadius:8,background:f.colors?.[0]?.gradient||"#EAD9DF",flexShrink:0}}/>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:12,fontWeight:600,color:selected.has(f.id)?"#DC2626":"#3C1020",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.name}</div>
                        <div style={{fontSize:10,color:"#B8A0A8"}}>{f.category}{f.sku&&<span> · {f.sku}</span>}</div>
                      </div>
                      {selected.has(f.id)&&<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>}
                    </label>
                  ))
                }
              </div>

              <button
                onClick={()=>{ if(selected.size>0) setMode("confirmSelected"); }}
                disabled={selected.size===0}
                style={{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:selected.size>0?"pointer":"not-allowed",background:selected.size>0?"linear-gradient(135deg,#DC2626,#B91C1C)":"#F3F4F6",color:selected.size>0?"#fff":"#9CA3AF",fontSize:14,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:selected.size>0?"0 4px 14px rgba(220,38,38,.28)":"none",transition:"all .2s"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                {selected.size>0?("Excluir "+selected.size+" produto"+(selected.size!==1?"s":"")):"Selecione produtos acima"}
              </button>
            </div>
          )}

          {/* ── MODE: CONFIRM ALL ── */}
          {mode==="confirmAll"&&(
            <div style={{textAlign:"center",padding:"10px 0 4px"}}>
              <div style={{width:60,height:60,borderRadius:"50%",background:"#FEE2E2",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px",fontSize:28}}>⚠️</div>
              <h3 style={{fontSize:18,fontWeight:700,color:"#1A1A1A",marginBottom:8}}>Excluir TODOS os produtos?</h3>
              <p style={{fontSize:13,color:"#6B7280",marginBottom:6,lineHeight:1.6}}>
                Isso vai remover <strong style={{color:"#DC2626"}}>{fabrics.length} produto{fabrics.length!==1?"s":""}</strong> permanentemente.<br/>
                Esta ação <strong>não pode ser desfeita</strong>.
              </p>
              <div style={{background:"#FFFBEB",border:"1px solid #FDE68A",borderRadius:10,padding:"10px 14px",marginBottom:18,textAlign:"left"}}>
                <p style={{fontSize:11,color:"#92400E"}}>💡 <strong>Dica:</strong> Faça um backup antes em <strong>Config → Backup dos Dados</strong>.</p>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setMode("select")} style={{flex:1,padding:"12px",borderRadius:11,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:600,color:"#6B7280"}}>
                  ← Voltar
                </button>
                <button onClick={async()=>{ await doDelete(fabrics.map(f=>f.id)); onClose(); }} disabled={confirming}
                  style={{flex:2,padding:"12px",borderRadius:11,border:"none",cursor:confirming?"not-allowed":"pointer",background:"linear-gradient(135deg,#DC2626,#B91C1C)",color:"#fff",fontSize:13,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(220,38,38,.28)"}}>
                  {confirming?<><Spin s={16}/> Excluindo...</>:"🗑️ Sim, excluir tudo"}
                </button>
              </div>
            </div>
          )}

          {/* ── MODE: CONFIRM SELECTED ── */}
          {mode==="confirmSelected"&&(
            <div style={{textAlign:"center",padding:"10px 0 4px"}}>
              <div style={{width:60,height:60,borderRadius:"50%",background:"#FEE2E2",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px",fontSize:28}}>🗑️</div>
              <h3 style={{fontSize:18,fontWeight:700,color:"#1A1A1A",marginBottom:8}}>
                Excluir {selected.size} produto{selected.size!==1?"s":""}?
              </h3>
              <div style={{maxHeight:160,overflowY:"auto",marginBottom:14,borderRadius:10,border:"1px solid #FCA5A5",background:"#FEF2F2",padding:"8px 12px",textAlign:"left"}}>
                {fabrics.filter(f=>selected.has(f.id)).map(f=>(
                  <div key={f.id} style={{fontSize:12,color:"#DC2626",padding:"3px 0",display:"flex",alignItems:"center",gap:6}}>
                    <span style={{color:"#FCA5A5"}}>•</span>{f.name}
                    {f.sku&&<span style={{color:"#B8A0A8",fontSize:10}}>({f.sku})</span>}
                  </div>
                ))}
              </div>
              <p style={{fontSize:12,color:"#6B7280",marginBottom:16}}>Esta ação <strong>não pode ser desfeita</strong>.</p>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setMode("select")} style={{flex:1,padding:"12px",borderRadius:11,border:"1.5px solid #E5E7EB",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:600,color:"#6B7280"}}>
                  ← Voltar
                </button>
                <button onClick={async()=>{ await doDelete([...selected]); onClose(); }} disabled={confirming}
                  style={{flex:2,padding:"12px",borderRadius:11,border:"none",cursor:confirming?"not-allowed":"pointer",background:"linear-gradient(135deg,#DC2626,#B91C1C)",color:"#fff",fontSize:13,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(220,38,38,.28)"}}>
                  {confirming?<><Spin s={16}/> Excluindo...</>:"Confirmar exclusão"}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

/* ── EXCEL STOCK IMPORTER ────────────────────────────────────────── */
/* ── STATUS MANAGER (manual override) ───────────────────────────── */
const StatusManager = ({ fabrics, onSave, onClose }) => {
  const [local,setLocal]=useState(fabrics.map(f=>({...f})));
  const [saving,setSaving]=useState(false);
  const [q,setQ]=useState("");
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const filtered = local.filter(f=>!q||f.name.toLowerCase().includes(q.toLowerCase())||(f.processo||"").includes(q)||(f.deposito||"").toLowerCase().includes(q.toLowerCase()));
  const setField=(id,field,val)=>setLocal(prev=>prev.map(f=>f.id===id?{...f,[field]:val}:f));

  const STATUS_OPT = [["","Não definido"],["PRONTA ENTREGA","✓ Pronta Entrega"],["PROGRAMADO","⏳ Programado"]];
  const sc = (s) => s==="PRONTA ENTREGA"?"#16A34A":s==="PROGRAMADO"?"#D97706":"#B8A0A8";
  const sb = (s) => s==="PRONTA ENTREGA"?"#F0FDF4":s==="PROGRAMADO"?"#FFFBEB":"#F2E8EC";

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1150,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:720,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 0"}}>
          <div>
            <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Status de Entrega</h2>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:2}}>Altere manualmente o status e depósito de cada produto</p>
          </div>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060"}}>{I.x}</button>
        </div>
        <div style={{padding:"12px 18px 0"}}>
          <div style={{position:"relative",marginBottom:12}}>
            <svg style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#B8A0A8"}} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar por nome, processo ou depósito..."
              style={{width:"100%",padding:"8px 12px 8px 32px",borderRadius:9,border:"1.5px solid #EAD9DF",background:"#fff",fontSize:12,color:"#3C1020",outline:"none"}}
              onFocus={e=>e.target.style.borderColor="#C4A44A"} onBlur={e=>e.target.style.borderColor="#EAD9DF"}/>
          </div>
          <div style={{padding:"0 0 12px"}}>
            {filtered.map(f=>(
              <div key={f.id} style={{background:"#fff",borderRadius:14,marginBottom:10,overflow:"hidden",border:"1px solid #EAD9DF"}}>
                <div style={{display:"flex",alignItems:"center",gap:11,padding:"10px 14px",borderBottom:"1px solid #F2E8EC",background:"#FDF9FB"}}>
                  <div style={{width:38,height:38,borderRadius:9,overflow:"hidden",flexShrink:0,background:f.colors?.[0]?.gradient||"#C4A44A"}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:9,fontWeight:700,color:"#C4A44A",letterSpacing:1}}>{f.category.toUpperCase()}</div>
                    <div className="fd" style={{fontSize:15,fontWeight:400,color:"#3C1020",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.name}</div>
                    {f.processo&&<div style={{fontSize:10,color:"#B8A0A8"}}>Processo: {f.processo}</div>}
                  </div>
                  {f.statusEntrega&&<span style={{fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:20,background:sb(f.statusEntrega),color:sc(f.statusEntrega),border:"1px solid "+sc(f.statusEntrega)+"40",flexShrink:0}}>
                    {f.statusEntrega==="PRONTA ENTREGA"?"✓ PRONTA":"⏳ PROG."}
                  </span>}
                </div>
                <div style={{padding:"10px 14px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  <div>
                    <label style={{display:"block",fontSize:10,fontWeight:700,color:"#7A5060",marginBottom:4,letterSpacing:.4}}>STATUS DE ENTREGA</label>
                    <select value={f.statusEntrega||""} onChange={e=>setField(f.id,"statusEntrega",e.target.value)}
                      style={{width:"100%",padding:"7px 10px",borderRadius:8,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:12,color:sc(f.statusEntrega||""),fontWeight:700,outline:"none",cursor:"pointer"}}>
                      {STATUS_OPT.map(([v,l])=><option key={v} value={v}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{display:"block",fontSize:10,fontWeight:700,color:"#7A5060",marginBottom:4,letterSpacing:.4}}>DEPÓSITO</label>
                    <input value={f.deposito||""} onChange={e=>setField(f.id,"deposito",e.target.value)}
                      placeholder="Ex: FILIAL2 (SC)"
                      style={{width:"100%",padding:"7px 10px",borderRadius:8,border:"1.5px solid #EAD9DF",background:"#FDF9FB",fontSize:12,color:"#3C1020",outline:"none"}}
                      onFocus={e=>e.target.style.borderColor="#C4A44A"} onBlur={e=>e.target.style.borderColor="#EAD9DF"}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{padding:"0 18px"}}>
          <button onClick={async()=>{setSaving(true);await new Promise(r=>setTimeout(r,400));onSave(local);setSaving(false);}} className="bt" disabled={saving}
            style={{width:"100%",padding:"13px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.28)"}}>
            {saving?<Spin/>:"Salvar Status"}
          </button>
        </div>
      </div>
    </div>
  );
};

const ExcelImport = ({ fabrics, cats, onSave, onClose }) => {
  const [step, setStep] = useState("upload");
  const [rows, setRows] = useState([]);
  const [result, setResult] = useState(null);
  const [importing, setImporting] = useState(false);
  const [lowThreshold, setLowThreshold] = useState(60);
  const fileRef = useRef();
  useEffect(()=>{ document.body.style.overflow="hidden"; return()=>{ document.body.style.overflow=""; }; },[]);

  const STATUS_COLOR = { "PRONTA ENTREGA":"#16A34A", "PROGRAMADO":"#D97706", "":"#B8A0A8" };
  const STATUS_BG    = { "PRONTA ENTREGA":"#F0FDF4", "PROGRAMADO":"#FFFBEB", "":"#F2E8EC" };

  const calcStock = (qty, statusEntrega) => {
    const n = parseFloat(String(qty).replace(",",".")) || 0;
    if(n <= 0) return "out_of_stock";
    if(statusEntrega === "PROGRAMADO") return "low_stock";
    if(n <= lowThreshold) return "low_stock";
    return "available";
  };

  const handleFile = async (file) => {
    if(!file) return;
    if(!window.XLSX) {
      await new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
        s.onload = res; s.onerror = rej;
        document.head.appendChild(s);
      });
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = window.XLSX.read(e.target.result, {type:"array"});
        const ws = wb.Sheets[wb.SheetNames[0]];
        const json = window.XLSX.utils.sheet_to_json(ws, {header:1, defval:""});

        // ── Detect header row (first row containing CODIGO or PRODUTO) ───
        let headerIdx = 0;
        for(let i = 0; i < Math.min(6, json.length); i++){
          const r = json[i].map(c => String(c).toUpperCase().trim());
          if(r.some(c => c.includes("CODIGO") || c.includes("PRODUTO") || c.includes("NOME DO PRODUTO"))){
            headerIdx = i; break;
          }
        }

        const headers = json[headerIdx].map(c => String(c).toUpperCase().trim());
        const col = (names) => { for(const n of names){ const i = headers.findIndex(h => h.includes(n)); if(i>=0) return i; } return -1; };

        const iCod    = col(["CODIGO","CODE","COD"]);
        const iProd   = col(["NOME DO PRODUTO","PRODUTO","PRODUCT","NOME","NAME","DESCRI"]);
        const iQty    = col(["QUANTIDADE","QTY","QUANT","SALDO","ESTOQUE"]);
        const iUnit   = col(["UNIDADE","UNIT","UN"]);
        const iCor    = col(["COR","COLOR"]);
        const iDesenh = col(["DESENHO","DESIGN","PADRAO","PADRÃO"]);
        const iProc   = col(["PROCESSO","PROCESS","PROC"]);
        const iDep    = col(["DEPOSITO","DEPÓSITO","DEPOSIT","DEP","ARMAZEM","ARMAZÉM"]);
        const iStatus = col(["STATUS","SITUACAO","SITUAÇÃO"]);

        const extractMaterial = (name) => {
          const m = name.match(/(\d+%[\s\w]+(?:\s+\d+%[\s\w]+)*)/g);
          return m ? m.join(" / ").replace(/\s+/g," ").trim() : "";
        };

        const parsed = [];
        for(let i = headerIdx + 1; i < json.length; i++){
          const row = json[i];
          const prod = String(row[iProd] || "").trim();
          const cod  = String(row[iCod]  || "").trim();
          if(!prod && !cod) continue;

          const qty     = parseFloat(String(row[iQty] || "0").replace(",",".")) || 0;
          const unit    = iUnit  >= 0 ? String(row[iUnit]  || "").trim() : "";
          const cor     = iCor   >= 0 ? String(row[iCor]   || "").trim() : "";
          const desenho = iDesenh>= 0 ? String(row[iDesenh]|| "").trim() : "";
          // Use COR if not empty/"*", otherwise DESENHO
          const corFinal = (cor && cor !== "*") ? cor : (desenho && desenho !== "*" ? desenho : "");
          const proc     = iProc >= 0 ? String(row[iProc]  || "").replace(/,\s*$/,"").trim() : "";
          const deposito = iDep  >= 0 ? String(row[iDep]   || "").trim() : "";
          const statusRaw = iStatus >= 0 ? String(row[iStatus] || "").trim().toUpperCase() : "";
          const statusEntrega = statusRaw.includes("PRONTA") ? "PRONTA ENTREGA"
                              : statusRaw.includes("PROGRAM") ? "PROGRAMADO"
                              : statusRaw;
          const material = extractMaterial(prod);

          parsed.push({ cod, prod, qty, unit, cor: corFinal, proc, deposito, statusEntrega, material,
            stock: calcStock(qty, statusEntrega) });
        }
        setRows(parsed);
        setStep("preview");
      } catch(err) { alert("Erro ao ler o arquivo: " + err.message); }
    };
    reader.readAsArrayBuffer(file);
  };

  // ── Group rows by PROCESSO (primary) → CODIGO (secondary) → PRODUTO ───────
  const grouped = {};
  rows.forEach(row => {
    // Primary key = PROCESSO number; fallback = CODIGO; last resort = PRODUTO name
    const key = row.proc || row.cod || row.prod;
    if(!grouped[key]) {
      grouped[key] = {
        rows: [],
        proc: row.proc,
        cod: row.cod,
        prod: row.prod,
      };
    }
    grouped[key].rows.push(row);
  });

  // Match to existing fabric
  const matchFabric = (group) => {
    // 1. By PROCESSO
    if(group.proc){
      const m = fabrics.find(f =>
        String(f.processo || "").split(",").map(p => p.trim()).includes(group.proc.trim())
      );
      if(m) return { fabric: m, how: "processo" };
    }
    // 2. By code
    if(group.cod){
      const m = fabrics.find(f => String(f.sku || f.codigo || "").trim() === group.cod);
      if(m) return { fabric: m, how: "código" };
    }
    // 3. By name (fuzzy)
    const norm = s => s.toLowerCase().replace(/[\s\-_]+/g,"").replace(/[^\w]/g,"");
    const nProd = norm(group.prod || "");
    if(nProd){
      const m = fabrics.find(f => norm(f.name || "") === nProd);
      if(m) return { fabric: m, how: "nome" };
      const p = fabrics.find(f => norm(f.name || "").includes(nProd) || nProd.includes(norm(f.name || "")));
      if(p) return { fabric: p, how: "nome parcial" };
    }
    return null;
  };

  const groupList = Object.entries(grouped).map(([key, g]) => ({
    key, ...g, match: matchFabric(g)
  }));

  const matchCount = groupList.filter(g => g.match).length;
  const newCount   = groupList.filter(g => !g.match).length;
  const programCount = groupList.filter(g => g.rows.some(r => r.statusEntrega === "PROGRAMADO")).length;
  const prontoCount  = groupList.filter(g => g.rows.every(r => r.statusEntrega !== "PROGRAMADO") && g.rows.some(r => r.statusEntrega === "PRONTA ENTREGA")).length;

  const doImport = async () => {
    setImporting(true);
    let updatedFabrics = [...fabrics];
    const updatedCats = [...cats];

    let updated = 0, created = 0;

    for(const group of groupList){
      const { rows: gRows, match } = group;
      const totalQty = gRows.reduce((s, r) => s + r.qty, 0);
      const hasProgramado = gRows.some(r => r.statusEntrega === "PROGRAMADO");
      const statusEntrega = hasProgramado ? "PROGRAMADO" : (gRows[0]?.statusEntrega || "");
      const overallStock  = calcStock(totalQty, statusEntrega);
      const depositoList  = [...new Set(gRows.map(r => r.deposito).filter(Boolean))].join(", ");
      const procList      = [...new Set(gRows.map(r => r.proc).filter(Boolean))].join(", ");

      if(match){
        updatedFabrics = updatedFabrics.map(f => {
          if(f.id !== match.fabric.id) return f;
          // Try to match existing colors by name
          let newColors = (f.colors || []).map(c => {
            const colorRow = gRows.find(r => r.cor &&
              r.cor.toLowerCase().split(/[\s\/]+/).some(w => c.name.toLowerCase().includes(w) || w.includes(c.name.toLowerCase().split(" ")[0]))
            );
            if(colorRow) return {
              ...c,
              stock: calcStock(colorRow.qty, colorRow.statusEntrega),
              qty: colorRow.qty,
              statusEntrega: colorRow.statusEntrega,
              deposito: colorRow.deposito || depositoList,
            };
            return c;
          });
          const anyColorMatch = gRows.some(r => r.cor);
          if(!anyColorMatch) newColors = newColors.map(c => ({
            ...c, stock: overallStock, statusEntrega, deposito: depositoList
          }));
          const existTags = Array.isArray(f.tags) ? f.tags : (f.tags || "").split(",").map(t => t.trim()).filter(Boolean);
          const tagsUpd = gRows[0].cod && !existTags.includes(gRows[0].cod) ? [gRows[0].cod, ...existTags] : existTags;
          return {
            ...f,
            colors: newColors,
            sku: gRows[0].cod || f.sku,
            material: gRows[0].material || f.material || "",
            processo: procList || f.processo || "",
            deposito: depositoList || f.deposito || "",
            statusEntrega: statusEntrega || f.statusEntrega || "",
            tags: tagsUpd,
            lastImport: new Date().toISOString(),
          };
        });
        updated++;
      } else {
        const finalCat = cats.find(c => c !== "Todos") || "Tecidos";
        const colorRows = gRows.filter(r => r.cor);
        const colorsList = colorRows.length > 0
          ? colorRows.map(r => ({
              hex: "#8B7355",
              name: r.cor,
              stock: calcStock(r.qty, r.statusEntrega),
              gradient: "linear-gradient(145deg,#8B7355 0%,#6E5840 60%,#52402C 100%)",
              statusEntrega: r.statusEntrega,
              deposito: r.deposito || depositoList,
            }))
          : [{ hex:"#8B7355", name:"Padrão", stock:overallStock,
              gradient:"linear-gradient(145deg,#8B7355 0%,#6E5840 60%,#52402C 100%)",
              statusEntrega, deposito: depositoList }];

        const descParts = [gRows[0].prod];
        if(procList)     descParts.push("Processo: " + procList);
        if(depositoList) descParts.push("Depósito: " + depositoList);
        const tagsArr = [];
        if(gRows[0].cod) tagsArr.push(gRows[0].cod);
        if(procList)     tagsArr.push("proc:" + procList);

        updatedFabrics.push({
          id: uid(),
          name: gRows[0].prod || gRows[0].cod,
          category: finalCat,
          description: descParts.join(" | "),
          material: gRows[0].material || "",
          processo: procList,
          deposito: depositoList,
          statusEntrega,
          width:"", weight:"",
          tags: tagsArr,
          gallery:[], appImages:[], mainImage:null,
          sku: gRows[0].cod,
          unit: gRows[0].unit,
          colors: colorsList,
          lastImport: new Date().toISOString(),
        });
        created++;
      }
    }

    await new Promise(r => setTimeout(r, 600));
    onSave(updatedFabrics, updatedCats);
    setResult({ updated, created });
    setStep("done");
    setImporting(false);
  };

  const inp = { width:"100%", padding:"9px 12px", borderRadius:8, border:"1.5px solid #EAD9DF",
    background:"#FDF9FB", fontSize:13, color:"#3C1020" };

  return (
    <div className="ob" style={{position:"fixed",inset:0,background:"rgba(30,10,20,.72)",zIndex:1200,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="asl ms" style={{background:"#FAF7F9",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:720,paddingBottom:48,boxShadow:"0 -16px 56px rgba(0,0,0,.28)"}}>
        <div style={{padding:"10px 0 0",display:"flex",justifyContent:"center"}}><div style={{width:38,height:4,borderRadius:4,background:"#C4A8B4"}}/></div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 22px 8px"}}>
          <div>
            <h2 className="fd" style={{fontSize:26,fontWeight:400,color:"#3C1020"}}>Importar Estoque</h2>
            <p style={{fontSize:11,color:"#B8A0A8",marginTop:2}}>Agrupamento por Nº do Processo · Status e Depósito incluídos</p>
          </div>
          <button onClick={onClose} style={{background:"#EAD9DF",border:"none",borderRadius:"50%",width:34,height:34,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"#7A5060",flexShrink:0}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={{padding:"0 18px"}}>

          {/* ── UPLOAD STEP ─────────────────────────────────────────── */}
          {step==="upload"&&(
            <div>
              <div style={{background:"#fff",borderRadius:13,padding:"14px",border:"1px solid #EAD9DF",marginBottom:12}}>
                <p style={{fontSize:11,fontWeight:700,color:"#C4A44A",marginBottom:6,letterSpacing:.5}}>LIMIAR DE ESTOQUE BAIXO</p>
                <p style={{fontSize:11,color:"#7A5060",marginBottom:10,lineHeight:1.5}}>
                  Quantidade mínima para <strong>Disponível</strong>. Produtos com STATUS <strong>PROGRAMADO</strong> são automaticamente <strong>Estoque Baixo</strong>.
                </p>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <input type="number" value={lowThreshold} onChange={e=>setLowThreshold(Number(e.target.value))}
                    style={{...inp,width:90}} min={0}/>
                  <span style={{fontSize:11,color:"#7A5060"}}>
                    {"0 = Esgotado · 1–"+lowThreshold+" = Baixo · >"+lowThreshold+" = Disponível"}
                  </span>
                </div>
              </div>
              <input ref={fileRef} type="file" accept=".xlsx,.xls" style={{display:"none"}} onChange={e=>handleFile(e.target.files[0])}/>
              <div
                onClick={()=>fileRef.current.click()}
                onDragOver={e=>{e.preventDefault();e.currentTarget.style.borderColor="#C4A44A";e.currentTarget.style.background="#FDF8EE";}}
                onDragLeave={e=>{e.currentTarget.style.borderColor="#EAD9DF";e.currentTarget.style.background="#fff";}}
                onDrop={e=>{e.preventDefault();e.currentTarget.style.borderColor="#EAD9DF";e.currentTarget.style.background="#fff";handleFile(e.dataTransfer.files[0]);}}
                style={{border:"2px dashed #EAD9DF",borderRadius:16,padding:"36px 20px",textAlign:"center",cursor:"pointer",background:"#fff",transition:"all .2s",marginBottom:12}}>
                <div style={{fontSize:40,marginBottom:10}}>📊</div>
                <p className="fd" style={{fontSize:20,color:"#3C1020",marginBottom:4}}>Arraste o arquivo aqui</p>
                <p style={{fontSize:12,color:"#B8A0A8",marginBottom:12}}>ou clique para selecionar</p>
                <span style={{display:"inline-block",padding:"7px 18px",borderRadius:20,background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:12,fontWeight:700}}>
                  Selecionar Excel (.xlsx)
                </span>
              </div>
              <div style={{background:"#FFFBEB",border:"1px solid #FDE68A",borderRadius:10,padding:"11px 14px"}}>
                <p style={{fontSize:11,color:"#92400E",fontWeight:700,marginBottom:4}}>Formato da planilha:</p>
                <p style={{fontSize:11,color:"#92400E",lineHeight:1.7}}>
                  <strong>CODIGO · NOME DO PRODUTO · UNIDADE · COR · DESENHO · PROCESSO · DEPOSITO · STATUS · QUANTIDADE</strong><br/>
                  Agrupamento por <strong>Nº do PROCESSO</strong> (coluna PROCESSO) como chave primária.<br/>
                  Status reconhecidos: <strong>PRONTA ENTREGA</strong> · <strong>PROGRAMADO</strong><br/>
                  Produtos sem correspondência são criados automaticamente.
                </p>
              </div>
            </div>
          )}

          {/* ── PREVIEW STEP ────────────────────────────────────────── */}
          {step==="preview"&&(
            <div>
              {/* Summary cards */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginBottom:12}}>
                {[
                  {label:"Processos",    val:groupList.length, color:"#3C1020", bg:"#fff"},
                  {label:"Atualizar",    val:matchCount,       color:"#16A34A", bg:"#F0FDF4"},
                  {label:"Criar novos",  val:newCount,         color:"#D97706", bg:"#FFFBEB"},
                  {label:"Programados",  val:programCount,     color:"#D97706", bg:"#FFFBEB"},
                  {label:"Pronta Entrega", val:prontoCount,    color:"#16A34A", bg:"#F0FDF4"},
                ].map(({label,val,color,bg})=>(
                  <div key={label} style={{background:bg,borderRadius:12,padding:"10px 12px",border:"1px solid #EAD9DF",textAlign:"center"}}>
                    <div style={{fontSize:22,fontWeight:700,color}}>{val}</div>
                    <div style={{fontSize:10,color:"#7A5060",fontWeight:500}}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Group list */}
              <div style={{maxHeight:340,overflowY:"auto",marginBottom:14,borderRadius:12,border:"1px solid #EAD9DF",background:"#fff"}}>
                {groupList.map((group, idx) => {
                  const totalQty = group.rows.reduce((s,r)=>s+r.qty,0);
                  const hasProg  = group.rows.some(r=>r.statusEntrega==="PROGRAMADO");
                  const statusEnt = hasProg ? "PROGRAMADO" : (group.rows[0]?.statusEntrega||"");
                  const st = calcStock(totalQty, statusEnt);
                  const isNew = !group.match;
                  const deps = [...new Set(group.rows.map(r=>r.deposito).filter(Boolean))].join(", ");
                  const cores = [...new Set(group.rows.map(r=>r.cor).filter(Boolean))];
                  const sc = STATUS_COLOR[statusEnt]||"#B8A0A8";
                  const sb = STATUS_BG[statusEnt]||"#F2E8EC";
                  return (
                    <div key={idx} style={{padding:"10px 14px",borderBottom:idx<groupList.length-1?"1px solid #F2E8EC":"none",background:statusEnt==="PROGRAMADO"?"#FFFBEB08":"transparent"}}>
                      {/* Row header */}
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                        <div style={{width:9,height:9,borderRadius:"50%",background:STOCK_COLOR[st],flexShrink:0}}/>
                        <div style={{flex:1,minWidth:0}}>
                          <span style={{fontSize:12,fontWeight:600,color:"#3C1020",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",display:"block"}}>
                            {group.rows[0].prod || group.rows[0].cod}
                          </span>
                        </div>
                        <StockBadge state={st}/>
                        {isNew&&<span style={{fontSize:9,background:"#FEF9C3",color:"#A16207",borderRadius:10,padding:"1px 6px",fontWeight:700,flexShrink:0}}>NOVO</span>}
                      </div>
                      {/* Badges row */}
                      <div style={{display:"flex",gap:5,flexWrap:"wrap",alignItems:"center",paddingLeft:17}}>
                        {/* PROCESSO badge */}
                        {group.proc&&<span style={{fontSize:10,background:"#EFF6FF",color:"#1D4ED8",borderRadius:20,padding:"1px 8px",fontWeight:700,flexShrink:0}}>
                          🔢 Proc. {group.proc}
                        </span>}
                        {/* STATUS badge */}
                        {statusEnt&&<span style={{fontSize:10,background:sb,color:sc,borderRadius:20,padding:"2px 9px",fontWeight:700,border:"1px solid "+sc+"40",flexShrink:0}}>
                          {statusEnt==="PRONTA ENTREGA"?"✓ PRONTA ENTREGA":"⏳ PROGRAMADO"}
                        </span>}
                        {/* DEPOSITO badge */}
                        {deps&&<span style={{fontSize:10,color:"#7A5060",background:"#F2E8EC",borderRadius:20,padding:"1px 9px",flexShrink:0}}>
                          📦 {deps}
                        </span>}
                        {/* Qtd + unit */}
                        <span style={{fontSize:10,color:"#B8A0A8"}}>
                          Qtd: {totalQty.toFixed(2)} {group.rows[0].unit}
                        </span>
                        {/* Colors */}
                        {cores.length > 0&&<span style={{fontSize:10,color:"#B8A0A8"}}>
                          · {cores.length} cor{cores.length!==1?"es":""}
                        </span>}
                        {/* Match indicator */}
                        {group.match&&<span style={{fontSize:10,color:"#16A34A",fontWeight:600}}>
                          → {group.match.fabric.name}
                        </span>}
                      </div>
                      {/* Warning for PROGRAMADO */}
                      {statusEnt==="PROGRAMADO"&&<div style={{marginTop:5,paddingLeft:17,fontSize:10,color:"#D97706",fontWeight:600}}>
                        ⚠ Produto programado — será marcado como Estoque Baixo
                      </div>}
                    </div>
                  );
                })}
              </div>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setStep("upload")} style={{flex:1,padding:"12px",borderRadius:11,border:"1.5px solid #EAD9DF",background:"#fff",cursor:"pointer",color:"#7A5060",fontSize:13,fontWeight:600}}>
                  ← Voltar
                </button>
                <button onClick={doImport} disabled={importing} className="bt" style={{flex:2,padding:"12px",borderRadius:11,border:"none",cursor:importing?"not-allowed":"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:13,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 4px 14px rgba(196,164,74,.28)"}}>
                  {importing?<><Spin s={16}/> Importando...</>:"✓ Confirmar Importação"}
                </button>
              </div>
            </div>
          )}

          {/* ── DONE STEP ───────────────────────────────────────────── */}
          {step==="done"&&result&&(
            <div style={{textAlign:"center",padding:"30px 0 20px"}}>
              <div style={{fontSize:54,marginBottom:12}}>✅</div>
              <h3 className="fd" style={{fontSize:26,color:"#3C1020",marginBottom:8}}>Estoque Atualizado!</h3>
              <p style={{fontSize:13,color:"#7A5060",marginBottom:20,lineHeight:1.6}}>
                <strong style={{color:"#16A34A"}}>{result.updated} produto{result.updated!==1?"s":""}</strong> atualizado{result.updated!==1?"s":""}
                {result.created>0&&<> e <strong style={{color:"#D97706"}}>{result.created} novo{result.created!==1?"s":""}</strong> criado{result.created!==1?"s":""}</>} no catálogo.
              </p>
              <button onClick={onClose} className="bt" style={{padding:"13px 40px",borderRadius:12,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",fontSize:14,fontWeight:700,boxShadow:"0 4px 14px rgba(196,164,74,.28)"}}>
                Ver Catálogo
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};


/* ── CATALOG MAIN ────────────────────────────────────────────────── */
const Catalog = ({ user, onLogout }) => {
  const isAdmin=user.role==="admin";
  const isSuperAdmin=!!user.isSuperAdmin;
  const perms=user.permissions||ALL_PERMS;
  const [fabrics,setFabrics]=useState(INIT_FABRICS);
  const [cats,setCats]=useState(DEFAULT_CATS);
  const [settings,setSettings]=useState(DEFAULT_SETTINGS);
  const [users,setUsers]=useState([SUPER_ADMIN_SEED]);
  const [loaded,setLoaded]=useState(false);
  const [syncStatus,setSyncStatus]=useState(Cloud.status());
  // Always-fresh state ref for cloud sync (avoids stale closures)
  const stateRef=useRef({fabrics:INIT_FABRICS,cats:DEFAULT_CATS,settings:DEFAULT_SETTINGS,users:[SUPER_ADMIN_SEED]});
  const [view,setView]=useState("grid");
  const [cat,setCat]=useState("Todos");
  const [q,setQ]=useState("");
  const [panel,setPanel]=useState("catalog");
  const [selected,setSelected]=useState(null);
  const [showAdd,setShowAdd]=useState(false);
  const [editF,setEditF]=useState(null);
  const [showStock,setShowStock]=useState(false);
  const [showImport,setShowImport]=useState(false);
  const [showStatusMgr,setShowStatusMgr]=useState(false);
  const [showBulkDelete,setShowBulkDelete]=useState(false);
  const [showCatMgr,setShowCatMgr]=useState(false);
  const [showUserMgr,setShowUserMgr]=useState(false);
  const [showSettings,setShowSettings]=useState(false);
  const [deleteTarget,setDeleteTarget]=useState(null);

  // Track sync status
  useEffect(()=>{ Cloud.onStatus(setSyncStatus); },[]);

  // Keep stateRef in sync with React state
  useEffect(()=>{
    stateRef.current={fabrics,cats,settings,users};
  },[fabrics,cats,settings,users]);

  useEffect(()=>{
    let pollId;
    const load=async()=>{
      // Try cloud first if configured
      if(Cloud.ready()){
        const d=await Cloud.pull();
        if(d){
          if(d.fabrics?.length){setFabrics(d.fabrics);await DB.save("fabrics_v3",d.fabrics);}
          if(d.cats?.length){setCats(d.cats);await DB.save("cats_v1",d.cats);}
          if(d.settings){setSettings({...DEFAULT_SETTINGS,...d.settings});await DB.save("settings_v1",d.settings);}
          if(d.users?.length){setUsers(d.users);await DB.save("users_v1",d.users);}
          setLoaded(true);
          // Poll for remote changes every 60s
          let lastTs=d._ts||0;
          pollId=setInterval(async()=>{
            Sec.touch(); // refresh session on activity
            const ts=await Cloud.pingTs();
            if(ts&&ts!==lastTs){
              lastTs=ts;
              const fresh=await Cloud.pull();
              if(fresh){
                if(fresh.fabrics?.length)setFabrics(fresh.fabrics);
                if(fresh.cats?.length)setCats(fresh.cats);
                if(fresh.settings)setSettings(s=>({...DEFAULT_SETTINGS,...fresh.settings}));
              }
            }
          },60000);
          // Also refresh on window focus
          const onFocus=async()=>{
            const ts=await Cloud.pingTs();
            if(ts&&ts!==lastTs){lastTs=ts;const f=await Cloud.pull();if(f){if(f.fabrics?.length)setFabrics(f.fabrics);if(f.cats?.length)setCats(f.cats);}}
          };
          window.addEventListener('focus',onFocus);
          return ()=>{clearInterval(pollId);window.removeEventListener('focus',onFocus);};
        }
      }
      // Local fallback
      const [fd,cd,sd,ud]=await Promise.all([
        DB.load("fabrics_v3",null),DB.load("cats_v1",null),
        DB.load("settings_v1",null),DB.load("users_v1",null),
      ]);
      if(fd?.length)setFabrics(fd);
      if(cd?.length)setCats(cd);
      if(sd)setSettings({...DEFAULT_SETTINGS,...sd});
      if(ud?.length)setUsers(ud);
      else{setUsers([SUPER_ADMIN_SEED]);DB.save("users_v1",[SUPER_ADMIN_SEED]);}
      setLoaded(true);
    };
    load();
    return ()=>clearInterval(pollId);
  },[]);
  const _cloudSync=(patch)=>{
    const next={...stateRef.current,...patch};
    stateRef.current=next;
    if(Cloud.ready())Cloud.push(next);
  };
  const persist=useCallback(f=>{ setFabrics(f); DB.save("fabrics_v3",f); _cloudSync({fabrics:f}); },[]);
  const persistCats=useCallback(c=>{ setCats(c); DB.save("cats_v1",c); _cloudSync({cats:c}); },[]);
  const persistSettings=useCallback(s=>{ setSettings(s); DB.save("settings_v1",s); _cloudSync({settings:s}); },[]);
  const persistUsers=useCallback(u=>{ setUsers(u); DB.save("users_v1",u); _cloudSync({users:u}); },[]);

  const saveFabric=f=>{ const ex=fabrics.find(x=>x.id===f.id); persist(ex?fabrics.map(x=>x.id===f.id?f:x):[...fabrics,f]); setShowAdd(false); setEditF(null); if(selected?.id===f.id)setSelected(f); };
  const deleteFabric=(id)=>{ persist(fabrics.filter(f=>f.id!==id)); setDeleteTarget(null); setEditF(null); setSelected(null); };
  const deleteBulk=(ids)=>{ const s=new Set(ids); persist(fabrics.filter(f=>!s.has(f.id))); };

  const filtered=fabrics.filter(f=>(cat==="Todos"||f.category===cat)&&(!q||f.name.toLowerCase().includes(q.toLowerCase())||f.category.toLowerCase().includes(q.toLowerCase())||(f.tags||[]).some(t=>t.toLowerCase().includes(q.toLowerCase()))||(f.description||'').toLowerCase().includes(q.toLowerCase())||(f.processo||'').toLowerCase().includes(q.toLowerCase())||(f.material||'').toLowerCase().includes(q.toLowerCase())||(f.sku||'').toLowerCase().includes(q.toLowerCase())||(f.deposito||'').toLowerCase().includes(q.toLowerCase())||(f.statusEntrega||'').toLowerCase().includes(q.toLowerCase())));
  const counts=cats.reduce((a,c)=>({...a,[c]:c==="Todos"?fabrics.length:fabrics.filter(f=>f.category===c).length}),{});

  return (
    <div style={{minHeight:"100vh",background:"#FAF7F9",paddingBottom:80}}>
      {/* HEADER */}
      <div style={{background:"rgba(250,247,249,.96)",borderBottom:"1px solid #EAD9DF",position:"sticky",top:0,zIndex:100,backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)"}}>
        <div style={{maxWidth:760,margin:"0 auto",padding:"11px 16px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <img src={LOGO_B64} alt="Innova Brazil" style={{height:30,objectFit:"contain",maxWidth:130}}/>
              <SyncBadge status={syncStatus}/>
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:6,background:"#fff",border:"1px solid #EAD9DF",borderRadius:20,padding:"4px 11px 4px 6px"}}>
                <div style={{width:24,height:24,borderRadius:"50%",background:isAdmin?"linear-gradient(135deg,#C4A44A,#D4B45A)":"linear-gradient(135deg,#4285F4,#34A853)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>
                  {user.name[0].toUpperCase()}
                </div>
                <span style={{fontSize:11,fontWeight:500,color:"#3C1020",maxWidth:80,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{isAdmin?"Admin":user.name.split(" ")[0]}</span>
                {isAdmin&&<span style={{fontSize:9,background:"#FDF8EE",color:"#C4A44A",border:"1px solid #C4A44A40",borderRadius:10,padding:"1px 5px",fontWeight:700}}>ADMIN</span>}
              </div>
              {isAdmin&&(perms?.addFabric!==false)&&<button onClick={()=>setShowAdd(true)} style={{width:34,height:34,borderRadius:9,border:"none",cursor:"pointer",background:"linear-gradient(135deg,#C4A44A,#D4B45A)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 10px rgba(196,164,74,.28)"}}>{I.plus}</button>}
              <button onClick={onLogout} style={{width:32,height:32,borderRadius:8,border:"1px solid #EAD9DF",background:"#fff",cursor:"pointer",color:"#7A5060",display:"flex",alignItems:"center",justifyContent:"center"}}>{I.logout}</button>
            </div>
          </div>
          {/* Nav tabs (admin) */}
          {isAdmin&&(
            <div style={{display:"flex",gap:14,borderBottom:"2px solid #EAD9DF",marginBottom:10}}>
              {[["catalog","Catálogo"],["dashboard","Dashboard"]].map(([k,lbl])=>(
                <button key={k} onClick={()=>setPanel(k)} className={`nav-btn ${panel===k?"active":""}`} style={{fontSize:11,fontWeight:700,background:"none",border:"none",cursor:"pointer",color:panel===k?"#3C1020":"#B8A0A8",letterSpacing:.5}}>
                  {lbl.toUpperCase()}
                </button>
              ))}
              <div style={{marginLeft:"auto",display:"flex",gap:5,alignItems:"center",flexWrap:"wrap",justifyContent:"flex-end"}}>
                {(perms?.manageCategories!==false)&&<button onClick={()=>setShowCatMgr(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #EAD9DF",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#7A5060",display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                  🏷️ CATEG.
                </button>}
                {(perms?.manageStock!==false)&&<button onClick={()=>setShowStock(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #EAD9DF",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#7A5060",display:"flex",alignItems:"center",gap:5,marginBottom:4}}>
                  📦 ESTOQUE
                </button>}
                {(perms?.manageStock!==false)&&<button onClick={()=>setShowImport(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #16A34A60",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#16A34A",display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                  📊 IMPORTAR
                </button>}
                {(perms?.manageStock!==false)&&<button onClick={()=>setShowStatusMgr(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #3B82F660",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#3B82F6",display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                  🚚 STATUS
                </button>}
                {(perms?.deleteFabric!==false)&&<button onClick={()=>setShowBulkDelete(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #DC262660",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#DC2626",display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                  🗑️ EXCLUIR
                </button>}
                {isSuperAdmin&&<button onClick={()=>setShowUserMgr(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #C4A44A60",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#C4A44A",display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                  👥 USUÁRIOS
                </button>}
                {isSuperAdmin&&<button onClick={()=>setShowSettings(true)} style={{fontSize:10,fontWeight:700,background:"none",border:"1px solid #C4A44A60",borderRadius:7,cursor:"pointer",padding:"3px 10px",color:"#C4A44A",display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                  ⚙️ CONFIG.
                </button>}
              </div>
            </div>
          )}
          {panel==="catalog"&&<>
            <div style={{position:"relative",marginBottom:10}}>
              <div style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"#B8A0A8"}}>{I.search}</div>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar tecidos, categorias, tags..."
                style={{width:"100%",padding:"9px 12px 9px 38px",borderRadius:10,border:"1.5px solid #EAD9DF",background:"#fff",fontSize:13,color:"#3C1020",transition:"border-color .2s"}}
                onFocus={e=>e.target.style.borderColor="#C4A44A"} onBlur={e=>e.target.style.borderColor="#EAD9DF"}/>
              {q&&<button onClick={()=>setQ("")} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"#B8A0A8"}}>{I.x}</button>}
            </div>
            <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",paddingBottom:2}}>
              {cats.filter(c=>counts[c]>0||c==="Todos").map(c=>(
                <button key={c} className="chip" onClick={()=>setCat(c)} style={{padding:"5px 12px",borderRadius:20,border:`1px solid ${cat===c?"transparent":"#EAD9DF"}`,cursor:"pointer",whiteSpace:"nowrap",background:cat===c?"linear-gradient(135deg,#C4A44A,#D4B45A)":"#fff",color:cat===c?"#fff":"#7A5060",fontSize:11,fontWeight:cat===c?700:400,boxShadow:cat===c?"0 3px 10px rgba(196,164,74,.25)":"0 1px 3px rgba(0,0,0,.04)"}}>
                  {c} <span style={{opacity:.7,fontSize:10}}>({counts[c]})</span>
                </button>
              ))}
            </div>
          </>}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{maxWidth:760,margin:"0 auto",padding:"14px 13px"}}>
        {panel==="dashboard"&&isAdmin&&<AdminDash fabrics={fabrics} cats={cats} users={users} settings={settings} isSuperAdmin={isSuperAdmin}/>}
        {panel==="catalog"&&<>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <p style={{fontSize:12,color:"#7A5060"}}>
              <strong style={{color:"#3C1020"}}>{filtered.length}</strong> tecido{filtered.length!==1?"s":""} encontrado{filtered.length!==1?"s":""}
              {q&&<span style={{color:"#C4A44A"}}> · "{q}"</span>}
            </p>
            <div style={{display:"flex",gap:3,background:"#EAD9DF",borderRadius:9,padding:2}}>
              {[["grid",I.grid],["list",I.list]].map(([m,icon])=>(
                <button key={m} onClick={()=>setView(m)} style={{padding:"5px 8px",borderRadius:7,border:"none",cursor:"pointer",background:view===m?"#fff":"transparent",color:view===m?"#C4A44A":"#7A5060",boxShadow:view===m?"0 1px 4px rgba(0,0,0,.09)":"none",transition:"all .18s",display:"flex",alignItems:"center"}}>{icon}</button>
              ))}
            </div>
          </div>
          {!loaded
            ?<div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>{[1,2,3,4].map(i=><div key={i} style={{borderRadius:18,overflow:"hidden",border:"1px solid #EAD9DF"}}><div className="shim" style={{height:180}}/><div style={{padding:12}}><div className="shim" style={{height:9,borderRadius:5,marginBottom:6,width:"50%"}}/><div className="shim" style={{height:15,borderRadius:5,marginBottom:6}}/><div className="shim" style={{height:9,borderRadius:5,width:"35%"}}/></div></div>)}</div>
            :filtered.length===0
              ?<div style={{textAlign:"center",padding:"60px 0",color:"#B8A0A8"}}><div style={{fontSize:44,marginBottom:10}}>🧵</div><p className="fd" style={{fontSize:20,color:"#7A5060",marginBottom:6}}>Nenhum tecido encontrado</p><p style={{fontSize:12}}>Tente outro termo ou categoria</p></div>
              :view==="grid"
                ?<div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
                   {filtered.map(f=><FCard key={f.id} f={f} onClick={setSelected} onDelete={setDeleteTarget} isAdmin={isAdmin} perms={perms}/>)}
                 </div>
                :<div style={{display:"flex",flexDirection:"column",gap:9}}>
                   {filtered.map(f=><FRow key={f.id} f={f} onClick={setSelected} onDelete={setDeleteTarget} isAdmin={isAdmin} perms={perms}/>)}
                 </div>}
        </>}
      </div>

      {/* MODALS */}
      {selected&&!editF&&<ExpandModal f={selected} onClose={()=>setSelected(null)} onEdit={f=>{setSelected(null);setEditF(f);}} isAdmin={isAdmin} waNumber={settings.whatsapp} perms={perms}/>}
      {(showAdd||editF)&&isAdmin&&(perms?.addFabric!==false||perms?.editFabric!==false)&&<FabricForm fabric={editF} onSave={saveFabric} onClose={()=>{setShowAdd(false);setEditF(null);}} onDelete={id=>{setDeleteTarget({id,name:editF?.name});}} cats={cats}/>}
      {showStock&&isAdmin&&<StockManager fabrics={fabrics} onSave={f=>{persist(f);setShowStock(false);}} onClose={()=>setShowStock(false)}/>}
      {showImport&&isAdmin&&(perms?.manageStock!==false)&&<ExcelImport fabrics={fabrics} cats={cats} onSave={(f,c)=>{persist(f);if(c)persistCats(c);setShowImport(false);}} onClose={()=>setShowImport(false)}/>}
      {showStatusMgr&&isAdmin&&(perms?.manageStock!==false)&&<StatusManager fabrics={fabrics} onSave={f=>{persist(f);setShowStatusMgr(false);}} onClose={()=>setShowStatusMgr(false)}/>}
      {deleteTarget&&isAdmin&&<DeleteConfirm fabricName={deleteTarget.name||"este tecido"} onConfirm={()=>deleteFabric(deleteTarget.id)} onCancel={()=>setDeleteTarget(null)}/>}
      {showBulkDelete&&isAdmin&&(perms?.deleteFabric!==false)&&<BulkDeleteModal fabrics={fabrics} onDelete={(ids)=>{ deleteBulk(ids); setShowBulkDelete(false); }} onClose={()=>setShowBulkDelete(false)}/>}
      {showCatMgr&&isAdmin&&(perms?.manageCategories!==false)&&<CatManager cats={cats} fabrics={fabrics} onSave={c=>{persistCats(c);setShowCatMgr(false);if(!c.includes(cat))setCat("Todos");}} onClose={()=>setShowCatMgr(false)}/>}
      {showUserMgr&&isSuperAdmin&&<UserManager users={users} onSave={u=>{persistUsers(u);setShowUserMgr(false);}} onClose={()=>setShowUserMgr(false)} currentUserId={user.userId}/>}
      {showSettings&&isSuperAdmin&&<SettingsPanel settings={settings} onSave={s=>{persistSettings(s);setShowSettings(false);}} onClose={()=>setShowSettings(false)} allData={{fabrics,cats,settings,users}}/>}
    </div>
  );
};

/* ── ROOT ───────────────────────────────────────────────────────── */
export default function App() {
  const [appState,setAppState]=useState("loading"); // loading | login | catalog
  const [user,setUser]=useState(null);

  useEffect(()=>{
    injectFonts();
    const boot=async()=>{
      // Load cloud config silently
      await Cloud.loadCfg();
      // Try session restore
      const sess=Sec.sess();
      if(sess){
        try{
          let users=null;
          if(Cloud.ready()){const d=await Cloud.pull();if(d?.users)users=d.users;}
          if(!users){const r=await DB.load("users_v1",null);users=r||[SUPER_ADMIN_SEED];}
          const u=users.find(x=>x.id===sess.id&&x.active!==false);
          if(u){
            Sec.touch();
            setUser({role:"admin",name:u.name,email:u.email,isSuperAdmin:!!u.isSuperAdmin,permissions:u.permissions||NO_PERMS,userId:u.id});
            setAppState("catalog");return;
          }
        }catch(e){console.warn("Session restore failed:",e);}
        Sec.end();
      }
      setAppState("login");
    };
    boot();
  },[]);

  if(appState==="loading") return (
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#2A0E1C,#4A1830,#1E0814)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:20}}>
      <img src={LOGO_B64} alt="" style={{width:160,borderRadius:6,opacity:.9}}/>
      <Spin s={26}/>
    </div>
  );

  if(appState==="login") return <LoginScreen onLogin={u=>{setUser(u);setAppState("catalog");}}/>;

  return <Catalog user={user} onLogout={()=>{ Sec.end(); setUser(null); setAppState("login"); }}/>;
}
