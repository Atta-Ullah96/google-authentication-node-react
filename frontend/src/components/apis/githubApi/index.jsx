
const baseUrl = "http://localhost:5000"
export const redirectToGitHub = async () => {
  try {
    const response = await fetch(`${baseUrl}/api/auth/github`,{
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

 
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}