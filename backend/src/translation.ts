const mockTranslations = new Map([
  ["hello", "Olá"],
  ["good morning", "Bom dia"],
  ["good afternoon", "Boa tarde"],
  ["good evening", "Boa noite"],
  ["good night", "Boa noite"],
  ["goodbye", "Adeus"],
  ["see you later", "Até logo"],
  ["how are you", "Como você está?"],
  ["nice to meet you", "Prazer em conhecê-lo"],

  // Common expressions
  ["thank you", "Obrigado"],
  ["thank you very much", "Muito obrigado"],
  ["you're welcome", "De nada"],
  ["please", "Por favor"],
  ["excuse me", "Com licença"],
  ["i'm sorry", "Desculpe"],
  ["yes", "Sim"],
  ["no", "Não"],
  ["maybe", "Talvez"],

  // Questions
  ["what is your name", "Qual é o seu nome?"],
  ["where are you from", "De onde você é?"],
  ["how old are you", "Quantos anos você tem?"],
  ["what time is it", "Que horas são?"],
  ["where is the bathroom", "Onde fica o banheiro?"],
  ["how much does it cost", "Quanto custa?"],
  ["do you speak english", "Você fala inglês?"],

  // Common phrases
  ["i don't understand", "Eu não entendo"],
  ["can you help me", "Você pode me ajudar?"],
  ["i love you", "Eu te amo"],
  ["i'm hungry", "Estou com fome"],
  ["i'm thirsty", "Estou com sede"],
  ["i'm tired", "Estou cansado"],
  ["let's go", "Vamos"],
  ["wait", "Espere"],
  ["congratulations", "Parabéns"],
  ["happy birthday", "Feliz aniversário"],

  // Directions and travel
  ["where is", "Onde fica...?"],
  ["i'm lost", "Estou perdido"],
  ["to the left", "À esquerda"],
  ["to the right", "À direita"],
  ["straight ahead", "Em frente"],

  // Emergency
  ["help", "Ajuda!"],
  ["call the police", "Chame a polícia"],
  ["i need a doctor", "Preciso de um médico"],

  // Days of the week
  ["monday", "Segunda-feira"],
  ["tuesday", "Terça-feira"],
  ["wednesday", "Quarta-feira"],
  ["thursday", "Quinta-feira"],
  ["friday", "Sexta-feira"],
  ["saturday", "Sábado"],
  ["sunday", "Domingo"],
]);

export function getTranslation(text: string) {
  return mockTranslations.get(text.toLowerCase()) || text;
}
