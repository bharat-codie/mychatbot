function sendMessage() {
    const inputField = document.getElementById("user-input");
    const userText = inputField.value.trim();
    if (!userText) return;

    addMessage(userText, "user");

    inputField.value = "";
    setTimeout(() => chatbotReply(userText), 500);
}

function addMessage(text, sender) {
    const chatBox = document.getElementById("chat-box");

    const message = document.createElement("div");
    message.classList.add("message", sender);
    message.innerText = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function chatbotReply(userText) {
    userText = userText.toLowerCase();

    let reply = "I didn’t understand that. Can you rephrase?";

    if (userText.includes("hello") || userText.includes("hi")) {
        reply = "Hello! How can I assist you today?";
    } 
    else if (userText.includes("college name")) {
        reply = "Our college name is ABC College of Engineering.";
    }
    else if (userText.includes("courses")) {
        reply = "We offer B.Tech, M.Tech, BCA, and MCA programs.";
    }
    else if (userText.includes("admission")) {
        reply = "Admissions open in June every year. You can apply online.";
    }
    else if (userText.includes("fees")) {
        reply = "The annual fee varies from ₹45,000 to ₹95,000 depending on the course.";
    }
    else if (userText.includes("contact")) {
        reply = "You can reach us at: info@college.com or +91 98765 43210.";
    }

    addMessage(reply, "bot");
}
