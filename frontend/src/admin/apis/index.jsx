const baseUrl = "http://localhost:5000"
export const fetchUsers = async () => {
  try {
    const response = await fetch(`${baseUrl}/admin/users`,{
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()
    return data.users
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const fetchAllManager = async () => {
  try {
    const response = await fetch(`${baseUrl}/admin/all/managers`,{
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed ');
    }

    const data = await response.json()
   
    return data.allManager
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const userPosts = async () => {
  try {
    const response = await fetch(`${baseUrl}/admin/user/posts`,{
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed ');
    }

    const data = await response.json()
   
    return data.userPosts
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const bannedUser = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/admin/ban/${id}`,{
        credentials: 'include',
        method:'POST'
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()
    return data.users
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}



export const roleAssign = async (role , id) => {
  try {
    const response = await fetch(`${baseUrl}/admin/role/${id}`,{
        credentials: 'include',
        method:'POST',
        headers:{
          "CONTENT-TYPE":"application/json"
        },
        body: JSON.stringify({role})
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()
    return data.users
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}




export const unBannedUser = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/admin/unban/${id}`,{
        credentials: 'include',
        method:'POST'
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()
    return data.users
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const logoutUser = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/admin/logout/${id}`,{
        credentials: 'include',
        method:'POST'
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const deleteUser = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/admin/delete/${id}`,{
        credentials: 'include',
        method:'POST'
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}






export const getBannedUsers = async () => {
  try {
    const response = await fetch(`${baseUrl}/admin/ban/users`,{
        credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to continue with github');
    }

    const data = await response.json()

    
    return data.bannedUsers
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}