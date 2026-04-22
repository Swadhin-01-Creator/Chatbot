async function sendMessage() {
  const input = document.getElementById("input");
  const message = input.value;

  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML += `<p><b>You:</b> ${message}</p>`;

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    console.log("Response status:", res.status);

    const data = await res.json();
    console.log("Response data:", data);

    chatBox.innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
  } catch (error) {
    console.error("Error:", error);
    chatBox.innerHTML += `<p style="color:red;">Error: ${error.message}</p>`;
  }

  input.value = "";
}