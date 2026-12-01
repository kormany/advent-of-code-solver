function insertAnswer(answer) {
    const answerField = document.querySelector('input[name="answer"]');

    if (!answerField) {
        throw new Error("Answer field not found.");
    }

    answerField.value = String(answer);

    console.log("Answer inserted successfully.");
}