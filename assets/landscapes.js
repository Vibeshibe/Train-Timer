document.getElementById("landscapes-art").insertAdjacentHTML("beforeend", `
  <!-- Repeating scenery tiles are 1200 units wide. Wheel contact is at y=309. -->
  <path id="turbine-blade" d="M-1-2C-2-10-3.9-18-3.4-27C-2.9-36-1.5-45 0-48
                            C2-44 2.4-33 2.4-24C2.3-15 1.6-8 1.4-2Z" class="turbine"/>
  <g id="turbine">
    <path d="M-2.1 0H2.1L4.9 78H-4.9Z" class="turbine"/>
    <path d="M-7-2Q-7-5-3-5H6Q10-5 10-2V1H-7Z" class="turbine-nacelle"/>
    <g class="turbine-rotor">
      <use href="#turbine-blade"/>
      <use href="#turbine-blade" transform="rotate(120)"/>
      <use href="#turbine-blade" transform="rotate(240)"/>
    </g>
    <circle r="3.2" class="turbine"/>
    <circle cx="6" cy="-5" r="1.6" class="beacon"/>
  </g>
  <g id="radio-tower">
    <path d="M-10 59H10V62H-10Z M-8 59L-2.7 8H-1L-5.8 59Z
             M8 59L2.7 8H1L5.8 59Z M-.8-8H.8V10H-.8Z" class="mast-frame"/>
    <path d="M-6.9 48L4.7 36L6.7 37L-4.8 49Z M-5.6 37L3.1 24L4.9 26L-3.6 39Z
             M-3.9 25L1.3 12L2.9 13L-2.2 27Z M-6 51H6V53H-6Z M-4.7 38H4.7V40H-4.7Z
             M-3.5 25H3.5V27H-3.5Z M-2.5 12H2.5V14H-2.5Z" class="mast-frame"/>
    <path d="M-3 14H3.4V19H-3.5Z M-5.1 30H5.1V35H-5.6Z M-7 46H7V51H-7.5Z" class="mast-marker"/>
    <path d="M-5 4H-3.3V15H-5Z M3.3 4H5V15H3.3Z" class="mast-frame"/>
    <circle cy="-8" r="2.2" class="beacon beacon-alternate"/>
  </g>
  <g id="oak">
    <path d="M-2-32H2L3 0H-3Z" class="tree-trunk"/>
    <path d="M-16-13C-28-15-32-26-25-35C-28-46-17-54-9-53C-2-63 14-59 19-49
             C30-48 34-39 30-31C37-22 26-13 16-12Z" class="tree"/>
    <path d="M-16-13C-26-17-30-25-26-31C-14-24 4-25 14-30C19-33 27-35 30-31
             C37-22 26-13 16-12Z" class="tree-shadow"/>
  </g>
  <g id="pine">
    <path d="M-1.5-19H1.5V0H-1.5Z" class="tree-trunk"/>
    <path d="M0-61L9-39L6-40L16-24L11-25L23-7L9-10L0-8L-9-10L-21-7L-10-25
             L-15-24L-6-40L-9-39Z" class="conifer-leaves"/>
    <path d="M0-61L9-39L6-40L16-24L11-25L23-7L9-10L0-8L5-16L-1-27L3-32Z" class="conifer-shadow"/>
  </g>
  <g id="pine-grove">
    <use href="#pine" transform="translate(0 0) scale(.66)"/>
    <use href="#pine" transform="translate(15 -1) scale(.86)" class="larch amber-leaves"/>
    <use href="#pine" transform="translate(32 2) scale(.73)" class="larch"/>
    <use href="#pine" transform="translate(47 1) scale(.62)"/>
    <use href="#pine" transform="translate(59 0) scale(.76)" class="larch amber-leaves"/>
    <use href="#pine" transform="translate(74 3) scale(.55)"/>
  </g>
  <g id="farmhouse">
    <path d="M-16-20H16V0H-16Z" class="station-wall"/>
    <path d="M-21-19L-7-34H16L23-19Z" class="station-roof"/>
    <path d="M-16-20L-7-30L2-20V0H-16Z" class="gable-shade"/>
    <path d="M-9-14h5v6h-5z M7-14h6v6H7z" class="station-glass"/>
  </g>
  <g id="lamp-post">
    <path d="M-1.6-38H1.6V0H-1.6Z M-7-42H6L10-38H-8Z" class="track-dark"/>
    <path d="M-6-38H8L6-35H-4Z" class="station-light"/>
  </g>
  <g id="bench">
    <path d="M-13-13H13V-10H-13Z M-14-6H14V-4H-14Z
             M-11-10H-9V0H-11Z M9-10H11V0H9Z" class="track-dark"/>
  </g>
  <g id="platform">
    <path d="M328 298H872L892 305V309H308V305Z" class="track-bed"/>
    <path d="M328 298H872L892 305H308Z" class="station-platform"/>
    <path d="M314 303H886L891 305H309Z" class="platform-edge"/>
    <use href="#lamp-post" x="365" y="299"/>
    <use href="#lamp-post" x="836" y="299"/>
    <use href="#bench" x="409" y="299"/>
    <use href="#bench" x="786" y="299"/>
  </g>

  <!-- The field ridge carries the turbines and radio mast past the fixed skyline. -->
  <g id="hills-horizon">
    <path d="M0 244C82 222 117 195 203 201C276 206 289 224 355 216C414 210 447 167 522 162
             C602 156 635 200 715 194C789 188 838 156 914 150C1019 141 1086 187 1200 211V309H0Z" class="distance"/>
    <path d="M0 251C114 229 187 208 282 224S433 222 499 196S619 204 675 211
             C786 225 843 172 932 170C1031 168 1082 205 1200 219V309H0Z" class="ridge"/>
  </g>
  <g id="hills-middle">
    <path d="M0 255C99 244 146 203 254 202C363 201 409 248 524 247C626 246 693 213 780 215
             C963 218 1005 278 1200 255V311H0Z" class="middle"/>
    <path d="M61 246C145 229 180 208 254 209C294 210 328 219 353 230
             C251 223 219 256 163 268Z" class="field-light"/>
    <path d="M653 246C718 237 740 220 790 221C852 220 898 232 948 247
             C843 235 824 249 770 267Z" class="field-warm"/>
    <use href="#turbine" transform="translate(672 185) scale(.61)" style="--rotor-offset: -2s"/>
    <use href="#turbine" transform="translate(855 184) scale(.55)" style="--rotor-offset: -6s"/>
    <use href="#turbine" transform="translate(961 197) scale(.66)" style="--rotor-offset: -9s"/>
    <use href="#radio-tower" transform="translate(525 209) scale(.64)"/>
    <path d="M97 265C149 264 172 242 228 237C260 234 294 231 345 237
             C290 239 260 237 225 242C172 249 160 269 97 269Z" class="tree"/>
    <use href="#oak" transform="translate(235 241) scale(.31)"/>
    <use href="#oak" transform="translate(263 239) scale(.39)" class="amber-leaves"/>
    <use href="#oak" transform="translate(278 239) scale(.26)"/>
    <use href="#farmhouse" transform="translate(749 239) scale(.62)"/>
    <use href="#farmhouse" transform="translate(778 242) scale(.42)"/>
    <use href="#oak" transform="translate(708 244) scale(.4)" class="amber-leaves"/>
  </g>
  <g id="hills-near">
    <path d="M0 281C108 275 168 253 259 255C364 256 415 285 531 280S677 251 775 257
             C922 266 1013 296 1200 281V309H0Z" class="near"/>
    <path d="M0 291C107 277 170 264 247 271C328 278 356 294 428 302
             C345 301 306 286 243 281C153 274 107 291 0 299Z" class="field-light"/>
    <path d="M853 270C926 281 971 296 1040 299C1099 302 1148 295 1200 292V297
             C1141 303 1092 308 1037 305C966 301 919 285 853 270Z" class="tree"/>
    <use href="#oak" transform="translate(119 284) scale(.59)"/>
    <use href="#oak" transform="translate(153 280) scale(.44)" class="amber-leaves"/>
    <use href="#oak" transform="translate(348 279) scale(.46)" class="amber-leaves"/>
    <use href="#oak" transform="translate(658 269) scale(.55)" class="amber-leaves"/>
    <use href="#oak" transform="translate(830 278) scale(.54)"/>
    <use href="#oak" transform="translate(965 299) scale(.47)"/>
    <use href="#oak" transform="translate(1010 302) scale(.66)" class="amber-leaves"/>
  </g>
  <g id="hills-station">
    <use href="#platform"/>
    <path d="M480 267H682V298H480Z" class="station-wall"/>
    <path d="M491 272H670V292H491Z" class="station-glass"/>
    <path d="M494 273H667V276H494Z" class="station-light"/>
    <path d="M531 269H536V298H531Z M579 269H584V298H579Z M627 269H632V298H627Z" class="station-wall"/>
    <path d="M467 266L482 253H673L695 266V270H467Z" class="station-roof"/>
    <path d="M469 267H692V270H469Z" class="structure-shadow"/>
  </g>

  <!-- Broken alpine ridges frame the valley instead of repeating identical peaks. -->
  <g id="mountains-horizon">
    <path d="M0 215L56 180L92 174L141 137L172 126L198 89L216 102L236 107L257 135L281 148
             L323 188L378 201L429 183L471 146L509 123L538 132L579 98L603 104L626 74L640 68
             L660 87L669 82L700 116L725 121L757 146L791 158L852 205L897 189L941 146L967 143
             L997 119L1042 133L1071 153L1117 160L1151 187L1200 214V308H0Z" class="distance"/>
    <path d="M640 68L660 87L669 82L700 116L725 121L757 146L791 158L852 205L780 182
             L733 174L710 152L679 140L674 116L652 108Z M198 89L216 102L236 107L257 135
             L281 148L323 188L261 160L241 158L234 138L212 133Z" class="ridge"/>
    <path d="M151 137L172 126L198 89L216 102L236 107L257 135L243 129L229 121L211 126
             L199 112L193 126L179 123Z M566 111L579 98L603 104L626 74L640 68L660 87L669 82
             L700 116L678 105L670 111L655 101L644 103L636 90L621 111L605 115L600 109L584 116Z
             M967 143L997 119L1042 133L1048 139L1018 134L1000 141L989 135Z" class="snowcap"/>
  </g>
  <g id="mountains-middle">
    <path d="M0 243C61 228 107 197 171 195C232 193 275 218 340 245C401 270 505 270 564 253
             C652 227 710 184 803 194C938 209 1035 267 1200 243V308H0Z" class="middle"/>
    <path d="M0 262C103 233 133 209 197 210C255 212 287 241 349 258C433 281 497 282 573 261
             C670 235 735 209 799 210C926 212 1022 286 1200 262V309H0Z" class="ridge"/>
    <use href="#radio-tower" transform="translate(442 236) scale(.55)"/>
    <use href="#pine-grove" transform="translate(126 235) scale(.7)"/>
    <use href="#pine-grove" transform="translate(184 232) scale(.79)"/>
    <use href="#pine-grove" transform="translate(727 230) scale(.65)"/>
    <use href="#pine-grove" transform="translate(778 234) scale(.77)"/>
    <use href="#pine-grove" transform="translate(837 244) scale(.71)"/>
  </g>
  <g id="mountains-near">
    <path d="M0 274C102 265 179 237 265 248C351 259 402 286 503 286
             C612 286 669 254 766 257S1043 287 1200 274V309H0Z" class="near"/>
    <path d="M0 292C154 287 218 267 304 271C407 275 438 301 535 299
             C652 297 704 271 794 278C918 288 1019 297 1200 292V297
             C1007 305 921 294 797 286C686 279 654 303 537 307C422 310 384 284 306 279C199 272 143 294 0 297Z" class="water"/>
    <use href="#pine-grove" transform="translate(93 292) scale(.9)"/>
    <use href="#pine-grove" transform="translate(143 285) scale(.7)"/>
    <use href="#pine-grove" transform="translate(647 280) scale(.59)"/>
    <use href="#pine-grove" transform="translate(980 303) scale(.94)"/>
    <use href="#pine-grove" transform="translate(1044 304) scale(1.03)"/>
  </g>
  <g id="mountains-station">
    <use href="#platform"/>
    <path d="M520 261L542 244H618L636 261V298H520Z" class="station-wall"/>
    <path d="M520 261L542 245L567 261V298H520Z" class="gable-shade"/>
    <path d="M511 261L541 239H618L646 261H635L617 249H543L524 261Z" class="station-roof"/>
    <path d="M536 270h12v13h-12z M581 270h16v13h-16z M607 270h16v13h-16z M559 271h13v27h-13z" class="station-glass"/>
    <path d="M537 271h10v2h-10z M582 271h14v3h-14z M608 271h14v3h-14z" class="station-light"/>
  </g>

  <g id="city-horizon">
    <path d="M0 420V236H41V204H83V187H102V216H137V176H161V159H170V176H193V223H234
             V197H266V181H296V212H326V178H365V164H377V178H400V212H436V173H460V145H467
             V173H482V215H522V193H540V177H570V193H597V223H638V187H669V167H696V187H724
             V211H760V185H786V156H825V185H844V221H878V189H907V168H925V189H956V219H996
             V196H1025V160H1031V196H1055V217H1094V181H1123V199H1150V227H1200V420Z" class="distance"/>
    <path d="M132 177L143 167H190L198 177Z M261 181L280 170L300 181Z
             M538 177L554 161L571 177Z M779 156V146H832V156Z
             M1089 181L1106 168L1128 181Z" class="ridge"/>
  </g>
  <g id="city-mid-block">
    <path d="M-25-51H26V0H-25Z" class="middle"/>
    <path d="M-27-51L-17-63H17L28-51Z" class="ridge"/>
    <path d="M-17-43h7v10h-7z M-3-43h7v10h-7z M11-43h7v10h-7z
             M-17-26h7v10h-7z M-3-26h7v10h-7z M11-26h7v10h-7z" class="city-glass"/>
  </g>
  <g id="city-middle">
    <path d="M0 420V257H54V242H116V263H177V237H217V250H264V225H316V245H365V255H418V237H475
             V220H521V251H563V230H620V263H675V241H734V217H784V245H820V262H862V233H908V248H955
             V225H1009V252H1064V237H1121V248H1164V257H1200V420Z" class="middle"/>
    <use href="#radio-tower" transform="translate(755 182) scale(.59)"/>
    <use href="#city-mid-block" transform="translate(89 283) scale(.96)"/>
    <use href="#city-mid-block" transform="translate(142 295) scale(.84)"/>
    <use href="#city-mid-block" transform="translate(331 281) scale(.93)"/>
    <use href="#city-mid-block" transform="translate(590 279) scale(1.03)"/>
    <use href="#city-mid-block" transform="translate(697 293) scale(.94)"/>
    <use href="#city-mid-block" transform="translate(937 286) scale(.99)"/>
    <use href="#city-mid-block" transform="translate(1090 282) scale(.98)"/>
  </g>
  <g id="city-street-house">
    <path d="M-31-76H33V0H-31Z" class="street-wall"/>
    <path d="M-34-76L-19-94H21L36-76Z" class="street-roof"/>
    <path d="M18-75H33V0H18Z" class="gable-shade"/>
    <path d="M-21-65h8v11h-8z M-5-65h8v11h-8z M10-65h8v11h-8z
             M-21-44h8v11h-8z M-5-44h8v11h-8z M10-44h8v11h-8z" class="city-glass"/>
    <path d="M-22-17h12V0h-12z M-3-17h15v12h-15z" class="city-glass"/>
  </g>
  <g id="city-near">
    <path d="M0 399H1200V420H0Z" class="street"/>
    <use href="#city-street-house" transform="translate(62 399) scale(1.23)"/>
    <use href="#city-street-house" transform="translate(126 399) scale(.94)"/>
    <use href="#city-street-house" transform="translate(265 399) scale(1.06)"/>
    <use href="#city-street-house" transform="translate(347 399) scale(1.23)"/>
    <use href="#city-street-house" transform="translate(512 399) scale(.94)"/>
    <use href="#city-street-house" transform="translate(563 399) scale(.83)"/>
    <use href="#city-street-house" transform="translate(711 399) scale(1.17)"/>
    <use href="#city-street-house" transform="translate(769 399) scale(.94)"/>
    <use href="#city-street-house" transform="translate(963 399) scale(1.16)"/>
    <use href="#city-street-house" transform="translate(1081 399) scale(1.01)"/>
    <path d="M0 401H1200V404H0Z" class="station-platform"/>
  </g>
  <g id="city-station-foundation">
    <path d="M307 319H893V420H307Z" class="bridge-face"/>
    <path d="M307 319H893V334H307Z M307 409H893V420H307Z" class="bridge-shadow"/>
    <path d="M307 352H893V355H307Z M307 374H893V377H307Z M307 396H893V399H307Z
             M402 334H405V352H402Z M565 334H568V352H565Z M735 334H738V352H735Z
             M478 355H481V374H478Z M650 355H653V374H650Z M816 355H819V374H816Z
             M402 377H405V396H402Z M565 377H568V396H565Z M735 377H738V396H735Z" class="bridge-detail"/>
    <path d="M307 334H321V420H307Z M879 334H893V420H879Z" class="bridge-shadow"/>
  </g>
  <g id="city-station">
    <path d="M301 304H899V315H301Z" class="bridge-cap"/>
    <use href="#platform"/>
    <path d="M490 264H710V300H490Z" class="station-wall"/>
    <path d="M502 273H698V297H502Z" class="station-glass"/>
    <path d="M469 264H475V302H469Z M554 264H560V302H554Z
             M640 264H646V302H640Z M725 264H731V302H725Z" class="track-dark"/>
    <path d="M447 262Q473 248 512 248H691Q732 248 752 262V266H447Z" class="station-glass"/>
    <path d="M447 262H752V266H447Z" class="track-dark"/>
    <path d="M477 266H723V269H477Z" class="station-light"/>
  </g>

  <g id="rails">
    <path d="M0 309H1200V313H0Z" class="track-dark"/>
    <path d="M0 309H1200V310.4H0Z" class="track-top"/>
  </g>
  <g id="embankment">
    <path d="M0 320H1200V420H0Z" class="ground"/>
    <path d="M0 313H1200V323H0Z" class="track-bed"/>
    <path d="M0 323H1200V326H0Z" class="structure-shadow"/>
  </g>
  <g id="hills-rail"><use href="#embankment"/></g>
  <g id="mountains-rail"><use href="#embankment"/></g>
  <g id="city-rail">
    <path d="M0 313H1200V329H0Z" class="bridge-cap"/>
    <path d="M0 315H1200V317H0Z" class="track-top"/>
    <path d="M0 325H1200V329H0Z" class="bridge-shadow"/>
  </g>
  <g id="rail-ties" class="track-dark">
    <path id="tie-group" d="M4 316h8v2H4z M24 316h8v2h-8z M44 316h8v2h-8z
                            M64 316h8v2h-8z M84 316h8v2h-8z"/>
    <use href="#tie-group" x="100"/><use href="#tie-group" x="200"/>
    <use href="#tie-group" x="300"/><use href="#tie-group" x="400"/>
    <use href="#tie-group" x="500"/><use href="#tie-group" x="600"/>
    <use href="#tie-group" x="700"/><use href="#tie-group" x="800"/>
    <use href="#tie-group" x="900"/><use href="#tie-group" x="1000"/>
    <use href="#tie-group" x="1100"/>
  </g>
  <g id="grass-cluster">
    <path d="M-9 0Q-10-8-16-10Q-11-10-7-4Q-7-11-5-13L-4-2Q0-9 4-9L1-1Q10-8 14-6L6 0Z" class="field-warm"/>
  </g>
  <g id="hills-front">
    <use href="#rail-ties"/>
    <path d="M0 371C99 370 198 339 308 348C430 358 487 387 606 390C737 394 795 345 940 350
             C1035 354 1103 381 1200 371V420H0Z" class="near"/>
    <path d="M0 405C141 399 205 374 299 377C408 381 484 405 570 409C697 414 768 377 846 377
             C974 377 1083 417 1200 405V420H0Z" class="tree-shadow"/>
    <use href="#grass-cluster" x="81" y="379"/><use href="#grass-cluster" x="212" y="357"/>
    <use href="#grass-cluster" x="350" y="377"/><use href="#grass-cluster" x="517" y="411"/>
    <use href="#grass-cluster" x="722" y="386"/><use href="#grass-cluster" x="908" y="363"/>
    <use href="#grass-cluster" x="1025" y="379"/>
  </g>
  <g id="mountains-front">
    <use href="#rail-ties"/>
    <path d="M0 374C102 370 172 346 263 352C387 360 471 392 580 383
             C689 374 761 344 873 354C986 365 1081 384 1200 374V420H0Z" class="near"/>
    <path d="M0 402C109 397 204 379 282 383C387 389 475 414 550 411
             C692 406 742 380 839 383C941 385 1068 409 1200 402V420H0Z" class="ridge"/>
    <path d="M128 381L145 367L162 369L175 384Z M325 393L339 382L351 382L363 394Z
             M782 376L801 360L814 359L832 378Z M1072 402L1085 390L1106 393L1114 404Z" class="rock"/>
    <path d="M145 367L162 369L175 384L150 380Z M801 360L814 359L832 378L808 373Z" class="snowcap"/>
  </g>
  <g id="bridge-arch">
    <!-- Overlap each pier so fractional scroll positions cannot expose the tile boundary. -->
    <path d="M-1 328H151V420H128V388C128 359 103 338 75 338S22 359 22 388V420H-1Z" class="bridge-face"/>
    <path d="M14 420V388C14 355 42 331 75 331S136 355 136 388V420H128V388
             C128 359 103 338 75 338S22 359 22 388V420Z" class="bridge-shadow"/>
    <path d="M0 346H14V349H0Z M0 369H14V371H0Z M139 357H150V359H139Z
             M138 394H150V396H138Z M54 332H97V334H54Z" class="bridge-detail"/>
  </g>
  <g id="city-front">
    <use href="#bridge-arch"/><use href="#bridge-arch" x="150"/>
    <use href="#bridge-arch" x="300"/><use href="#bridge-arch" x="450"/>
    <use href="#bridge-arch" x="600"/><use href="#bridge-arch" x="750"/>
    <use href="#bridge-arch" x="900"/><use href="#bridge-arch" x="1050"/>
  </g>
`);
