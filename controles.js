document.addEventListener('DOMContentLoaded', () => {

    const IC = document.getElementById('IC')
    const card = document.getElementById('card')
    

    IC.focus()

    async function fetchRickAndMorty(id) {
        const BASE = 'https://rickandmortyapi.com/api';
        const ENDPOINT = `/character/${id}`;

        try {
            const response = await fetch(`${BASE}${ENDPOINT}`);

            if (!response.ok) throw new Error('No existe el personaje');

            const data = await response.json();

            resutados(data);

        } catch (error) {
            card.innerHTML = `Error: hubo un error en la conexion o no existe el personaje`;
        }
    }

    function resutados(a) {
        card.innerHTML = `
            <img src="${a.image}" alt="${a.name}" style="width:100%">
            <h3>${a.name}</h3>
            <p>Estado: ${a.status}</p>
            <p>Especie: ${a.species}</p>
            <p>Género: ${a.gender}</p>
        `;
    }

    
    IC.addEventListener('keydown', async (e) => {
        if (e.key === 'Enter') {
            const val = IC.value.trim();
            
            if (val !== "") {
                card.innerText = "Cargando...";
                
                
                await new Promise(resolve => setTimeout(resolve, 500));

                fetchRickAndMorty(val);
                
                IC.value = ''; 
            }
        }
    });

});