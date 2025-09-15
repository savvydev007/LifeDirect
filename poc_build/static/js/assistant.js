function explainLayman() {
  getAssistant('layman', openForm);
}

function answerFaqs() {
  getAssistant('faqs', openForm);
}

function askAssistant() {
  const question = document.getElementById('assistant_input').value;
  getAssistant(question, openForm);
}

function getAssistant(query, context) {
  const responseContainer = document.getElementById('assistant_response');
  const spinner = document.getElementById('assistant_spinner');
  spinner.style.display = 'inline-block';
  handleContext = context ? context : '';
  // fetch(`https://lifedirect-assistant.azurewebsites.net/api/ask_assistant?code=ONkmpAv5qHu_iOc-lYNBsqkz8y8IUp6BP9Drm4-WeE9AAzFukjoXwQ%3D%3D`, {
  fetch(`http://localhost:7071/api/ask_assistant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: query,
      context: handleContext
    })})
    .then(response => response.json())
    .then(data => {
      const htmlContent = marked.parse(data['response']);
      responseContainer.hidden = false;
      spinner.style.display = 'none';
      responseContainer.innerHTML = htmlContent;
    })
}