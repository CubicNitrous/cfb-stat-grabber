import 'dotenv/config';
import { client, getTeams } from 'cfbd';
import { writeFile } from 'fs/promises';

const API_KEY = process.env.CFBD_API_KEY;

client.setConfig({ headers: { 'Authorization': `Bearer ${API_KEY}` } });

if (!API_KEY) {
  throw new Error('CFBD_API_KEY is not defined in environment variables.');
}

async function getFBSTeams() {
  let fbsTeams = [];
  try {
    const teamsResponse = await getTeams();

    // collect FBS teams into an array
    if (teamsResponse && Array.isArray(teamsResponse.data)) {
      teamsResponse.data.forEach(team => {
        if (team.classification === 'fbs') {
          fbsTeams.push(team);
        }
      });
    }

  // write to fbs-teams.json in project root (overwrites existing file)
  await writeFile('./fbs-teams.json', JSON.stringify(fbsTeams, null, 2), 'utf8');
  console.log(`Wrote ${fbsTeams.length} FBS teams to fbs-teams.json`);

    return fbsTeams;
  } catch (error) {
    console.error('Error fetching or writing FBS teams:', error);
    throw error;
  }
}

async function main() {
  const teamsResponse = await getFBSTeams();
//   console.log(teamsResponse);
}

main();
