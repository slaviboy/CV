/**
 * Apps published on Google Play, in the order of the developer page
 * (https://play.google.com/store/apps/dev?id=6258983568190164698), which shows at most 11 apps,
 * followed by the apps it leaves out in the order the owner listed them. At the owner's request,
 * X-Ray Camera and Calculator come last. The first app is featured, as it is on the developer
 * page.
 *
 * Name, tagline, category, description, icon, cover (feature graphic) and screenshots come from
 * each app's Google Play listing. Descriptions keep the store text, split into sections at the
 * listing's own headings (all-caps headings in sentence case; Torrent Downloader's hard-wrapped
 * lines rejoined); only Calculator's "Key Features:" lead-in and the contact e-mail lines of
 * Melody Band and Convert All are left out. Screenshot captions are the headlines printed on the
 * screenshots (Learn Coding's screenshots have none, so they are described instead) and become
 * the images' alt text.
 *
 * Images live in `src/assets/images/apps/<id>/`: `icon.webp`, `cover.webp`, and
 * `phone-NN.webp` / `tablet-NN.webp` in store order.
 */
import type { AppDevice, AppScreenshot, PublishedApp } from '@/types/portfolio'

const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id='

const images = import.meta.glob<string>('../assets/images/apps/*/*.webp', {
  eager: true,
  import: 'default',
})

function image(app: string, file: string): string {
  const src = images[`../assets/images/apps/${app}/${file}`]
  if (!src) throw new Error(`Missing app image: ${app}/${file}`)
  return src
}

/** `<device>-01.webp`, `<device>-02.webp`, … with one caption each, all the same size. */
function screenshots(
  app: string,
  name: string,
  device: AppDevice,
  [width, height]: [number, number],
  captions: string[],
): AppScreenshot[] {
  return captions.map((caption, index) => ({
    src: image(app, `${device}-${String(index + 1).padStart(2, '0')}.webp`),
    alt: `${name} on a ${device}: ${caption}`,
    width,
    height,
  }))
}

export const apps: PublishedApp[] = [
  {
    id: 'melody-band',
    name: 'Melody Band',
    tagline: 'Play instruments, record tracks and build songs: a pocket music studio.',
    category: 'Music & Audio',
    icon: image('melody-band', 'icon.webp'),
    cover: image('melody-band', 'cover.webp'),
    summary:
      'MelodyBand turns your phone or tablet into a music studio. Play real-sounding instruments, record layer after layer, mix it all and share your song.',
    description: [
      {
        title: 'Play',
        blocks: [
          {
            kind: 'list',
            items: [
              'Keyboard with scales, glissando, chord strips and an arpeggiator',
              'Drums, Smart Drums, Beat Sequencer and a Drummer that plays along',
              'Guitar, Bass and Strings with Autoplay patterns',
              'World instruments: Erhu, Guzheng, Koto and Pipa',
              'Sampler, Amp with stompboxes and tuner, and an Audio Recorder',
              'Hum or whistle a tune and turn it into notes',
              'Connect a USB or Bluetooth MIDI keyboard',
            ],
          },
        ],
      },
      {
        title: 'Record and edit',
        blocks: [
          {
            kind: 'list',
            items: [
              'Multitrack recording with count-in and takes',
              'Move, trim, loop, split and join regions',
              'Note editor, volume automation and song sections',
              'Merge tracks to free up space',
            ],
          },
        ],
      },
      {
        title: 'Build songs your way',
        blocks: [
          {
            kind: 'list',
            items: [
              'Live Loops: trigger loops and record your performance',
              'Remix FX for live effects',
              'Loop Browser with built-in MIDI loops, plus your own audio and MIDI imports',
            ],
          },
        ],
      },
      {
        title: 'Mix',
        blocks: [
          {
            kind: 'list',
            items: [
              'Track controls with compressor, EQ and sends',
              'Plug-ins with a visual EQ, master Echo and Reverb',
            ],
          },
        ],
      },
      {
        title: 'Sheet music',
        blocks: [
          {
            kind: 'list',
            items: [
              'See any track as a score, with a moving playhead',
              'Edit notes right on the staff',
              'Export PDF, MusicXML or MIDI',
              'Turn a recorded melody into notation, or import MusicXML',
            ],
          },
        ],
      },
      {
        title: 'Share',
        blocks: [
          {
            kind: 'list',
            items: [
              'Export audio as AAC or WAV',
              'Make a ringtone from your song',
              'Save and open .melody projects',
            ],
          },
        ],
      },
      {
        title: 'Made to feel good',
        blocks: [
          {
            kind: 'list',
            items: [
              'Light and dark themes',
              '18 languages',
              'Works on phones and tablets',
              'TalkBack support on every screen',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'Instrument sounds download the first time you use them, so you need an internet connection once for each sound. After that they are stored on your device. Your songs and recordings stay on your device.',
          },
          { kind: 'text', text: 'MelodyBand is a one-time purchase: no subscription and no ads.' },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Paid, one-time purchase' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.melody`,
    screenshots: {
      phone: screenshots(
        'melody-band',
        'Melody Band',
        'phone',
        [1440, 810],
        [
          '“A whole band in your pocket”, the instrument picker with the Keyboard selected',
          '“Play real instruments”, the keyboard with scales and chord strips',
          '“Two keyboards, one screen”, the keyboard split in two to play with a friend',
          '“Drums that feel real”, an acoustic drum kit',
          '“Strum with chord strips”, the guitar with chord strips',
          '“Record, layer, edit”, the multitrack timeline with a recorded region',
          '“See it as sheet music”, a track shown as a score',
          '“160+ loops to start with”, the loop browser',
        ],
      ),
      tablet: screenshots(
        'melody-band',
        'Melody Band',
        'tablet',
        [1440, 810],
        [
          '“A whole band in your pocket”, the instrument picker with the Keyboard selected',
          '“Play real instruments”, the keyboard with scales and chord strips',
          '“Two keyboards, one screen”, the keyboard split in two to play with a friend',
          '“Drums that feel real”, an acoustic drum kit',
          '“Strum with chord strips”, the guitar with chord strips',
          '“Record, layer, edit”, the multitrack timeline with a recorded region',
          '“See it as sheet music”, a track shown as a score',
          '“160+ loops to start with”, the loop browser',
        ],
      ),
    },
  },
  {
    id: 'drawing-pro',
    name: 'Drawing Pro',
    tagline: 'Paint, sketch and animate with 461 brushes. Your art stays on your device.',
    category: 'Art & Design',
    icon: image('drawing-pro', 'icon.webp'),
    cover: image('drawing-pro', 'cover.webp'),
    summary: 'Drawa is a painting app for your phone and tablet, made for drawing with a pen.',
    description: [
      {
        title: 'Brushes that feel real',
        blocks: [
          {
            kind: 'list',
            items: [
              '461 brushes in nine libraries: pencils, inks, markers, airbrushes, watercolour, gouache, oils, charcoal, pastels, lettering, comics, hair, nature, light effects and pixel art.',
              'Watercolour that pools at the edges and blooms, oils that mix and run dry, thick paint with ridges, marker ink that darkens where strokes cross.',
              'Pressure, tilt and speed shape every stroke.',
              'Make your own brushes in the brush editor, with your own shapes and textures, and import brush files.',
            ],
          },
        ],
      },
      {
        title: 'Layers and tools',
        blocks: [
          {
            kind: 'list',
            items: [
              'Layers with 27 blend modes, masks, clipping, groups and locks.',
              'Selections, transform and warp, liquify, and adjustments such as curves, gradient map, blur and noise.',
              'Drawing guides with perspective and symmetry, and shapes that snap into place as you draw.',
              'Text with your own fonts, or fonts from the font list.',
            ],
          },
        ],
      },
      {
        title: 'Colour',
        blocks: [
          {
            kind: 'list',
            items: [
              'Colour wheel, square, sliders, harmonies and palettes.',
              '33 palettes to start with, and palettes made from a photo or from what the camera sees.',
            ],
          },
        ],
      },
      {
        title: 'Animation, pages and more',
        blocks: [
          {
            kind: 'list',
            items: [
              'Animate frame by frame with onion skins, and export GIF, animated PNG, MP4 or WebM.',
              'Pages for sketchbooks and comics, with PDF in and out.',
              'A time-lapse of every artwork, recorded as you paint.',
              'Paint on 3D models, light them, and see them in your room with AR.',
              'Face Paint: paint on your own face with the front camera.',
              'Show your canvas on a second screen.',
            ],
          },
        ],
      },
      {
        title: 'Made for your device',
        blocks: [
          {
            kind: 'list',
            items: [
              'Fast drawing at up to 120 frames a second, drawn on the GPU.',
              'Works with the S Pen and other pens: pressure, tilt, hover and the side buttons.',
              'Keyboard shortcuts, a radial menu, and gestures you can set yourself.',
              'Opens and saves PSD, PNG, JPEG, TIFF, PDF and Drawa files.',
            ],
          },
        ],
      },
      {
        title: 'Your work stays yours',
        blocks: [
          {
            kind: 'text',
            text: 'No account, no ads and no tracking. Your artworks are saved on your device and leave it only when you share them.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free, with in-app purchases' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.drawa`,
    screenshots: {
      phone: screenshots(
        'drawing-pro',
        'Drawing Pro',
        'phone',
        [675, 1200],
        [
          '“461 brushes”',
          '“Every colour at hand”',
          '“Move, warp and reshape”',
          '“Build it up in layers”',
          '“Change the light and colour”',
          '“Make every brush your own”',
          '“Draw in perspective”',
          '“Your canvas, full screen”',
        ],
      ),
      tablet: screenshots(
        'drawing-pro',
        'Drawing Pro',
        'tablet',
        [1440, 810],
        [
          '“461 brushes”',
          '“Every colour at hand”',
          '“Move, warp and reshape”',
          '“Build it up in layers”',
          '“Change the light and colour”',
          '“Draw in perspective”',
          '“Make every brush your own”',
          '“Your canvas, full screen”',
        ],
      ),
    },
  },
  {
    id: 'sound-patterns',
    name: 'Sound Patterns',
    tagline: 'Watch sound become living sand, water and light. A cymatics studio.',
    category: 'Music & Audio',
    icon: image('sound-patterns', 'icon.webp'),
    cover: image('sound-patterns', 'cover.webp'),
    summary:
      'Sound Patterns turns sound into moving pictures. Play music, speak, whistle or tap the table: your phone or tablet listens and draws what it hears as sand dancing on a vibrating plate, water settling into standing waves, and a glowing stereo curve in three dimensions.',
    description: [
      {
        title: 'Three ways to see sound',
        blocks: [
          {
            kind: 'text',
            text: 'A Chladni plate rings with your sound, and grains of sand gather on the lines that stay still. Every note makes its own figure. Choose from five plate shapes, two plate models and three looks. Touch the plate to plough the sand with your finger.',
            label: 'Sand',
          },
          {
            kind: 'text',
            text: 'A dish of water ripples with the sound. Above a threshold the surface locks into a Faraday pattern of squares, stripes or hexagons, seen through the water with its caustics of light. Touch it to disturb the surface.',
            label: 'Liquid',
          },
          {
            kind: 'text',
            text: 'Your stereo signal drawn as a glowing tube in three dimensions, with a fading trail. Turn and zoom the camera with your fingers.',
            label: 'Lissajous',
          },
        ],
      },
      {
        title: 'Listen to anything',
        blocks: [
          {
            kind: 'text',
            text: 'Use the microphone, or try the three built-in demo pieces. The demo works without any permission, so you can explore straight away.',
          },
        ],
      },
      {
        title: 'Make it yours',
        blocks: [
          {
            kind: 'list',
            items: [
              'Shape the response with filters and adjust the sound that drives the picture with knobs, meters and number fields',
              'Save every setting as a preset, and import or export your presets',
              'Save a picture as a PNG, or record a video as an MP4, with or without sound',
              'Share straight from the app',
              'Made for both phone and tablet, in portrait and landscape',
            ],
          },
        ],
      },
      {
        title: 'Private by design',
        blocks: [
          {
            kind: 'text',
            text: 'SoundPatterns has no internet permission. There is no account, no advertising, no analytics and no tracking. The microphone is asked for only when you start listening, and its sound lives only in memory unless you record a video with "Include audio" switched on.',
          },
          {
            kind: 'text',
            text: 'SoundPatterns is a one-time purchase: no subscriptions, no in-app purchases.',
          },
          { kind: 'text', text: 'Requires Android 7.0 or later and OpenGL ES 3.0.' },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Paid, one-time purchase' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.soundpatterns`,
    screenshots: {
      phone: screenshots(
        'sound-patterns',
        'Sound Patterns',
        'phone',
        [675, 1200],
        [
          '“Watch sound become sand”',
          '“Stereo sound, drawn in light”',
          '“Every note has its own figure”',
          '“Water that ripples with every note”',
          '“Turn and zoom in 3D”',
          '“Listen to the mic or a demo”',
          '“Share your patterns”',
          '“Save pictures and videos”',
        ],
      ),
      tablet: screenshots(
        'sound-patterns',
        'Sound Patterns',
        'tablet',
        [1440, 810],
        [
          '“Watch sound become sand”',
          '“Mic or built-in demo sound”',
          '“Five plates, three looks”',
          '“Filters shape the figure”',
          '“Liquid forms Faraday waves”',
          '“Stereo sound, drawn in light”',
          '“Mid and side at a glance”',
          '“Save pictures and videos”',
        ],
      ),
    },
  },
  {
    id: 'orthodox-bible',
    name: 'Orthodox Bible',
    tagline: 'Read the Orthodox Bible free and offline: English, Bulgarian, Russian, Greek.',
    category: 'Books & Reference',
    icon: image('orthodox-bible', 'icon.webp'),
    cover: image('orthodox-bible', 'cover.webp'),
    summary:
      "Orthodox offline Bible for Orthodox Christians: the Holy Scriptures, the commentary of the Holy Fathers and Gustave Doré's engravings, with a private place for your notes, your reading and your prayerful reflection.",
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'No account. No ads. No tracking. What you write stays on your phone, encrypted.',
          },
        ],
      },
      {
        title: 'Read the Scriptures',
        blocks: [
          {
            kind: 'list',
            items: [
              'Editions in English, Bulgarian, Russian, Church Slavonic, Greek, French and Italian. Official Orthodox texts, such as the Synodal editions, are clearly marked.',
              'Each edition says where its text comes from and what it contains, so you always know what you are reading.',
              'A beautiful reader: illuminated chapter initials, a choice of book and old-style typefaces, the words of Christ in red, and verse notes.',
              'Four looks: Parchment, Clean paper, Sepia and Night. Automatic mode follows your phone.',
              'Download an edition once and read it with no internet.',
            ],
          },
        ],
      },
      {
        title: 'Study with the Holy Fathers',
        blocks: [
          {
            kind: 'list',
            items: [
              "Open the commentary of the Holy Fathers on the chapter you are reading, for example St. John Chrysostom's homilies on Matthew.",
              'Every entry shows its Father, translation and source. Jump from the commentary straight back to the verses.',
            ],
          },
        ],
      },
      {
        title: 'Gustave Doré’s engravings',
        blocks: [
          {
            kind: 'list',
            items: [
              'More than 230 engravings appear beside the passages they illustrate. Download them once from Settings, or leave them out; the text stays the same either way.',
            ],
          },
        ],
      },
      {
        title: 'Your notes and your page',
        blocks: [
          {
            kind: 'list',
            items: [
              'Highlight verses in five colours, bookmark them and write notes with titles and tags.',
              'Draw and underline right on the page with ink, using your finger or a stylus.',
              'Search your notes and filter them by edition, book or colour.',
            ],
          },
        ],
      },
      {
        title: 'Daily reading',
        blocks: [
          {
            kind: 'list',
            items: [
              'A verse for today with a question for reflection, and a passage from the Holy Fathers.',
              'Reading plans, a progress screen and an optional home-screen widget.',
              'Gentle reading reminders, off until you turn them on.',
            ],
          },
        ],
      },
      {
        title: 'Preparation for confession',
        blocks: [
          {
            kind: 'list',
            items: [
              'A private examination of conscience, written to help your own reflection. It is available in English, Bulgarian, Russian and Greek. It is not a judgement or a sacrament, and it does not replace speaking with your priest. Nothing is scored, and everything stays encrypted on your phone.',
            ],
          },
        ],
      },
      {
        title: 'Private by design',
        blocks: [
          {
            kind: 'list',
            items: [
              'Notes, highlights, drawings and reflections are kept in an encrypted database on your phone and are never uploaded.',
              'Optional app lock with your fingerprint, face or a PIN.',
              'Back up and restore with an encrypted file that you create and keep yourself.',
              'The app goes online only to download Bible texts, commentary and engravings from its public GitHub page. It sends none of your data.',
              'The app is available in English, Bulgarian, Russian and Greek.',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'Some editions are not the work of an Orthodox Church and are labelled as such. Questions or ideas: use Settings > About > Report a bug.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.orthodoxbible`,
    screenshots: {
      phone: screenshots(
        'orthodox-bible',
        'Orthodox Bible',
        'phone',
        [675, 1200],
        [
          '“Doré’s engravings beside the Scripture”',
          '“Highlight and bookmark the verses you love”',
          '“Draw and underline right on the page”',
          '“Prepare for confession quietly and privately”',
          '“The Holy Fathers on every chapter”',
          '“Official Orthodox texts in your language”',
          '“Notes that stay private on your phone”',
          '“A dark page for night reading”',
        ],
      ),
      tablet: screenshots(
        'orthodox-bible',
        'Orthodox Bible',
        'tablet',
        [1440, 810],
        [
          '“Doré’s engravings beside the Scripture”',
          '“A verse for every day with a reflection”',
          '“Draw and underline right on the page”',
          '“The Holy Fathers on every chapter”',
          '“Highlight and bookmark the verses you love”',
          '“Notes that stay private on your tablet”',
          '“Official Orthodox texts in your language”',
          '“A dark page for night reading”',
        ],
      ),
    },
  },
  {
    id: 'cube-solver',
    name: 'Cube Solver',
    tagline: 'Solve 2x2, 3x3 & 4x4 puzzle cubes with a 3D solver, guided lessons and timer',
    category: 'Education',
    icon: image('cube-solver', 'icon.webp'),
    cover: image('cube-solver', 'cover.webp'),
    summary:
      'Unlock your cubing potential with CubeMentor: a 3D cube solver, speedcubing trainer and algorithm guide for 2x2, 3x3 and 4x4 puzzle cubes.',
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'Whether you are holding a scrambled cube for the first time or chasing a new personal best, CubeMentor gives you interactive 3D tools, step-by-step solutions and proven speedcubing methods to help you solve and master the cube.',
          },
        ],
      },
      {
        title: 'Fast 3D solver',
        blocks: [
          {
            kind: 'text',
            text: "Stuck? Paint your cube's colors onto the interactive net or the 3D cube, and CubeMentor finds a solution in seconds.",
          },
          {
            kind: 'list',
            items: [
              'Computer solvers: short solutions for 2x2, 3x3 and 4x4 cubes.',
              'Step-by-step 3D guided player: animated moves with clear arrows and a text guide for every move.',
              'State check: your painted cube is checked to be physically solvable before it is solved.',
            ],
          },
        ],
      },
      {
        title: 'Learn human and speedcubing methods',
        blocks: [
          {
            kind: 'text',
            text: 'Learn to solve the cube like a pro, with methods people actually use:',
          },
          {
            kind: 'list',
            items: [
              'Beginner method: the simple layer-by-layer approach.',
              'CFOP (Fridrich): 2-look and full CFOP, from the cross through F2L, OLL and PLL to ZBLL.',
              '2x2 methods: Ortega, CLL and EG (EG-1 and EG-2).',
              'Reduction: step by step for 4x4 and bigger cubes.',
            ],
          },
        ],
      },
      {
        title: 'Practice and speedcubing timer',
        blocks: [
          { kind: 'text', text: 'Take your solving speed to the next level:' },
          {
            kind: 'list',
            items: [
              'Random-state scrambles for 2x2, 3x3 and 4x4 cubes.',
              'Precise timer with touch-to-start.',
              'Keypad and move controls: record moves or practice on screen.',
              'Statistics and history: track your progress, averages and personal records.',
            ],
          },
        ],
      },
      {
        title: 'Algorithm library and notation playground',
        blocks: [
          {
            kind: 'list',
            items: [
              'Algorithm libraries for OLL, PLL, F2L, Ortega and more.',
              'Notation playground: practice standard cube notation (U, R, F, D, L, B) with live 3D feedback.',
              '2D net and 3D views: inspect layouts, color schemes and rotations in smooth 3D.',
            ],
          },
        ],
      },
      {
        title: 'At a glance',
        blocks: [
          {
            kind: 'list',
            items: [
              'Smooth 3D graphics with adjustable quality.',
              'Support for 2x2, 3x3 and 4x4 puzzle cubes.',
              'Light and dark themes with fluid animations.',
              'Haptic feedback and customizable touch controls.',
              'Free to use and learn.',
            ],
          },
        ],
      },
      { blocks: [{ kind: 'text', text: 'Download CubeMentor and master the cube!' }] },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.rubikscube`,
    screenshots: {
      phone: screenshots(
        'cube-solver',
        'Cube Solver',
        'phone',
        [560, 1200],
        [
          '“Learn, solve and time cubes from 2×2 to 6×6”',
          '“Turn your cube in 3D or on its net”',
          '“A solution for your own cube, step by step”',
          '“Courses from your first layer to advanced methods”',
          '“Lessons that show every move”',
          '“Algorithms with their cases, practised until they stick”',
          '“A timer for your solves, with every figure”',
          '“Your progress, your goals and what to practise next”',
        ],
      ),
      tablet: screenshots(
        'cube-solver',
        'Cube Solver',
        'tablet',
        [1440, 900],
        [
          '“Learn, solve and time cubes from 2×2 to 6×6”',
          '“Turn your cube in 3D or on its net”',
          '“A solution for your own cube, step by step”',
          '“Courses from your first layer to advanced methods”',
          '“Lessons that show every move”',
          '“Algorithms with their cases, practised until they stick”',
          '“A timer for your solves, with every figure”',
          '“Your progress, your goals and what to practise next”',
        ],
      ),
    },
  },
  {
    id: 'sky-map',
    name: 'Sky Map – Planets & Stars',
    tagline: 'See the night sky in AR, explore planets and the whole cosmos in 3D',
    category: 'Education',
    icon: image('sky-map', 'icon.webp'),
    cover: image('sky-map', 'cover.webp'),
    summary: 'Sky Map shows you what is above you tonight, and takes you far beyond it.',
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'Point your phone at the sky and see the stars, constellations, planets, the Moon and deep-sky objects exactly where they are. Then zoom out and fly through the Solar System, past the stars around us and out across our whole galaxy, the Milky Way.',
          },
        ],
      },
      {
        title: 'See the sky',
        blocks: [
          {
            kind: 'list',
            items: [
              'Live sky map for your place and time, with stars, constellations, planets, the Moon and deep-sky objects',
              'AR view: hold up your phone and the sky is drawn over the camera picture',
              'Move the time forward or back to see the sky of another night or another year',
              'Search for any object and find where to look for it',
            ],
          },
        ],
      },
      {
        title: 'Explore the universe in 3D',
        blocks: [
          {
            kind: 'list',
            items: [
              'Travel from the Solar System out to the stars around us and across the Milky Way',
              'Explore the Sun, the planets and the Moon, with maps and pictures of their surfaces',
              "Live pictures of the Sun from NASA's Solar Dynamics Observatory",
            ],
          },
        ],
      },
      {
        title: 'Plan your night',
        blocks: [
          {
            kind: 'list',
            items: [
              'See what is worth looking at tonight, and when it rises, is highest and sets',
              'Build observing lists and keep your favourite objects together',
              'Browse the catalogue of stars, clusters, nebulae and galaxies',
            ],
          },
        ],
      },
      {
        title: 'Learn astronomy',
        blocks: [
          {
            kind: 'list',
            items: [
              'Articles about the objects in the sky, in your language',
              'Guided lessons about the sky and the cosmos',
              'Quizzes to test what you have learned',
            ],
          },
        ],
      },
      {
        title: 'Yours and private',
        blocks: [
          {
            kind: 'list',
            items: [
              'No ads and no account',
              'Your location and camera picture stay on your device, and the location is optional: you can pick a place yourself',
              'Sky data is downloaded once and kept on your device, so the sky works without a connection',
              'Crash reports help fix problems, and you can turn them off in Settings',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'Whether you are looking up for the first time or planning a night with a telescope, SkyMap is your window onto the cosmos.',
          },
          {
            kind: 'text',
            text: 'Star data from the HYG database, deep-sky objects from OpenNGC, positions computed with Astronomy Engine. All credits are in the app, under Settings.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.skymap`,
    screenshots: {
      phone: screenshots(
        'sky-map',
        'Sky Map – Planets & Stars',
        'phone',
        [675, 1200],
        [
          '“What to look for tonight”',
          '“Sky map and AR, in one app”',
          '“Fly across our galaxy”',
          '“The Moon and planets in 3D”',
          '“The Solar System, right now”',
          '“Travel to the stars around us”',
          '“Every object, explained”',
          '“Learn astronomy, lesson by lesson”',
        ],
      ),
      tablet: screenshots(
        'sky-map',
        'Sky Map – Planets & Stars',
        'tablet',
        [1440, 810],
        [
          '“What to look for tonight”',
          '“The Moon and planets in 3D”',
          '“Sky map and AR, in one app”',
          '“Fly across our galaxy”',
          '“Travel to the stars around us”',
          '“Learn astronomy, then test yourself”',
        ],
      ),
    },
  },
  {
    id: 'learn-coding',
    name: 'Learn Coding',
    tagline: 'Learn coding with lessons, quizzes and a real compiler that runs on your device.',
    category: 'Education',
    icon: image('learn-coding', 'icon.webp'),
    cover: image('learn-coding', 'cover.webp'),
    summary:
      'LearnCoding teaches programming the way professionals work: book-quality lessons, exercises graded by real tests, and a real Kotlin compiler running on your device, offline. It is free, with no account, no ads and no subscription.',
    description: [
      {
        title: 'Kotlin from first program to senior level',
        blocks: [
          {
            kind: 'list',
            items: [
              '34 modules across Junior, Mid and Senior paths, plus a Legacy section',
              '331 lessons, 1,239 runnable examples, 660 exercises and 3,291 quiz questions',
              'Every example was compiled and run, and the output you read is the real output',
              'Each chapter of eight reference books is mapped to the lessons that teach it',
              'Modules that are not ready are clearly marked "in preparation" instead of being half-finished',
            ],
          },
        ],
      },
      {
        title: 'Write and run code on your device',
        blocks: [
          {
            kind: 'list',
            items: [
              'A real Kotlin compiler (K2) runs on your phone or tablet, with no server and no internet needed',
              'Edit the examples, run them and see the output and compiler errors straight away',
              'Programs run in an isolated, sandboxed process with time and output limits',
              'The compiler is a one-time on-demand download, so the first install stays small',
            ],
          },
        ],
      },
      {
        title: 'Learn by doing',
        blocks: [
          {
            kind: 'list',
            items: [
              'Lesson checks after every idea, so you notice gaps early',
              'Topic quizzes, module examinations and custom quizzes you build yourself',
              'Coding exercises graded by hidden tests, like a real code review',
              'Projects that tie a module together',
              'Concept mastery and recommendations that point you to what to review next',
              'Your progress is saved on your device',
            ],
          },
        ],
      },
      {
        title: 'Modern Android and legacy code',
        blocks: [
          {
            kind: 'list',
            items: [
              'Jetpack Compose, coroutines, Flow, architecture, testing, and the libraries real apps use',
              'A Legacy tab teaches the Views, Fragments and older APIs that existing apps still run on, and how to move each one to its modern replacement',
              'A library guide of 214 libraries in 51 sections: what each is for, how to add it, a first use, its status and links',
            ],
          },
        ],
      },
      {
        title: 'Built for reading',
        blocks: [
          {
            kind: 'list',
            items: [
              'Clean, calm design focused on text and code',
              'Light and dark themes, adjustable text size and a layout made for phones and tablets',
              'Works offline after the one-time course download; the course is checked for updates once a day while you are online',
            ],
          },
        ],
      },
      {
        title: 'Privacy',
        blocks: [
          {
            kind: 'list',
            items: [
              'No account, no ads and no tracking',
              'Your progress and the code you write stay on your device',
              'Optional crash reports through Firebase Crashlytics, which you can turn off in Settings',
            ],
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.learncoding`,
    screenshots: {
      phone: screenshots(
        'learn-coding',
        'Learn Coding',
        'phone',
        [560, 1200],
        [
          'the home screen with the Kotlin Junior path',
          'the Kotlin modules in Learn',
          'the lesson “Your first Kotlin program”',
          'topic quizzes in Practice',
          'Kotlin code running in the Playground',
          'the Progress screen',
        ],
      ),
      tablet: screenshots(
        'learn-coding',
        'Learn Coding',
        'tablet',
        [1440, 901],
        [
          'the home screen with the Kotlin Mid path',
          'the “Advanced Functions and Functional Programming” module',
          'quizzes, examinations and exercises in Practice',
          'Kotlin code running in the Playground',
          'a lesson with its table of contents',
          'the Progress screen',
        ],
      ),
    },
  },
  {
    id: 'grammar-academy',
    name: 'Grammar Academy',
    tagline: 'Learn English grammar step by step with lessons, exercises and exams. Free.',
    category: 'Education',
    icon: image('grammar-academy', 'icon.webp'),
    cover: image('grammar-academy', 'cover.webp'),
    summary:
      "Grammar Academy teaches English grammar to Bulgarian speakers. It follows the complete structure of Gaberoff's English grammar for Bulgarians: 21 chapters and 115 topics, from the noun and the article to the most difficult points of the verb, the sentence and style.",
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'Every topic has an original lesson in Bulgarian and in English. Choose Bulgarian, Bulgarian with the English terms, both languages side by side, or English only.',
          },
        ],
      },
      {
        title: 'Lessons that explain why',
        blocks: [
          {
            kind: 'list',
            items: [
              'Clear rules, tables, timelines and sentence diagrams',
              'Examples with a translation',
              '"Why Bulgarian speakers make this mistake": the typical errors, shown wrong and right, with the reason',
              'Levels from A1 to C1, so you always know where you are',
              'A glossary of the terms of each lesson, in both languages',
            ],
          },
        ],
      },
      {
        title: 'Practice that checks you properly',
        blocks: [
          {
            kind: 'list',
            items: [
              '25 kinds of exercises: choose, fill in, sort, match, reorder, correct the mistake, translate and more',
              '12 or more tasks for every topic',
              'A tolerant answer check: contractions, British and American spelling, alternative answers and partial credit',
              'Feedback that explains why an answer is right or wrong',
              'Write the answer by hand with a stylus or your finger',
            ],
          },
        ],
      },
      {
        title: 'Exams',
        blocks: [
          {
            kind: 'list',
            items: [
              'A placement test that shows where to start',
              'Exams for each level, A1 to C1',
              'A mock exam against the clock and a final exam on the whole book',
            ],
          },
        ],
      },
      {
        title: 'Revision and progress',
        blocks: [
          {
            kind: 'list',
            items: [
              'Spaced revision: each topic comes back when revising it helps most',
              'Mastery is based on the tasks you answer, never on just opening a lesson',
              'Study time, daily streaks, weekly chart and progress by chapter',
              'An optional daily reminder, only if you have not reached your goal yet',
            ],
          },
        ],
      },
      {
        title: 'Built for phones and tablets',
        blocks: [
          {
            kind: 'list',
            items: [
              'On a tablet the lesson stays on the left while you practise on the right',
              'Handwriting with the S Pen or any stylus',
              'Works fully offline',
            ],
          },
        ],
      },
      {
        title: 'Private and free',
        blocks: [
          {
            kind: 'list',
            items: [
              'Free, with no ads and no account',
              'Your progress, answers and notes stay on your device',
              'The only data that leaves your device is an optional crash report, which you can turn off in Settings',
            ],
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.englishgrammar`,
    screenshots: {
      phone: screenshots(
        'grammar-academy',
        'Grammar Academy',
        'phone',
        [675, 1200],
        [
          '“Your daily grammar plan”',
          '“115 lessons in 21 chapters”',
          '“Rules, tables and examples”',
          '“The mistakes Bulgarian speakers make”',
          '“25 kinds of exercises”',
          '“Placement and level exams”',
          '“See your progress grow”',
        ],
      ),
      tablet: screenshots(
        'grammar-academy',
        'Grammar Academy',
        'tablet',
        [1440, 810],
        [
          '“Your daily grammar plan”',
          '“115 lessons in 21 chapters”',
          '“Read the lesson, then practise beside it”',
          '“25 kinds of exercises”',
          '“Placement and level exams”',
          '“See your progress grow”',
        ],
      ),
    },
  },
  {
    id: 'driving-theory-bg',
    name: 'Driving Theory BG (Unofficial)',
    tagline: 'Unofficial practice for the Bulgarian driving theory test in 10 languages.',
    category: 'Auto & Vehicles',
    icon: image('driving-theory-bg', 'icon.webp'),
    cover: image('driving-theory-bg', 'cover.webp'),
    summary:
      'Prepare for the Bulgarian driving theory exam with the official question bank of the Road Transport Administration (IAAA), edition 01.10.2026.',
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'DISCLAIMER: This app does not represent a government entity. It is not affiliated with, or endorsed by, the Road Transport Administration (IAAA) or any government body.',
          },
          {
            kind: 'text',
            text: 'OFFICIAL SOURCE of the questions: https://public-eis.rta.government.bg/exam-questions/',
          },
          { kind: 'text', text: 'IAAA website: https://www.rta.government.bg/' },
        ],
      },
      {
        title: 'Practise your way',
        blocks: [
          {
            kind: 'list',
            items: [
              'Practise all questions in order and continue where you stopped',
              'Learn in small batches: first read the questions with the correct answers, then answer them yourself',
              'Quick practice: random, new, incorrect and bookmarked questions',
              'Bookmark the questions you want to come back to',
            ],
          },
        ],
      },
      {
        title: 'Realistic mock exams',
        blocks: [
          {
            kind: 'list',
            items: [
              '45 questions, 40 minutes, 87 of 97 points to pass (category B)',
              'Questions with pictures, road signs and video clips, like in the real test',
              'Sharp, clear pictures: road signs are vector drawings that stay crisp when you zoom in',
              'Full answer review after you submit, and practise only the questions you got wrong',
            ],
          },
        ],
      },
      {
        title: 'All categories',
        blocks: [
          {
            kind: 'list',
            items: [
              'A, AM, B, C, D, T and more, including every variant for people who already hold a driving entitlement',
            ],
          },
        ],
      },
      {
        title: 'Track your progress',
        blocks: [
          {
            kind: 'list',
            items: [
              'See how many questions you have learnt, your results, your streak and your mock exam history',
            ],
          },
        ],
      },
      {
        title: '10 languages',
        blocks: [
          {
            kind: 'list',
            items: [
              'Bulgarian, English, Russian, Spanish, German, French, Portuguese, Greek, Turkish and Romanian',
              'Show the questions in two languages at once. Translations are unofficial and AI-made; the Bulgarian text of IAAA is authoritative.',
            ],
          },
        ],
      },
      {
        title: 'Private and free',
        blocks: [
          {
            kind: 'list',
            items: [
              'No account, no ads, no tracking. Your progress stays on your device.',
              'Optional crash reports can be switched off in Settings.',
              'Works offline: the questions and pictures download once on first start (about 57 MB).',
              'New question releases download automatically.',
            ],
          },
        ],
      },
      {
        title: 'Source and disclaimer',
        blocks: [
          {
            kind: 'list',
            items: [
              'This is an independent app. It does not represent a government entity and is not affiliated with, or endorsed by, the Road Transport Administration (IAAA) or any government body.',
              "The questions, answers, pictures and video clips come from IAAA's public database of exam questions: https://public-eis.rta.government.bg/exam-questions/",
              "IAAA's official website: https://www.rta.government.bg/",
              'Where the app differs from the official materials, the official materials prevail. Explanations are unofficial and AI-assisted.',
            ],
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.drivingtests`,
    screenshots: {
      phone: screenshots(
        'driving-theory-bg',
        'Driving Theory BG (Unofficial)',
        'phone',
        [675, 1200],
        [
          '“Ace your theory test”',
          '“Real exam questions”',
          '“Learn in small batches”',
          '“Realistic mock exams”',
          '“Pictures and road signs”',
          '“All categories”',
          '“Track your progress”',
          '“10 languages”',
        ],
      ),
      tablet: screenshots(
        'driving-theory-bg',
        'Driving Theory BG (Unofficial)',
        'tablet',
        [1440, 810],
        [
          '“Ace your theory test”',
          '“Real exam questions”',
          '“Learn in small batches”',
          '“Realistic mock exams”',
          '“Pictures and road signs”',
          '“All categories”',
          '“Track your progress”',
          '“10 languages”',
        ],
      ),
    },
  },
  {
    id: 'torrent-downloader',
    name: 'Torrent Downloader',
    tagline: 'Torrent client for magnet links and .torrent files, with queue and speed limits.',
    category: 'Tools',
    icon: image('torrent-downloader', 'icon.webp'),
    cover: image('torrent-downloader', 'cover.webp'),
    summary: 'Torrent Downloader is a torrent client for Android.',
    description: [
      {
        blocks: [
          {
            kind: 'list',
            items: [
              'Add torrents from magnet links, `.torrent` files, direct HTTPS links or the share menu, and see a preview (name, size, files, trackers) before anything downloads.',
              'Downloads continue in the background with a notification, and pick up where they left off after interruptions.',
              'Download manager: queue with priorities, drag-to-reorder, per-torrent and global speed limits, bandwidth schedules, file selection, sequential download.',
              'Every torrent has a menu with all its actions: pause or stop, verify the data, update the trackers, move the files (also to an SD card), rename the torrent or a file, tag it, copy its magnet link, save its `.torrent` file, check its disk usage and clean up leftovers.',
              'Preview a video or song while it is still downloading.',
              'Open your downloads in the system Files app, read-only.',
              'Detailed torrent information: files, peers, trackers, statistics and a live piece map.',
              'Network control: Wi-Fi only, connection limits, encryption, DHT, peer exchange, proxy support.',
              'Seeding is off by default, with ratio and time limits when you turn it on.',
              'No account needed. Optional crash reports help fix problems; turn them off in Settings › About.',
              'Share the app with a QR code.',
            ],
          },
          {
            kind: 'text',
            text: 'TorrentDownloader does not include, host or link to any content. Only download and share content you own or have permission to use.',
          },
          {
            kind: 'text',
            text: 'Android and some manufacturers may still stop background work; TorrentDownloader saves progress regularly and continues when allowed.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.torrentdownloader`,
    screenshots: {
      phone: screenshots(
        'torrent-downloader',
        'Torrent Downloader',
        'phone',
        [675, 1200],
        [
          '“Every download at a glance”',
          '“A real download manager”',
          '“Progress, peers and a live piece map”',
          '“Every action for each torrent”',
          '“See what you get before it downloads”',
          '“Wi-Fi only, speed limits and schedules”',
          '“Every detail of every torrent”',
          '“Light and dark themes”',
        ],
      ),
      tablet: screenshots(
        'torrent-downloader',
        'Torrent Downloader',
        'tablet',
        [1440, 810],
        [
          '“Every download at a glance”',
          '“Progress, peers and a live piece map”',
          '“A real download manager”',
          '“Every action for each torrent”',
          '“See what you get before it downloads”',
          '“Light and dark themes”',
          '“Every detail of every torrent”',
        ],
      ),
    },
  },
  {
    id: 'office-pro',
    name: 'Office Pro',
    tagline: 'Open, edit and create Word, Excel, PowerPoint and PDF files. No ads, no account.',
    category: 'Productivity',
    icon: image('office-pro', 'icon.webp'),
    cover: image('office-pro', 'cover.webp'),
    summary:
      'OfficePro is a complete office suite for your phone and tablet. Open, edit and create documents, spreadsheets, presentations and PDFs, all on your device. Pay once and use it, with no ads, no account and no subscription.',
    description: [
      {
        title: 'Work with the files you already have',
        blocks: [
          {
            kind: 'list',
            items: [
              'Word: DOCX, DOC, ODT, RTF, Markdown and plain text',
              'Excel: XLSX, XLS, ODS and CSV',
              'PowerPoint: PPTX',
              'PDF: view, search, copy and print',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'Open files from your phone, an SD card or a cloud app\'s folder, or from another app with "Open with" and "Share".',
          },
        ],
      },
      {
        title: 'Write and edit',
        blocks: [
          {
            kind: 'list',
            items: [
              'Format text, paragraphs, lists and tables, and add pictures',
              'Spreadsheets with formulas and charts',
              'Slides with animations, transitions and a full-screen slideshow',
              'Spell check through your keyboard, and read-aloud',
              'Version history and recovery of unsaved changes after a crash',
              'Start from built-in templates',
            ],
          },
        ],
      },
      {
        title: 'PDF tools',
        blocks: [
          {
            kind: 'list',
            items: [
              'Convert PDF to Word and DOCX to PDF',
              'Scan paper pages to PDF, and recognise text (OCR) on your device',
              'Password-protect a document or open a protected one',
              'Sign PDFs with your own certificate and check signatures',
            ],
          },
        ],
      },
      {
        title: 'Your files stay yours',
        blocks: [
          {
            kind: 'list',
            items: [
              'Documents are processed on your device and never uploaded',
              'No account, no ads, no advertising ID',
              'Optional usage statistics and crash reports, which you can turn off in Settings',
              'Fonts are downloaded only when a document needs one, then kept for offline use',
            ],
          },
        ],
      },
      {
        title: 'Made for everyone',
        blocks: [
          {
            kind: 'list',
            items: [
              'Available in 30 languages',
              'Light and dark themes',
              'Share the app with a QR code',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'Questions or bugs? Use Report a bug in Settings and it opens an email with the details filled in.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Paid' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.officepro`,
    screenshots: {
      phone: screenshots(
        'office-pro',
        'Office Pro',
        'phone',
        [675, 1200],
        [
          '“Everything in one place”',
          '“Write like in Word”',
          '“Spreadsheets with charts”',
          '“Build and present slides”',
          '“Read PDFs anywhere”',
          '“Export, protect, share”',
          '“Every tool, one search away”',
          '“Start from a template”',
        ],
      ),
      tablet: screenshots(
        'office-pro',
        'Office Pro',
        'tablet',
        [1440, 810],
        [
          '“Made for big screens”',
          '“A full page, full control”',
          '“Spreadsheets, spread out”',
          '“Edit, animate, present”',
        ],
      ),
    },
  },
  {
    id: 'guitar-tuner',
    name: 'Guitar Tuner',
    tagline: 'Free guitar, bass & ukulele tuner. Fast, accurate, no ads, no sign-up.',
    category: 'Music & Audio',
    icon: image('guitar-tuner', 'icon.webp'),
    cover: image('guitar-tuner', 'cover.webp'),
    summary:
      'Guitar Tuner is a fast, precise and completely free tuner for guitar, bass and ukulele. Tap Start tuning, pluck a string, and the needle shows you exactly how far off you are – and which way to turn the peg. When the string is in tune, the needle turns green.',
    description: [
      {
        title: 'Tune any instrument',
        blocks: [
          {
            kind: 'list',
            items: [
              'Acoustic guitar, electric guitar, bass and ukulele, each with its own headstock',
              'Automatic string detection: just play a string and the tuner finds it for you',
              'Guided mode moves on to the next string as soon as one is in tune',
              'Long-press a peg to hear its reference note',
            ],
          },
        ],
      },
      {
        title: 'Tunings for every style',
        blocks: [
          {
            kind: 'list',
            items: [
              'Standard, Drop D, half-step down, whole-step down, D standard, Drop C, Open G, Open D, Open E, DADGAD and more',
              'Build your own custom tuning, one semitone at a time',
              'Adjustable reference pitch (A4) for baroque, orchestral or other tunings',
            ],
          },
        ],
      },
      {
        title: 'More than a tuner',
        blocks: [
          {
            kind: 'list',
            items: [
              'Chromatic tuner that detects any note',
              'Reference tone generator to tune by ear, with Pure and Warm timbres',
              'Metronome with tap tempo, adjustable BPM and time signatures',
              'Tuning session overview that shows how close each string is',
            ],
          },
        ],
      },
      {
        title: 'Made to be comfortable',
        blocks: [
          {
            kind: 'list',
            items: [
              'Clear needle and large note display, easy to read from a distance',
              'Dark and light themes with your choice of accent colour',
              'Optional vibration when a string is in tune',
              'Keeps the screen on while you tune',
              'Layout that adapts to phones and tablets',
            ],
          },
        ],
      },
      {
        title: 'Private by design',
        blocks: [
          {
            kind: 'list',
            items: [
              'No ads, no accounts and no sign-up',
              "No internet permission: the app can't send anything off your device",
              'The microphone is used only while the tuner is listening. Audio is analysed on your device in real time and is never recorded, stored or sent anywhere',
            ],
          },
        ],
      },
      {
        title: 'Tips for best results',
        blocks: [
          {
            kind: 'text',
            text: 'Pluck one open string at a time and let it ring. Unplugged electric guitars and basses are quiet, so hold the phone close to the instrument.',
          },
          { kind: 'text', text: 'Questions or ideas? Use the email link in About inside the app.' },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.guitartuner`,
    screenshots: {
      phone: screenshots(
        'guitar-tuner',
        'Guitar Tuner',
        'phone',
        [675, 1200],
        [
          '“Know instantly when you’re in tune”',
          '“See which way to turn the peg”',
          '“Tunes acoustic and electric guitars”',
          '“Ukulele and bass tuning included”',
          '“Standard, Drop D, Open G and more”',
          '“A metronome built right in”',
          '“Reference tones to tune by ear”',
          '“Chromatic mode finds any note”',
        ],
      ),
      tablet: screenshots(
        'guitar-tuner',
        'Guitar Tuner',
        'tablet',
        [1440, 810],
        [
          '“Know instantly when you’re in tune”',
          '“See which way to turn the peg”',
          '“Ukulele and bass tuning included”',
          '“Tunes acoustic and electric guitars”',
          '“Standard, Drop D, Open G and more”',
          '“A metronome built right in”',
          '“Reference tones to tune by ear”',
          '“Chromatic mode finds any note”',
        ],
      ),
    },
  },
  {
    id: 'video-subtitles',
    name: 'Video Subtitles',
    tagline: 'Offline automatic subtitles: transcribe, translate, style and export videos.',
    category: 'Video Players & Editors',
    icon: image('video-subtitles', 'icon.webp'),
    cover: image('video-subtitles', 'cover.webp'),
    summary:
      'VideoSubtitles adds subtitles to your videos without sending them anywhere. Import a video or audio file, and the app listens to it on your phone and writes the subtitles for you. Then you check them, fix them, translate them and export.',
    description: [
      {
        title: 'Automatic subtitles, on your device',
        blocks: [
          {
            kind: 'list',
            items: [
              'Speech recognition runs on your phone, so it works without a connection once a speech model is downloaded.',
              'Timing comes from the speech engine itself. Words are not spread evenly across a sentence, so subtitles line up with what is actually said.',
              "If a speech engine or model can't run on your phone, the app tells you and says why. It doesn't pretend.",
            ],
          },
        ],
      },
      {
        title: 'Edit every line',
        blocks: [
          {
            kind: 'list',
            items: [
              'Change the text, split or merge lines, and adjust timing while you watch the video.',
              'Preview the subtitles on the video as you work.',
            ],
          },
        ],
      },
      {
        title: 'Translate',
        blocks: [
          {
            kind: 'list',
            items: [
              'Translate your subtitles into other languages.',
              'Keep the original and the translation side by side.',
            ],
          },
        ],
      },
      {
        title: 'Style your subtitles',
        blocks: [
          {
            kind: 'list',
            items: ['Choose font, size, colour and position, and see the result straight away.'],
          },
        ],
      },
      {
        title: 'Export how you need it',
        blocks: [
          {
            kind: 'list',
            items: [
              'SRT or WebVTT subtitle files to use anywhere.',
              'A new video with the subtitles burned in, ready to share.',
            ],
          },
        ],
      },
      {
        title: 'Built for long jobs',
        blocks: [
          {
            kind: 'list',
            items: [
              'Downloading models, transcribing, translating and exporting run in the background with a notification. You can leave the app, cancel at any time, and temporary files are cleaned up afterwards.',
            ],
          },
        ],
      },
      {
        title: 'Your videos stay yours',
        blocks: [
          { kind: 'list', items: ['Offline-first: your media is processed on your phone.'] },
        ],
      },
      {
        blocks: [
          { kind: 'text', text: 'The app is available in English and 48 other languages.' },
          { kind: 'text', text: 'Questions or feedback? Write to us from the app.' },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.videosubtitles`,
    screenshots: {
      phone: screenshots(
        'video-subtitles',
        'Video Subtitles',
        'phone',
        [675, 1200],
        [
          '“All your projects in one place”',
          '“Translate subtitles offline”',
          '“Automatic subtitles, made on your phone”',
          '“Fix any line in seconds”',
          '“Make the captions yours”',
          '“Export in up to 4K”',
          '“Speech to text, right on the device”',
          '“Keep projects safe as files”',
        ],
      ),
      tablet: screenshots(
        'video-subtitles',
        'Video Subtitles',
        'tablet',
        [1440, 810],
        [
          '“All your projects in one place”',
          '“Automatic subtitles on the big screen”',
          '“Fix any line in seconds”',
          '“Translate subtitles offline”',
          '“Tools open beside the video”',
          '“Export in up to 4K”',
        ],
      ),
    },
  },
  {
    id: 'convert-all',
    name: 'Convert All',
    tagline: 'Convert images, video, audio, documents, ebooks and archives. Offline, private.',
    category: 'Tools',
    icon: image('convert-all', 'icon.webp'),
    cover: image('convert-all', 'cover.webp'),
    summary:
      "ConvertAll is a free file converter that works entirely on your phone. Pick a file, choose the format you want, and get the result in seconds. There's no upload, no account and no ads.",
    description: [
      {
        title: 'What you can convert',
        blocks: [
          {
            kind: 'list',
            items: [
              'Images: JPG, PNG, WEBP, HEIC, GIF, BMP, TIFF, ICO, PSD and more, including to PDF',
              'Video: MP4, MKV, MOV, WEBM, AVI, WMV, FLV, MPEG and more, including video to audio or GIF',
              'Audio: MP3, M4A, WAV, FLAC, AAC, OGG, OPUS, AIFF, WMA and more',
              'Documents: DOCX, ODT, RTF, HTML, Markdown, TXT and PDF',
              'Ebooks: EPUB, FB2, CBZ, PDF and more',
              'Spreadsheets: XLSX, ODS and CSV, including to PDF',
              'Presentations: PPTX and ODP to PDF, DOCX or text',
              'Archives: ZIP, 7Z, TAR, GZ and more',
              'Compress: put any files together into one archive',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'Over 90 formats and more than 1,300 conversions. The app shows only what your device supports.',
          },
        ],
      },
      {
        title: 'Private by design',
        blocks: [
          {
            kind: 'list',
            items: [
              'Files are converted on your device and never uploaded',
              'No account, no ads, no advertising ID',
              'Optional anonymous usage statistics and crash reports, which you can turn off in Settings',
            ],
          },
        ],
      },
      {
        title: 'Easy to use',
        blocks: [
          {
            kind: 'list',
            items: [
              'Add files from your device, from another app with Share or Open with, from the clipboard, or from a link',
              'Convert in the background with progress in a notification',
              'Share or save the result, and find it again in your history',
              'Choose from many app languages',
            ],
          },
        ],
      },
      {
        blocks: [
          {
            kind: 'text',
            text: 'A note on documents: some conversions keep only the text, turn pages into images, or lay the content out anew. The app tells you before you convert.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.convertall`,
    screenshots: {
      phone: screenshots(
        'convert-all',
        'Convert All',
        'phone',
        [675, 1200],
        [
          '“Convert any file on your phone”',
          '“Pick a file, choose a format”',
          '“Fine-tune quality and size”',
          '“Keeps working in the background”',
          '“Save or share the result”',
          '“Your history, always at hand”',
          '“Over 90 formats, 1,300+ conversions”',
          '“Private by design: nothing is uploaded”',
        ],
      ),
      tablet: screenshots(
        'convert-all',
        'Convert All',
        'tablet',
        [1440, 810],
        [
          '“Convert any file, right on your tablet”',
          '“Tune image quality and size”',
          '“Video with resolution and quality”',
          '“Audio with bitrate control”',
          '“Over 90 formats, 1,300+ conversions”',
          '“Every conversion in your history”',
        ],
      ),
    },
  },
  {
    id: 'learn-chemistry',
    name: 'Learn Chemistry',
    tagline: 'Learn chemistry: practice, draw molecules, solve problems, free',
    category: 'Education',
    icon: image('learn-chemistry', 'icon.webp'),
    cover: image('learn-chemistry', 'cover.webp'),
    summary:
      'LearnChemistry helps you understand chemistry and practise it every day. It is free, has no ads, and needs no account.',
    description: [
      {
        title: 'Practice',
        blocks: [
          {
            kind: 'text',
            text: 'Work through questions at your own pace and see how you are improving. Your progress is saved on your phone so you can pick up where you left off.',
          },
        ],
      },
      {
        title: 'Draw molecules',
        blocks: [
          {
            kind: 'text',
            text: 'Draw structures with your finger or a stylus. Handwriting is recognised on your device, so your drawings stay private.',
          },
        ],
      },
      {
        title: 'Solve problems',
        blocks: [
          {
            kind: 'text',
            text: 'Type a chemistry problem or scan it with the camera and get help working through it. You can also choose a photo from your gallery.',
          },
        ],
      },
      {
        title: 'Periodic table',
        blocks: [
          {
            kind: 'text',
            text: 'Browse every element, see its properties, and follow links to learn more.',
          },
        ],
      },
      {
        title: 'Molecules and compounds',
        blocks: [{ kind: 'text', text: 'Look up compounds and explore their structures.' }],
      },
      {
        title: 'Track your progress',
        blocks: [{ kind: 'text', text: 'See what you have practised and what to review next.' }],
      },
      {
        title: 'Reference',
        blocks: [
          { kind: 'text', text: 'Quick reference material you can open whenever you need it.' },
        ],
      },
      {
        title: 'Home screen widget',
        blocks: [{ kind: 'text', text: 'Keep your practice one tap away.' }],
      },
      {
        title: 'Your privacy',
        blocks: [
          {
            kind: 'text',
            text: 'No account, no ads, no tracking of what you learn. Your answers, drawings and photos stay on your device. The only optional data that leaves it is an anonymous crash report, which you can switch off in Settings.',
          },
          {
            kind: 'text',
            text: 'Whether you are studying for a test or just curious, LearnChemistry makes chemistry easier to learn.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.chemistry`,
    screenshots: {
      phone: screenshots(
        'learn-chemistry',
        'Learn Chemistry',
        'phone',
        [675, 1200],
        [
          '“Chemistry, step by step”',
          '“Molecules in 2D and 3D”',
          '“See inside the atom”',
          '“All 118 elements at a glance”',
          '“Every answer checked, atom by atom”',
          '“Tables and calculators that show their working”',
        ],
      ),
      tablet: screenshots(
        'learn-chemistry',
        'Learn Chemistry',
        'tablet',
        [1440, 810],
        [
          '“Chemistry, step by step”',
          '“Tables and calculators that show their working”',
          '“Molecules in 2D and 3D”',
          '“Every answer checked, atom by atom”',
          '“See inside the atom”',
          '“All 118 elements at a glance”',
        ],
      ),
    },
  },
  {
    id: 'files-explorer',
    name: 'Files Explorer',
    tagline: 'Manage files on your phone, servers and cloud. No ads, no tracking.',
    category: 'Tools',
    icon: image('files-explorer', 'icon.webp'),
    cover: image('files-explorer', 'cover.webp'),
    summary:
      'Files keeps everything in one place: your phone, SD cards and USB drives, other phones, your own servers and the cloud apps on your device.',
    description: [
      {
        blocks: [
          {
            kind: 'list',
            items: [
              'Browse by folder or by category (images, videos, audio, documents, downloads, apps, archives), with search that includes voice search',
              'Copy, move, rename, share and delete, with a Trash to restore mistakes and progress you can follow in the background',
              'Storage Share: choose folders to share with another phone, pair it with a QR code or a 6-digit code, and open and copy files over the same Wi-Fi or straight over Wi-Fi Direct. You decide what each phone can do and can remove its access at any time',
              'Open ZIP, 7z and TAR archives like folders, extract them, and create ZIP files protected with AES-256',
              'Connect to SMB (Windows shares and NAS), SFTP, FTP and FTPS, WebDAV, plain web folders and your own REST API',
              'Use cloud folders from cloud apps that share their files with Android',
              'Rooted phone? Turn on root access to browse system folders. It is off by default and read-only unless you allow changes',
              'Find large, duplicate and old files and free up space, always with a review before anything is deleted',
              'View images, videos, music, PDFs and text files right in the app',
              'Lock the app with a PIN, password or fingerprint, and keep private files in an encrypted Secure folder',
              'Favorites, recent files, home screen shortcuts, drag and drop, dark mode',
            ],
          },
          {
            kind: 'text',
            text: 'Private by design: no ads, no accounts, no tracking. Your files never leave your device unless you send them or share a folder with a phone you have paired. The only thing the app sends is crash reports, which you can turn off in Settings. Passwords you save stay encrypted on your device. Root access is used only on phones you rooted yourself, and only if you turn it on.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.myfiles`,
    screenshots: {
      phone: screenshots(
        'files-explorer',
        'Files Explorer',
        'phone',
        [675, 1200],
        [
          '“Everything in one place”',
          '“Browse and manage your files”',
          '“Root access on rooted phones”',
          '“Share folders with your devices”',
          '“Your phone, servers and cloud”',
          '“See what takes up space”',
          '“Make it yours”',
        ],
      ),
      tablet: screenshots(
        'files-explorer',
        'Files Explorer',
        'tablet',
        [1440, 810],
        [
          '“Everything in one place”',
          '“Your phone’s folders on your tablet”',
          '“Browse and manage your files”',
          '“Root access on rooted devices”',
          '“Your tablet, SD card, servers and cloud”',
          '“See what takes up space”',
          '“Set it up your way”',
        ],
      ),
    },
  },
  {
    id: 'music-visualizer',
    name: 'Music Visualizer',
    tagline: 'Turn the music around you into living light. 80+ looks, no ads, no tracking.',
    category: 'Music & Audio',
    icon: image('music-visualizer', 'icon.webp'),
    cover: image('music-visualizer', 'cover.webp'),
    summary:
      'MusicVisualizer turns the sound in your room into light. Play music on a speaker, sing, or let a party run, and every bass hit, voice and cymbal becomes motion and color on your screen, live and in real time.',
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: "Every band of the spectrum gets its own color, timing and shape, so you don't just see that music is playing: you see the bass, the mids and the highs move on their own.",
          },
        ],
      },
      {
        title: 'Six ways to see sound',
        blocks: [
          {
            kind: 'list',
            items: [
              'Rings: concentric rings of light that swell and bend with each band',
              'LEDs: circular rows of individual lights, like a programmable light installation',
              'Bars: a classic equalizer, a full-screen wall of light, or round LED bars',
              'Squares: nested squares, LED matrices, tiles and expanding square waves',
              'Spectrum: thin spectrum lines with falling peak caps, a sunburst, a waterfall and a retro analyzer',
              'Aura: living light that flows with the music, from an emerald vortex and silk ribbons to a star fountain and hyperspace',
            ],
          },
        ],
      },
      {
        title: '80+ built-in looks',
        blocks: [
          {
            kind: 'text',
            text: 'Start from a ready-made look with one tap: kaleidoscopes and mandalas, Heat wave, Northern lights, Synthwave, Vinyl, Disco ball, Thermal vision, Glitch, Supernova, City skyline and many more. Each one combines its own colors, shapes and screen effects.',
          },
        ],
      },
      {
        title: 'Make it yours',
        blocks: [
          {
            kind: 'list',
            items: [
              'Split the spectrum into 1 to 16 frequency bands, or set custom ranges',
              'Choose colors per band, or use gradients and palettes',
              'Tune response speed and add a real time delay to sync with your speakers',
              'Add effects: bloom, trails, kaleidoscope, feedback zoom, chromatic aberration, shockwaves, particles, camera motion and more',
              'Save your own looks, and export or import them as files',
            ],
          },
        ],
      },
      {
        title: 'Made for phones, tablets and big screens',
        blocks: [
          {
            kind: 'list',
            items: [
              'Full screen with one double tap, and the controls hide themselves while the music plays',
              'Swipe left or right to switch modes',
              'Quality levels from battery-friendly to the full resolution of your screen',
              'A built-in demo track, so you can try everything without the microphone',
            ],
          },
        ],
      },
      {
        title: 'Private by design',
        blocks: [
          {
            kind: 'text',
            text: 'MusicVisualizer has no internet access. The microphone turns on only when you press Start and switches off completely when you stop. Sound is analyzed on your device and is never recorded, saved or sent anywhere. No account, no ads, no tracking.',
          },
          { kind: 'text', text: 'Available in 49 languages.' },
          {
            kind: 'text',
            text: 'Free. Share it with a friend: tap the share icon to show a QR code that takes them straight to the app.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.sonora`,
    screenshots: {
      phone: screenshots(
        'music-visualizer',
        'Music Visualizer',
        'phone',
        [675, 1200],
        [
          '“Sound in the room, turned into light”',
          '“Every beat blooms”',
          '“Smooth as silk, sharp as a beat”',
          '“Dive into the sound”',
          '“Neon in perfect rhythm”',
          '“Feel the storm”',
          '“Symmetry that dances”',
          '“From soft glow to full blast”',
        ],
      ),
      tablet: screenshots(
        'music-visualizer',
        'Music Visualizer',
        'tablet',
        [1440, 810],
        [
          '“Your music, turned into light”',
          '“Mandalas that dance, folded from pure light”',
          '“Dive into the vortex”',
          '“Feel every beat”',
          '“Hypnotic kaleidoscopes”',
          '“See your sound”',
          '“Six visual modes”',
          '“80+ ready-made looks”',
        ],
      ),
    },
  },
  {
    id: 'x-ray-camera',
    name: 'X-Ray Camera',
    tagline: '3D hand X-ray simulation and anatomical visualization using AI pose tracking.',
    category: 'Education',
    icon: image('x-ray-camera', 'icon.webp'),
    cover: image('x-ray-camera', 'cover.webp'),
    summary:
      'Experience real-time 3D hand X-ray simulation and anatomical visualization right on your device!',
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'X-Ray Camera uses advanced AI hand tracking and high-performance 3D rendering (Vulkan & OpenGL ES) to project a realistic, responsive 3D anatomical model over your hand live through the camera.',
          },
        ],
      },
      {
        title: 'Key features',
        blocks: [
          {
            kind: 'list',
            items: [
              'Real-Time 3D Hand Overlay: Aligns a complete 3D hand anatomical model (30 bone meshes including carpals, metacarpals, phalanges, and soft-tissue envelope) with live camera video.',
              'Real-Time AI Pose Tracking: Powered by MediaPipe hand landmark detection to smoothly follow finger flexions, rotations, and hand gestures in real time.',
              'Customizable Radiograph Controls: Adjust bone intensity, soft-tissue attenuation, tone curves, and synthetic trabecular field density to simulate realistic X-ray visual styles.',
              'Hand Calibration: Fine-tune anatomical scaling and ratio parameters to fit your specific hand proportions.',
              'Hardware Accelerated: Runs on Google Filament 3D engine with support for Vulkan and OpenGL ES backends.',
              '100% Offline & Privacy First: Zero network permissions required. Your camera stream, landmarks, and poses are processed entirely in memory on your device and are never recorded, uploaded, or shared.',
            ],
          },
        ],
      },
      {
        title: 'Disclaimer',
        blocks: [
          {
            kind: 'text',
            text: 'X-Ray Camera is an interactive 3D anatomical visualization and simulation app created for educational and entertainment purposes. The rendered 3D model is a generic anatomical model fitted to your hand pose and is NOT intended for medical diagnosis, clinical assessment, or treatment planning.',
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.xraycamera`,
    screenshots: {
      phone: screenshots(
        'x-ray-camera',
        'X-Ray Camera',
        'phone',
        [676, 1200],
        [
          '“X-Ray Camera: view hand bones in real time”',
          '“Anatomy Studio: explore different hand views”',
        ],
      ),
      tablet: [],
    },
  },
  {
    id: 'calculator',
    name: 'Calculator',
    tagline: 'All-in-one calculator, unit converter, 2D graphing & handwritten math notes.',
    category: 'Tools',
    icon: image('calculator', 'icon.webp'),
    cover: image('calculator', 'cover.webp'),
    summary:
      'A powerful, beautiful, and completely ad-free calculator designed for everyday math, advanced science, finance, and interactive graphing.',
    description: [
      {
        blocks: [
          {
            kind: 'text',
            text: 'Whether you need a quick calculation, unit conversion, loan schedule, or live equation plotting, Calculator delivers an intuitive, offline-first experience with zero tracking.',
          },
        ],
      },
      {
        title: 'Scientific & standard calculator',
        blocks: [
          {
            kind: 'list',
            items: [
              'Seamlessly switch between basic and advanced scientific modes.',
              'Support for complex numbers, exact fractions, radians/degrees/grads, and memory functions.',
              'Live calculation previews as you type with copy & paste support.',
              'Comprehensive, searchable calculation history.',
            ],
          },
        ],
      },
      {
        title: 'Handwritten math notes',
        blocks: [
          {
            kind: 'list',
            items: [
              'Write math equations naturally on screen using digital ink.',
              'On-device handwriting recognition solves equations instantly without sending data to the cloud.',
              'Define variables in notes and watch equations evaluate dynamically.',
            ],
          },
        ],
      },
      {
        title: '2D function graphing',
        blocks: [
          {
            kind: 'list',
            items: [
              'Plot mathematical functions of x with high-precision rendering.',
              'Interactive sliders to explore variable changes in real time.',
              'Automatically find zeros (roots), extrema (min/max points), and intersections.',
              'Export and share crisp graph images.',
            ],
          },
        ],
      },
      {
        title: 'Unit & currency converter',
        blocks: [
          {
            kind: 'list',
            items: [
              '26 unit categories including length, area, volume, mass, temperature, speed, and time.',
              'Up-to-date currency conversion backed by European Central Bank (ECB) reference rates.',
              'Full offline support with cached conversion rates.',
            ],
          },
        ],
      },
      {
        title: 'Financial & everyday tools',
        blocks: [
          {
            kind: 'list',
            items: [
              '16 built-in calculators for loans, amortization schedules, savings growth, tips, tax, discounts, date differences, BMI, and more.',
            ],
          },
        ],
      },
      {
        title: 'Privacy-first & no ads',
        blocks: [
          {
            kind: 'list',
            items: [
              '100% free from advertisements, analytics, and third-party trackers.',
              'No account or sign-in required.',
              'Built to run offline so your data stays private on your device.',
            ],
          },
        ],
      },
      {
        title: 'Adaptive Material Design',
        blocks: [
          {
            kind: 'list',
            items: [
              'Optimized for phones, tablets, foldables, and multi-window layouts.',
              'Full Material You dynamic theme support with customizable key shapes, colors, and high-contrast modes.',
              'Per-app language support (English & Bulgarian).',
            ],
          },
        ],
      },
    ],
    facts: [{ label: 'Price', value: 'Free' }],
    storeUrl: `${GOOGLE_PLAY}com.slaviboy.calculator`,
    screenshots: {
      phone: screenshots(
        'calculator',
        'Calculator',
        'phone',
        [600, 1200],
        [
          '“Everyday and scientific math”',
          '“Write equations naturally”',
          '“See your equations come alive”',
        ],
      ),
      tablet: [],
    },
  },
]
