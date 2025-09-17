window.onload= function greet(){
    if(this.document.body.id==="home"){
    this.alert("Welcome to my website")
    }
};

function sendMessage() {
    let input = document.getElementById("user-input").value.toLowerCase().trim();
    let chatLog = document.getElementById("chat-log");

    if (input === "") return; 

    
    let userMsg = document.createElement("p");
    userMsg.classList.add("user");
    userMsg.textContent = "You: " + input;
    chatLog.appendChild(userMsg);

    let botMsg = document.createElement("p");
    botMsg.classList.add("bot");
    botMsg.textContent = "Bot: " + getBotResponse(input);
    chatLog.appendChild(botMsg);

    
    chatLog.scrollTop = chatLog.scrollHeight;

    document.getElementById("user-input").value = "";
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I help you today?";
    } else if (input.includes("how are you")) {
        return "I'm just a bot, but I'm doing great! Thanks for asking.";
    } else if (input.includes("bye")) {
        return "Goodbye! Have a nice day.";
    } else if (input.includes("your name")) {
        return "I'm your friendly chatbot 😊";
    } else {
        return "Sorry, I don’t understand that. Try asking something else.";
    }
}
  document.querySelectorAll('#check').forEach(button => {
    button.addEventListener('click', function () {
      const box = this.closest('.box'); 
      const stock = box.getAttribute('data-stock'); 
    
      const allParagraphs = box.querySelectorAll('p');
      

      let statusElement = null;
      allParagraphs.forEach(p => {
        if (p.textContent.trim() === '') {
          statusElement = p;
        }
      });

      // If we found a valid <p>, update it
      if (statusElement) {
        if (stock === "true") {
          statusElement.textContent = "✅ Stock Available";
          statusElement.style.color = "green";
        } else {
          statusElement.textContent = "❌ Not Available";
          statusElement.style.color = "red";
        }
      } else {
        console.warn("No empty <p> tag found to display status.");
      }
    });
  });



