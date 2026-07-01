const stack = [];
const api_key = "";  //enter the api key that i have sent on whatsapp. (i couldnt figure out how to hide this)
const model_name = "gemini-2.5-flash";

async function takeMessage(){
    let userMessage = document.getElementById("user_input").value;
    const inputField = document.getElementById("user_input");

    stack.push("user: " +userMessage);
    document.getElementById("chat_output").innerHTML = stack.join("<br><br>");

    console.log(userMessage);
    inputField.value = "";

    stack.push("chatbot: gemini is thinking");
    document.getElementById("chat_output").innerHTML = stack.join("<br><br>");


    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model_name}:generateContent?key=${api_key}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: userMessage }] 
                }]
            })
        });

        const data = await response.json();
        stack.pop(); 

        if (data.candidates && data.candidates[0]) {
            const aiText = data.candidates[0].content.parts[0].text;
            stack.push("chatbot: " + aiText);
        } else {
            stack.push("API error");
        }

    } catch (error) {
        console.error(error);
        if (stack.length > 0 && stack[stack.length - 1].includes("thinking")) {
            stack.pop();
        }
        stack.push("error");
    }

    document.getElementById("chat_output").innerHTML = stack.join("<br><br>");
}