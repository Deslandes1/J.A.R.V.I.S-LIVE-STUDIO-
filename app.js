// Global Variables
let peer = null;
let currentCall = null;
let activeCamera = 'camera-1';
let isMuted = false;

// DOM Elements
const videoElement = document.getElementById('main-video');
const noSignal = document.getElementById('no-signal');
const statusDiv = document.getElementById('connection-status');
const volumeSlider = document.getElementById('volume-slider');
const muteBtn = document.getElementById('mute-btn');

// Initialize PeerJS (WebRTC)
function initPeer() {
    // Generate a random ID for the host
    const hostId = 'jarvis-studio-' + Math.floor(Math.random() * 10000);
    peer = new Peer(hostId);

    peer.on('open', (id) => {
        statusDiv.textContent = `Status: Live (ID: ${id})`;
        statusDiv.style.color = '#4caf50';
        console.log('PeerJS initialized with ID:', id);
        
        // Simulate connecting to Camera 1 by default
        connectToCamera('camera-1');
    });

    peer.on('error', (err) => {
        console.error(err);
        statusDiv.textContent = 'Status: Error';
        statusDiv.style.color = '#ff5252';
    });

    // Handle incoming chat/camera connections
    peer.on('call', (call) => {
        call.answer();
        call.on('stream', (remoteStream) => {
            videoElement.srcObject = remoteStream;
            noSignal.style.display = 'none';
        });
    });
}

// Function to simulate switching cameras
function switchCamera(cameraId) {
    // Update UI
    document.querySelectorAll('.cam-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update active state
    activeCamera = cameraId;
    console.log(`Switched to ${activeCamera}`);

    // In a real app, you would change the WebRTC stream here.
    // Since we don't have actual cameras connected in this demo,
    // we'll just show a message.
    if (currentCall) {
        currentCall.close();
    }
    
    // Simulate connecting to a new camera stream
    connectToCamera(cameraId);
}

// Simulated camera connection (For demonstration purposes)
function connectToCamera(cameraId) {
    // In a real scenario, you would use peer.call(cameraId, stream)
    // Here we simulate a video feed using the user's webcam.
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(function (stream) {
                videoElement.srcObject = stream;
                videoElement.muted = isMuted;
                videoElement.volume = volumeSlider.value;
                noSignal.style.display = 'none';
            })
            .catch(function (error) {
                console.log("Something went wrong!", error);
                noSignal.style.display = 'block';
                noSignal.textContent = "NO CAMERA FOUND";
            });
    }
}

// Audio Controls
volumeSlider.addEventListener('input', (e) => {
    videoElement.volume = e.target.value;
});

function toggleMute() {
    isMuted = !isMuted;
    videoElement.muted = isMuted;
    if (isMuted) {
        muteBtn.textContent = '🔇 Unmute';
        muteBtn.classList.add('muted');
    } else {
        muteBtn.textContent = '🔊 Mute';
        muteBtn.classList.remove('muted');
    }
}

// Chat Functionality
function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (message !== '') {
        const chatWindow = document.getElementById('chat-window');
        const msgDiv = document.createElement('div');
        msgDiv.style.marginBottom = '5px';
        msgDiv.innerHTML = `<strong>Viewer:</strong> ${message}`;
        chatWindow.appendChild(msgDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
        input.value = '';
    }
}

// Allow Enter key to send chat
document.getElementById('chat-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Start the app
initPeer();
