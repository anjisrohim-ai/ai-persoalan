const chatbox = document.getElementById('chatbox');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Fungsi untuk menambahkan pesan ke chatbox
function addMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add(sender === 'bot' ? 'bot-message' : 'user-message');
    messageDiv.textContent = message;
    chatbox.appendChild(messageDiv);
    chatbox.scrollTop = chatbox.scrollHeight;
}

// Fungsi AI sederhana untuk menjawab pertanyaan
function getBotResponse(input) {
    input = input.toLowerCase();

    // Contoh jawaban sederhana
    if (input.includes('halo') || input.includes('hai')) {
        return 'Halo! Ada yang bisa saya bantu?';
    } else if (input.includes('siapa kamu')) {
        return 'Saya adalah AI sederhana yang siap membantu menjawab pertanyaanmu.';
    } else if (input.includes('apa itu ai') || input.includes('artificial intelligence')) {
        return 'AI adalah singkatan dari Artificial Intelligence, yaitu kecerdasan buatan yang dibuat oleh manusia untuk meniru kemampuan berpikir manusia.';
    } else if (input.includes('berapa 2 + 2') || input.includes('berapa dua tambah dua')) {
        return '2 + 2 = 4.';
    } else if (input.includes('siapa presiden indonesia')) {
        return 'Presiden Indonesia saat ini adalah Joko Widodo.';
    } else if (input.includes('terima kasih') || input.includes('makasih')) {
        return 'Sama-sama! Senang bisa membantu.';
    } else if (input.trim() === '') {
        return 'Tolong tulis pertanyaanmu ya.';
    } else {
        return 'Maaf, saya belum mengerti pertanyaan itu. Coba tanya yang lain ya!';
    }
}

chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const userText = userInput.value.trim();
    if (userText === '') return;

    addMessage(userText, 'user');
    userInput.value = '';

    // Simulasi delay jawaban AI
    setTimeout(() => {
        const botReply = getBotResponse(userText);
        addMessage(botReply, 'bot');
    }, 500);
});