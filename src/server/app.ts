import * as dotenv from 'dotenv';
import { createApp } from './server';
import { verifyGitHubToken } from './services/pinnedRepos';

dotenv.config();

// Verify lazily-loaded token after dotenv has populated process.env.
void verifyGitHubToken();

const app = createApp();
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
});
