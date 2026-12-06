const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  let contactMessage = "";
  const result = document.querySelector(".portfolio-contact-result");
  const copy = document.querySelector(".portfolio-contact-copy");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(contactForm);
    contactMessage = `Обращение для Бегматова Руслана\nИмя: ${values.get("name")}\nКонтакт: ${values.get("contact")}\nЗадача: ${values.get("message")}`;
    result.textContent = "Обращение готово. Скопируйте текст и отправьте его удобным способом.";
    copy.hidden = false;
  });
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(contactMessage);
      result.textContent = "Обращение скопировано.";
    } catch {
      result.textContent = contactMessage;
    }
  });
}
