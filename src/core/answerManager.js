function insertAnswer(answer, overwrite = false) {
    const answerField = document.querySelector('input[name="answer"]');

    if (!answerField) {
        throw new Error(messages.ANSWER_FIELD_NOT_FOUND);
    }

    if (!overwrite && answerField.value !== "") {
        log(messages.ANSWER_ALREADY_PRESENT);
        return false;
    }

    answerField.value = String(answer);

    log(messages.ANSWER_INSERTED);

    return true;
}