
const baseUrl = "http://localhost:5000"
export const continueWithGoogle = async (token) => {
  try {
    const response = await fetch(`${baseUrl}/api/auth/google`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token }),
      credentials: 'include', 
    });

    if (!response.ok) {
      throw new Error('Failed to authenticate with Google');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error during Google authentication:', error);
    throw error;
  }
}