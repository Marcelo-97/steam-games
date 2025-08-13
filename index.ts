import axios from "axios";

const dotenv = require("dotenv");
dotenv.config();


// Suas credenciais
const STEAM_API_KEY = process.env.STEAM_API_KEY!;
const STEAM_ID = process.env.STEAM_ID!;

// Função para buscar jogos
async function getOwnedGames() {
  try {
    const url = `https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/`;
    const params = {
      key: STEAM_API_KEY,
      steamid: STEAM_ID,
      include_appinfo: true,
      format: "json"
    };

    const response = await axios.get(url, { params });

    // A API retorna games dentro de response.data.response.games
    const games = response.data.response.games;

    console.log(`Você possui ${games.length} jogos:`);
    games.forEach((game: any) => {
      console.log(`- ${game.name} (${game.playtime_forever} min jogados)`);
    });

  } catch (error: any) {
  if (error.response) {
    console.error("Erro na resposta da API:", error.response.status, error.response.statusText);
    console.error("Detalhes:", error.response.data);
  } else if (error.request) {
    console.error("A requisição foi enviada mas não houve resposta.");
    console.error(error.request);
  } else {
    console.error("Erro ao configurar a requisição:", error.message);
  }
  }
}

getOwnedGames();
