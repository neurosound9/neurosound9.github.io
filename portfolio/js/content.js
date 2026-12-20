/* All editable content lives here. Texts are [English, German] pairs.
   To add a plugin, project or job: copy an entry and edit it. Anything not yet known is `null` and renders as a marked placeholder. */
const SITE = {
  embedPlayer: true, /* Play here button; the Claude artifact viewer blocks embedded players, works on real hosting */
  email: "neurosound9@gmail.com", // used by the contact form; change here only
  links: {
    github: "https://github.com/neurosound9",
    pluginSite: "https://neurosound9.github.io",
    playlist: null, /* Rakurs Records playlist: link needed */
    playlist2: "https://music.youtube.com/playlist?list=PLOSKvuSHmpTo", /* own work: "Selected works", 13 tracks */
    rakursInstagram: "https://www.instagram.com/rakurs_records/",
    rakursSite: "https://rakurs-records.com/en/",
    neveSpotlight: "https://rupertneve.com/news/rakurs-records-spotlight"
  }
};

const GROUPS = {
  eq: ["Equalizers", "Equalizer"],
  dyn: ["Dynamics", "Dynamik"],
  color: ["Color and modulation", "Färbung und Modulation"],
  space: ["Space", "Raum und Zeit"],
  analysis: ["Analysis", "Analyse"],
  synth: ["Synthesizers", "Synthesizer"],
  amp: ["Amp modeling", "Amp-Modeling"],
  sampler: ["Sampler", "Sampler"]
};

/* status is the same for all plugins today: VST3, Windows 64-bit, early release, AAX planned (source: plugin repositories and plugin site). */
const PLUGINS = [
  { id: "Neuro8Q", g: "eq", w: 1100, h: 650,
    tag: ["8-band parametric EQ", "Parametrischer 8-Band-EQ"],
    d: ["A parametric EQ with an interactive curve and spectrum analyzer. Two modes: Zero Latency (minimum-phase filters, optional 2x/4x oversampling) and Linear Phase (FIR, latency reported to the host).", "Ein parametrischer EQ mit interaktiver Kurve und Spektrumanalyse. Zwei Modi: Zero Latency (Minimalphasen-Filter, optional 2x/4x Oversampling) und Linear Phase (FIR, Latenz wird an den Host gemeldet)."],
    f: [["Band types: Bell, Low/High Shelf, High/Low Pass (6 to 48 dB/oct), Notch, Tilt Shelf", "Bandtypen: Bell, Low/High Shelf, High/Low Pass (6 bis 48 dB/Okt.), Notch, Tilt Shelf"], ["Drag a point for frequency and gain, mouse wheel for Q", "Punkt ziehen für Frequenz und Gain, Mausrad für Q"], ["Analyzer Off / Pre / Post, output up to +6 dB with level meter", "Analyzer Off / Pre / Post, Ausgang bis +6 dB mit Pegelanzeige"]] },
  { id: "NeuroMS", g: "eq", w: 1100, h: 727,
    tag: ["Mid/Side EQ", "Mid/Side-EQ"],
    d: ["Two Neuro8Q equalizers in one window, one for Mid and one for Side, with a Balance control between them.", "Zwei Neuro8Q-Equalizer in einem Fenster, einer für Mid und einer für Side, mit einem Balance-Regler dazwischen."],
    f: [["Full Neuro8Q feature set in each of the two EQs, each with its own spectrum analyzer", "Voller Neuro8Q-Funktionsumfang in beiden EQs, jeweils mit eigener Spektrumanalyse"], ["Zero Latency and Linear Phase modes; both channels get the same latency", "Zero-Latency- und Linear-Phase-Modus; beide Kanäle haben dieselbe Latenz"], ["With all bands off and balance centered the output is bit-identical to the input", "Bei ausgeschalteten Bändern und mittiger Balance ist der Ausgang bitgleich zum Eingang"]] },
  { id: "Neuro8DynQ", g: "eq", w: 1100, h: 720,
    tag: ["8-band dynamic EQ", "Dynamischer 8-Band-EQ"],
    d: ["Every band has its own detector and acts as a compressor or expander on a narrow part of the spectrum.", "Jedes Band hat einen eigenen Detektor und arbeitet als Kompressor oder Expander auf einem schmalen Teil des Spektrums."],
    f: [["Per band: threshold, ratio (bipolar: compress or expand), knee, attack, release", "Pro Band: Threshold, Ratio (bipolar: komprimieren oder expandieren), Knee, Attack, Release"], ["Internal or external sidechain; Stereo or M/S processing with a per-band target", "Interner oder externer Sidechain; Stereo- oder M/S-Verarbeitung mit Ziel pro Band"], ["Zero latency; with all bands off the output is bit-identical to the input", "Keine Latenz; bei ausgeschalteten Bändern ist der Ausgang bitgleich zum Eingang"]] },
  { id: "NeuroComp", g: "dyn", w: 860, h: 744,
    tag: ["Clean compressor", "Sauberer Kompressor"],
    d: ["A compressor that does not color the sound: the audio path is only multiplied by a gain factor, and sidechain filters sit in the detector only. Below the threshold the signal passes unchanged.", "Ein Kompressor, der den Klang nicht färbt: Der Audiopfad wird nur mit einem Gain-Faktor multipliziert, Sidechain-Filter wirken nur im Detektor. Unterhalb des Thresholds läuft das Signal unverändert durch."],
    f: [["Ratio 1:1 to 20:1, knee 0 to 24 dB, Peak or RMS detector, auto or manual release and makeup", "Ratio 1:1 bis 20:1, Knee 0 bis 24 dB, Peak- oder RMS-Detektor, Release und Makeup automatisch oder manuell"], ["Internal or external sidechain with HP/LP or band filter and a Listen mode", "Interner oder externer Sidechain mit HP/LP- oder Bandfilter und Listen-Modus"], ["Stereo and M/S modes, stereo link, lookahead (reported to the host), parallel Mix", "Stereo- und M/S-Modus, Stereo-Link, Lookahead (an den Host gemeldet), parallele Mischung"]] },
  { id: "NeuroLimiter", g: "dyn", w: 900, h: 600,
    tag: ["Look-ahead limiter", "Look-ahead-Limiter"],
    d: ["A look-ahead limiter for the master bus and single tracks, with true-peak protection.", "Ein Look-ahead-Limiter für den Master-Bus und einzelne Spuren, mit True-Peak-Schutz."],
    f: [["Look-ahead 0 to 5 ms, ceiling -24 to 0 dB, threshold, ratio, knee, auto or manual release", "Look-ahead 0 bis 5 ms, Ceiling -24 bis 0 dB, Threshold, Ratio, Knee, Release automatisch oder manuell"], ["Oversampling OFF / 2x / 4x / 8x (linear phase), true peak on by default", "Oversampling OFF / 2x / 4x / 8x (linearphasig), True Peak standardmäßig an"], ["Peak and LUFS meters before and after, gain-reduction history graph", "Peak- und LUFS-Anzeige vor und nach dem Limiter, Verlaufsgrafik der Pegelreduktion"]] },
  { id: "NeuroClipper", g: "dyn", w: 900, h: 520,
    tag: ["Clean clipper", "Sauberer Clipper"],
    d: ["A clipper that does not color the sound more than it has to. Below the ceiling the signal is not changed.", "Ein Clipper, der den Klang nicht stärker färbt als nötig. Unterhalb des Ceilings bleibt das Signal unverändert."],
    f: [["Hard, Soft (tanh) and Soft+ shapes with a Knee control", "Hard-, Soft- (tanh) und Soft+-Kennlinien mit Knee-Regler"], ["Oversampling OFF / 2x / 4x / 8x, plus a Master mode with true-peak protection", "Oversampling OFF / 2x / 4x / 8x, dazu ein Master-Modus mit True-Peak-Schutz"], ["Peak and LUFS meters before and after, 12-second waveform display", "Peak- und LUFS-Anzeige vor und nach dem Clipper, 12-Sekunden-Wellenformanzeige"]] },
  { id: "NeuroDeEss", g: "dyn", w: 900, h: 580,
    tag: ["Split-band de-esser", "Split-Band-De-Esser"],
    d: ["A de-esser whose audio path only subtracts a controlled band; with no reduction the output is bit-identical to the input.", "Ein De-Esser, dessen Audiopfad nur ein kontrolliertes Band abzieht; ohne Reduktion ist der Ausgang bitgleich zum Eingang."],
    f: [["Frequency 2 to 16 kHz, Q, threshold, ratio, knee, attack, release, range up to 24 dB", "Frequenz 2 bis 16 kHz, Q, Threshold, Ratio, Knee, Attack, Release, Range bis 24 dB"], ["Listen mode plays the detector band so you can set it by ear", "Der Listen-Modus gibt das Detektorband aus, sodass sich die Einstellung nach Gehör vornehmen lässt"], ["Lookahead OFF to 3 ms, live graph and gain-reduction history", "Lookahead OFF bis 3 ms, Live-Grafik und Verlauf der Pegelreduktion"]] },
  { id: "NeuroGate", g: "dyn", w: 900, h: 580,
    tag: ["Transparent gate / expander", "Transparentes Gate / Expander"],
    d: ["A gate and downward expander. While the gate is open the output is bit-identical to the input.", "Ein Gate und Downward-Expander. Bei geöffnetem Gate ist der Ausgang bitgleich zum Eingang."],
    f: [["Threshold, hysteresis, hold, attack, release, range 0 to 80 dB, ratio 1:1 to infinity", "Threshold, Hysterese, Hold, Attack, Release, Range 0 bis 80 dB, Ratio 1:1 bis unendlich"], ["Lookahead up to 10 ms, reported to the host", "Lookahead bis 10 ms, an den Host gemeldet"], ["Trigger from audio, audio + MIDI or MIDI only", "Trigger über Audio, Audio + MIDI oder nur MIDI"]] },
  { id: "NeuroTransient", g: "dyn", w: 900, h: 600,
    tag: ["Transient shaper", "Transient Shaper"],
    d: ["Raises or lowers the attack and the sustain separately. Level-independent, no threshold.", "Hebt oder senkt Attack und Sustain getrennt an. Pegelunabhängig, ohne Threshold."],
    f: [["Attack and Sustain -12 to +12 dB, sensitivity, mix, output", "Attack und Sustain -12 bis +12 dB, Empfindlichkeit, Mix, Ausgang"], ["1-band or 3-band mode with adjustable crossovers", "1-Band- oder 3-Band-Modus mit einstellbaren Weichen"], ["Clip guard, 1 ms lookahead reported to the host", "Clip Guard, 1 ms Lookahead, an den Host gemeldet"]] },
  { id: "NeuroTrig", g: "dyn", w: 960, h: 700,
    tag: ["Drum trigger", "Drum-Trigger"],
    d: ["Finds the hits on a drum track and fires your samples on every hit.", "Findet die Schläge auf einer Drumspur und löst bei jedem Schlag deine Samples aus."],
    f: [["Detector with threshold, retrigger time, scan, re-arm and HP/LP filters that only feed the detector", "Detektor mit Threshold, Retrigger-Zeit, Scan, Re-Arm und HP/LP-Filtern, die nur den Detektor speisen"], ["Three sample slots with level, pitch, decay, offset and velocity ranges; mix or replace the original, time-aligned", "Drei Sample-Slots mit Pegel, Tonhöhe, Decay, Offset und Velocity-Bereichen; Original beimischen oder ersetzen, zeitlich ausgerichtet"], ["Sample editor, loudness-based velocity split and MIDI export of the detected hits", "Sample-Editor, lautstärkebasierte Velocity-Aufteilung und MIDI-Export der erkannten Schläge"]] },
  { id: "NeuroDrive", g: "color", w: 960, h: 700,
    tag: ["Saturation and distortion multi-effect", "Sättigungs- und Verzerrer-Multieffekt"],
    d: ["Six coloring modules in one window, each switchable, each with three knobs. Drag a module by its header to change the order of the chain.", "Sechs Färbungsmodule in einem Fenster, jedes einzeln schaltbar und mit drei Reglern. Ein Modul am Kopf ziehen, um die Reihenfolge der Kette zu ändern."],
    f: [["Tube, Tape, Transformer, Diode, Wavefolder, Bit crusher", "Tube, Tape, Transformer, Diode, Wavefolder, Bit Crusher"], ["Oversampling OFF / 2x / 4x, Mix, Output, Auto Gain loudness compensation", "Oversampling OFF / 2x / 4x, Mix, Output, Auto Gain zur Lautheitskompensation"], ["Module order is saved with the preset", "Die Modulreihenfolge wird mit dem Preset gespeichert"]] },
  { id: "NeuroMod", g: "color", w: 960, h: 700,
    tag: ["Modulation multi-effect", "Modulations-Multieffekt"],
    d: ["Six modulation modules in one window, each switchable, with a freely changeable order.", "Sechs Modulationsmodule in einem Fenster, jedes schaltbar, mit frei änderbarer Reihenfolge."],
    f: [["Chorus, Flanger, Phaser, Tremolo, Vibrato, Ring Mod", "Chorus, Flanger, Phaser, Tremolo, Vibrato, Ring Mod"], ["Tempo sync from 4 bars to 1/32 (including dotted and triplets)", "Tempo-Sync von 4 Takten bis 1/32 (auch punktiert und triolisch)"], ["Stereo spread of the LFOs, Mix, Output", "Stereo-Spread der LFOs, Mix, Output"]] },
  { id: "NeuroHaPan", g: "space", w: 860, h: 700,
    tag: ["Distance auto-pan", "Distanz-Autopanner"],
    d: ["An auto-pan that moves sound around the listener instead of just left and right: the sound circles around you, coming closer and moving away. Level follows a physical drop with distance, with optional air absorption and Doppler.", "Ein Autopanner, der den Klang um den Hörer herum bewegt statt nur links und rechts: Der Klang kreist um dich, kommt näher und entfernt sich. Der Pegel folgt einem physikalischen Abfall mit der Distanz, optional mit Luftabsorption und Doppler."],
    f: [["Tempo-synced (8 bars to 1/32, straight, triplet, dotted) or free rate; phase, width, tilt and direction of rotation", "Tempo-synchron (8 Takte bis 1/32, gerade, triolisch, punktiert) oder freie Rate; Phase, Breite, Tilt und Drehrichtung"], ["Distance 1 to 25 m with adjustable rolloff, constant-level room reverb, air absorption and Doppler", "Distanz 1 bis 25 m mit einstellbarem Rolloff, Raumhall mit konstantem Pegel, Luftabsorption und Doppler"], ["Stereo or mono mode, top-down view of the movement and a curve of one revolution; no latency except Doppler", "Stereo- oder Mono-Modus, Draufsicht der Bewegung und Kurve einer Umdrehung; keine Latenz außer bei Doppler"]] },
  { id: "NeuroVerb", g: "space", w: 960, h: 600,
    tag: ["Plate / room / hall reverb", "Plate-, Room- und Hall-Reverb"],
    d: ["A reverb with a simple signal path: the dry signal is never filtered or delayed.", "Ein Hall mit einfachem Signalweg: Das Direktsignal wird nie gefiltert oder verzögert."],
    f: [["Plate, Room and Hall algorithms on one engine; size, pre-delay (ms or tempo sync), mod, width", "Plate-, Room- und Hall-Algorithmen auf einer Engine; Größe, Pre-Delay (ms oder Tempo-Sync), Mod, Breite"], ["Decay 0.2 to 30 s with separate low and high decay", "Decay 0,2 bis 30 s mit getrennter Tiefen- und Höhenabklingzeit"], ["Low/high cut and a 5-band EQ that works only on the reverb tail; at Mix 0 the output is bit-identical to the input", "Low-/High-Cut und ein 5-Band-EQ, der nur auf die Hallfahne wirkt; bei Mix 0 ist der Ausgang bitgleich zum Eingang"]] },
  { id: "NeuroDelay", g: "space", w: 900, h: 530,
    tag: ["Stereo delay", "Stereo-Delay"],
    d: ["A stereo delay where the dry signal never passes through any filter; all coloring happens inside the feedback loop.", "Ein Stereo-Delay, bei dem das Direktsignal nie durch ein Filter läuft; die gesamte Färbung geschieht in der Feedback-Schleife."],
    f: [["Stereo, Ping-Pong and Mono modes; synced (1/32 to 2 bars) or free (1 ms to 4 s) time", "Stereo-, Ping-Pong- und Mono-Modus; synchron (1/32 bis 2 Takte) oder frei (1 ms bis 4 s)"], ["Feedback up to 110 % with a soft limiter, saturation, low cut and high cut in the loop", "Feedback bis 110 % mit Soft-Limiter, Sättigung, Low Cut und High Cut in der Schleife"], ["Ducking of the repeats while the input plays; tape-style time glide without clicks", "Ducking der Wiederholungen, solange das Eingangssignal spielt; bandartiges Zeit-Gleiten ohne Knackser"]] },
  { id: "NeuroAnaly", g: "analysis", w: 960, h: 640,
    tag: ["Analyzer", "Analyzer"],
    d: ["Only measures: the audio passes through unchanged.", "Misst nur: Das Audiosignal läuft unverändert durch."],
    f: [["Spectrum and spectrogram, MONO / L-R / M-S sources, reference track comparison", "Spektrum und Spektrogramm, Quellen MONO / L-R / M-S, Vergleich mit Referenzspur"], ["Vectorscope, correlation meter, level bars with dBFS or K-System scales", "Vektorskop, Korrelationsgradmesser, Pegelbalken mit dBFS- oder K-System-Skala"], ["LUFS (momentary, short-term, integrated, LRA), sample and true peak, RMS, crest factor; comparison between plugin instances", "LUFS (momentary, short-term, integrated, LRA), Sample- und True-Peak, RMS, Crest-Faktor; Vergleich zwischen Plugin-Instanzen"]] },
  { id: "NeuroTriarch", g: "synth", w: 1100, h: 394, featured: true,
    tag: ["Paraphonic semi-modular synthesizer", "Paraphoner semimodularer Synthesizer"],
    d: ["A paraphonic semi-modular synthesizer with a rack of up to 15 modules and a patch cable for every connection. Its workflow and modular signal architecture are inspired by classic semi-modular analog synthesizers; it is an independent design with its own interface.", "Ein paraphoner semimodularer Synthesizer mit einem Rack aus bis zu 15 Modulen und einem Patchkabel für jede Verbindung. Workflow und modulare Signalarchitektur sind von klassischen semimodularen Analogsynthesizern inspiriert; es ist ein eigenständiges Design mit eigener Oberfläche."],
    f: [["Modules: four oscillators, mixer, filters, envelope generators, stereo delay, flanger, chorus, arpeggiator, modulation, utilities, clock divider, mult and dual oscillator", "Module: vier Oszillatoren, Mixer, Filter, Hüllkurvengeneratoren, Stereo-Delay, Flanger, Chorus, Arpeggiator, Modulation, Utilities, Clock Divider, Mult und Dual-Oszillator"], ["Fixed skeleton (oscillators, mixer, filters, envelopes, output) with a rack that you fill and rearrange; clock cables switch tempo sync on by themselves", "Festes Grundgerüst (Oszillatoren, Mixer, Filter, Hüllkurven, Ausgang) mit einem Rack, das man füllt und umordnet; Clock-Kabel schalten den Tempo-Sync von selbst ein"], ["MIDI learn on every control, touchscreen support, resizable window", "MIDI Learn an jedem Regler, Touchscreen-Unterstützung, skalierbares Fenster"]] },
  { id: "NeuroS38", g: "synth", w: 1400, h: 489,
    tag: ["Duophonic synthesizer", "Duophoner Synthesizer"],
    d: ["A duophonic analogue-style synthesizer with an original interface, arranged in four colour-coded zones: sources, modulation, filter and amplifier.", "Ein duophoner Synthesizer im Analogstil mit eigener Oberfläche, gegliedert in vier farbcodierte Zonen: Quellen, Modulation, Filter und Verstärker."],
    f: [["Two oscillators with sub oscillator, noise and filter feedback; 4-pole ladder filter with 6 to 24 dB slope and drive", "Zwei Oszillatoren mit Sub-Oszillator, Rauschen und Filter-Feedback; 4-poliges Ladder-Filter mit 6 bis 24 dB Flankensteilheit und Drive"], ["Two LFOs with programmable sources and targets, two envelope banks with loop and multi-trigger, glide and arpeggiator", "Zwei LFOs mit programmierbaren Quellen und Zielen, zwei Hüllkurvenbänke mit Loop und Multi-Trigger, Glide und Arpeggiator"], ["13 factory presets, user presets, MIDI learn, 4x oversampled oscillators with an optional HQ 8x mode", "13 Werkspresets, User-Presets, MIDI Learn, 4x überabgetastete Oszillatoren mit optionalem HQ-8x-Modus"]] },
  { id: "NeuroAmp", g: "amp", w: 1040, h: 540,
    tag: ["Neural amp loader", "Neuronaler Amp-Loader"],
    d: ["Plays neural amp models (.nam files made with Neural Amp Modeler), followed by tone controls and an impulse-response cabinet.", "Spielt neuronale Amp-Modelle (.nam-Dateien aus Neural Amp Modeler), gefolgt von Klangreglern und einem Impulsantwort-Cabinet."],
    f: [["Drop in any .nam model (WaveNet, LSTM, ConvNet); sample rate conversion and latency reporting are automatic", "Beliebiges .nam-Modell laden (WaveNet, LSTM, ConvNet); Samplerate-Konvertierung und Latenzmeldung erfolgen automatisch"], ["Noise gate before the model, bass, mid, treble, presence and cut filters placed before or after the model, input calibration and loudness normalization", "Noise Gate vor dem Modell, Bass, Mitten, Höhen, Presence und Cut-Filter vor oder nach dem Modell, Eingangskalibrierung und Lautheitsnormalisierung"], ["Cabinet from any mono or stereo impulse response, or a built-in simple cabinet; model and cabinet are stored inside the session", "Cabinet aus einer beliebigen Mono- oder Stereo-Impulsantwort oder ein eingebautes einfaches Cabinet; Modell und Cabinet werden im Projekt gespeichert"]] },
  { id: "NeuroGrain", g: "sampler", w: 1040, h: 540,
    tag: ["Granular sampler", "Granular-Sampler"],
    d: ["A granular sampler that works as an effect on a track.", "Ein Granular-Sampler, der als Effekt auf einer Spur arbeitet."],
    f: [["Source from a file, a tape recording of the input, or live input; grain position, pitch, rate (tempo-syncable), size, spray, warp, contour, pattern", "Quelle aus einer Datei, einer Bandaufnahme des Eingangs oder dem Live-Eingang; Grain-Position, Tonhöhe, Rate (tempo-synchronisierbar), Größe, Spray, Warp, Contour, Pattern"], ["3-band EQ, color section (compressor, drive, bit crush, noise) and space section (ping-pong delay, reverb), with a changeable order", "3-Band-EQ, Color-Sektion (Kompressor, Drive, Bit Crush, Rauschen) und Space-Sektion (Ping-Pong-Delay, Hall) mit änderbarer Reihenfolge"], ["4 modulators plus an 8-slot modulation matrix; MIDI learn on every knob", "4 Modulatoren plus 8-Slot-Modulationsmatrix; MIDI Learn an jedem Regler"]] }
];

/* Capabilities shown in Audio Engineering (phrased as what I can do, not as history). */
const JOBS = [
  ["Designing recording rooms and control rooms, including acoustic solutions", "Planung von Aufnahmeräumen und Regieräumen, einschließlich Akustiklösungen"],
  ["Planning routing, signal flow, patching and technical infrastructure", "Planung von Routing, Signalfluss, Patching und technischer Infrastruktur"],
  ["Selecting microphones, equipment and recording systems", "Auswahl von Mikrofonen, Geräten und Aufnahmesystemen"],
  ["Coordinating technical implementation during construction and installation", "Koordination der technischen Umsetzung bei Bau und Installation"],
  ["Managing and supervising recording and production projects", "Leitung und Betreuung von Aufnahme- und Produktionsprojekten"],
  ["Training sound engineers and technical personnel", "Ausbildung von Tontechnikern und technischem Personal"],
  ["Setting up remote production workflows", "Aufbau von Workflows für Remote-Produktion"]
];

const SERVICES = [
  { t: ["Recording", "Aufnahme"], i: [["Vocal recording", "Gesangsaufnahme"], ["Recording of instruments", "Aufnahme von Instrumenten"], ["Group and ensemble sessions, chamber orchestras", "Gruppen- und Ensemble-Sessions, Kammerorchester"], ["Acoustic and electronic drum recording", "Aufnahme akustischer und elektronischer Drums"], ["Microphone selection and placement", "Mikrofonwahl und Mikrofonierung"], ["Recording session engineering", "Leitung von Aufnahmesessions"], ["Signal chain optimization", "Optimierung der Signalkette"], ["Foley recording (synchronized sound effects)", "Foley-Aufnahmen (synchrone Geräusche)"]] },
  { t: ["Editing", "Editing"], i: [["Audio editing", "Audio-Editing"], ["Timing and phase correction", "Timing- und Phasenkorrektur"], ["Vocal editing", "Gesangs-Editing"], ["Multitrack preparation", "Aufbereitung von Mehrspursessions"], ["Session organization", "Session-Organisation"], ["Pitch correction", "Tonhöhenkorrektur"], ["MIDI editing", "MIDI-Bearbeitung"]] },
  { t: ["Mixing", "Mischung"], i: [["Professional multitrack mixing", "Professionelle Mehrspurmischung"], ["Analog and digital workflows", "Analoge und digitale Workflows"], ["Rock, alternative, metal, electronic, hip-hop, indie, shoegaze, jazz and contemporary music", "Rock, Alternative, Metal, Elektronik, Hip-Hop, Indie, Shoegaze, Jazz und zeitgenössische Musik"], ["Detailed processing and automation", "Detaillierte Bearbeitung und Automation"], ["Translation across playback systems", "Übertragbarkeit auf verschiedene Wiedergabesysteme"], ["Dolby Atmos mixing", "Dolby-Atmos-Mischung"]] },
  { t: ["Mastering", "Mastering"], i: [["Stereo mastering", "Stereo-Mastering"], ["Final mix preparation", "Vorbereitung der finalen Mischung"], ["Loudness and dynamics optimization", "Optimierung von Lautheit und Dynamik"], ["Dolby Atmos mastering", "Dolby-Atmos-Mastering"], ["Mastering to physical media specifications", "Mastering nach den Spezifikationen physischer Tonträger"], ["Streaming delivery", "Aufbereitung für Streaming"], ["Quality control", "Qualitätskontrolle"]] },
  { t: ["Live sound", "Live-Ton"], i: [["Concert sound engineering", "Konzerttontechnik"], ["Stage and FOH workflows", "Bühnen- und FOH-Workflows"], ["Professional audio routing", "Professionelles Audio-Routing"], ["Digital audio systems", "Digitale Audiosysteme"], ["Equipment integration", "Geräteintegration"], ["Monitor engineering", "Monitormischung (Monitor Engineering)"]] },
  { t: ["Studio design and systems", "Studiodesign und Systeme"], i: [["Recording and control room design", "Planung von Aufnahme- und Regieräumen"], ["Acoustic treatment", "Raumakustik"], ["Room measurements with REW", "Raummessungen mit REW (Room EQ Wizard)"], ["Acoustic simulation with EASE", "Akustiksimulation mit EASE"], ["Signal flow, patching and routing", "Signalfluss, Patching und Routing"], ["Equipment selection and integration", "Geräteauswahl und -integration"], ["Technical documentation and wiring plans", "Technische Dokumentation und Verkabelungspläne"], ["Studio infrastructure and monitoring", "Studioinfrastruktur und Monitoring"]] }
];

/* Tracks of the "Selected works" playlist, in playlist order. Update together with links.playlist2.
   id = YouTube video id, views = YouTube views as of TRACKS_DATE. */
const TRACKS_DATE = "20.12.2026";
const TRACKS = [
  { a: "White Ward", t: ["Studio live session", "Studio-Live-Session"], live: 1, len: "20:57", id: "IkkcrzsaPTQ", views: 46053 },
  { a: "MIST TOWER", t: ["Live session", "Live-Session"], live: 1, len: "23:38", id: "0FqQYhl7WSo", views: 3054 },
  { a: "0%Mercury", t: ["Live session", "Live-Session"], live: 1, len: "13:13", id: "QiubLjkwUU4", views: 19352 },
  { a: "True Tough", t: ["Live session", "Live-Session"], live: 1, len: "16:58", id: "1bcNrnj-0SI", views: 24116 },
  { a: "xDEBUSTERVANDAMx", t: ["Live session", "Live-Session"], live: 1, len: "8:38", id: "RG6pqyhcoY4", views: 8161 },
  { a: "Meryvo", t: ["Tomorrow`s day", "Tomorrow`s day"], al: "Somniloquy", len: "4:03", id: "wsgoOA47xeU", views: 45 },
  { a: "Meryvo", t: ["Someone in my room", "Someone in my room"], al: "Somniloquy", len: "1:58", id: "ok0-uaNd7EA", views: 46 },
  { a: "Пошлая Молли", t: ["Буду твоим пёсиком", "Буду твоим пёсиком"], al: "Грустная девчонка с глазами как у собаки", len: "3:17", id: "fwa0Kg-BZHc", views: 1666507 },
  { a: "Пошлая Молли", t: ["Типичная вечеринка с бассейном", "Типичная вечеринка с бассейном"], al: "Грустная девчонка с глазами как у собаки", len: "4:34", id: "AREDHy-34No", views: 860496 },
  { a: "Meryvo", t: ["Сніг навесні", "Сніг навесні"], al: "Сніг навесні", len: "4:16", id: "3Q_WlQZgFhU", views: 680 },
  { a: "Елліс", t: ["Місто", "Місто"], al: "Біблія Для Злиднів", len: "3:55", id: "chb5Y0AuiWw", views: 1696 },
  { a: "DakhTrio", t: ["Тичина: Феномен доби, live session", "Тичина: Феномен доби, Live-Session"], live: 1, len: "23:37", id: "vvxR3NawuWQ", views: 6482 },
  { a: "Чистий Четвер", t: ["Sung poetry, live session", "Gesungene Poesie, Live-Session"], live: 1, len: "20:55", id: "pEpojn4ebmQ", views: 3912 }
];

/* Selected work. cover/audio/stream null = placeholder shown. Add new items at the top. */
const PROJECTS = [
  { artist: ["Sadbutt (Erfurt)", "Sadbutt (Erfurt)"], title: ["Album, release pending", "Album, Veröffentlichung steht aus"], year: "2026", cover: null, audio: null, stream: null,
    role: ["Mixing", "Mischung"], credits: [["Mixing", "Mischung"]],
    d: ["Album mix, not yet released.", "Albummischung, noch nicht veröffentlicht."] },
  { artist: ["Пошлая Молли (Poshlaya Molly)", "Пошлая Молли (Poshlaya Molly)"], title: ["«Грустная девчонка с глазами как у собаки» (second album)", "«Грустная девчонка с глазами как у собаки» (zweites Album)"], year: null, cover: null, audio: null, stream: null,
    role: ["Recording, mixing", "Aufnahme, Mischung"], credits: [["Recording", "Aufnahme"], ["Mixing", "Mischung"], ["Vocals and guitars on «Ханна Монтана» (debut album)", "Gesang und Gitarren für «Ханна Монтана» (Debütalbum)"], ["Recorded at Studio D, Kharkiv", "Aufgenommen im Studio D, Charkiw"]],
    d: null },
  { artist: ["Rakurs Records Live", "Rakurs Records Live"], title: ["Live sessions", "Live-Sessions"], year: "2022–2025", cover: null, audio: null, stream: "playlist",
    role: ["Recording, mixing, mastering", "Aufnahme, Mischung, Mastering"], credits: [["Recording", "Aufnahme"], ["Mixing", "Mischung"], ["Mastering", "Mastering"]],
    d: ["Sessions with White Ward, DakhTrio, Marina Krut with a chamber orchestra, True Tough, MIST TOWER, Renegade Crew and PROBASS HARDI.", "Sessions mit White Ward, DakhTrio, Marina Krut mit Kammerorchester, True Tough, MIST TOWER, Renegade Crew und PROBASS HARDI."] },
  { artist: ["Rakurs Records", "Rakurs Records"], title: ["Studio productions", "Studioproduktionen"], year: "2022–2025", cover: null, audio: null, stream: "instagram",
    role: ["Recording, mixing, mastering", "Aufnahme, Mischung, Mastering"], credits: [["Recording", "Aufnahme"], ["Editing", "Editing"], ["Mixing", "Mischung"], ["Mastering", "Mastering"]],
    d: ["Artists include Green Grey, True Tough, White Ward, Marina Krut, DakhTrio, Denoma and Favian.", "Künstler sind unter anderem Green Grey, True Tough, White Ward, Marina Krut, DakhTrio, Denoma und Favian."] }
];

const STUDIO_PHOTOS = [
  { f: "studio-control-room", w: 1100, h: 733, c: ["Control room, Rakurs Records", "Regie, Rakurs Records"] },
  { f: "vlad-control-room", w: 1100, h: 733, c: ["In the control room", "In der Regie"] },
  { f: "studio-preamps", w: 1100, h: 733, c: ["Preamp and processing rack", "Rack mit Preamps und Signalprozessoren"] },
  { f: "studio-mics", w: 1100, h: 733, c: ["Microphones in the tone room", "Mikrofone im Tone Room"] }
];

/* HOFA-College certificates. Titles, module counts and dates are copied from the certificates themselves. */
const CERTS = [
  { f: "audio-engineer", t: ["Audio Engineer", "Audio Engineer"], d: ["State-certified audio engineering distance course AUDIO PRO, 49 modules", "Staatlich zertifizierter Tontechnik-Fernkurs AUDIO PRO, 49 Module"], date: "26.11.2026" },
  { f: "drum-programming", t: ["Drum Programming", "Drum Programming"], d: ["State-certified distance course, 2 modules", "Staatlich zertifizierter Fernkurs, 2 Module"], date: "03.12.2026" },
  { f: "schnitt-editing", t: ["Schnitt & Editing", "Schnitt & Editing"], d: ["State-certified distance course, 3 modules", "Staatlich zertifizierter Fernkurs, 3 Module"], date: "21.08.2026" },
  { f: "einstieg-digitale-audioproduktion", t: ["Einstieg in die digitale Audioproduktion", "Einstieg in die digitale Audioproduktion"], d: ["State-certified distance course, 2 modules", "Staatlich zertifizierter Fernkurs, 2 Module"], date: "12.03.2026" }
];
