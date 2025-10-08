import axios from "axios";
export const gettingGitHubUser = async(code) =>{

     const tokenRes = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      },
      { headers: { Accept: "application/json" } }
    );

    const accessToken = tokenRes.data.access_token;

    // Get user info
    const userRes = await axios.get("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const emailRes = await axios.get("https://api.github.com/user/emails", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const user = {
      id: userRes.data.id,
      name: userRes.data.name || userRes.data.login,
      email: emailRes.data.find(e => e.primary).email,
      avatar: userRes.data.avatar_url,
    };


    return user;
}