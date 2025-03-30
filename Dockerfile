# Usando uma imagem base oficial do Node.js
FROM node:14

# Definindo o diretório de trabalho no contêiner
WORKDIR /usr/src/app

# Copiando os arquivos do projeto para o diretório de trabalho
COPY package*.json ./

# Instalando as dependências
RUN npm install

# Copiando o restante do código do aplicativo
COPY . .

# Expondo a porta em que a aplicação será executada
EXPOSE 3000

# Comando para iniciar a aplicação
CMD ["node", "index.js"]
