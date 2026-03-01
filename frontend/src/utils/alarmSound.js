let audioContext = null;
let alarmIntervalId = null;

const playSingleBeep = () => {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;

    if (!audioContext) {
        audioContext = new Context();
    }

    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, now);
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.4, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    oscillator.start(now);
    oscillator.stop(now + 0.3);
};

export const playAlarmSound = () => {
    if (alarmIntervalId) return;
    playSingleBeep();
    alarmIntervalId = setInterval(playSingleBeep, 800);
};

export const stopAlarmSound = () => {
    if (alarmIntervalId) {
        clearInterval(alarmIntervalId);
        alarmIntervalId = null;
    }
};
