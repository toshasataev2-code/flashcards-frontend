
export function normalizeApiUrl(url) {
    return url.trim().replace(/\/+$/, "");
}

export function checkAnswer(userAnswer, correctAnswer) {
    return userAnswer.trim().toLowerCase()
        === correctAnswer.trim().toLowerCase();
}
