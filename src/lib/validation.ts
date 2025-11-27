export const validationMessages = {
  en: {
    nameRequired: "Please enter your name",
    emailInvalid: "Please enter a valid email",
    messageShort: "Message must be at least 10 characters",
    success: "Message sent successfully!",
    error: "Something went wrong. Try again later.",
  },
  ru: {
    nameRequired: "Введите ваше имя",
    emailInvalid: "Введите корректный email",
    messageShort: "Сообщение слишком короткое (от 10 символов)",
    success: "Сообщение отправлено!",
    error: "Произошла ошибка. Попробуйте позже.",
  },
  bg: {
    nameRequired: "Моля, въведете име",
    emailInvalid: "Въведете валиден email",
    messageShort: "Съобщението трябва да бъде поне 10 символа",
    success: "Съобщението е изпратено!",
    error: "Възникна грешка. Опитайте по-късно.",
  },
} as const
