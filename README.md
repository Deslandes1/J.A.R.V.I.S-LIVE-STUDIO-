J.A.R.V.I.S LIVE STUDIO

A web-based live streaming studio application that connects to multiple cameras, manages audio, and includes a live chat interface.

FEATURES

Multi-Camera Support
Connect and switch between three different camera feeds during a live broadcast.

Camera Switching Dashboard
Easily transition from Camera 1 to Camera 2 or Camera 3 using the control panel.

Audio Management
Adjust the volume, mute, or unmute the live audio feed directly from the dashboard.

Live Chat Box
A built-in chat window that allows viewers to comment during the live stream.

WebRTC Technology
Uses PeerJS for peer-to-peer video and audio connections without the need for a backend server.

TECHNOLOGIES USED

HTML5
CSS3
JavaScript
PeerJS (WebRTC)

HOW TO USE

1. Clone this repository to your local machine.
2. Open the index.html file in your web browser.
3. Allow the browser to access your camera and microphone when prompted.
4. Use the dashboard to switch cameras, adjust volume, mute the audio, and view the live chat.

HOW TO DEPLOY ON GITHUB PAGES

1. Push your code to a GitHub repository.
2. Go to the repository Settings.
3. Navigate to the Pages section.
4. Under Build and deployment, set the Source to Deploy from a branch.
5. Select the main branch and the root folder.
6. Click Save.
7. Your app will be live at https://yourusername.github.io/your-repository-name/

IMPORTANT NOTES

This application currently uses your device's default webcam to simulate the camera feeds for demonstration purposes.
The chat feature is local to the browser. For a production environment, you will need to integrate a real-time database or WebRTC data channels for a multi-user chat.
To connect actual external cameras or mobile devices, you will need to build a sender application that uses PeerJS to transmit the video feed to this studio dashboard.

CONTACT

Name: Gesner Deslandes
Role: Software Developer
Phone: (509)-47385663
Email: deslandes78@gmail.com
Website: https://deslandes1.github.io/Let-s-Play-with-Jarvis/
