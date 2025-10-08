

const baseUrl = "http://localhost:5000"
export const userProfile = async () => {
  try {
    const response = await fetch(`${baseUrl}/user/profile`,{
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user profile');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}

export const logout = async () => {
  try {
    const response = await fetch(`${baseUrl}/user/logout`,{
        method: 'POST',
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user profile');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}