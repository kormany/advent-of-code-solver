function insertAnswer(answer) {
    const answerField = document.querySelector('input[name="answer"]');

    if (!answerField) {
        throw new Error(messages.ANSWER_FIELD_NOT_FOUND);
    }

    answerField.value = String(answer);

    log(messages.ANSWER_INSERTED);
}