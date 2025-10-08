const baseUrl = "http://localhost:5000"
export const createNotes = async (data) => {
  try {
    const response = await fetch(`${baseUrl}/notes`,{
        credentials: 'include',
        method:"POST",
        headers:{
            "CONTENT-TYPE" : "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error('Failed to create notes');
    }
    const responseData = await response.json()
    return responseData;

 
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}

export const getNotes = async () => {
  try {
    const response = await fetch(`${baseUrl}/notes`,{
        credentials: 'include',  
    });

    if (!response.ok) {
      throw new Error('Failed to fetch notes');
    }
const data = await response.json()
return data;
 
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const getNotesById = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/notes/${id}`,{
        credentials: 'include',  
    });

    if (!response.ok) {
      throw new Error('Failed to fetch notes');
    }

 
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}
export const updateNotes = async (data) => {
  try {
    const response = await fetch(`${baseUrl}/notes/${id}`,{
        credentials: 'include',
        method:"PUT",
        headers:{
            "CONTENT-TYPE" :"application/json",
        } , 
        body:JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error('Failed to fetch notes');
    }

 
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}


export const deleteNotes = async (id) => {
  try {
    const response = await fetch(`${baseUrl}/notes/${id}`,{
        credentials: 'include', 
        method:"DELETE" 
    });

    if (!response.ok) {
      throw new Error('Failed to fetch notes');
    }
const data = await response.json()
return data
 
  } catch (error) {
    console.error('Error Occured:', error);
    throw error;
  }
}