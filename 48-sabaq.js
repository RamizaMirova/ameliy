
function showInput(id) {
    // "Bas" degen domalaqtı jasırıw
    const box = document.getElementById('box' + id);
    const btn = box.querySelector('.circle-btn');
    const inputArea = document.getElementById('input-area-' + id);

    btn.style.display = 'none'; // Knopka joq boladı
    inputArea.style.display = 'flex'; // Jazıw ornı shıǵadı
}

function sendData(id, correctWord) {
    const inputField = document.getElementById('input' + id);
    const inputArea = document.getElementById('input-area-' + id);
    const userValue = inputField.value.trim().toLowerCase();

    if (userValue === correctWord) {
        // Eger jazıw durıs bolsa (hello yamasa world)
        inputArea.classList.add('fly-away');
        
        // Animatsiya pitkennen keyin pütünley óshiriw
        setTimeout(() => {
            inputArea.style.visibility = 'hidden';
        }, 600);
    } else {
        // Qáte bolsa, inputtı qızartıp terbetiw (optional)
        inputField.style.borderColor = 'red';
        setTimeout(() => { inputField.style.borderColor = '#ddd'; }, 500);
        alert("Qáte! Tek ǵana '" + correctWord + "' jazıwı qabıllanadı.");
    }
}
