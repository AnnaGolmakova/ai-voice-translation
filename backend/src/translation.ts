const mockTranslations = new Map([
  ["Hello", "Olá"],
  ["Good morning", "Bom dia"],
  ["Good afternoon", "Boa tarde"],
  ["Good evening", "Boa noite"],
  ["Good night", "Boa noite"],
  ["Goodbye", "Adeus"],
  ["See you later", "Até logo"],
  ["How are you?", "Como você está?"],
  ["Nice to meet you", "Prazer em conhecê-lo"],

  // Common expressions
  ["Thank you", "Obrigado"],
  ["Thank you very much", "Muito obrigado"],
  ["You're welcome", "De nada"],
  ["Please", "Por favor"],
  ["Excuse me", "Com licença"],
  ["I'm sorry", "Desculpe"],
  ["Yes", "Sim"],
  ["No", "Não"],
  ["Maybe", "Talvez"],

  // Questions
  ["What is your name?", "Qual é o seu nome?"],
  ["Where are you from?", "De onde você é?"],
  ["How old are you?", "Quantos anos você tem?"],
  ["What time is it?", "Que horas são?"],
  ["Where is the bathroom?", "Onde fica o banheiro?"],
  ["How much does it cost?", "Quanto custa?"],
  ["Do you speak English?", "Você fala inglês?"],

  // Common phrases
  ["I don't understand", "Eu não entendo"],
  ["Can you help me?", "Você pode me ajudar?"],
  ["I love you", "Eu te amo"],
  ["I'm hungry", "Estou com fome"],
  ["I'm thirsty", "Estou com sede"],
  ["I'm tired", "Estou cansado"],
  ["Let's go", "Vamos"],
  ["Wait", "Espere"],
  ["Congratulations", "Parabéns"],
  ["Happy birthday", "Feliz aniversário"],

  // Directions and travel
  ["Where is...?", "Onde fica...?"],
  ["I'm lost", "Estou perdido"],
  ["To the left", "À esquerda"],
  ["To the right", "À direita"],
  ["Straight ahead", "Em frente"],

  // Emergency
  ["Help!", "Ajuda!"],
  ["Call the police", "Chame a polícia"],
  ["I need a doctor", "Preciso de um médico"],

  // Days of the week
  ["Monday", "Segunda-feira"],
  ["Tuesday", "Terça-feira"],
  ["Wednesday", "Quarta-feira"],
  ["Thursday", "Quinta-feira"],
  ["Friday", "Sexta-feira"],
  ["Saturday", "Sábado"],
  ["Sunday", "Domingo"],
]);

export function getTranslation(text: string) {
  return mockTranslations.get(text) || text;
}
