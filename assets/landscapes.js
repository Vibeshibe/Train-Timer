document.getElementById("landscapes-art").insertAdjacentHTML("beforeend", `
<g id="turbine">
  <path d="M-2 0H2L5 77H-5Z" class="turbine"/>
  <path d="M0 0L-33-23Q-42-31-36-30L2-5Z
           M0 0L12-44Q16-52 17-46L5 2Z
           M0 0L36 25Q42 31 37 30L-2 6Z" class="turbine"/>
  <circle r="5" class="turbine"/>
  <circle cy="-5" r="2.2" class="beacon"/>
</g>
<g id="radio-tower">
  <path d="M-2 0H2L8 65H3L0 16L-3 65H-8Z M-10 18H10V21H-10Z M-7 38H7V41H-7Z"
        class="shade"/>
  <circle cy="-2" r="2.6" class="beacon beacon-alternate"/>
</g>
<g id="broad-tree">
  <path d="M-2-30H3L5 0H-4Z" class="shade"/>
  <path d="M-21-20Q-32-28-24-40Q-29-53-11-57Q2-68 12-53Q28-54 30-40Q37-29 23-20Z"
        class="near"/>
  <path d="M-21-20Q-29-26-26-34Q-8-26 10-34Q20-40 28-40Q37-28 23-20Z" class="middle"/>
</g>
<g id="pine">
  <path d="M-2-20H3V0H-2Z" class="shade"/>
  <path d="M0-64L13-40H8L20-22H12L26-5H-26L-13-22H-20L-8-40H-13Z" class="shade"/>
  <path d="M0-64L13-40H8L20-22L2-26L-8-22L-3-39L-13-40Z" class="near"/>
</g>
<g id="house">
  <path d="M-20-22H20V0H-20Z" class="station-wall"/>
  <path d="M-26-21L0-41L26-21Z" class="station-roof"/>
  <path d="M-11-17h7v8h-7z M4-17h7v8H4z" class="station-glass"/>
</g>
<g id="lamppost">
  <path d="M-2-53H2V0H-2Z M-8-61H10L15-54H-12Z" class="shade"/>
  <path d="M-8-54H11L8-50H-6Z" class="station-light"/>
</g>
<g id="bench">
  <path d="M-24-11H24V-6H-24Z M-19-6H-15V0H-19Z M15-6H19V0H15Z M-21-21H21V-16H-21Z
           M-18-16H-15V-11H-18Z M15-16H18V-11H15Z" class="shade"/>
</g>
<g id="platform">
  <path d="M352 290H848L865 303V311H335V303Z" class="track-dark"/>
  <path d="M352 290H848L865 303H335Z" class="station-wall"/>
  <path d="M341 299H859L863 302H337Z" class="accent"/>
  <use href="#lamppost" x="375" y="293"/>
  <use href="#lamppost" x="821" y="293"/>
  <use href="#bench" x="777" y="291"/>
</g>
<g id="station-shelter">
  <rect x="486" y="231" width="228" height="60" rx="3" class="station-wall"/>
  <path d="M498 245H702V285H498Z" class="station-glass"/>
  <path d="M499 247H701V252H499Z" class="station-light"/>
  <path d="M549 242H556V287H549Z M595 242H602V287H595Z M645 242H652V287H645Z" class="station-wall"/>
  <path d="M474 229L490 218H698L725 229V235H474Z" class="station-roof"/>
  <path d="M507 274H560V279H507Z M644 274H692V279H644Z" class="shade"/>
</g>

<g id="hills-horizon">
  <path d="M0 212Q124 161 223 178T400 198Q515 200 573 166T774 170Q939 212 1043 172Q1117 151 1200 173V312H0Z"
        class="distance"/>
  <use href="#radio-tower" transform="translate(1050 132) scale(.7)"/>
  <use href="#turbine" transform="translate(802 169) scale(.61)"/>
  <use href="#turbine" transform="translate(865 175) scale(.52)"/>
</g>
<g id="hills-middle">
  <path d="M0 256C135 239 194 172 323 189S483 241 587 220S789 201 899 229S1084 273 1200 256V311H0Z"
        class="middle"/>
  <use href="#turbine" x="227" y="171"/>
  <use href="#turbine" transform="translate(345 153) scale(1.12)"/>
  <use href="#house" transform="translate(954 252) scale(.66)"/>
  <use href="#house" transform="translate(991 257) scale(.56)"/>
  <use href="#broad-tree" transform="translate(1024 255) scale(.6)"/>
</g>
<g id="hills-near">
  <path d="M0 278C107 297 214 243 351 256S513 285 646 261S891 255 968 278S1099 259 1200 278V312H0Z"
        class="near"/>
  <path d="M752 275Q841 249 924 271Q837 273 787 300H700Z" class="middle"/>
  <use href="#broad-tree" transform="translate(111 299) scale(.95)"/>
  <use href="#broad-tree" transform="translate(157 291) scale(.59)"/>
  <use href="#broad-tree" transform="translate(959 298) scale(.78)"/>
  <use href="#broad-tree" transform="translate(1104 312) scale(1.15)"/>
</g>
<g id="hills-station">
  <use href="#platform"/>
  <use href="#station-shelter"/>
</g>

<g id="mountains-horizon">
  <path d="M0 247L92 188L131 194L237 98L270 131L297 118L403 208L494 157L537 169L653 76L675 102L692 92L837 215L942 140L970 153L1052 112L1134 181L1164 175L1200 209V312H0Z"
        class="distance"/>
  <path d="M180 151L237 98L270 131L297 118L335 151L297 140L272 153L241 128L232 150L216 143Z
           M591 126L653 76L675 102L692 92L742 134L694 115L673 132L651 108L628 126Z
           M1005 137L1052 112L1100 152L1062 137L1048 145L1038 132Z" class="snowcap"/>
  <use href="#radio-tower" transform="translate(823 165) scale(.65)"/>
</g>
<g id="mountains-middle">
  <path d="M0 269C92 247 159 193 257 203S426 267 519 244S662 187 793 207S1071 305 1200 269V312H0Z"
        class="middle"/>
  <path d="M40 261L154 220L221 211L144 237L110 266Z M624 239L703 212L760 210L722 220L693 244Z"
        class="distance"/>
  <use href="#pine" transform="translate(374 251) scale(.52)"/>
  <use href="#pine" transform="translate(410 257) scale(.66)"/>
  <use href="#pine" transform="translate(930 263) scale(.72)"/>
  <use href="#pine" transform="translate(962 270) scale(.5)"/>
</g>
<g id="mountains-near">
  <path d="M0 281C103 295 199 263 288 265S490 304 605 279S749 247 847 268S1104 269 1200 281V312H0Z"
        class="near"/>
  <use href="#pine" transform="translate(65 308) scale(.86)"/>
  <use href="#pine" transform="translate(96 308) scale(1.16)"/>
  <use href="#pine" transform="translate(130 300) scale(.75)"/>
  <use href="#pine" transform="translate(961 303) scale(.74)"/>
  <use href="#pine" transform="translate(999 307) scale(1.25)"/>
  <use href="#pine" transform="translate(1035 303) scale(.92)"/>
</g>
<g id="mountains-station">
  <use href="#platform"/>
  <path d="M538 231H659V291H538Z" class="station-wall"/>
  <path d="M523 234L583 204H621L672 234Z" class="station-roof"/>
  <path d="M549 245h23v23h-23z M621 245h25v23h-25z M584 245h23v46h-23z" class="station-glass"/>
  <path d="M551 247h19v5h-19z M623 247h21v5h-21z" class="station-light"/>
</g>

<g id="building-windows" class="station-glass">
  <path d="M0 0h10v8H0z M18 0h10v8H18z M36 0h10v8H36z M0 16h10v8H0z M18 16h10v8H18z M36 16h10v8H36z"/>
</g>
<g id="city-horizon">
  <path d="M0 312V208H60V172H109V127H154V187H199V153H273V200H317V180H370V146H425V209H470V149H528V118H554V156H591V197H634V165H691V208H731V156H781V191H825V132H884V161H926V188H970V151H1017V214H1064V181H1107V143H1153V182H1200V312Z"
        class="distance"/>
  <path d="M835 132V121H873V132Z M118 127V116H146V127Z M539 118V94H542V118Z" class="distance"/>
  <circle cx="540.5" cy="94" r="2.7" class="beacon beacon-alternate"/>
  <use href="#radio-tower" transform="translate(849 92) scale(.64)"/>
</g>
<g id="city-middle">
  <path d="M0 312V242H61V209H165V246H236V198H319V221H385V259H457V217H556V178H622V232H694V211H774V249H859V195H923V212H1016V237H1089V196H1159V242H1200V312Z"
        class="middle"/>
  <g opacity=".49">
    <use href="#building-windows" x="87" y="222"/><use href="#building-windows" x="253" y="212"/>
    <use href="#building-windows" x="476" y="229"/><use href="#building-windows" x="567" y="192"/>
    <use href="#building-windows" x="709" y="224"/><use href="#building-windows" x="867" y="210"/>
    <use href="#building-windows" x="1101" y="210"/>
  </g>
</g>
<g id="city-near">
  <path d="M0 420V338H65V285H125V322H179V288H254V306H289V349H377V302H426V284H503V313H577V375H635V307H711V275H778V316H855V345H916V300H983V325H1037V286H1118V322H1160V338H1200V420Z"
        class="near"/>
  <path d="M57 285L94 265L134 285Z M169 288L217 261L263 288Z M417 284L462 263L512 284Z
           M702 275L744 253L787 275Z M1028 286L1077 264L1125 286Z" class="shade"/>
  <use href="#building-windows" x="190" y="356"/><use href="#building-windows" x="447" y="351"/>
  <use href="#building-windows" x="722" y="345"/><use href="#building-windows" x="1051" y="356"/>
</g>
<g id="city-station">
  <use href="#platform"/>
  <path d="M471 239H478V291H471Z M559 239H566V291H559Z M637 239H644V291H637Z M721 239H728V291H721Z" class="shade"/>
  <path d="M453 239L480 218H711L745 239Z" class="station-glass"/>
  <path d="M453 239H745V243H453Z" class="shade"/>
  <path d="M491 243H707V247H491Z" class="station-light"/>
</g>

<g id="rails">
  <path d="M0 309H1200V312H0Z" class="track-dark"/>
  <path d="M0 309H1200V310H0Z" class="track-top"/>
</g>
<g id="embankment">
  <path d="M0 321H1200V420H0Z" class="ground"/>
  <path d="M0 312H1200V327H0Z" class="track-bed"/>
  <path d="M0 314H1200V317H0Z" class="track-dark"/>
</g>
<g id="hills-rail"><use href="#embankment"/></g>
<g id="mountains-rail"><use href="#embankment"/></g>
<g id="city-rail">
  <path d="M0 312H1200V337H0Z" class="track-bed"/>
  <path d="M0 312H1200V319H0Z M0 334H1200V338H0Z" class="track-dark"/>
  <path d="M0 324H1200V327H0Z" class="track-top"/>
</g>
<g id="rail-ties" class="track-dark">
  <path id="tie-group" d="M14 319h10v3H14z M54 319h10v3H54z M94 319h10v3H94z M134 319h10v3h-10z M174 319h10v3h-10z"/>
  <use href="#tie-group" x="200"/><use href="#tie-group" x="400"/>
  <use href="#tie-group" x="600"/><use href="#tie-group" x="800"/><use href="#tie-group" x="1000"/>
</g>
<g id="grass-tuft" class="accent">
  <path d="M-2 0Q-8-8-13-9Q-10-12-4-7L0-1Q0-12 5-13Q7-13 6-11L3-2Q9-7 13-6L6 0Z"/>
</g>
<g id="hills-front">
  <use href="#rail-ties"/>
  <path d="M0 381C180 399 251 357 400 365S591 406 755 382S1011 361 1200 381V420H0Z" class="shade"/>
  <path d="M0 407C119 397 239 420 408 405S650 383 813 404S1068 398 1200 407V420H0Z" class="near"/>
  <use href="#grass-tuft" x="71" y="389"/><use href="#grass-tuft" x="184" y="367"/>
  <use href="#grass-tuft" x="464" y="391"/><use href="#grass-tuft" x="558" y="406"/>
  <use href="#grass-tuft" x="736" y="365"/><use href="#grass-tuft" x="955" y="407"/>
  <use href="#grass-tuft" x="1084" y="361"/>
</g>
<g id="mountains-front">
  <use href="#rail-ties"/>
  <path d="M0 387L118 366L262 379L336 355L456 374L561 387L719 361L839 373L940 359L1096 389L1200 387V420H0Z" class="shade"/>
  <path d="M0 406L164 393L241 405L366 386L518 407L694 391L849 410L975 383L1125 405L1200 406V420H0Z" class="near"/>
  <path d="M120 389L138 379L162 389Z M420 381L445 370L470 383Z M810 392L829 377L851 393Z M1061 388L1080 375L1105 390Z" class="middle"/>
</g>
<g id="city-front">
  <g id="bridge-pier">
    <path d="M47 337H92L84 353V420H56V353Z" class="track-bed"/>
    <path d="M77 353L84 341H92L84 353V420H77Z" class="track-dark"/>
  </g>
  <use href="#bridge-pier" x="240"/><use href="#bridge-pier" x="480"/>
  <use href="#bridge-pier" x="720"/><use href="#bridge-pier" x="960"/>
</g>
`);
