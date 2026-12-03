let loggingEnabled = true;

function setLoggingEnabled(enabled) {
    loggingEnabled = enabled;
}

function log(...args) {
    if (loggingEnabled) {
        console.log(...args);
    }
}