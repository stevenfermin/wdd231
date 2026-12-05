export async function getClinics(locations) {

    try {
        const response = await fetch(locations);
        if (!response.ok){
            throw new Error(`Request failed with status ${response.status}`);
        }
        else {
            const data = await response.json();
            console.log(data.clinics);
            return data.clinics;
        }

    } catch (error) {
        console.error(error)
        return [];
    }
    
}





