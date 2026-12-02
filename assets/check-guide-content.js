const apple = 'https://support.apple.com';
const diagnostics = ['Run the built-in Apple Diagnostics', `${apple}/en-us/102550`];
const cpuActivity = ['Monitor CPU activity in Activity Monitor', `${apple}/guide/activity-monitor/view-cpu-activity-actmntr43452/mac`];

export const guideContent = {
  display: {
    heading: 'MacBook Screen Test',
    title: 'MacBook Screen Test for Dead Pixels and Color Issues',
    description: 'Use the MacBook screen test to spot stuck pixels, dark patches, and uneven color. Switch between five solid fills and a grayscale gradient in your browser.',
    answer: 'Use this *MacBook screen test* to look for stuck pixels, dark patches, and uneven color against five solid fills and a grayscale gradient.',
    steps: ['Inspect the whole panel',
      'Wipe the display and turn off Night Shift and True Tone if you want the selected colors without those settings adjusting their appearance.',
      'Select White, Black, Red, Green, or Blue, then choose Full screen. Look at the center, edges, and corners from your usual viewing position.',
      'While in full screen, press the left and right arrow keys to cycle through the fills. Settle on Gradient to look for abrupt breaks in the transition. Press Esc to leave.'],
    examples: ['What a mark looks like on different fills',
      ['White, then each primary color', 'A pin-sized mark in precisely the same place on several fills deserves a closer look. Clean that part of the screen and repeat before deciding whether the mark is on the surface.'],
      ['Black with the room lights lowered', 'A pale patch may become easier to see. Check it again from your usual seat because changing the viewing angle or catching a reflection can change the appearance.'],
      ['Gradient from dark to light', 'A sharp boundary that persists is worth documenting. The pattern gives you a consistent background for a second look.']],
    comparison: {
      heading: 'When to change the pattern',
      conclusion: 'Use a solid fill to locate a speck and the gradient to look for a break in a transition.',
      columns: ['Solid colors', 'Grayscale gradient'],
      rows: [
        ['What changes across the screen', 'The page requests a uniform color.', 'The page requests a left-to-right transition from black to white.'],
        ['What to look for', 'An isolated dot or a larger patch.', 'An abrupt edge or an uneven transition.']
      ]
    },
    limits: ['What your eyes can tell you',
      'The browser draws the patterns. This is a *visual inspection* of the physical panel, and the page has no sensor for brightness or color accuracy. On macOS Tahoe 26 or later, Apple Diagnostics also offers a built-in display diagnostic.'],
    references: [diagnostics],
    faq: [
      ['Can the test find a dead pixel automatically?', 'You locate the dot yourself. The same position across several fills gives you a useful way to recheck it.'],
      ['Why test black and white?', 'A bright dot stands out on black. A dark speck is often easier to see on white.'],
      ['Will a screenshot show a physical defect?', 'A screenshot captures what macOS is drawing. Photograph the panel if you need to show a mark you can only see on the screen.'],
      ['What if Full screen fails?', 'Maximize the browser window and try the same colors in the preview. Full screen gives you more area to inspect.']
    ],
    related: ['camera', 'keyboard', 'trackpad', 'ports'],
    action: { heading: 'Check the area again', copy: 'Switch between light and dark fills to see whether the mark stays put.', label: 'Back to the screen test', target: 'check-tool' }
  },
  keyboard: {
    heading: 'MacBook Keyboard Test',
    title: 'MacBook Keyboard Test for Missed and Sticking Keys',
    description: 'Run a MacBook keyboard test to see which physical keys reach your browser. Check missed presses, compare left and right modifiers, and clear the key map.',
    answer: 'Run the *MacBook keyboard test* to see which physical keys the browser receives and which positions stay marked after each press.',
    steps: ['Work through the key rows',
      'Click the area labeled “Click here and press each key once.” Start with the number row, then work left to right through the letters.',
      'Watch the key light up, release it, and look for a lasting mark. Keys tested counts distinct key codes, so pressing the same key again leaves the total unchanged.',
      'Use Clear before testing another keyboard or repeating a row. Clear erases the marks and returns focus to the map.'],
    examples: ['Read the map after a key press',
      ['Press A, then A again', 'The first press marks the A position and shows KeyA next to the count. The second press leaves the same position marked without adding a second key.'],
      ['Press each Shift key on its own', 'The map has separate positions for ShiftLeft and ShiftRight. Check each side in turn if an app only responds when you use one of them.'],
      ['Press a key with an extra ISO position', 'The counter can show a delivered code even when the ANSI drawing has no matching position. Check how the key behaves in Keyboard Viewer too.']],
    comparison: {
      heading: 'Physical position or typed character?',
      conclusion: 'Use the key map for physical positions. Use Keyboard Viewer to check what your selected input source assigns to each position.',
      columns: ['Browser key map', 'Keyboard Viewer in macOS'],
      rows: [
        ['What it shows', 'Positions on a fixed ANSI map and the latest key code.', 'The layout for your current input source.'],
        ['Useful when', 'You want to track the positions you have already pressed.', 'You want to see the character assigned to a key with a modifier held.']
      ]
    },
    limits: ['Keys the browser may never see',
      'macOS or the browser can handle shortcuts before the page gets a key event. Fn, the power button, and Touch ID need separate checks. The tool remembers *distinct positions*, so it cannot count accidental double presses of the same key. Try entering the suspect letter once at a time in a text editor to check for repeated characters.'],
    references: [['Open the built-in Keyboard Viewer', `${apple}/en-euro/guide/mac-help/mchlp1015/mac`], diagnostics],
    faq: [
      ['Can I test an external keyboard?', 'Yes. Disconnect any keyboard you are not testing so you know which device supplied the input.'],
      ['Will the map match ISO or JIS?', 'The drawing uses ANSI. Some keys on ISO and JIS layouts have different positions or no tile.'],
      ['Why did Tab leave the test area?', 'Tab keeps its normal focus navigation. Click the test area again to continue.'],
      ['Does the key map save what I type?', 'It tracks key codes for the active view. Only the result and the note you enter in the result panel are saved.']
    ],
    related: ['trackpad', 'display', 'ports', 'performance'],
    action: { heading: 'Repeat the missed presses', copy: 'Use Clear and try the suspect keys once each.', label: 'Back to the keyboard map', target: 'check-tool' }
  },
  trackpad: {
    heading: 'MacBook Trackpad Test',
    title: 'MacBook Trackpad Test for Dragging, Clicks and Scrolling',
    description: 'Try the MacBook trackpad test to draw a line, check primary and secondary clicks, and see whether two-finger scrolling is reaching the browser as expected.',
    answer: 'Try the *MacBook trackpad test* to trace pointer movement and see whether the browser receives clicks, secondary clicks, and scrolling.',
    steps: ['Use the drawing area',
      'Press and hold on the trackpad as you drag the pointer across the canvas. Make a long diagonal, then a slow curve through the area that feels unreliable.',
      'Click and release over the canvas. Try the secondary click gesture you use in macOS and slide two fingers up or down. Check Clicks, Secondary clicks, and Scrolls after each action.',
      'Choose Clear to remove the drawing and leave your counters in place. Reload the page if you need to start the counts from zero.'],
    examples: ['Follow the trace and counters',
      ['Drag slowly across both diagonals', 'A continuous stroke means the page kept receiving movement during those drags. Repeat a gap using the same physical area of the trackpad to see whether it is reproducible.'],
      ['Use a two-finger secondary click', 'Secondary clicks rises when macOS sends a context-menu event. The test suppresses the menu so it cannot cover the canvas. If the number stays put, check the gesture setting first.'],
      ['Scroll once and watch several increments', 'One movement can send several wheel events. The total means scrolling reached the browser and counts events, independent of the number of swipes.']],
    limits: ['What you need to try in macOS',
      'The canvas sees *pointer and wheel events*. A mouse can produce the same events, so set it aside when testing the built-in trackpad. Force click, haptic feedback, pinch, and system gestures need a separate check. Use the built-in Trackpad settings to see which gestures are enabled and where to try them.'],
    references: [['Check gestures in the built-in Trackpad settings', `${apple}/en-us/102482`], diagnostics],
    faq: [
      ['Can I test tap to click?', 'Enable Tap to click in Trackpad settings, then tap over the canvas and watch Clicks.'],
      ['Why does the page stop scrolling over the canvas?', 'The canvas consumes wheel events for the Scrolls counter. Move the pointer outside the canvas to scroll the page.'],
      ['Will this test tell me how hard I pressed?', 'It draws the pointer path while you hold a primary press. It provides no force reading.'],
      ['Can I test a Magic Trackpad here?', 'Yes. Move or click with only the connected trackpad you want to check.']
    ],
    related: ['keyboard', 'display', 'network', 'performance'],
    action: { heading: 'Trace the same path twice', copy: 'Try a slow diagonal through the part of the trackpad that gave you trouble.', label: 'Back to the drawing area', target: 'check-tool' }
  },
  microphone: {
    heading: 'MacBook Microphone Test',
    title: 'MacBook Microphone Test with Local Recording Playback',
    description: 'Use the MacBook microphone test to check the live input level and play back a short voice recording in your browser. Your audio stays on this device only.',
    answer: 'Use the *MacBook microphone test* to watch the input level and listen to a short voice recording made in your browser.',
    steps: ['Record a short sample',
      'Click Enable microphone and allow access in the browser. If Device lists more than one input, choose the microphone you want to check.',
      'Speak at your usual call distance and watch the bars. Click Record 10 seconds and speak at a steady volume. Use Stop recording if you want a shorter sample.',
      'Press Play in the audio controls and listen for dropouts, crackle, or a voice that is hard to make out. Click Stop when you finish using the microphone.'],
    examples: ['Separate input from playback',
      ['Speak, then pause in a quiet room', 'The bars normally move more while you speak. If they stay active during the pause, listen to the sample for a fan, another person, or another steady sound in the room.'],
      ['Select a headset microphone and record again', 'This records a new sample from the selected input. Compare its clarity with what you heard from the built-in microphone at a comfortable speaking distance.']],
    comparison: {
      heading: 'A quick playback or a recording to keep',
      conclusion: 'Use the browser for a short listen. Use QuickTime Player if you need to save a sample or choose the recording quality.',
      columns: ['Browser recording', 'QuickTime Player'],
      rows: [
        ['Input', 'A microphone the browser makes available.', 'A microphone selected in New Audio Recording.'],
        ['Output', 'Temporary playback with a browser-selected format.', 'A file you can save, with a choice of recording quality.']
      ]
    },
    limits: ['What happens to the audio',
      'The live meter displays *relative signal level*. It does not measure room sound in calibrated decibels. If the browser supports recording, it encodes the live input using its own MediaRecorder format. The tool accepts no audio files, offers no format conversion or download, and keeps the sample in the current page for playback.'],
    references: [['Save an audio recording with the built-in QuickTime Player', `${apple}/guide/quicktime-player/record-audio-qtpf25d6f827/10.5/mac/26`], ['Check the input settings in macOS', `${apple}/en-sg/guide/mac-help/mchlp2567/27/mac/27`]],
    faq: [
      ['Can I test a USB microphone?', 'Yes, if it appears in Device after permission is granted. Choose it before making the recording.'],
      ['Does the level meter play the microphone live?', 'The meter is silent. Use the audio controls below the test to hear a recording.'],
      ['Why is there no recording button?', 'The meter can work even when the browser lacks MediaRecorder. The built-in audio recorder in QuickTime Player can capture a sample.'],
      ['What if the meter moves but playback is silent?', 'Check the audio player and the selected macOS sound output. The meter and the playback use different parts of the audio path.']
    ],
    related: ['speakers', 'camera', 'network', 'ports'],
    action: { heading: 'Hear what the microphone picks up', copy: 'Say a short sentence at your normal speaking volume and play it back.', label: 'Back to the microphone test', target: 'check-tool' }
  },
  speakers: {
    heading: 'MacBook Speaker Test',
    title: 'MacBook Speaker Test for Left and Right Stereo Sound',
    description: 'Use the MacBook speaker test to play a one-second tone on each stereo channel. Check where it comes from and listen for a faint buzz or recurring rattle.',
    answer: 'With the *MacBook speaker test*, play a 440 Hz tone through the left channel, right channel, or both to check sound direction and listen for rattling.',
    steps: ['Listen to each side',
      'Open System Settings → Sound → Output and select the built-in speakers if those are what you want to check. Disconnect headphones and start at a comfortable low volume.',
      'Click Left and wait for the sound to finish before clicking Right. Sit in the same position and compare where the tone seems to come from.',
      'Click Stereo to hear both channels together. If you hear a buzz, repeat the button that produced it at a moderate volume and note where it came from.'],
    examples: ['Read the result by ear',
      ['Left is silent, but Right plays', 'Confirm the selected output and center the Balance slider if the device offers it. Then repeat Left with that same output.'],
      ['Both buttons sound as if they come from both sides', 'Check whether mono audio is enabled in macOS or on your output device. Room reflections can also make it hard to tell where the tone starts.'],
      ['Right produces a buzz twice at the same volume', 'Try the same channel away from objects that can vibrate against the desk. If you still hear it, note the side and volume.']],
    comparison: {
      heading: 'Browser tone or speaker setup?',
      conclusion: 'Play the browser tone to listen to the current output. Use Audio MIDI Setup when you need to check or change how an external output maps its channels.',
      columns: ['Browser tone', 'Audio MIDI Setup'],
      rows: [
        ['Channel controls', 'Left, Right, and Stereo.', 'Speaker configuration for supported audio devices.'],
        ['Output settings', 'Uses the current system output and leaves its setup alone.', 'Can select an audio device and configure speaker channels.']
      ]
    },
    limits: ['The tone and its limits',
      'The browser generates a *440 Hz tone* for about one second. It takes no input file, does not use the microphone, and creates no recording. A clean tone at this pitch tells you little about bass, treble, or distortion elsewhere in the range.'],
    references: [['Configure and test speakers in the built-in Audio MIDI Setup', `${apple}/en-is/guide/audio-midi-setup/ams1005/mac`], ['Check output and balance in macOS', `${apple}/en-afri/guide/mac-help/-mchlp2256/mac`]],
    faq: [
      ['Can I test headphones with these buttons?', 'Yes. Select the headphones as your macOS output and start with the volume low.'],
      ['What does Stereo play?', 'It sends the same tone to the left and right channels at the same time.'],
      ['Why is the tone coming from my monitor?', 'The page uses the current system output. Select the MacBook speakers under Sound → Output to test them.'],
      ['Can the page measure how loud each speaker is?', 'It provides no sound-pressure reading. Compare the two sides at the same system volume from your usual seat.']
    ],
    related: ['microphone', 'camera', 'ports', 'network'],
    action: { heading: 'Listen at the same volume', copy: 'Try Left and Right in turn without moving your chair or changing the output.', label: 'Back to the stereo controls', target: 'check-tool' }
  },
  camera: {
    heading: 'MacBook Camera Test',
    title: 'MacBook Camera Test with a Live Preview in Your Browser',
    description: 'Use the MacBook camera test to preview your webcam in the browser, switch devices, and look for blur or frozen video. The preview stays on your device.',
    answer: 'Open the *MacBook camera test* to preview a webcam, switch between available video inputs, and see how the picture looks in your usual lighting.',
    steps: ['Check the live picture',
      'Open any physical camera cover. Click Enable camera and allow the browser to use it.',
      'Choose the camera you mean to test under Device. Sit where you normally take calls and move your hand slowly across the frame.',
      'Try a steady light in front of you if the picture looks soft or dark. Click Stop when you finish to release this page’s camera stream.'],
    examples: ['Try two changes in the preview',
      ['Move from backlighting to a lamp in front', 'If your face becomes easier to see and the image looks clearer, record the lighting change in your note. Compare it from the same seat.'],
      ['Preview the built-in camera, then switch to a USB webcam', 'Device replaces the preview with the selected input. If the issue follows one camera, confirm it in a built-in camera app before ruling out browser settings.'],
      ['Move while the picture looks frozen', 'A still picture cannot show smoothness. If it stays frozen while you move, click Stop, then Enable camera and try again with other camera apps closed.']],
    comparison: {
      heading: 'Check a browser preview or save a clip?',
      conclusion: 'A live preview is enough to check framing and movement. Use Photo Booth when you need a clip you can replay.',
      columns: ['Browser preview', 'Photo Booth'],
      rows: [
        ['Capture', 'Displays a muted live video stream.', 'Can take a photo or record a video.'],
        ['Where to look', 'Check what a website can see after you grant access.', 'Check the camera in a native macOS app.']
      ]
    },
    limits: ['The preview stays live',
      'The page requests *video only*. It does not request microphone access, record, upload, or offer a video format to export. It also does not simulate a video call’s framing, compression, or connection quality. For a saved sample or a second test outside the browser, use the built-in Photo Booth app.'],
    references: [['Take a photo or video with the built-in Photo Booth app', `${apple}/en-lamr/guide/photo-booth/pbhlp3714a9d/mac`], ['Check how macOS handles camera access', `${apple}/en-gb/guide/mac-help/mchlp2980/27/mac/27`]],
    faq: [
      ['Why is the live picture black?', 'Open the camera cover, confirm the selected Device, and check browser and macOS camera access.'],
      ['Can I test a USB webcam?', 'Yes, if the browser lists it under Device after you allow access.'],
      ['Why does the camera light stay on after I click Stop?', 'Stop releases this page’s stream. Another tab or app may still be using the camera.'],
      ['Can I listen to my microphone in the preview?', 'Use the separate MacBook Microphone Test for sound. The camera preview requests no audio.']
    ],
    related: ['microphone', 'speakers', 'display', 'network'],
    action: { heading: 'Check your usual camera setup', copy: 'Use the camera, seating position, and lighting you plan to use on calls.', label: 'Back to the camera preview', target: 'check-tool' }
  },
  ssd: {
    heading: 'MacBook SSD and Storage Check',
    title: 'MacBook SSD and Storage Check with Disk Utility Tools',
    description: 'Follow the MacBook SSD and storage check to find free space, identify the physical drive, and understand what Disk Utility and First Aid can tell you.',
    answer: 'Use this *MacBook SSD and storage check* to find available space, view drive information, and decide whether to run First Aid in Disk Utility.',
    steps: ['Look up the space and drive separately',
      'In System Settings, open General → Storage. Note the available space and the categories using it.',
      'Open Disk Utility, choose View → Show All Devices, and select the physical drive at the top of its group. Look at the information Disk Utility makes available for that device.',
      'Back up important files before running First Aid. Check each volume first, then the containers and finally the device. Apple may direct you to macOS Recovery for the startup disk.'],
    examples: ['Interpret the readings you find',
      ['Storage shows little room for a download', 'This is a capacity finding. Check the categories using space before you remove anything, especially when the drive contains the only copy of a file.'],
      ['The sidebar only lists volumes', 'Choose Show All Devices. The new hierarchy lets you distinguish the physical drive from the volumes inside it.'],
      ['First Aid finishes successfully', 'Disk Utility reported success for that check. Record which item you checked, because a result for one volume is narrower than a check of the whole device.']],
    comparison: {
      heading: 'Drive information and disk repair',
      conclusion: 'Check device information for the drive’s reported status. Run First Aid when you need to check or repair directory and formatting errors.',
      columns: ['Device information', 'First Aid'],
      rows: [
        ['What it reports', 'Drive details and S.M.A.R.T. status where available.', 'Whether the selected item passes the disk check or has errors.'],
        ['What it changes', 'Viewing the information leaves the drive alone.', 'Attempts repairs when possible. Back up first.']
      ]
    },
    limits: ['What the browser cannot read',
      'This guide cannot read *S.M.A.R.T. data*, estimate SSD wear, or run repairs. A healthy-looking status tells you what the drive reports now. A free command-line utility can show more detail when macOS and the drive expose it. For a reported failure or a First Aid error, follow the Disk Utility guide and make sure your files are backed up.'],
    references: [['Read drive status with the built-in Disk Utility', `${apple}/en-asia/guide/mac-help/mchlp2548/27/mac/27`], ['Run First Aid using Apple’s repair guide', `${apple}/en-us/102611`], ['Read available S.M.A.R.T. attributes with a free command-line utility', 'https://github.com/smartmontools/smartmontools']],
    faq: [
      ['Where do I see free space on a MacBook?', 'Open System Settings → General → Storage. Use the storage categories to see what is taking up room.'],
      ['Does this page show the SSD health percentage?', 'It has no access to SSD wear counters. Check the drive details available in Disk Utility.'],
      ['Is a volume the same as the physical drive?', 'A volume is one part of the storage layout. Show All Devices displays the hierarchy above it.'],
      ['Will First Aid recover deleted files?', 'First Aid checks and repairs certain disk errors. Use a backup to restore a file you deleted.']
    ],
    related: ['performance', 'ports', 'battery', 'cooling'],
    action: { heading: 'Keep the drive result with your checkup', copy: 'Note the available space and any message Disk Utility reported.', label: 'Record the storage result', target: 'check-result' }
  },
  battery: {
    heading: 'MacBook Battery Health Check',
    title: 'MacBook Battery Health, Capacity and Cycle Count Check',
    description: 'Use the MacBook battery health check to find the battery condition, maximum capacity, and cycle count in macOS, then look up the limit for your model.',
    answer: 'Follow this *MacBook battery health check* to find the condition, maximum capacity, and cycle count macOS reports for your battery.',
    steps: ['Find the three battery readings',
      'In System Settings, open Battery and look for Battery Health. Open its details if your macOS version shows an information button. Write down the condition and Maximum Capacity if available.',
      'Hold Option and open the Apple menu. Choose System Information, then select Power and read Cycle Count.',
      'Look up the limit for your exact model in Apple’s cycle count table. To check charging separately, connect a compatible adapter and check whether macOS detects it.'],
    examples: ['Read the battery status in context',
      ['Maximum Capacity says 86% while the menu shows 100%', 'Maximum Capacity compares what the battery can hold with what it held when new. The menu percentage describes the current charge relative to the battery’s available capacity.'],
      ['You use half the battery twice, with a recharge in between', 'That can add up to one full cycle. A cycle counts total battery energy used and does not require a single session or a full discharge.'],
      ['The adapter is plugged in but charging pauses', 'Check what macOS says about the power source and whether Optimized Battery Charging or a charge limit is active before treating the pause as a fault.']],
    comparison: {
      heading: 'Capacity and cycle count answer different questions',
      conclusion: 'Read both figures alongside the battery condition. One describes capacity, the other tracks use.',
      columns: ['Maximum Capacity', 'Cycle Count'],
      rows: [
        ['What it measures', 'Capacity relative to when the battery was new.', 'Full charge cycles accumulated from battery use.'],
        ['Where to look', 'Battery Health in System Settings.', 'Power in System Information.']
      ]
    },
    limits: ['What these readings can predict',
      'The browser cannot read the battery’s *service condition or cycle count*. Even the figures in macOS cannot tell you how many hours it will last on a particular day. Workload and display brightness change power use. Use the built-in Battery settings and System Information for the model’s actual readings.'],
    references: [['Check Battery Health in macOS', `${apple}/en-sg/guide/mac-help/mchlfc3b7879/mac`], ['Find Cycle Count and the model limit', `${apple}/en-us/102888`]],
    faq: [
      ['Does every MacBook have the same cycle limit?', 'No. Check the table using the exact model listed in About This Mac.'],
      ['Is Maximum Capacity the current charge?', 'Maximum Capacity compares stored energy with the battery when new. The current charge rises and falls as you use and charge the Mac.'],
      ['Do I need to drain the battery to count a cycle?', 'Partial discharges add up over time. No deliberate full discharge is needed.'],
      ['What if macOS says Service Recommended?', 'Record the condition as shown and follow the service guidance from Apple. A low cycle count alone cannot clear the message.']
    ],
    related: ['cooling', 'ports', 'performance', 'ssd'],
    action: { heading: 'Save the readings you found', copy: 'Add the condition, maximum capacity, and cycle count to your note.', label: 'Record the battery result', target: 'check-result' }
  },
  ports: {
    heading: 'MacBook Port Check',
    title: 'MacBook Port Check for USB-C, HDMI and Other Connectors',
    description: 'Use the MacBook port check to test data, charging, and display connections separately. Match each port and cable to the device you want to use with it.',
    answer: 'Use this *MacBook port check* to try a known working device in each compatible connector and verify data, charging, and display output separately.',
    steps: ['Test one connection at a time',
      'Match the accessory to the ports your MacBook model supports. Start with an undamaged cable and device that work together on another compatible port.',
      'Plug in the device directly and try the function you need. For a drive, open a file in Finder. For HDMI, select the matching input on the display and confirm it shows the Mac desktop.',
      'In System Information, look under USB or Thunderbolt for the device when relevant. Move the same setup to another compatible port before swapping the cable.'],
    examples: ['Trace where the connection fails',
      ['A phone charges, but the Mac never sees it', 'Charging confirms that some power is getting through. Unlock the phone, then try a cable you know carries data and check whether the device appears under USB.'],
      ['A monitor works directly but goes dark through a dock', 'The dock, its upstream cable, or its configuration may be part of the problem. Keep the same monitor and test the direct connection first.'],
      ['The same drive and cable work in one connector only', 'Check that both connectors support the same protocol before writing down which one failed. USB-C describes the shape, and two matching ports can support different functions.']],
    comparison: {
      heading: 'When to add the hub back',
      conclusion: 'Establish that a direct connection works before testing the setup you normally use through a hub.',
      columns: ['Direct connection', 'Through a hub or dock'],
      rows: [
        ['Path under test', 'Mac port, cable, and accessory.', 'Also includes the hub and its connection to the Mac.'],
        ['When to use it', 'Checking one port with as few variables as possible.', 'Confirming the actual desk setup after the direct test.']
      ]
    },
    limits: ['What software can confirm',
      'A browser cannot inspect *every physical connector* or certify link speed, power delivery, or cable quality. The built-in System Information app can show whether macOS detects compatible hardware. A listed device still needs a functional test if you care about charging, video, or file access.'],
    references: [['Find detected devices in the built-in System Information app', `${apple}/en-ie/guide/mac-help/mchlf779ae93/27/mac/27`], ['Identify the ports your Mac model supports', `${apple}/en-us/109523`]],
    faq: [
      ['Can all USB-C ports drive a display?', 'Check your Mac model’s specifications and make sure the cable and adapter support video. A matching plug shape is only one requirement.'],
      ['Can charging work when data fails?', 'Yes. Use a known data cable and try opening a file on a compatible device.'],
      ['Can I use the same method for an SD card slot?', 'Yes. Try a working card and confirm Finder can open a file from it.'],
      ['What if HDMI shows No Signal?', 'Confirm the display input, then try the same cable with another compatible device or try a cable you already know works.']
    ],
    related: ['ssd', 'display', 'battery', 'network', 'microphone'],
    action: { heading: 'Mark the exact connection', copy: 'Note the port location, cable, device, and function you tried.', label: 'Record the port result', target: 'check-result' }
  },
  network: {
    heading: 'MacBook Wi-Fi and Bluetooth Check',
    title: 'MacBook Wi-Fi and Bluetooth Check for Connection Drops',
    description: 'Use the MacBook Wi-Fi and Bluetooth check to investigate dropped connections. Compare networks, try a known working accessory, and see what macOS reports.',
    answer: 'Use the *MacBook Wi-Fi and Bluetooth check* to try a familiar network and a known working accessory separately, then narrow down when each connection drops.',
    steps: ['Give each connection its own test',
      'Open Wi-Fi in System Settings and join a network you know. Load a few sites, then load those same sites from another device in the same spot.',
      'Open Bluetooth in System Settings. Connect a mouse or headphones that work elsewhere and use the device for a few minutes at your usual distance.',
      'If Wi-Fi works near the router only, repeat from both locations. If Bluetooth drops, bring the accessory closer and remove the dock or hub temporarily to change one variable.'],
    examples: ['Follow the dropout',
      ['Both devices join Wi-Fi but neither can load pages', 'A shared network or internet problem is plausible. Try a second connection before concluding the Mac has a Wi-Fi fault.'],
      ['The Mac works on a second network in the same room', 'The first network is worth investigating. Run Wireless Diagnostics while connected to the network giving you trouble.'],
      ['Headphones pair, but audio cuts out during playback', 'Pairing only establishes the connection. Keep a short local audio clip playing while you move closer, then try the same headphones with another device.']],
    limits: ['What to measure in macOS',
      'The page cannot read *Wi-Fi radio or Bluetooth diagnostics*. Use the built-in Wireless Diagnostics to investigate a connected Wi-Fi network. It can generate a .tar.gz report under /var/tmp without changing network settings. For Bluetooth, use the built-in device list to check pairing and repeat the same task with another accessory.'],
    references: [['Analyze Wi-Fi with the built-in Wireless Diagnostics', `${apple}/en-ie/guide/mac-help/mchlf4de377f/27/mac/27`], ['Pair and check accessories in Bluetooth settings', `${apple}/en-euro/guide/mac-help/blth1004/27/mac/27`]],
    faq: [
      ['Does Connected mean the internet works?', 'The Mac can join a router while the internet connection is down. Try opening several sites and compare another device.'],
      ['Can this page measure my Wi-Fi speed?', 'It guides a connection check and runs no throughput test. Wireless Diagnostics can help investigate a connection that is already giving you trouble.'],
      ['Does Wireless Diagnostics test Bluetooth too?', 'It analyzes Wi-Fi. Check Bluetooth pairing and sustained use separately.'],
      ['Where do I open Wireless Diagnostics?', 'Hold Option, open the Wi-Fi menu in the menu bar, and choose Open Wireless Diagnostics.']
    ],
    related: ['ports', 'camera', 'speakers', 'performance', 'keyboard', 'trackpad'],
    action: { heading: 'Write down where it drops', copy: 'Record the network or accessory, your distance from it, and whether the dropout followed.', label: 'Record the connection result', target: 'check-result' }
  },
  performance: {
    heading: 'MacBook CPU and Memory Check',
    title: 'MacBook CPU and Memory Check with Activity Monitor',
    description: 'Follow the MacBook CPU and memory check to read Activity Monitor during a Mac slowdown. See which processes use the CPU and how memory pressure changes.',
    answer: 'Use this *MacBook CPU and memory check* to observe processor activity and memory pressure in Activity Monitor while repeating the task that feels slow.',
    steps: ['Catch the slowdown while it happens',
      'Find Activity Monitor in Spotlight. In the CPU tab, sort by % CPU and watch which process rises when you start the task that usually slows down.',
      'In the Memory tab, watch Memory Pressure and Swap Used over the same task. Check again after the task finishes so you can compare the two states.',
      'If failures continue, save your work and run Apple Diagnostics using the startup instructions for your Mac. Keep any reference code with the result.'],
    examples: ['Read a busy system without guessing',
      ['The CPU spikes during an export and settles when it ends', 'The timing fits the workload. A short spike with a matching task is a different observation from one process staying busy while you are idle.'],
      ['There is some swap, but Memory Pressure stays green', 'Swap Used reports startup-disk space used for swap. The pressure graph gives more context about how memory is coping now.'],
      ['Memory Pressure rises as you reopen a large project', 'Close apps you are not using, then repeat the same project. Record whether the graph and the slowdown both change.']],
    comparison: {
      heading: 'A live workload check or hardware diagnostics?',
      conclusion: 'Start with Activity Monitor to catch a recurring slowdown. Use Apple Diagnostics when you need to investigate a possible hardware fault.',
      columns: ['Activity Monitor', 'Apple Diagnostics'],
      rows: [
        ['When it runs', 'During a normal macOS session alongside your work.', 'From startup, outside your ordinary workload.'],
        ['What to keep', 'The process name and what the graphs did during the task.', 'The reference code, if the test reports one.']
      ]
    },
    limits: ['What your readings mean',
      'This site cannot read *per-process CPU use or real memory pressure*. The guide runs no benchmark and assigns no performance score. Use the built-in Activity Monitor for live readings and Apple Diagnostics for a hardware check when a problem persists.'],
    references: [cpuActivity, ['Read memory usage and swap in Activity Monitor', `${apple}/en-au/guide/activity-monitor/-actmntr1004/mac`], diagnostics],
    faq: [
      ['Does high CPU use mean the processor is faulty?', 'A busy app can push CPU usage up normally. Look at which process stays busy and what the Mac was doing then.'],
      ['What is Memory Pressure?', 'It shows how efficiently memory is serving current work. macOS considers more than free RAM when it draws this graph.'],
      ['What does Swap Used measure?', 'It measures disk space being used to move data to and from RAM.'],
      ['Does this page stress-test RAM?', 'The page provides a walkthrough for Activity Monitor. Follow Apple’s startup instructions to run its separate hardware diagnostic.']
    ],
    related: ['cooling', 'ssd', 'battery', 'network'],
    action: { heading: 'Keep the task and reading together', copy: 'Record what you were doing and the process, pressure change, or code you saw.', label: 'Record the performance result', target: 'check-result' }
  },
  cooling: {
    heading: 'MacBook Cooling Check',
    title: 'MacBook Cooling Check for Heat, Fan Noise and Shutdowns',
    description: 'Use the MacBook cooling check to observe heat, fan noise, or shutdowns during normal use. See when to check CPU activity and when to run built-in diagnostics.',
    answer: 'Use this *MacBook cooling check* to note when heat, fan noise, or shutdowns occur, then see whether the symptoms coincide with a busy process.',
    steps: ['Observe your usual workload',
      'Put the MacBook on a hard, flat surface with the vents clear if the model has them. Let it sit while you check what it sounds like at rest.',
      'Repeat a task you normally run. Observe when the case warms or the fans become audible. If either persists after the task ends, open the CPU tab in Activity Monitor.',
      'If shutdowns recur during ordinary use or you hear a grinding sound, save your work and follow Apple’s instructions for starting diagnostics. Record the conditions and any reference code.'],
    examples: ['Match the symptom to the timing',
      ['The fans become louder during a long export, then settle', 'On a model with fans, that timing is consistent with cooling under load. Write down whether the noise also happens when the Mac is idle.'],
      ['The case feels warm, and an app stays high in the CPU list', 'Note the process and whether both CPU activity and warmth settle when its work finishes. The timing helps you reproduce the symptom.'],
      ['A fanless MacBook is silent while the case warms', 'Silence is expected on a model without a fan. Check your model before using fan sound as an observation.']],
    limits: ['What this check cannot measure',
      'The browser cannot read *temperature sensors or fan RPM*. A free menu bar monitor can show readings from supported internal sensors. The case and internal components are at different temperatures. Use Activity Monitor to look for background CPU load and Apple Diagnostics for a possible hardware fault.'],
    references: [['Apple’s guidance on heat and ventilation', `${apple}/en-us/102336`], ['View supported sensors with a free menu bar monitor', 'https://github.com/exelban/stats'], cpuActivity, diagnostics],
    faq: [
      ['Does every MacBook have a fan?', 'Some models are fanless. Check the specifications for your exact model before testing for fan noise.'],
      ['Is it normal for the case to get warm?', 'It can warm during normal use, especially when the processor is busy. Note the task and whether it cools after the task ends.'],
      ['What is the safe room temperature for the test?', 'Apple lists an ambient operating range of 10–35 °C (50–95 °F) for Mac laptops. The range refers to the air around the laptop.'],
      ['How should I document an unexpected shutdown?', 'Note the task, surface, and power source. If you run Apple Diagnostics, add any reference code it gives you.']
    ],
    related: ['performance', 'battery', 'ssd', 'speakers'],
    action: { heading: 'Record what happened under load', copy: 'Include the task, surface, and whether the noise or warmth subsided.', label: 'Record the cooling result', target: 'check-result' }
  }
};
